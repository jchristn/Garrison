// Command testharness exercises the Garrison Go SDK end to end.
// Usage: go run ./cmd/testharness [baseUrl] [accessKey] [secretKey]
package main

import (
	"bytes"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"time"

	garrison "github.com/jchristn/Garrison/sdk/go"
)

var traceIDPattern = regexp.MustCompile(`^[0-9a-f]{32}$`)

func main() {
	args := []string{"http://127.0.0.1:8700", "access_garrison_default", "secret_garrison_default_change_me"}
	copy(args, os.Args[1:])
	baseURL, accessKey, secretKey := args[0], args[1], args[2]
	b := make([]byte, 4)
	_, _ = rand.Read(b)
	suffix := hex.EncodeToString(b)
	client := garrison.NewClient(baseURL)
	var tenant, fakeID, agentID, deploymentID string
	var finished *garrison.Run
	passed := 0
	var failures []string

	check := func(name string, fn func(ctx context.Context) error) {
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
		defer cancel()
		started := time.Now()
		if err := fn(ctx); err != nil {
			failures = append(failures, name+": "+err.Error())
			fmt.Printf("FAIL  %s: %v\n", name, err)
			return
		}
		passed++
		fmt.Printf("PASS  %s (%dms)\n", name, time.Since(started).Milliseconds())
	}

	fmt.Printf("Garrison Go SDK harness against %s\n", baseURL)
	check("health", func(ctx context.Context) error {
		h, err := client.Health(ctx)
		if err == nil && h["status"] != "healthy" {
			err = fmt.Errorf("status %v", h["status"])
		}
		return err
	})
	authFailed := 0
	check("token auth", func(ctx context.Context) error {
		issued, err := client.LoginWithKeys(ctx, accessKey, secretKey)
		if err != nil {
			var apiErr *garrison.Error
			if errors.As(err, &apiErr) && (apiErr.StatusCode == http.StatusUnauthorized || apiErr.StatusCode == http.StatusForbidden) {
				authFailed = apiErr.StatusCode
			}
			return err
		}
		tenant = issued.TenantID
		d, err := client.TokenDetails(ctx)
		if err == nil && d["principalType"] != "Credential" {
			err = fmt.Errorf("principal %v", d["principalType"])
		}
		return err
	})
	if authFailed != 0 {
		fmt.Printf("\nAuthentication failed (HTTP %d): the server rejected access key %s. The remaining checks need a "+
			"signed-in client, so the harness stops here. Pass this server's keys as arguments: "+
			"go run ./cmd/testharness <baseUrl> <accessKey> <secretKey>. Docker Compose and source builds default to "+
			"access_garrison_default and secret_garrison_default_change_me; on Kubernetes read default-access-key and "+
			"default-secret-key from Secret garrison-secrets (see README, \"Where the credentials come from\").\n", authFailed, accessKey)
		os.Exit(1)
	}
	check("signed request auth", func(ctx context.Context) error {
		signed := garrison.NewClient(baseURL)
		t := tenant
		if t == "" {
			t = "default"
		}
		signed.UseSignedRequests(accessKey, secretKey, t)
		var page garrison.EnumerationResult[garrison.Agent]
		if err := signed.Agents.List(ctx, &garrison.ListOptions{MaxResults: 5}, &page); err != nil {
			return err
		}
		if !page.Success {
			return errors.New("list failed")
		}
		return nil
	})
	check("model price CRUD", func(ctx context.Context) error {
		var price garrison.ModelPrice
		body := map[string]any{"name": "sdk-go-price-" + suffix, "model": "fixture-go-" + suffix, "harnessType": "Generic", "inputUsdPerMillion": 0.5, "outputUsdPerMillion": 2, "reasoningUsdPerMillion": 0, "inputIncludesCachedTokens": false, "outputIncludesReasoningTokens": true}
		if err := client.ModelPrices.Create(ctx, body, &price); err != nil {
			return err
		}
		defer client.ModelPrices.Delete(ctx, price.ID)
		var saved garrison.ModelPrice
		if err := client.ModelPrices.Get(ctx, price.ID, &saved); err != nil {
			return err
		}
		if saved.InputUsdPerMillion != 0.5 || saved.ReasoningUsdPerMillion == nil || *saved.ReasoningUsdPerMillion != 0 || saved.InputIncludesCachedTokens {
			return fmt.Errorf("price fields")
		}
		var page garrison.EnumerationResult[garrison.ModelPrice]
		if err := client.ModelPrices.List(ctx, &garrison.ListOptions{Search: price.Name}, &page); err != nil {
			return err
		}
		if len(page.Objects) != 1 || page.Objects[0].ID != price.ID {
			return fmt.Errorf("price list")
		}
		saved.OutputUsdPerMillion = 3
		if err := client.ModelPrices.Update(ctx, price.ID, saved, &saved); err != nil {
			return err
		}
		if saved.OutputUsdPerMillion != 3 {
			return fmt.Errorf("price update")
		}
		return nil
	})
	check("builtin harness profiles", func(ctx context.Context) error {
		profiles, err := client.HarnessProfiles.Builtin(ctx)
		if err != nil {
			return err
		}
		providerFound := false
		openCodeFound := false
		piFound := false
		for _, p := range profiles {
			if p.Name == "builtin/provider-api" && p.HarnessType == "ProviderApi" {
				providerFound = true
			}
			if p.Name == "builtin/opencode" && p.HarnessType == "OpenCode" {
				openCodeFound = true
			}
			if p.Name == "builtin/pi" && p.HarnessType == "Pi" {
				piFound = true
			}
		}
		if !providerFound {
			return errors.New("optional provider profile not found")
		}
		if !openCodeFound || !piFound {
			return errors.New("opencode or pi profile not found")
		}
		for _, p := range profiles {
			if p.Name == "builtin/fake" {
				fakeID = p.ID
				return nil
			}
		}
		return errors.New("builtin/fake not found")
	})
	check("create agent and deployment", func(ctx context.Context) error {
		var agent garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-" + suffix, Description: "Go SDK harness scratch agent."}, &agent); err != nil {
			return err
		}
		agentID = agent.ID
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-" + suffix + "-fake", AgentID: agentID, HarnessProfileID: fakeID}, &dep); err != nil {
			return err
		}
		deploymentID = dep.ID
		return nil
	})
	check("usage quota CRUD and meters", func(ctx context.Context) error {
		var quota garrison.UsageQuota
		if err := client.UsageQuotas.Create(ctx, map[string]any{"name": "sdk-go-quota-" + suffix, "scope": "Agent", "resourceId": agentID, "dailyRunLimit": 100, "dailyCostUsdLimit": 0.125}, &quota); err != nil {
			return err
		}
		defer client.UsageQuotas.Delete(ctx, quota.ID)
		if err := client.UsageQuotas.Get(ctx, quota.ID, &quota); err != nil {
			return err
		}
		if quota.EnforcementEnabled || quota.DailyRunLimit == nil || *quota.DailyRunLimit != 100 {
			return fmt.Errorf("quota fields")
		}
		usage, err := client.UsageQuotas.Usage(ctx, quota.ID)
		if err != nil {
			return err
		}
		if usage.RunsUsed != 0 || !usage.CostAccountingComplete || usage.WindowEndUTC == "" {
			return fmt.Errorf("quota usage")
		}
		quota.DailyRunLimit = nil
		quota.EnforcementEnabled = true
		// Explicit null clears a configured limit (omitempty intentionally omits absent optional fields).
		body := map[string]any{"name": quota.Name, "scope": quota.Scope, "resourceId": quota.ResourceID, "dailyRunLimit": nil, "dailyCostUsdLimit": quota.DailyCostUSDLimit, "enforcementEnabled": true}
		if err := client.UsageQuotas.Update(ctx, quota.ID, body, &quota); err != nil {
			return err
		}
		if quota.DailyRunLimit != nil || !quota.EnforcementEnabled {
			return fmt.Errorf("unlimited limit")
		}
		return nil
	})
	check("invoke with wait", func(ctx context.Context) error {
		run, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{Input: "Hello from the Go SDK", Wait: true, WaitSeconds: 90})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return fmt.Errorf("status %s %s", run.Status, run.ErrorMessage)
		}
		if !strings.HasPrefix(run.ResultText, "Echo:") {
			return fmt.Errorf("result %q", run.ResultText)
		}
		finished = run
		return nil
	})
	check("run transcript (Markdown and JSON)", func(ctx context.Context) error {
		if finished == nil {
			return errors.New("no finished run")
		}
		markdown, err := client.Runs.TranscriptMarkdown(ctx, finished.ID, false)
		if err != nil {
			return err
		}
		if !strings.Contains(markdown, "sdk-go-"+suffix) || !strings.Contains(markdown, "Hello from the Go SDK") {
			return errors.New("markdown lacks the agent name or the input")
		}
		transcript, err := client.Runs.Transcript(ctx, finished.ID, false)
		if err != nil {
			return err
		}
		if transcript.Schema != "garrison.transcript/v1" || transcript.Kind != "Run" {
			return fmt.Errorf("schema %s kind %s", transcript.Schema, transcript.Kind)
		}
		if transcript.RunID != finished.ID || transcript.AgentName != "sdk-go-"+suffix {
			return fmt.Errorf("run %s agent %s", transcript.RunID, transcript.AgentName)
		}
		if transcript.TurnCount != 1 || len(transcript.Turns) != 1 || transcript.Turns[0].Input != "Hello from the Go SDK" {
			return fmt.Errorf("turns %d", transcript.TurnCount)
		}
		if transcript.IncludesThinking {
			return errors.New("thinking included by default")
		}
		return nil
	})
	check("run trail", func(ctx context.Context) error {
		// A direct invoke: the caller starts the run and the trail ends with the reply to that caller.
		if finished == nil {
			return errors.New("no finished run")
		}
		runID := finished.ID
		trail, err := client.Runs.GetRunTrail(ctx, runID, nil)
		if err != nil {
			return err
		}
		if trail.FocusRunID != runID || trail.Truncation != garrison.RunTrailTruncationNone || trail.NodeCount != len(trail.Nodes) {
			return fmt.Errorf("trail header %s %s", trail.FocusRunID, trail.Truncation)
		}
		var origin, focus *garrison.RunTrailNode
		reply := false
		for i := range trail.Nodes {
			n := &trail.Nodes[i]
			if n.ID == trail.OriginID {
				origin = n
			}
			if n.ID == runID {
				focus = n
			}
			if n.Kind == garrison.RunTrailNodeReply {
				reply = true
			}
		}
		if origin == nil || origin.Kind != garrison.RunTrailNodeCaller || origin.CallerType == nil || *origin.CallerType != "Credential" || origin.EntrySurface == nil || *origin.EntrySurface != garrison.EntrySurfaceRest {
			return fmt.Errorf("origin %+v", origin)
		}
		if focus == nil || !focus.IsFocus || focus.Kind != garrison.RunTrailNodeRun || focus.State == nil || *focus.State != "Succeeded" || focus.RunKind == nil || *focus.RunKind != "Invoke" {
			return fmt.Errorf("focus %+v", focus)
		}
		started, replied := false, false
		for _, e := range trail.Edges {
			if e.FromID == trail.OriginID && e.ToID == runID && e.Kind == garrison.RunTrailEdgeStarted {
				started = true
			}
			if e.FromID == runID && e.Kind == garrison.RunTrailEdgeReplied {
				replied = true
			}
		}
		if !started || !reply || !replied {
			return fmt.Errorf("started %v reply %v replied %v", started, reply, replied)
		}
		off := false
		without, err := client.Runs.GetRunTrail(ctx, runID, &garrison.RunTrailOptions{IncludeEffects: &off})
		if err != nil {
			return err
		}
		for _, n := range without.Nodes {
			if n.Kind == garrison.RunTrailNodeEffect {
				return errors.New("includeEffects false leaves out effects")
			}
		}
		var apiErr *garrison.Error
		if _, err := client.Runs.GetRunTrail(ctx, "run_sdk_missing", nil); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("the trail of an unknown run is not found: %v", err)
		}
		return nil
	})
	check("input schema enforcement", func(ctx context.Context) error {
		var agent garrison.Agent
		schema := `{"type":"object","properties":{"topic":{"type":"string"},"count":{"type":"integer"}},"required":["topic"]}`
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-" + suffix + "-schema", InputMode: "Structured", InputSchema: json.RawMessage(schema)}, &agent); err != nil {
			return err
		}
		defer client.Agents.Delete(ctx, agent.ID)
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-" + suffix + "-schema-fake", AgentID: agent.ID, HarnessProfileID: fakeID}, &dep); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, dep.ID)
		var storedSchema struct {
			Properties map[string]json.RawMessage `json:"properties"`
		}
		if err := json.Unmarshal(agent.InputSchema, &storedSchema); err != nil {
			return fmt.Errorf("inputSchema is not a JSON object: %v", err)
		}
		if _, ok := storedSchema.Properties["topic"]; !ok {
			return errors.New("inputSchema not stored")
		}
		run, err := client.Agents.Invoke(ctx, agent.ID, garrison.InvokeRequest{Input: `{"topic":"sdk","count":2}`, InputContentType: "application/json", Wait: true, WaitSeconds: 90})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return fmt.Errorf("valid input status %s %s", run.Status, run.ErrorMessage)
		}
		_, err = client.Agents.Invoke(ctx, agent.ID, garrison.InvokeRequest{Input: `{"count":"x"}`, InputContentType: "application/json"})
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["input.topic"] != garrison.FieldCodeInputSchemaViolation {
			return fmt.Errorf("expected 400 InputSchemaViolation on input.topic, got %v", err)
		}
		_, err = client.Agents.Invoke(ctx, agent.ID, garrison.InvokeRequest{Input: "plain words"})
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["input"] != garrison.FieldCodeInputNotJSON {
			return fmt.Errorf("expected 400 InputNotJson on input, got %v", err)
		}
		return nil
	})
	check("run timing fields", func(ctx context.Context) error {
		if finished == nil {
			return errors.New("no finished run")
		}
		if finished.TimeToFirstTokenMs == nil || *finished.TimeToFirstTokenMs < 0 {
			return fmt.Errorf("timeToFirstTokenMs %v", finished.TimeToFirstTokenMs)
		}
		if finished.ExecutionMs == nil || *finished.ExecutionMs < 0 {
			return fmt.Errorf("executionMs %v", finished.ExecutionMs)
		}
		if finished.ToolCallCount < 0 {
			return fmt.Errorf("toolCallCount %d", finished.ToolCallCount)
		}
		return nil
	})
	check("run trace id", func(ctx context.Context) error {
		if finished == nil {
			return errors.New("no finished run")
		}
		if finished.TraceID == nil || !traceIDPattern.MatchString(*finished.TraceID) {
			return fmt.Errorf("traceId %v", finished.TraceID)
		}
		return nil
	})
	check("stream events", func(ctx context.Context) error {
		run, err := client.Runs.Create(ctx, garrison.RunCreateRequest{AgentID: agentID, Input: "Stream this please"})
		if err != nil {
			return err
		}
		events := 0
		var final *garrison.Run
		err = client.Runs.Stream(ctx, run.ID, 0, func(item garrison.RunStreamItem) bool {
			if item.Event != nil {
				events++
			}
			if item.Run != nil {
				final = item.Run
			}
			return true
		})
		if err != nil {
			return err
		}
		if final == nil {
			return errors.New("no run.completed")
		}
		if final.Status != "Succeeded" {
			return fmt.Errorf("status %s", final.Status)
		}
		if events == 0 {
			return errors.New("no events")
		}
		return nil
	})
	check("cancel run", func(ctx context.Context) error {
		run, err := client.Runs.Create(ctx, garrison.RunCreateRequest{AgentID: agentID, Input: "Cancel me"})
		if err != nil {
			return err
		}
		if _, err := client.Runs.Cancel(ctx, run.ID); err != nil && !garrison.IsStatus(err, http.StatusConflict) {
			return err
		}
		final, err := client.Runs.WaitForCompletion(ctx, run.ID)
		if err != nil {
			return err
		}
		if final.Status != "Cancelled" && final.Status != "Succeeded" {
			return fmt.Errorf("status %s", final.Status)
		}
		return nil
	})
	check("untrusted deployment queues without isolation", func(ctx context.Context) error {
		var trusted garrison.Deployment
		if err := client.Deployments.Get(ctx, deploymentID, &trusted); err != nil {
			return err
		}
		if trusted.TrustLevel != garrison.TrustLevelTrusted {
			return fmt.Errorf("default trustLevel %q", trusted.TrustLevel)
		}
		body := map[string]any{
			"name": "sdk-go-" + suffix + "-untrusted", "agentId": agentID, "harnessProfileId": fakeID,
			"trustLevel": garrison.TrustLevelUntrusted, "weight": 0,
		}
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, body, &dep); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, dep.ID)
		if dep.TrustLevel != garrison.TrustLevelUntrusted {
			return fmt.Errorf("trustLevel %q", dep.TrustLevel)
		}
		run, err := client.Runs.Create(ctx, garrison.RunCreateRequest{AgentID: agentID, DeploymentID: dep.ID, Input: "Untrusted input"})
		if err != nil {
			return err
		}
		read, err := client.Runs.Get(ctx, run.ID)
		if err != nil {
			return err
		}
		if read.TrustLevel != garrison.TrustLevelUntrusted || read.Executor != garrison.RunExecutorKubernetesJob {
			return fmt.Errorf("run %s %s", read.TrustLevel, read.Executor)
		}
		if read.Status != "Queued" || read.BlockedReason == nil || *read.BlockedReason != "NoIsolatingWorker" {
			return fmt.Errorf("run %s %v", read.Status, read.BlockedReason)
		}
		if _, err := client.Runs.Cancel(ctx, run.ID); err != nil {
			return err
		}
		return nil
	})
	check("effect policy default, update, and conflict", func(ctx context.Context) error {
		body := map[string]any{"name": "sdk-go-" + suffix + "-effect", "agentId": agentID, "harnessProfileId": fakeID, "weight": 0}
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, body, &dep); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, dep.ID)
		if dep.EffectPolicy != garrison.EffectPolicyAtMostOnce {
			return fmt.Errorf("default effectPolicy %q", dep.EffectPolicy)
		}
		dep.EffectPolicy = garrison.EffectPolicyAtLeastOnce
		var updated garrison.Deployment
		if err := client.Deployments.Update(ctx, dep.ID, dep, &updated); err != nil {
			return err
		}
		if updated.EffectPolicy != garrison.EffectPolicyAtLeastOnce {
			return fmt.Errorf("updated effectPolicy %q", updated.EffectPolicy)
		}
		conflict := map[string]any{"name": dep.Name, "agentId": agentID, "harnessProfileId": fakeID, "weight": 0,
			"effectPolicy": garrison.EffectPolicyAtMostOnce, "retryOnNodeLoss": true}
		err := client.Deployments.Update(ctx, dep.ID, conflict, nil)
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != 400 || !strings.Contains(apiErr.Body, "EffectPolicyConflict") {
			return fmt.Errorf("conflict not rejected: %v", err)
		}
		run, err := client.Runs.Create(ctx, garrison.RunCreateRequest{AgentID: agentID, DeploymentID: dep.ID, Input: "Effect policy"})
		if err != nil {
			return err
		}
		if run.EffectPolicy != garrison.EffectPolicyAtLeastOnce {
			return fmt.Errorf("run effectPolicy %q", run.EffectPolicy)
		}
		if _, err := client.Runs.Cancel(ctx, run.ID); err != nil {
			return err
		}
		return nil
	})
	check("egress allowlist round trip, validation, and queueing", func(ctx context.Context) error {
		port := 443
		body := map[string]any{
			"name": "sdk-go-" + suffix + "-egress", "agentId": agentID, "harnessProfileId": fakeID, "weight": 0,
			"egressRules": []garrison.DeploymentEgressRule{{CIDR: "203.0.113.0/24", Port: &port, Protocol: garrison.EgressProtocolTCP}},
		}
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, body, &dep); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, dep.ID)
		var read garrison.Deployment
		if err := client.Deployments.Get(ctx, dep.ID, &read); err != nil {
			return err
		}
		if len(read.EgressRules) != 1 || read.EgressRules[0].CIDR != "203.0.113.0/24" || read.EgressRules[0].Port == nil || *read.EgressRules[0].Port != 443 || read.EgressRules[0].Protocol != garrison.EgressProtocolTCP {
			return fmt.Errorf("egressRules %+v", read.EgressRules)
		}
		bad := map[string]any{
			"name": read.Name, "agentId": agentID, "harnessProfileId": fakeID, "weight": 0,
			"egressRules": []garrison.DeploymentEgressRule{{CIDR: "203.0.113.7/24", Port: &port, Protocol: garrison.EgressProtocolTCP}},
		}
		err := client.Deployments.Update(ctx, dep.ID, bad, nil)
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != 400 || !strings.Contains(apiErr.Body, "InvalidCidr") {
			return fmt.Errorf("bad cidr not rejected: %v", err)
		}
		run, err := client.Runs.Create(ctx, garrison.RunCreateRequest{AgentID: agentID, DeploymentID: dep.ID, Input: "Egress allowlist"})
		if err != nil {
			return err
		}
		queued, err := client.Runs.Get(ctx, run.ID)
		if err != nil {
			return err
		}
		if queued.Executor != garrison.RunExecutorKubernetesJob {
			return fmt.Errorf("run executor %s", queued.Executor)
		}
		if queued.Status != "Queued" || queued.BlockedReason == nil || *queued.BlockedReason != "NoIsolatingWorker" {
			return fmt.Errorf("run %s %v", queued.Status, queued.BlockedReason)
		}
		if _, err := client.Runs.Cancel(ctx, run.ID); err != nil {
			return err
		}
		return nil
	})
	check("manifest dry run", func(ctx context.Context) error {
		yaml := "apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: sdk-go-manifest-" + suffix + "\nspec:\n  description: Dry run only.\n"
		result, err := client.Manifests.Apply(ctx, yaml, true, false)
		if err != nil {
			return err
		}
		if !result.DryRun || result.FailedCount != 0 {
			return fmt.Errorf("dryRun %v failed %d", result.DryRun, result.FailedCount)
		}
		return nil
	})
	check("manifest bundle export", func(ctx context.Context) error {
		bundle, err := client.Manifests.Export(ctx, garrison.ManifestExportOptions{Resources: []string{"Agent/sdk-go-" + suffix}, FollowReferences: true})
		if err != nil {
			return err
		}
		if !strings.Contains(bundle, "kind: Bundle") || !strings.Contains(bundle, "kind: Agent") || !strings.Contains(bundle, "name: sdk-go-"+suffix) {
			return errors.New("bundle lacks the Bundle or Agent document")
		}
		if !strings.Contains(bundle, "sdk-go-"+suffix+"-fake") || !strings.Contains(bundle, "builtin/fake") {
			return errors.New("followReferences did not bring the deployment and its built-in requirement")
		}
		dry, err := client.Manifests.Apply(ctx, bundle, true, false)
		if err != nil {
			return err
		}
		if dry.FailedCount != 0 {
			return fmt.Errorf("bundle dry run failed %d", dry.FailedCount)
		}
		_, err = client.Manifests.Export(ctx, garrison.ManifestExportOptions{Kinds: []string{"NoSuchKind"}})
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["kinds"] != "UnknownKind" {
			return fmt.Errorf("expected 400 UnknownKind, got %v", err)
		}
		return nil
	})
	check("clamped values return ValueClamped warnings", func(ctx context.Context) error {
		body := map[string]any{"name": "sdk-go-" + suffix + "-clamp", "agentId": agentID, "harnessProfileId": fakeID, "weight": 0, "maxAttempts": 99}
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, body, &dep); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, dep.ID)
		if len(dep.Warnings) != 1 || dep.Warnings[0].Field != "maxAttempts" || dep.Warnings[0].Code != garrison.FieldWarningValueClamped ||
			dep.Warnings[0].Given == nil || *dep.Warnings[0].Given != "99" || dep.Warnings[0].Stored == nil || *dep.Warnings[0].Stored != "10" {
			return fmt.Errorf("create warnings %+v", dep.Warnings)
		}
		var read garrison.Deployment
		if err := client.Deployments.Get(ctx, dep.ID, &read); err != nil {
			return err
		}
		if len(read.Warnings) != 0 {
			return fmt.Errorf("read warnings %+v", read.Warnings)
		}
		yaml := "apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: sdk-go-clamp-" + suffix + "\nspec:\n  delegation:\n    maxDepth: 99\n"
		result, err := client.Manifests.Apply(ctx, yaml, true, false)
		if err != nil {
			return err
		}
		items, err := result.ParsedItems()
		if err != nil {
			return err
		}
		if len(items) != 1 || len(items[0].Warnings) != 1 || items[0].Warnings[0].Field != "delegationMaxDepth" || items[0].Warnings[0].Code != garrison.FieldWarningValueClamped {
			return fmt.Errorf("manifest warnings %+v", items)
		}
		return nil
	})
	check("node containerized flag", func(ctx context.Context) error {
		var nodes garrison.EnumerationResult[garrison.Node]
		if err := client.Nodes.List(ctx, nil, &nodes); err != nil {
			return err
		}
		for _, node := range nodes.Objects {
			if node.Name == "sdk-harness-worker" && node.Containerized {
				return errors.New("host worker reported containerized")
			}
		}
		return nil
	})
	check("list runs by agent", func(ctx context.Context) error {
		page, err := client.Runs.List(ctx, garrison.RunFilter{AgentID: agentID})
		if err != nil {
			return err
		}
		if page.TotalRecords < 3 {
			return fmt.Errorf("total %d", page.TotalRecords)
		}
		for _, r := range page.Objects {
			if r.AgentID != agentID {
				return errors.New("foreign runs")
			}
		}
		return nil
	})
	check("analytics runs", func(ctx context.Context) error {
		now := time.Now().UTC()
		result, err := client.Analytics.Runs(ctx, garrison.AnalyticsQuery{
			From:     now.Add(-time.Hour).Format(time.RFC3339),
			To:       now.Add(time.Minute).Format(time.RFC3339),
			Interval: "minute",
		})
		if err != nil {
			return err
		}
		if result.Totals.Runs < 1 {
			return fmt.Errorf("totals.runs %d", result.Totals.Runs)
		}
		if len(result.Series) == 0 {
			return errors.New("no series")
		}
		for _, series := range result.Series {
			if len(series.Buckets) == 0 {
				return fmt.Errorf("series %s has no buckets", series.Key)
			}
			for _, bucket := range series.Buckets {
				if bucket.StartUTC == "" {
					return fmt.Errorf("series %s bucket missing startUtc", series.Key)
				}
			}
		}
		return nil
	})
	check("analytics runs grouped by harness", func(ctx context.Context) error {
		now := time.Now().UTC()
		result, err := client.Analytics.Runs(ctx, garrison.AnalyticsQuery{
			From:    now.Add(-time.Hour).Format(time.RFC3339),
			To:      now.Add(time.Minute).Format(time.RFC3339),
			GroupBy: "harness",
		})
		if err != nil {
			return err
		}
		if len(result.Series) == 0 {
			return errors.New("no series")
		}
		return nil
	})
	servedModel := func() string {
		if finished == nil || finished.ServedModel == "" {
			return "unknown"
		}
		return finished.ServedModel
	}
	check("analytics runs grouped by harness and model", func(ctx context.Context) error {
		now := time.Now().UTC()
		result, err := client.Analytics.Runs(ctx, garrison.AnalyticsQuery{
			From:    now.Add(-time.Hour).Format(time.RFC3339),
			To:      now.Add(time.Minute).Format(time.RFC3339),
			GroupBy: "harnessModel",
		})
		if err != nil {
			return err
		}
		if len(result.Series) == 0 {
			return errors.New("no series")
		}
		for _, series := range result.Series {
			if !strings.Contains(series.Key, "|") {
				return fmt.Errorf("series key %q", series.Key)
			}
			if !strings.Contains(series.Label, " / ") {
				return fmt.Errorf("series label %q", series.Label)
			}
		}
		return nil
	})
	check("analytics dimensions", func(ctx context.Context) error {
		now := time.Now().UTC()
		dims, err := client.Analytics.Dimensions(ctx, now.Add(-time.Hour).Format(time.RFC3339), now.Add(time.Minute).Format(time.RFC3339))
		if err != nil {
			return err
		}
		foundAgent := false
		for _, a := range dims.Agents {
			if a.ID == agentID {
				foundAgent = true
			}
		}
		if !foundAgent {
			return errors.New("scratch agent missing from dimensions")
		}
		foundDeployment := false
		for _, d := range dims.Deployments {
			if d.ID == deploymentID && d.AgentID == agentID {
				foundDeployment = true
			}
		}
		if !foundDeployment {
			return errors.New("scratch deployment missing from dimensions")
		}
		if len(dims.Harnesses) == 0 {
			return errors.New("no harnesses")
		}
		model := servedModel()
		for _, m := range dims.Models {
			if m == model {
				return nil
			}
		}
		return fmt.Errorf("model %s missing from %v", model, dims.Models)
	})
	check("analytics runs filtered by model", func(ctx context.Context) error {
		now := time.Now().UTC()
		query := garrison.AnalyticsQuery{
			From:    now.Add(-time.Hour).Format(time.RFC3339),
			To:      now.Add(time.Minute).Format(time.RFC3339),
			AgentID: agentID,
			Model:   servedModel(),
		}
		matched, err := client.Analytics.Runs(ctx, query)
		if err != nil {
			return err
		}
		if matched.Totals.Runs < 1 {
			return fmt.Errorf("model %s matched %d runs", query.Model, matched.Totals.Runs)
		}
		query.Model = "garrison-sdk-no-such-model"
		none, err := client.Analytics.Runs(ctx, query)
		if err != nil {
			return err
		}
		if none.Totals.Runs != 0 {
			return fmt.Errorf("unknown model matched %d runs", none.Totals.Runs)
		}
		return nil
	})
	check("analytics rejects from >= to", func(ctx context.Context) error {
		now := time.Now().UTC().Format(time.RFC3339)
		_, err := client.Analytics.Runs(ctx, garrison.AnalyticsQuery{From: now, To: now})
		if err == nil {
			return errors.New("expected HTTP 400, got success")
		}
		if !garrison.IsStatus(err, http.StatusBadRequest) {
			return fmt.Errorf("expected HTTP 400, got %v", err)
		}
		return nil
	})
	var conversationDeploymentID, conversationID string
	check("conversation start", func(ctx context.Context) error {
		body := map[string]any{
			"name": "sdk-go-" + suffix + "-turns", "agentId": agentID, "harnessProfileId": fakeID,
			"parameters": []map[string]string{{"name": "reportTurns", "value": "true"}},
		}
		var dep garrison.Deployment
		if err := client.Deployments.Create(ctx, body, &dep); err != nil {
			return err
		}
		conversationDeploymentID = dep.ID
		run, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{Input: "First turn from the Go SDK", Wait: true, WaitSeconds: 90, DeploymentID: dep.ID, StartConversation: true})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return fmt.Errorf("status %s %s", run.Status, run.ErrorMessage)
		}
		if run.ConversationID == nil || !strings.HasPrefix(*run.ConversationID, "cnv_") {
			return fmt.Errorf("conversationId %v", run.ConversationID)
		}
		if run.ConversationTurn != 1 {
			return fmt.Errorf("conversationTurn %d", run.ConversationTurn)
		}
		if !strings.HasPrefix(run.ResultText, "[turn 1] ") {
			return fmt.Errorf("result %q", run.ResultText)
		}
		conversationID = *run.ConversationID
		return nil
	})
	check("conversation continue", func(ctx context.Context) error {
		run, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{Input: "Second turn from the Go SDK", Wait: true, WaitSeconds: 90, ConversationID: conversationID})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return fmt.Errorf("status %s %s", run.Status, run.ErrorMessage)
		}
		if run.ConversationID == nil || *run.ConversationID != conversationID {
			return fmt.Errorf("conversationId %v", run.ConversationID)
		}
		if run.ConversationTurn != 2 {
			return fmt.Errorf("conversationTurn %d", run.ConversationTurn)
		}
		if !strings.HasPrefix(run.ResultText, "[turn 2] ") {
			return fmt.Errorf("result %q", run.ResultText)
		}
		return nil
	})
	check("conversation read and list", func(ctx context.Context) error {
		conversation, err := client.Conversations.Get(ctx, conversationID)
		if err != nil {
			return err
		}
		if conversation.TurnCount != 2 {
			return fmt.Errorf("turnCount %d", conversation.TurnCount)
		}
		if conversation.SessionID == nil || *conversation.SessionID == "" {
			return errors.New("sessionId empty")
		}
		if conversation.DeploymentID != conversationDeploymentID {
			return fmt.Errorf("deploymentId %s", conversation.DeploymentID)
		}
		if conversation.Busy {
			return errors.New("busy")
		}
		page, err := client.Conversations.List(ctx, garrison.ConversationFilter{AgentID: agentID})
		if err != nil {
			return err
		}
		found := false
		for _, c := range page.Objects {
			if c.ID == conversationID {
				found = true
			}
		}
		if !found {
			return errors.New("conversation missing from list")
		}
		turns, err := client.Conversations.ListRuns(ctx, conversationID, 0, 0)
		if err != nil {
			return err
		}
		if len(turns.Objects) != 2 {
			return fmt.Errorf("turns %d", len(turns.Objects))
		}
		if turns.Objects[0].ConversationTurn != 1 || turns.Objects[1].ConversationTurn != 2 {
			return fmt.Errorf("turn order %d,%d", turns.Objects[0].ConversationTurn, turns.Objects[1].ConversationTurn)
		}
		runs, err := client.Runs.List(ctx, garrison.RunFilter{ConversationID: conversationID})
		if err != nil {
			return err
		}
		if runs.TotalRecords != 2 {
			return fmt.Errorf("runs by conversationId %d", runs.TotalRecords)
		}
		return nil
	})
	check("conversation transcript", func(ctx context.Context) error {
		transcript, err := client.Conversations.Transcript(ctx, conversationID, false)
		if err != nil {
			return err
		}
		if transcript.Kind != "Conversation" || transcript.ConversationID != conversationID {
			return fmt.Errorf("kind %s conversation %s", transcript.Kind, transcript.ConversationID)
		}
		if transcript.TurnCount != 2 || len(transcript.Turns) != 2 || transcript.Turns[0].Turn != 1 || transcript.Turns[1].Turn != 2 {
			return fmt.Errorf("turns %d", transcript.TurnCount)
		}
		markdown, err := client.Conversations.TranscriptMarkdown(ctx, conversationID, false)
		if err != nil {
			return err
		}
		if !strings.Contains(markdown, "First turn from the Go SDK") || !strings.Contains(markdown, "Second turn from the Go SDK") {
			return errors.New("markdown lacks a turn")
		}
		return nil
	})
	check("conversation delete", func(ctx context.Context) error {
		if err := client.Conversations.Delete(ctx, conversationID); err != nil {
			return err
		}
		if _, err := client.Conversations.Get(ctx, conversationID); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("expected HTTP 404 after delete, got %v", err)
		}
		if _, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{Input: "Turn for a deleted conversation", ConversationID: conversationID}); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("expected HTTP 404 continuing a deleted conversation, got %v", err)
		}
		return nil
	})
	check("control nodes", func(ctx context.Context) error {
		page, err := client.ControlNodes.List(ctx, nil)
		if err != nil {
			return err
		}
		if page.RespondingNodeID == "" {
			return errors.New("respondingNodeId empty")
		}
		ready, leaders := 0, 0
		for _, n := range page.Objects {
			if n.Status == garrison.ControlNodeStatusReady {
				ready++
			}
			if n.IsLeader {
				leaders++
			}
		}
		if ready < 1 || leaders != 1 {
			return fmt.Errorf("ready %d leaders %d", ready, leaders)
		}
		read, err := client.ControlNodes.Get(ctx, page.Objects[0].ID)
		if err != nil {
			return err
		}
		if read.ID != page.Objects[0].ID || read.RespondingNodeID == nil || *read.RespondingNodeID != page.RespondingNodeID {
			return fmt.Errorf("read %s responding %v", read.ID, read.RespondingNodeID)
		}
		return nil
	})
	check("approvals list and read", func(ctx context.Context) error {
		pending, err := client.Approvals.List(ctx, garrison.ApprovalFilter{Status: garrison.ApprovalStatusPending, MaxResults: 1})
		if err != nil {
			return err
		}
		for _, a := range pending.Objects {
			if a.Status != garrison.ApprovalStatusPending {
				return fmt.Errorf("approval %s has status %s in Pending list", a.ID, a.Status)
			}
		}
		if pending.TotalRecords < int64(len(pending.Objects)) {
			return fmt.Errorf("totalRecords %d", pending.TotalRecords)
		}
		scoped, err := client.Approvals.List(ctx, garrison.ApprovalFilter{DeploymentID: deploymentID})
		if err != nil {
			return err
		}
		if len(scoped.Objects) != 0 {
			return fmt.Errorf("scratch deployment has %d approvals", len(scoped.Objects))
		}
		if _, err := client.Approvals.Get(ctx, "apr_missing"+suffix); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("read missing approval: expected HTTP 404, got %v", err)
		}
		if _, err := client.Approvals.Decide(ctx, "apr_missing"+suffix, garrison.ApprovalDecideRequest{Decision: garrison.ApprovalDecisionAllow}); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("decide missing approval: expected HTTP 404, got %v", err)
		}
		return nil
	})
	check("approval rules and approval check", func(ctx context.Context) error {
		var typed garrison.Deployment
		if err := client.Deployments.Get(ctx, deploymentID, &typed); err != nil {
			return err
		}
		if typed.ApprovalsEnabled || typed.ApprovalDefaultAction != garrison.ApprovalRuleActionAllow || typed.ApprovalTimeoutSeconds != 300 || typed.ApprovalTimeoutDecision != garrison.ApprovalDecisionAllow {
			return fmt.Errorf("defaults enabled=%v default=%s timeout=%d timeoutDecision=%s", typed.ApprovalsEnabled, typed.ApprovalDefaultAction, typed.ApprovalTimeoutSeconds, typed.ApprovalTimeoutDecision)
		}
		var raw map[string]any
		if err := client.Deployments.Get(ctx, deploymentID, &raw); err != nil {
			return err
		}
		note := "Go SDK harness rule."
		raw["approvalRules"] = []garrison.DeploymentApprovalRule{
			{Action: garrison.ApprovalRuleActionAllow, Pattern: "Bash(git status:*)"},
			{Action: garrison.ApprovalRuleActionDeny, Pattern: "Bash(rm:*)", Description: &note},
		}
		raw["approvalDefaultAction"] = garrison.ApprovalRuleActionDeny
		var updated garrison.Deployment
		if err := client.Deployments.Update(ctx, deploymentID, raw, &updated); err != nil {
			return err
		}
		if len(updated.ApprovalRules) != 2 || !strings.HasPrefix(updated.ApprovalRules[0].ID, "dar_") || !strings.HasPrefix(updated.ApprovalRules[1].ID, "dar_") {
			return fmt.Errorf("rules %+v", updated.ApprovalRules)
		}
		allowed, err := client.Approvals.Check(ctx, deploymentID, garrison.ApprovalCheckRequest{ToolName: "Bash", Input: &garrison.ApprovalToolInput{Command: "git status --short"}})
		if err != nil {
			return err
		}
		if allowed.Action != garrison.ApprovalRuleActionAllow || allowed.Source != garrison.ApprovalSourceRule || allowed.RulePattern == nil || *allowed.RulePattern != "Bash(git status:*)" || allowed.ApprovalsEnabled {
			return fmt.Errorf("git status %+v", allowed)
		}
		denied, err := client.Approvals.Check(ctx, deploymentID, garrison.ApprovalCheckRequest{ToolName: "Bash", Input: &garrison.ApprovalToolInput{Command: "rm -rf build"}})
		if err != nil {
			return err
		}
		if denied.Action != garrison.ApprovalRuleActionDeny || denied.Source != garrison.ApprovalSourceRule {
			return fmt.Errorf("rm %+v", denied)
		}
		fallback, err := client.Approvals.Check(ctx, deploymentID, garrison.ApprovalCheckRequest{ToolName: "Edit", Input: &garrison.ApprovalToolInput{FilePath: "src/app.go"}})
		if err != nil {
			return err
		}
		if fallback.Action != garrison.ApprovalRuleActionDeny || fallback.Source != garrison.ApprovalSourceDefault || fallback.SuggestedRule == nil || *fallback.SuggestedRule == "" {
			return fmt.Errorf("edit %+v", fallback)
		}
		raw["approvalsEnabled"] = true
		if err := client.Deployments.Update(ctx, deploymentID, raw, nil); !garrison.IsStatus(err, http.StatusBadRequest) {
			return fmt.Errorf("enable approvals on a fake deployment: expected HTTP 400, got %v", err)
		}
		if finished == nil {
			return errors.New("no finished run")
		}
		run, err := client.Runs.Get(ctx, finished.ID)
		if err != nil {
			return err
		}
		if run.PendingApprovals != 0 || run.AwaitingApproval || run.ApprovalWaitMs != nil {
			return fmt.Errorf("run pendingApprovals %d awaitingApproval %v approvalWaitMs %v", run.PendingApprovals, run.AwaitingApproval, run.ApprovalWaitMs)
		}
		return nil
	})
	check("artifact collection and binary download", func(ctx context.Context) error {
		var store garrison.ArtifactStore
		if err := client.ArtifactStores.Create(ctx, garrison.ArtifactStore{Name: "sdk-go-artifacts-" + suffix, Kind: "Filesystem", PathPrefix: "sdk-go-" + suffix}, &store); err != nil {
			return err
		}
		defer client.ArtifactStores.Delete(ctx, store.ID)
		var deployment garrison.Deployment
		err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-artifacts-" + suffix, AgentID: agentID, HarnessProfileID: fakeID, ArtifactStoreID: store.ID, ArtifactGlobs: []string{"reports/**/*.txt"}, ArgumentOverrides: []garrison.DeploymentArgumentOverride{{Position: 0, Template: "--output-last-message"}, {Position: 1, Template: "{{run.workspaceDir}}/reports/answer.txt"}}}, &deployment)
		if err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, deployment.ID)
		run, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{DeploymentID: deployment.ID, Input: "artifact SDK payload", Wait: true, WaitSeconds: 30})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return errors.New("artifact run failed")
		}
		rows, err := client.Artifacts.List(ctx, url.Values{"runId": {run.ID}, "storeId": {store.ID}})
		if err != nil {
			return err
		}
		if len(rows.Objects) != 1 {
			return fmt.Errorf("expected one artifact, got %d", len(rows.Objects))
		}
		artifact, err := client.Artifacts.Get(ctx, rows.Objects[0].ID)
		if err != nil {
			return err
		}
		if artifact.Name != "reports/answer.txt" {
			return errors.New("artifact name")
		}
		bytes, err := client.Artifacts.Download(ctx, artifact.ID)
		if err != nil {
			return err
		}
		if !strings.Contains(string(bytes), "artifact SDK payload") {
			return errors.New("raw bytes")
		}
		link, err := client.Artifacts.DownloadURL(ctx, artifact.ID)
		if err != nil {
			return err
		}
		if link.URL == "" {
			return errors.New("download link")
		}
		if _, err := client.Artifacts.Upload(ctx, run.ID, store.ID, artifact.Name, []byte("late upload"), artifact.LeaseEpoch, artifact.RepairAttempt, "text/plain"); !garrison.IsStatus(err, http.StatusConflict) {
			return fmt.Errorf("terminal upload fence: %v", err)
		}
		if err := client.Artifacts.Delete(ctx, artifact.ID); err != nil {
			return err
		}
		rows, err = client.Artifacts.List(ctx, url.Values{"runId": {run.ID}})
		if err != nil {
			return err
		}
		if len(rows.Objects) != 0 {
			return errors.New("deleted artifact")
		}
		return nil
	})
	check("webhook signature helper", func(ctx context.Context) error {
		body := []byte(`{"a":1}`)
		now := time.Now().Unix()
		header := garrison.SignWebhook("whsec_test_secret_value", now, body)
		prefix := fmt.Sprintf("t=%d,v1=", now)
		if !strings.HasPrefix(header, prefix) || len(header) != len(prefix)+64 {
			return fmt.Errorf("header shape %s", header)
		}
		if !garrison.VerifyWebhook(header, "whsec_test_secret_value", body, 0) {
			return errors.New("verify own signature")
		}
		if !garrison.VerifyWebhook(prefix+strings.Repeat("0", 64)+",v1="+strings.TrimPrefix(header, prefix), "whsec_test_secret_value", body, 0) {
			return errors.New("verify second v1")
		}
		if garrison.VerifyWebhook(header, "whsec_other_secret_value", body, 0) {
			return errors.New("wrong secret accepted")
		}
		if garrison.VerifyWebhook(garrison.SignWebhook("whsec_test_secret_value", now-3600, body), "whsec_test_secret_value", body, 0) {
			return errors.New("stale accepted")
		}
		return nil
	})
	check("agent revisions and promotion", func(ctx context.Context) error {
		var agent garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-rev-" + suffix, Description: "Go SDK revision agent."}, &agent); err != nil {
			return err
		}
		var dev, staging garrison.Deployment
		defer func() {
			if staging.ID != "" {
				_ = client.Deployments.Delete(ctx, staging.ID)
			}
			if dev.ID != "" {
				_ = client.Deployments.Delete(ctx, dev.ID)
			}
			_ = client.Agents.Delete(ctx, agent.ID)
		}()
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-rev-" + suffix + "-dev", AgentID: agent.ID, HarnessProfileID: fakeID}, &dev); err != nil {
			return err
		}
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-rev-" + suffix + "-staging", AgentID: agent.ID, HarnessProfileID: fakeID, Environment: "staging"}, &staging); err != nil {
			return err
		}
		if staging.Environment != "staging" || staging.AgentRevisionID != nil {
			return fmt.Errorf("staging deployment fields %q", staging.Environment)
		}
		draft, err := client.Agents.SaveDraft(ctx, agent.ID, garrison.AgentRevision{Description: "Go SDK revision agent, revised."})
		if err != nil {
			return err
		}
		if draft.State != garrison.AgentRevisionStateDraft {
			return fmt.Errorf("draft state %s", draft.State)
		}
		published, err := client.Agents.PublishRevision(ctx, agent.ID, draft.ID, "Go SDK harness")
		if err != nil {
			return err
		}
		if published.State != garrison.AgentRevisionStatePublished || published.ID != draft.ID {
			return fmt.Errorf("published state %s", published.State)
		}
		revisions, err := client.Agents.ListRevisions(ctx, agent.ID, nil)
		if err != nil {
			return err
		}
		if len(revisions.Objects) == 0 || revisions.Objects[0].ID != published.ID {
			return errors.New("revision list")
		}
		promotion, err := client.Promotions.Promote(ctx, garrison.PromotionRequest{AgentID: agent.ID, SourceEnvironment: "dev"})
		if err != nil {
			return err
		}
		if promotion.TargetEnvironment != "staging" || promotion.Kind != garrison.PromotionKindPromote {
			return fmt.Errorf("promotion target %s", promotion.TargetEnvironment)
		}
		if err := client.Deployments.Get(ctx, staging.ID, &staging); err != nil {
			return err
		}
		if staging.AgentRevisionID == nil || *staging.AgentRevisionID != published.ID {
			return errors.New("staging not pinned to the published revision")
		}
		rollback, err := client.Promotions.Rollback(ctx, promotion.ID, "Go SDK harness rollback")
		if err != nil {
			return err
		}
		if rollback.Kind != garrison.PromotionKindRollback {
			return fmt.Errorf("rollback kind %s", rollback.Kind)
		}
		staging = garrison.Deployment{ID: staging.ID}
		if err := client.Deployments.Get(ctx, staging.ID, &staging); err != nil {
			return err
		}
		if staging.AgentRevisionID != nil && *staging.AgentRevisionID != "" {
			return errors.New("staging pin not restored")
		}
		envs, err := client.Environments.Get(ctx)
		if err != nil {
			return err
		}
		names := make([]string, 0, len(envs.Environments))
		for _, e := range envs.Environments {
			names = append(names, e.Name)
		}
		if strings.Join(names, ",") != "dev,staging,prod" {
			return fmt.Errorf("environments %v", names)
		}
		return nil
	})
	check("agent assets", func(ctx context.Context) error {
		asset, err := client.AgentAssets.Create(ctx, garrison.AgentAsset{Name: "sdk-go-asset-" + suffix, Kind: garrison.AgentAssetKindSkill})
		if err != nil {
			return err
		}
		var agent garrison.Agent
		defer func() {
			if agent.ID != "" {
				_ = client.Agents.Delete(ctx, agent.ID)
			}
			_ = client.AgentAssets.Delete(ctx, asset.ID)
		}()
		if asset.Kind != garrison.AgentAssetKindSkill || asset.CurrentVersion != 0 {
			return fmt.Errorf("asset kind %s version %d", asset.Kind, asset.CurrentVersion)
		}
		content := []byte("# SDK skill\n\nCreated by the Go SDK harness.\n")
		sum := sha256.Sum256(content)
		expected := hex.EncodeToString(sum[:])
		files := []garrison.AgentAssetUpload{{Path: "SKILL.md", Content: content, MediaType: "text/markdown"}}
		first, err := client.AgentAssets.UploadVersion(ctx, asset.ID, files, "Go SDK harness")
		if err != nil {
			return err
		}
		if first.Number != 1 {
			return fmt.Errorf("first version %d", first.Number)
		}
		found := false
		for _, f := range first.Files {
			if f.Path == "SKILL.md" && strings.EqualFold(f.SHA256, expected) {
				found = true
			}
		}
		if !found {
			return errors.New("uploaded file sha256 does not match")
		}
		again, err := client.AgentAssets.UploadVersion(ctx, asset.ID, files, "Go SDK harness")
		if err != nil {
			return err
		}
		if again.Number != 1 {
			return fmt.Errorf("identical upload returned version %d", again.Number)
		}
		downloaded, err := client.AgentAssets.DownloadFile(ctx, asset.ID, 1, "SKILL.md")
		if err != nil {
			return err
		}
		if !bytes.Equal(downloaded, content) {
			return errors.New("downloaded bytes differ")
		}
		versions, err := client.AgentAssets.ListVersions(ctx, asset.ID)
		if err != nil {
			return err
		}
		if len(versions) == 0 || versions[0].Number != 1 {
			return errors.New("version list")
		}
		if _, err := client.AgentAssets.GetVersion(ctx, asset.ID, 1); err != nil {
			return err
		}
		listed, err := client.AgentAssets.List(ctx, garrison.AgentAssetKindSkill, &garrison.ListOptions{Search: asset.Name})
		if err != nil {
			return err
		}
		inList := false
		for _, a := range listed.Objects {
			if a.ID == asset.ID {
				inList = true
			}
		}
		if !inList {
			return errors.New("asset not listed")
		}
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-asset-agent-" + suffix, Description: "Go SDK asset pin agent."}, &agent); err != nil {
			return err
		}
		draft, err := client.Agents.SaveDraft(ctx, agent.ID, garrison.AgentRevision{Description: "Pins an asset.", AssetPins: []garrison.AgentRevisionAssetPin{{AssetID: asset.ID}}})
		if err != nil {
			return err
		}
		published, err := client.Agents.PublishRevision(ctx, agent.ID, draft.ID, "Go SDK harness")
		if err != nil {
			return err
		}
		pinned := false
		for _, p := range published.AssetPins {
			if p.AssetID == asset.ID {
				pinned = true
			}
		}
		if !pinned {
			return fmt.Errorf("published assetPins %v", published.AssetPins)
		}
		var apiErr *garrison.Error
		if err := client.AgentAssets.Delete(ctx, asset.ID); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "AssetInUse" {
			return fmt.Errorf("deleting a pinned asset should fail with 409 AssetInUse, got %v", err)
		}
		if err := client.Agents.Delete(ctx, agent.ID); err != nil {
			return err
		}
		agent.ID = ""
		if err := client.AgentAssets.Delete(ctx, asset.ID); err != nil {
			return err
		}
		return nil
	})
	check("webhook and cron triggers", func(ctx context.Context) error {
		var webhook, cron garrison.Trigger
		defer func() {
			if webhook.ID != "" {
				_ = client.Triggers.Delete(ctx, webhook.ID)
			}
			if cron.ID != "" {
				_ = client.Triggers.Delete(ctx, cron.ID)
			}
		}()
		agent := agentID
		if err := client.Triggers.Create(ctx, garrison.Trigger{Name: "sdk-go-hook-" + suffix, Type: garrison.TriggerTypeWebhook, AgentID: &agent}, &webhook); err != nil {
			return err
		}
		if webhook.SigningSecret == nil || !strings.HasPrefix(*webhook.SigningSecret, "whsec_") || !strings.HasPrefix(webhook.ID, "trg_") {
			return errors.New("webhook create returns the signing secret")
		}
		secret := *webhook.SigningSecret
		var read garrison.Trigger
		if err := client.Triggers.Get(ctx, webhook.Name, &read); err != nil {
			return err
		}
		if read.ID != webhook.ID || read.SigningSecret != nil || read.RunAsType != "Credential" {
			return errors.New("get by name hides the secret")
		}
		deliveryID := "sdk-go-delivery-" + suffix
		fire, err := client.Triggers.DeliverWebhook(ctx, webhook.ID, secret, []byte(`{"event":"push"}`), "", deliveryID)
		if err != nil {
			return err
		}
		if fire.Outcome != garrison.TriggerFireOutcomeStarted || fire.RunID == nil || fire.Duplicate {
			return fmt.Errorf("signed delivery: %+v", fire)
		}
		repeat, err := client.Triggers.DeliverWebhook(ctx, webhook.ID, secret, []byte(`{"event":"push"}`), "", deliveryID)
		if err != nil {
			return err
		}
		if !repeat.Duplicate || repeat.ID != fire.ID {
			return errors.New("repeated delivery returns the same fire")
		}
		run, err := client.Runs.Get(ctx, *fire.RunID)
		if err != nil {
			return err
		}
		if run.TriggerID == nil || *run.TriggerID != webhook.ID || run.Kind != "Trigger" {
			return errors.New("run carries the trigger")
		}
		byTrigger, err := client.Runs.List(ctx, garrison.RunFilter{TriggerID: webhook.ID})
		if err != nil || len(byTrigger.Objects) != 1 {
			return fmt.Errorf("runs by trigger: %v", err)
		}
		_, err = client.Triggers.DeliverWebhook(ctx, webhook.ID, "whsec_wrong_secret_for_this_trigger", []byte(`{}`), "", "")
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusUnauthorized || apiErr.Code != "InvalidSignature" {
			return fmt.Errorf("bad signature: %v", err)
		}
		fires, err := client.Triggers.ListFires(ctx, webhook.ID, garrison.TriggerFireOutcomeStarted, nil)
		if err != nil || len(fires.Objects) != 1 || fires.Objects[0].ID != fire.ID {
			return fmt.Errorf("fire history: %v", err)
		}
		rotated, err := client.Triggers.RotateSecret(ctx, webhook.ID)
		if err != nil || rotated.SigningSecret == nil || *rotated.SigningSecret == secret {
			return fmt.Errorf("rotate secret: %v", err)
		}
		expression := "0 9 * * 1-5"
		if err := client.Triggers.Create(ctx, garrison.Trigger{Name: "sdk-go-cron-" + suffix, Type: garrison.TriggerTypeCron, AgentID: &agent, CronExpression: &expression, TimeZone: "America/New_York"}, &cron); err != nil {
			return err
		}
		if cron.NextFireUTC == nil || cron.SigningSecret != nil {
			return errors.New("cron next fire")
		}
		crons, err := client.Triggers.List(ctx, nil, garrison.TriggerTypeCron)
		if err != nil {
			return err
		}
		found := false
		for _, t := range crons.Objects {
			if t.ID == cron.ID {
				found = true
			}
		}
		if !found {
			return errors.New("list by type")
		}
		return nil
	})
	check("keeper mandates", func(ctx context.Context) error {
		var keeper *garrison.Mandate
		defer func() {
			if keeper != nil {
				_ = client.Mandates.DeleteForce(ctx, keeper.ID, true)
			}
		}()
		objective := "Keep the SDK scratch service healthy."
		description := "SDK keeper"
		signalNote := "Is it up?"
		first := garrison.MandateRevision{
			Objective:          objective,
			WakeMode:           garrison.WakeModeBackoff,
			MinIntervalSeconds: 60,
			MaxIntervalSeconds: 3600,
			Signals:            []garrison.MandateRevisionSignal{{Name: "uptime", Description: &signalNote, Order: 0}, {Name: "errors", Order: 1}},
		}
		created, err := client.Mandates.Create(ctx, garrison.Mandate{Name: "sdk-go-keeper-" + suffix, Description: &description, AgentID: agentID, DeploymentID: deploymentID, CurrentRevision: &first})
		if err != nil {
			return err
		}
		keeper = created
		if !strings.HasPrefix(keeper.ID, "mdt_") || keeper.Status != garrison.MandateStatusActive || keeper.CurrentRevisionNumber != 1 || keeper.CurrentRevision == nil {
			return fmt.Errorf("keeper create should be Active at revision 1: %+v", keeper)
		}
		current := keeper.CurrentRevision
		if current.State != garrison.MandateRevisionStatePublished || len(current.Signals) != 2 || current.Signals[0].Name != "uptime" || current.Signals[1].Order != 1 {
			return errors.New("signals round-trip")
		}
		read, err := client.Mandates.Get(ctx, keeper.Name)
		if err != nil || read.ID != keeper.ID {
			return fmt.Errorf("get by name: %v", err)
		}
		active, err := client.Mandates.List(ctx, nil, garrison.MandateStatusActive, agentID, deploymentID)
		if err != nil {
			return err
		}
		found := false
		for _, m := range active.Objects {
			if m.ID == keeper.ID {
				found = true
			}
		}
		if !found {
			return errors.New("list by status")
		}
		retired, err := client.Mandates.List(ctx, nil, garrison.MandateStatusRetired, agentID, "")
		if err != nil {
			return err
		}
		for _, m := range retired.Objects {
			if m.ID == keeper.ID {
				return errors.New("list by another status")
			}
		}
		newDescription := "SDK keeper, updated"
		updated, err := client.Mandates.Update(ctx, keeper.ID, garrison.Mandate{Description: &newDescription})
		if err != nil || updated.Description == nil || *updated.Description != newDescription || updated.Name != keeper.Name {
			return fmt.Errorf("update description: %v", err)
		}
		note := "second revision"
		draft, err := client.Mandates.CreateRevision(ctx, keeper.ID, garrison.MandateRevision{Objective: objective + " and fast.", ChangeNote: &note, MinIntervalSeconds: 10, MaxIntervalSeconds: 3600})
		if err != nil {
			return err
		}
		if draft.Number != 2 || draft.State != garrison.MandateRevisionStateDraft {
			return fmt.Errorf("draft revision 2: %+v", draft)
		}
		clamped := false
		for _, w := range draft.Warnings {
			if w.Field == "minIntervalSeconds" && w.Code == garrison.FieldWarningValueClamped {
				clamped = true
			}
		}
		if !clamped || draft.MinIntervalSeconds != 60 {
			return fmt.Errorf("clamp warning should raise 10 to the floor of 60: %+v", draft)
		}
		fetched, err := client.Mandates.GetRevision(ctx, keeper.ID, draft.ID)
		if err != nil || fetched.ID != draft.ID || fetched.ChangeNote == nil || *fetched.ChangeNote != note {
			return fmt.Errorf("get revision: %v", err)
		}
		revisions, err := client.Mandates.ListRevisions(ctx, keeper.ID, nil)
		if err != nil || len(revisions.Objects) != 2 {
			return fmt.Errorf("list revisions: %v", err)
		}
		published, err := client.Mandates.PublishRevision(ctx, keeper.ID, draft.ID)
		if err != nil || published.CurrentRevisionNumber != 2 || published.CurrentRevisionID == nil || *published.CurrentRevisionID != draft.ID {
			return fmt.Errorf("publish makes revision 2 current: %v", err)
		}
		paused, err := client.Mandates.Pause(ctx, keeper.ID)
		if err != nil || paused.Status != garrison.MandateStatusPaused {
			return fmt.Errorf("pause: %v", err)
		}
		resumed, err := client.Mandates.Resume(ctx, keeper.ID)
		if err != nil || resumed.Status != garrison.MandateStatusActive {
			return fmt.Errorf("resume: %v", err)
		}
		woken, err := client.Mandates.Wake(ctx, keeper.ID)
		if err != nil || woken.Status != garrison.MandateStatusActive {
			return fmt.Errorf("wake: %v", err)
		}
		var tick *garrison.MandateTick
		deadline := time.Now().Add(30 * time.Second)
		for tick == nil && time.Now().Before(deadline) {
			ticks, err := client.Mandates.ListTicks(ctx, keeper.ID, "", nil)
			if err != nil {
				return err
			}
			for i := range ticks.Objects {
				if ticks.Objects[i].RunID != nil {
					tick = &ticks.Objects[i]
					break
				}
			}
			if tick == nil {
				time.Sleep(time.Second)
			}
		}
		if tick == nil {
			return errors.New("a tick with a run should appear within 30 seconds")
		}
		readTick, err := client.Mandates.GetTick(ctx, tick.ID)
		if err != nil || readTick.ID != tick.ID || readTick.MandateID != keeper.ID || readTick.RunID == nil || *readTick.RunID != *tick.RunID || readTick.RevisionNumber < 1 {
			return fmt.Errorf("get tick: %v", err)
		}
		runs, err := client.Runs.List(ctx, garrison.RunFilter{MandateID: keeper.ID})
		if err != nil {
			return err
		}
		var keeperRun *garrison.Run
		for i := range runs.Objects {
			if runs.Objects[i].ID == *tick.RunID {
				keeperRun = &runs.Objects[i]
			}
		}
		if keeperRun == nil {
			return errors.New("runs by mandate should include the tick run")
		}
		if keeperRun.Kind != garrison.RunKindKeeper || keeperRun.MandateID == nil || *keeperRun.MandateID != keeper.ID || keeperRun.MandateTickID == nil || *keeperRun.MandateTickID != tick.ID {
			return errors.New("run carries the mandate and tick")
		}
		return nil
	})
	check("escalations", func(ctx context.Context) error {
		// Only runs raise escalations (garrison_escalate over MCP), so this checks the list filters, the 404s for an unknown
		// escalation, and the escalation fields on keeper revisions and notification endpoints.
		open, err := client.Escalations.List(ctx, garrison.EscalationFilter{Status: garrison.EscalationStatusOpen, Severity: garrison.EscalationSeverityUrgent, TargetKind: garrison.EscalationTargetUser, MaxResults: 10})
		if err != nil {
			return err
		}
		for _, e := range open.Objects {
			if e.Status != garrison.EscalationStatusOpen || e.Severity != garrison.EscalationSeverityUrgent {
				return fmt.Errorf("list by status and severity returned %s %s", e.Status, e.Severity)
			}
		}
		yes := "yes"
		reason := "no longer needed"
		for _, call := range []func() error{
			func() error { _, err := client.Escalations.Get(ctx, "esc_sdk_missing"); return err },
			func() error {
				_, err := client.Escalations.Answer(ctx, "esc_sdk_missing", garrison.EscalationAnswerRequest{Text: &yes})
				return err
			},
			func() error {
				_, err := client.Escalations.Cancel(ctx, "esc_sdk_missing", garrison.EscalationCancelRequest{Reason: &reason})
				return err
			},
		} {
			var apiErr *garrison.Error
			if err := call(); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
				return fmt.Errorf("unknown escalation answers 404: %v", err)
			}
		}
		kind := garrison.EscalationTargetRole
		target := "TenantAdmin"
		first := garrison.MandateRevision{Objective: "Ask before restarting the SDK scratch service.", EscalationTargetKind: &kind, EscalationTargetID: &target, MinIntervalSeconds: 3600}
		keeper, err := client.Mandates.Create(ctx, garrison.Mandate{Name: "sdk-go-escalating-" + suffix, AgentID: agentID, DeploymentID: deploymentID, CurrentRevision: &first})
		if err != nil {
			return err
		}
		defer func() { _ = client.Mandates.DeleteForce(ctx, keeper.ID, true) }()
		rev := keeper.CurrentRevision
		if rev == nil || rev.EscalationTargetKind == nil || *rev.EscalationTargetKind != garrison.EscalationTargetRole || rev.EscalationTargetID == nil || *rev.EscalationTargetID != target {
			return errors.New("keeper default escalation target did not round-trip")
		}
		userKind := garrison.EscalationTargetUser
		_, err = client.Mandates.CreateRevision(ctx, keeper.ID, garrison.MandateRevision{Objective: "x", EscalationTargetKind: &userKind})
		var refused *garrison.Error
		if !errors.As(err, &refused) || refused.StatusCode != http.StatusBadRequest {
			return fmt.Errorf("a User target without an identifier is refused: %v", err)
		}
		urgent := garrison.EscalationSeverityUrgent
		var endpoint garrison.NotificationEndpoint
		if err := client.NotificationEndpoints.Create(ctx, garrison.NotificationEndpoint{Name: "sdk-go-escalations-" + suffix, URL: "https://example.invalid/escalations", Events: []string{garrison.NotificationEventEscalationRaised, garrison.NotificationEventEscalationExpired}, EscalationMinimumSeverity: &urgent}, &endpoint); err != nil {
			return err
		}
		defer func() { _ = client.NotificationEndpoints.Delete(ctx, endpoint.ID) }()
		var read garrison.NotificationEndpoint
		if err := client.NotificationEndpoints.Get(ctx, endpoint.ID, &read); err != nil {
			return err
		}
		if read.EscalationMinimumSeverity == nil || *read.EscalationMinimumSeverity != urgent || len(read.Events) != 2 {
			return errors.New("endpoint escalation events and minimum severity did not round-trip")
		}
		return nil
	})

	check("memory", func(ctx context.Context) error {
		// Agents write memory through MCP tools; the client browses, reads, and deletes. A fresh server holds none.
		if _, err := client.Memory.ListScopes(ctx); err != nil {
			return err
		}
		page, err := client.Memory.List(ctx, garrison.MemoryEntryFilter{ScopeKind: garrison.MemoryScopeAgent, ScopeID: agentID, Search: "sdk", MaxResults: 10})
		if err != nil {
			return err
		}
		if page.Objects == nil && page.TotalRecords != 0 {
			return errors.New("list memory entries with filters")
		}
		var apiErr *garrison.Error
		if _, err := client.Memory.Get(ctx, "mem_sdk_missing"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("an unknown memory entry is not found: %v", err)
		}
		if err := client.Memory.Delete(ctx, "mem_sdk_missing", 1); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("deleting an unknown memory entry is not found: %v", err)
		}
		return nil
	})

	check("reports", func(ctx context.Context) error {
		// People file reports with an idempotency key; agents file through garrison_file_report.
		unit := "count"
		request := garrison.ReportFileRequest{Agent: agentID, Title: "SDK status", Kind: garrison.ReportKindStatus, Health: garrison.ReportHealthHealthy, IdempotencyKey: fmt.Sprintf("sdk-%d", time.Now().UnixNano()), Metrics: []garrison.ReportMetric{{Name: "sdk_checks", Value: 3, Unit: &unit}}}
		filed, err := client.Reports.File(ctx, request)
		if err != nil {
			return err
		}
		again, err := client.Reports.File(ctx, request)
		if err != nil {
			return err
		}
		if !strings.HasPrefix(filed.ID, "rpt_") || again.ID != filed.ID || filed.AuthorAgentID == nil || *filed.AuthorAgentID != agentID {
			return errors.New("file a report once per idempotency key")
		}
		page, err := client.Reports.List(ctx, garrison.ReportFilter{Author: agentID, Health: garrison.ReportHealthHealthy, MaxResults: 10})
		if err != nil {
			return err
		}
		found := false
		for _, r := range page.Objects {
			found = found || r.ID == filed.ID
		}
		if !found {
			return errors.New("list reports by author and health")
		}
		read, err := client.Reports.Get(ctx, filed.ID)
		if err != nil {
			return err
		}
		if len(read.Metrics) != 1 || read.Metrics[0].Name != "sdk_checks" {
			return errors.New("read a report with its metrics")
		}
		series, err := client.Reports.MetricSeries(ctx, garrison.ReportMetricFilter{Author: agentID, Name: "sdk_checks"})
		if err != nil {
			return err
		}
		found = false
		for _, p := range series {
			found = found || (p.ReportID == filed.ID && p.Value == 3)
		}
		if !found {
			return errors.New("metric series")
		}
		var apiErr *garrison.Error
		if _, err := client.Reports.Get(ctx, "rpt_sdk_missing"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("an unknown report is not found: %v", err)
		}
		return nil
	})

	check("messages", func(ctx context.Context) error {
		// People write to any agent with an idempotency key; agents use the garrison_*_message MCP tools.
		request := garrison.AgentMessageSendRequest{Recipient: agentID, Subject: "SDK check", Body: "Hello from the SDK.", IdempotencyKey: fmt.Sprintf("sdk-%d", time.Now().UnixNano())}
		sent, err := client.Messages.Send(ctx, request)
		if err != nil {
			return err
		}
		again, err := client.Messages.Send(ctx, request)
		if err != nil {
			return err
		}
		if !strings.HasPrefix(sent.ID, "amg_") || again.ID != sent.ID || sent.RecipientAgentID != agentID || sent.Status != garrison.MessageStatusQueued {
			return errors.New("send a message once per idempotency key")
		}
		page, err := client.Messages.List(ctx, garrison.AgentMessageFilter{Recipient: agentID, Status: garrison.MessageStatusQueued, MaxResults: 10})
		if err != nil {
			return err
		}
		found := false
		for _, m := range page.Objects {
			found = found || m.ID == sent.ID
		}
		if !found {
			return errors.New("list messages by recipient and status")
		}
		read, err := client.Messages.Get(ctx, sent.ID)
		if err != nil {
			return err
		}
		if read.Subject != "SDK check" || read.ThreadID != sent.ID {
			return errors.New("read a message")
		}
		thread, err := client.Messages.Thread(ctx, sent.ThreadID)
		if err != nil {
			return err
		}
		if len(thread) < 1 || thread[0].ID != sent.ID {
			return errors.New("read a thread")
		}
		var apiErr *garrison.Error
		if _, err := client.Messages.Get(ctx, "amg_sdk_missing"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("an unknown message is not found: %v", err)
		}
		return nil
	})

	check("freezes", func(ctx context.Context) error {
		// Freeze a scratch keeper, see it Frozen, lift it, see it Active; read and restore the kill switch.
		before, err := client.Freezes.GetKillSwitch(ctx)
		if err != nil {
			return err
		}
		defer func() {
			if before.Enabled {
				_, _ = client.Freezes.SetKillSwitch(ctx, garrison.KillSwitchRequest{Enabled: true, Reason: before.Reason})
			}
		}()
		first := garrison.MandateRevision{Objective: "Watch the SDK scratch queue.", MinIntervalSeconds: 3600}
		keeper, err := client.Mandates.Create(ctx, garrison.Mandate{Name: "sdk-go-frozen-" + suffix, AgentID: agentID, DeploymentID: deploymentID, CurrentRevision: &first})
		if err != nil {
			return err
		}
		defer func() { _ = client.Mandates.DeleteForce(ctx, keeper.ID, true) }()
		why := "SDK harness"
		freeze, err := client.Freezes.Apply(ctx, garrison.FreezeRequest{TargetKind: garrison.FreezeTargetMandate, TargetID: keeper.Name, Reason: &why})
		if err != nil {
			return err
		}
		if !strings.HasPrefix(freeze.ID, "mfz_") || !freeze.Active || freeze.TargetID != keeper.ID {
			return fmt.Errorf("freeze by name did not store the mandate identifier: %+v", freeze)
		}
		frozen, err := client.Mandates.Get(ctx, keeper.ID)
		if err != nil {
			return err
		}
		if frozen.Status != garrison.MandateStatusFrozen {
			return fmt.Errorf("a frozen keeper shows %s", frozen.Status)
		}
		active := true
		page, err := client.Freezes.List(ctx, garrison.FreezeFilter{TargetKind: garrison.FreezeTargetMandate, TargetID: keeper.ID, Active: &active})
		if err != nil {
			return err
		}
		if len(page.Objects) != 1 || page.Objects[0].ID != freeze.ID {
			return errors.New("list active freezes by target")
		}
		done := "done"
		lifted, err := client.Freezes.Lift(ctx, freeze.ID, garrison.FreezeLiftRequest{Reason: &done})
		if err != nil {
			return err
		}
		if lifted.Active || lifted.LiftReason == nil || *lifted.LiftReason != done || lifted.LiftedUTC == nil {
			return errors.New("lift did not record the reason")
		}
		resumed, err := client.Mandates.Get(ctx, keeper.ID)
		if err != nil {
			return err
		}
		if resumed.Status != garrison.MandateStatusActive {
			return fmt.Errorf("a lifted keeper shows %s", resumed.Status)
		}
		on, err := client.Freezes.SetKillSwitch(ctx, garrison.KillSwitchRequest{Enabled: true, Reason: &why})
		if err != nil {
			return err
		}
		if !on.Enabled || on.FreezeID == nil {
			return errors.New("kill switch did not turn on")
		}
		off, err := client.Freezes.SetKillSwitch(ctx, garrison.KillSwitchRequest{Enabled: false})
		if err != nil {
			return err
		}
		if off.Enabled || off.FreezeID != nil {
			return errors.New("kill switch did not turn off")
		}
		return nil
	})

	check("organizations", func(ctx context.Context) error {
		// Unit edits change the working tree; publishing a revision makes it live.
		str := func(v string) *string { return &v }
		var member garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-" + suffix + "-org-member", Description: "Go SDK harness org unit lead."}, &member); err != nil {
			return err
		}
		defer client.Agents.Delete(ctx, member.ID)
		org, err := client.Organizations.Create(ctx, garrison.Organization{Name: "sdk-go-org-" + suffix, Mission: str("Exercise the Go SDK.")})
		if err != nil {
			return err
		}
		deleted := false
		defer func() {
			if !deleted {
				_ = client.Organizations.Delete(ctx, org.ID)
			}
		}()
		if !strings.HasPrefix(org.ID, "org_") || org.Status != garrison.OrganizationStatusDraft {
			return errors.New("create an organization")
		}
		root, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "board", LeadAgentID: str(agentID), LeadTitle: str("CEO")})
		if err != nil {
			return err
		}
		if !strings.HasPrefix(root.ID, "oun_") || root.ParentUnitID != nil || root.LeadAgentID == nil || *root.LeadAgentID != agentID {
			return errors.New("add the root unit")
		}
		child, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "engineering", ParentUnitID: str(root.ID), LeadAgentID: str(member.Name), LeadTitle: str("Head of engineering"),
			Budgets: []garrison.OrgUnitBudget{{Period: garrison.BudgetPeriodDay, AmountUSD: 5}}})
		if err != nil {
			return err
		}
		if child.ParentUnitID == nil || *child.ParentUnitID != root.ID || child.LeadAgentID == nil || *child.LeadAgentID != member.ID || len(child.Budgets) != 1 {
			return errors.New("add a child unit with a budget")
		}
		read, err := client.Organizations.Get(ctx, org.Name)
		if err != nil {
			return err
		}
		if read.RootUnitID == nil || *read.RootUnitID != root.ID || len(read.Units) != 2 {
			return errors.New("read an organization with its units")
		}
		units, err := client.Organizations.ListUnits(ctx, org.ID)
		if err != nil || len(units) != 2 {
			return fmt.Errorf("list units: %v", err)
		}
		byName, err := client.Organizations.GetUnit(ctx, org.ID, "engineering")
		if err != nil || byName.ID != child.ID {
			return fmt.Errorf("read a unit by name: %v", err)
		}
		working, err := client.Organizations.Chart(ctx, org.ID)
		if err != nil {
			return err
		}
		if working.Source != garrison.OrgChartSourceWorking || len(working.Units) != 2 {
			return fmt.Errorf("chart of the working tree: %s", working.Source)
		}

		first, err := client.Organizations.CreateRevision(ctx, org.ID, "First")
		if err != nil {
			return err
		}
		if first.State != garrison.OrgRevisionStateDraft || first.Number != 1 {
			return errors.New("draft a revision")
		}
		published, err := client.Organizations.Publish(ctx, org.ID, first.ID)
		if err != nil {
			return err
		}
		if published.State != garrison.OrgRevisionStatePublished {
			return errors.New("publish a revision")
		}
		live, err := client.Organizations.Chart(ctx, org.ID)
		if err != nil {
			return err
		}
		found := false
		for _, u := range live.Units {
			found = found || (u.ID == child.ID && u.ParentUnitID != nil && *u.ParentUnitID == root.ID && u.Lead != nil && u.Lead.AgentID == member.ID)
		}
		if live.Source != garrison.OrgChartSourceLive || live.RevisionID == nil || *live.RevisionID != first.ID || !found {
			return errors.New("chart of the live revision")
		}

		child.Description = str("Builds things.")
		if _, err := client.Organizations.UpdateUnit(ctx, org.ID, child.ID, *child); err != nil {
			return err
		}
		second, err := client.Organizations.CreateRevision(ctx, org.ID, "Second")
		if err != nil {
			return err
		}
		if _, err := client.Organizations.Publish(ctx, org.ID, second.ID); err != nil {
			return err
		}
		rolledBack, err := client.Organizations.Rollback(ctx, org.ID, garrison.OrgRollbackRequest{Note: "Back to the first"})
		if err != nil {
			return err
		}
		if rolledBack.RollbackOfRevisionID == nil || *rolledBack.RollbackOfRevisionID != first.ID || rolledBack.State != garrison.OrgRevisionStatePublished {
			return errors.New("roll back to the first revision")
		}
		revisions, err := client.Organizations.ListRevisions(ctx, org.ID)
		if err != nil {
			return err
		}
		if len(revisions) != 3 || revisions[0].ID != rolledBack.ID {
			return errors.New("list revisions newest first")
		}
		snapshot, err := client.Organizations.GetRevision(ctx, org.ID, first.ID)
		if err != nil || len(snapshot.Units) != 2 {
			return fmt.Errorf("read a revision with its snapshot: %v", err)
		}

		spend, err := client.Organizations.Spend(ctx, org.ID)
		if err != nil {
			return err
		}
		found = false
		for _, e := range spend {
			found = found || (e.UnitID == child.ID && e.Period == garrison.BudgetPeriodDay && e.AmountUSD != nil && *e.AmountUSD == 5 && !e.Exhausted)
		}
		if !found {
			return errors.New("spend against the unit budget")
		}

		var apiErr *garrison.Error
		if _, err := client.Organizations.Get(ctx, "org_sdk_missing"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("an unknown organization is not found: %v", err)
		}
		if err := client.Organizations.Delete(ctx, org.ID); err != nil {
			return err
		}
		deleted = true
		return nil
	})

	check("organization validate", func(ctx context.Context) error {
		// A dry run of publishing: an empty tree has no root (an Error), and a root with an active lead is valid.
		str := func(v string) *string { return &v }
		org, err := client.Organizations.Create(ctx, garrison.Organization{Name: "sdk-go-validate-" + suffix, Mission: str("Validate with the Go SDK.")})
		if err != nil {
			return err
		}
		defer func() { _ = client.Organizations.Delete(ctx, org.ID) }()
		empty, err := client.Organizations.ValidateOrganization(ctx, org.ID)
		if err != nil {
			return err
		}
		oneRoot := false
		for _, p := range empty.Problems {
			if p.Code == garrison.OrganizationProblemNoRootUnit && p.Severity == garrison.OrganizationValidationError && p.Message != "" {
				oneRoot = true
			}
		}
		if empty.Valid || !oneRoot {
			return fmt.Errorf("an empty tree reports NoRootUnit: %+v", empty)
		}
		root, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "board", LeadAgentID: str(agentID), LeadTitle: str("CEO")})
		if err != nil {
			return err
		}
		if _, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "unled", ParentUnitID: str(root.ID)}); err != nil {
			return err
		}
		filled, err := client.Organizations.ValidateOrganization(ctx, org.Name)
		if err != nil {
			return err
		}
		unled := false
		for _, p := range filled.Problems {
			if p.Severity == garrison.OrganizationValidationError {
				return fmt.Errorf("a rooted tree has an error: %+v", p)
			}
			if p.Code == garrison.OrganizationProblemUnitWithoutLead && p.Severity == garrison.OrganizationValidationWarning && p.UnitID != nil {
				unled = true
			}
		}
		if !filled.Valid || !unled {
			return fmt.Errorf("valid %v, unit without a lead reported %v", filled.Valid, unled)
		}
		var apiErr *garrison.Error
		if _, err := client.Organizations.ValidateOrganization(ctx, "org_sdk_missing"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
			return fmt.Errorf("validating an unknown organization is not found: %v", err)
		}
		return nil
	})

	check("change rules", func(ctx context.Context) error {
		// A rule pre-authorizes classes of executive change below a unit; proposals list an organization's executive drafts.
		str := func(v string) *string { return &v }
		num := func(v float64) *float64 { return &v }
		org, err := client.Organizations.Create(ctx, garrison.Organization{Name: "sdk-go-rules-" + suffix, Mission: str("Exercise Go SDK change rules.")})
		if err != nil {
			return err
		}
		defer client.Organizations.Delete(ctx, org.ID)
		root, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "board", LeadAgentID: str(agentID), LeadTitle: str("CEO")})
		if err != nil {
			return err
		}
		first, err := client.Organizations.CreateRevision(ctx, org.ID, "First")
		if err != nil {
			return err
		}
		if _, err := client.Organizations.Publish(ctx, org.ID, first.ID); err != nil {
			return err
		}

		rule, err := client.ChangeRules.Create(ctx, garrison.ChangeRule{OrganizationID: org.Name, UnitID: "board", Name: "retune-and-wake", Active: true,
			Description: str("Prompt and wake tuning below the board."),
			Classes:     []garrison.ChangeRuleClass{{Class: garrison.ChangeClassPromptRetune}, {Class: garrison.ChangeClassWakeTuning}},
			Limits:      []garrison.ChangeRuleLimit{{Class: garrison.ChangeClassWakeTuning, Name: "minIntervalSeconds", Minimum: num(300)}}})
		if err != nil {
			return err
		}
		deleted := false
		defer func() {
			if !deleted {
				_ = client.ChangeRules.Delete(ctx, rule.ID)
			}
		}()
		if !strings.HasPrefix(rule.ID, "cru_") || rule.OrganizationID != org.ID || rule.UnitID != root.ID || rule.UnitName == nil || *rule.UnitName != "board" || !rule.Active || len(rule.Classes) != 2 || len(rule.Limits) != 1 {
			return fmt.Errorf("create a change rule: %+v", rule)
		}
		read, err := client.ChangeRules.Get(ctx, rule.ID)
		if err != nil {
			return err
		}
		if read.Name != "retune-and-wake" || read.OrganizationName == nil || *read.OrganizationName != org.Name || read.Limits[0].Minimum == nil || *read.Limits[0].Minimum != 300 {
			return fmt.Errorf("read a change rule: %+v", read)
		}
		listed, err := client.ChangeRules.List(ctx, garrison.ChangeRuleFilter{Organization: org.ID, ActiveOnly: true})
		if err != nil {
			return err
		}
		if len(listed.Objects) != 1 || listed.Objects[0].ID != rule.ID {
			return errors.New("list change rules by organization")
		}

		read.Active = false
		read.Limits = []garrison.ChangeRuleLimit{}
		read.Classes = []garrison.ChangeRuleClass{{Class: garrison.ChangeClassPromptRetune}}
		updated, err := client.ChangeRules.Update(ctx, rule.ID, *read)
		if err != nil {
			return err
		}
		if updated.Active || len(updated.Classes) != 1 || len(updated.Limits) != 0 {
			return fmt.Errorf("update a change rule: %+v", updated)
		}

		var apiErr *garrison.Error
		_, err = client.ChangeRules.Create(ctx, garrison.ChangeRule{OrganizationID: org.ID, UnitID: root.ID, Name: "bad", Active: true,
			Classes: []garrison.ChangeRuleClass{{Class: garrison.ChangeClassDeploymentWeight}},
			Limits:  []garrison.ChangeRuleLimit{{Class: garrison.ChangeClassDeploymentWeight, Name: "speed", Maximum: num(1)}}})
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["limits[0].name"] != "UnknownLimit" {
			return fmt.Errorf("an unknown limit is refused: %v", err)
		}

		proposals, err := client.Organizations.ListProposals(ctx, org.ID, garrison.OrgProposalFilter{})
		if err != nil {
			return err
		}
		if len(proposals.Objects) != 0 {
			return errors.New("no proposals yet")
		}
		if _, err := client.Organizations.GetProposal(ctx, org.ID, "sdr_sdk_missing"); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("an unknown proposal is not found: %v", err)
		}

		if err := client.ChangeRules.Delete(ctx, rule.ID); err != nil {
			return err
		}
		deleted = true
		if _, err := client.ChangeRules.Get(ctx, rule.ID); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("a deleted change rule is not found: %v", err)
		}
		return nil
	})

	check("board", func(ctx context.Context) error {
		// The board reads the organization in one call, directs the CEO through its mandate, and talks to it.
		str := func(v string) *string { return &v }
		hours := 24
		first := garrison.MandateRevision{Objective: "Run the SDK organization.", MinIntervalSeconds: 3600, BriefIntervalHours: &hours}
		mandate, err := client.Mandates.Create(ctx, garrison.Mandate{Name: "sdk-go-ceo-" + suffix, AgentID: agentID, DeploymentID: deploymentID, CurrentRevision: &first})
		if err != nil {
			return err
		}
		defer func() { _ = client.Mandates.DeleteForce(ctx, mandate.ID, true) }()
		if mandate.CurrentRevision == nil || mandate.CurrentRevision.BriefIntervalHours == nil || *mandate.CurrentRevision.BriefIntervalHours != 24 {
			return fmt.Errorf("briefIntervalHours round-trips: %+v", mandate.CurrentRevision)
		}
		org, err := client.Organizations.Create(ctx, garrison.Organization{Name: "sdk-go-board-" + suffix, Mission: str("Exercise the Go SDK board.")})
		if err != nil {
			return err
		}
		defer client.Organizations.Delete(ctx, org.ID)
		if _, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "board", LeadAgentID: str(agentID), LeadMandateID: str(mandate.ID), LeadTitle: str("CEO")}); err != nil {
			return err
		}
		revision, err := client.Organizations.CreateRevision(ctx, org.ID, "First")
		if err != nil {
			return err
		}
		if _, err := client.Organizations.Publish(ctx, org.ID, revision.ID); err != nil {
			return err
		}

		board, err := client.Board.Get(ctx, org.ID, 10)
		if err != nil {
			return err
		}
		if board.OrganizationID != org.ID || len(board.UnitHealth) != 1 || board.Escalations == nil || board.Proposals == nil || board.Freezes == nil {
			return fmt.Errorf("read the board: %+v", board)
		}
		if board.Ceo == nil || board.Ceo.AgentID != agentID || board.Ceo.MandateID == nil || *board.Ceo.MandateID != mandate.ID {
			return fmt.Errorf("the board names the CEO: %+v", board.Ceo)
		}

		directed, err := client.Board.Direct(ctx, org.Name, garrison.BoardDirectionRequest{Direction: "Focus on reliability this week.", ChangeNote: str("SDK harness direction")})
		if err != nil {
			return err
		}
		if directed.MandateID != mandate.ID || directed.Direction == nil || *directed.Direction != "Focus on reliability this week." || directed.Source != garrison.MandateRevisionSourceBoard || directed.State != garrison.MandateRevisionStatePublished {
			return fmt.Errorf("give the CEO direction: %+v", directed)
		}
		if _, err := client.Board.Direct(ctx, org.ID, garrison.BoardDirectionRequest{Direction: ""}); !garrison.IsStatus(err, http.StatusBadRequest) {
			return fmt.Errorf("an empty direction is refused: %v", err)
		}

		run, err := client.Board.SendMessage(ctx, org.ID, garrison.BoardMessageRequest{Input: "What is the state of the organization?"})
		switch {
		case garrison.IsStatus(err, http.StatusConflict):
			fmt.Printf("      (board message skipped: %v)\n", err)
		case err != nil:
			return err
		case !strings.HasPrefix(run.ID, "run_") || run.ConversationID == nil:
			return fmt.Errorf("message the CEO: %+v", run)
		}

		conversations, err := client.Board.ListConversations(ctx, org.ID)
		if err != nil {
			return err
		}
		for _, c := range conversations.Objects {
			if c.OrganizationID == nil || *c.OrganizationID != org.ID {
				return fmt.Errorf("list board conversations: %+v", c)
			}
		}
		if _, err := client.Board.Get(ctx, "org_sdk_missing", 0); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("an unknown organization has no board: %v", err)
		}
		return nil
	})

	check("performance and org brakes", func(ctx context.Context) error {
		// Performance reads, a cascade cancel, a rollback with the ticks option, a scheduled check, and the freeze margin.
		// The organization may have no runs, so only shapes are asserted.
		str := func(v string) *string { return &v }
		num := func(v int) *int { return &v }
		org, err := client.Organizations.Create(ctx, garrison.Organization{Name: "sdk-go-perf-" + suffix, Mission: str("Exercise Go SDK performance."), BudgetFreezeMarginPercent: num(15)})
		if err != nil {
			return err
		}
		defer client.Organizations.Delete(ctx, org.ID)
		if org.BudgetFreezeMarginPercent == nil || *org.BudgetFreezeMarginPercent != 15 {
			return fmt.Errorf("budgetFreezeMarginPercent round-trips on create: %+v", org)
		}
		grants := []string{"sdk-go-missing-secret"}
		granted, err := client.Organizations.Update(ctx, org.ID, garrison.Organization{Name: org.Name, Mission: org.Mission, BudgetFreezeMarginPercent: num(15), CredentialGrants: &grants})
		if err != nil {
			return err
		}
		warned := false
		for _, w := range granted.Warnings {
			if w.Code == "SecretNotFound" {
				warned = true
			}
		}
		if granted.CredentialGrants == nil || len(*granted.CredentialGrants) != 1 || (*granted.CredentialGrants)[0] != "sdk-go-missing-secret" || !warned {
			return fmt.Errorf("credential grants round-trip and warn about a missing secret: %+v", granted)
		}
		root, err := client.Organizations.CreateUnit(ctx, org.ID, garrison.OrgUnit{Name: "board", LeadAgentID: str(agentID), LeadTitle: str("CEO")})
		if err != nil {
			return err
		}
		first, err := client.Organizations.CreateRevision(ctx, org.ID, "First")
		if err != nil {
			return err
		}
		if _, err := client.Organizations.Publish(ctx, org.ID, first.ID); err != nil {
			return err
		}

		perf, err := client.Performance.Get(ctx, org.ID, garrison.PerformanceQuery{})
		if err != nil {
			return err
		}
		foundRoot := false
		for _, u := range perf.Units {
			if u.UnitID == root.ID {
				foundRoot = true
			}
		}
		if perf.OrganizationID != org.ID || perf.FromUTC == "" || perf.ToUTC == "" || !foundRoot {
			return fmt.Errorf("read performance over the default window: %+v", perf)
		}
		for _, a := range perf.Agents {
			if a.Metrics.Runs < 0 || len(a.Metrics.SampleRunIDs) > 5 {
				return fmt.Errorf("agent metrics shape: %+v", a)
			}
		}
		end := time.Now().UTC()
		windowed, err := client.Performance.Get(ctx, org.Name, garrison.PerformanceQuery{FromUTC: end.Add(-24 * time.Hour), ToUTC: end, UnitID: root.ID})
		if err != nil {
			return err
		}
		if len(windowed.Units) < 1 || windowed.Units[0].UnitID != root.ID {
			return fmt.Errorf("read performance over an explicit window and unit: %+v", windowed)
		}
		if _, err := client.Performance.Get(ctx, org.ID, garrison.PerformanceQuery{FromUTC: end.Add(-91 * 24 * time.Hour), ToUTC: end}); !garrison.IsStatus(err, http.StatusBadRequest) {
			return fmt.Errorf("a span over 90 days is refused: %v", err)
		}

		result, err := client.Organizations.CancelAll(ctx, org.ID, root.ID, garrison.CascadeCancelRequest{Reason: str("SDK harness cascade cancel")})
		if err != nil {
			return err
		}
		if result.UnitID != root.ID || result.RunsCancelled < 0 || result.TicksCancelled < 0 || result.EscalationsWithdrawn < 0 || result.MessagesExpired < 0 || len(result.RunIDs) != result.RunsCancelled {
			return fmt.Errorf("cancel everything in a unit: %+v", result)
		}
		if _, err := client.Organizations.CancelAll(ctx, org.ID, "oun_sdk_missing", garrison.CascadeCancelRequest{}); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("cascade cancel of an unknown unit is 404: %v", err)
		}

		second, err := client.Organizations.CreateRevision(ctx, org.ID, "Second")
		if err != nil {
			return err
		}
		if _, err := client.Organizations.Publish(ctx, org.ID, second.ID); err != nil {
			return err
		}
		rolled, err := client.Organizations.Rollback(ctx, org.ID, garrison.OrgRollbackRequest{Note: "Cancel ticks and go back", ActiveTicks: garrison.RollbackActiveTicksCancel})
		if err != nil {
			return err
		}
		if rolled.RollbackOfRevisionID == nil || *rolled.RollbackOfRevisionID != first.ID || rolled.State != garrison.OrgRevisionStatePublished {
			return fmt.Errorf("roll back with activeTicks Cancel: %+v", rolled)
		}

		current, err := client.Organizations.Get(ctx, org.ID)
		if err != nil {
			return err
		}
		current.BudgetFreezeMarginPercent = num(0)
		updated, err := client.Organizations.Update(ctx, org.ID, *current)
		if err != nil {
			return err
		}
		if updated.BudgetFreezeMarginPercent == nil || *updated.BudgetFreezeMarginPercent != 0 {
			return fmt.Errorf("update the freeze margin: %+v", updated)
		}
		current.BudgetFreezeMarginPercent = num(101)
		if _, err := client.Organizations.Update(ctx, org.ID, *current); !garrison.IsStatus(err, http.StatusBadRequest) {
			return fmt.Errorf("a margin over 100 is refused: %v", err)
		}

		set, err := client.EvalSets.Create(ctx, garrison.EvalSetRequest{Name: str("sdk-go-check-" + suffix), Cases: []garrison.EvalCase{
			{Name: str("first"), InputText: "check alpha", Checks: []garrison.EvalCaseCheck{{Scorer: garrison.EvalScorerContains, Argument: str("alpha")}}},
		}})
		if err != nil {
			return err
		}
		defer func() { _ = client.EvalSets.Delete(ctx, set.ID) }()
		if _, err := client.EvalSets.Approve(ctx, set.ID); err != nil {
			return err
		}
		inactive := false
		var trigger garrison.Trigger
		err = client.Triggers.Create(ctx, garrison.Trigger{Name: "sdk-go-check-" + suffix, Type: garrison.TriggerTypeCron, TargetType: garrison.TriggerTargetEvalSet, EvalSetID: str(set.ID),
			DeploymentID: str(deploymentID), EvalRecentInputCount: num(5), CronExpression: str("0 6 * * *"), Active: &inactive}, &trigger)
		switch {
		case garrison.IsStatus(err, http.StatusBadRequest):
			// A scheduled check runs as a user; the harness signs in with an access key, so its run-as principal is a credential.
			fmt.Printf("      (scheduled check refused for a credential caller: %v)\n", err)
		case err != nil:
			return err
		default:
			defer func() { _ = client.Triggers.Delete(ctx, trigger.ID) }()
			if trigger.TargetType != garrison.TriggerTargetEvalSet || trigger.EvalSetID == nil || *trigger.EvalSetID != set.ID || trigger.EvalRecentInputCount == nil || *trigger.EvalRecentInputCount != 5 {
				return fmt.Errorf("create a scheduled check: %+v", trigger)
			}
		}
		var bad garrison.Trigger
		if err := client.Triggers.Create(ctx, garrison.Trigger{Name: "sdk-go-check-bad-" + suffix, Type: garrison.TriggerTypeCron, TargetType: garrison.TriggerTargetEvalSet, EvalSetID: str(set.ID), CronExpression: str("0 6 * * *")}, &bad); !garrison.IsStatus(err, http.StatusBadRequest) {
			if err == nil {
				_ = client.Triggers.Delete(ctx, bad.ID)
			}
			return fmt.Errorf("a check without a deployment is refused: %v", err)
		}
		return nil
	})

	check("eval sets, eval runs, shadow trials, and canary releases", func(ctx context.Context) error {
		// An eval set is written, approved, and run against a fake deployment; a shadow trial and a canary release use a
		// second deployment of the same agent.
		str := func(v string) *string { return &v }
		num := func(v float64) *float64 { return &v }
		var agent garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-eval-" + suffix, Description: "Go SDK evaluation scratch agent."}, &agent); err != nil {
			return err
		}
		defer client.Agents.Delete(ctx, agent.ID)
		var base, cand garrison.Deployment
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-eval-" + suffix + "-base", AgentID: agent.ID, HarnessProfileID: fakeID}, &base); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, base.ID)
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-eval-" + suffix + "-cand", AgentID: agent.ID, HarnessProfileID: fakeID}, &cand); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, cand.ID)

		setName := "sdk-go-evals-" + suffix
		set, err := client.EvalSets.Create(ctx, garrison.EvalSetRequest{Name: str(setName), Description: str("Go SDK eval set."), Tags: []string{"sdk"}, Cases: []garrison.EvalCase{
			{Name: str("one"), InputText: "case-0 alpha", Checks: []garrison.EvalCaseCheck{{Scorer: garrison.EvalScorerContains, Argument: str("case-0")}}},
			{Name: str("two"), InputText: "case-1 beta", ExpectedText: str("case-1"), Checks: []garrison.EvalCaseCheck{{Scorer: garrison.EvalScorerContains}}},
		}})
		if err != nil {
			return err
		}
		if !strings.HasPrefix(set.ID, "evs_") || set.Version != 1 || set.State != garrison.EvalSetStateDraft || set.Origin != garrison.EvalSetOriginHuman || set.CaseCount != 2 {
			return fmt.Errorf("create an eval set: %+v", set)
		}
		third, err := client.EvalSets.CreateCase(ctx, set.ID, garrison.EvalCase{Name: str("three"), InputText: "case-2 gamma", Checks: []garrison.EvalCaseCheck{{Scorer: garrison.EvalScorerContains, Argument: str("case-2"), Weight: num(2)}}})
		if err != nil {
			return err
		}
		if !strings.HasPrefix(third.ID, "evc_") || third.Order != 2 || third.Checks[0].Weight == nil || *third.Checks[0].Weight != 2 {
			return fmt.Errorf("add a case: %+v", third)
		}
		cases, err := client.EvalSets.ListCases(ctx, set.ID)
		if err != nil {
			return err
		}
		if len(cases) != 3 || cases[0].Order != 0 || cases[2].ID != third.ID {
			return fmt.Errorf("list cases: %d", len(cases))
		}
		third.Name = str("three-b")
		changed, err := client.EvalSets.UpdateCase(ctx, set.ID, third.ID, *third)
		if err != nil {
			return err
		}
		read, err := client.EvalSets.GetCase(ctx, set.ID, third.ID)
		if err != nil {
			return err
		}
		if changed.Name == nil || *changed.Name != "three-b" || read.Name == nil || *read.Name != "three-b" {
			return errors.New("update and read a case")
		}
		edited, err := client.EvalSets.Update(ctx, set.ID, garrison.EvalSetRequest{Description: str("Go SDK eval set, edited."), Tags: []string{"sdk", "go"}})
		if err != nil {
			return err
		}
		if edited.ID != set.ID || edited.Version != 1 || edited.Description == nil || *edited.Description != "Go SDK eval set, edited." || len(edited.Tags) != 2 {
			return fmt.Errorf("edit a draft set: %+v", edited)
		}
		listed, err := client.EvalSets.List(ctx, garrison.EvalSetFilter{Search: setName, LatestOnly: true})
		if err != nil {
			return err
		}
		if len(listed.Objects) != 1 || listed.Objects[0].ID != set.ID {
			return errors.New("list eval sets")
		}
		approved, err := client.EvalSets.Approve(ctx, set.ID)
		if err != nil {
			return err
		}
		if approved.State != garrison.EvalSetStateApproved || approved.ApprovedByName == nil || approved.CaseCount != 3 {
			return fmt.Errorf("approve: %+v", approved)
		}
		var apiErr *garrison.Error
		if _, err := client.EvalSets.Approve(ctx, set.ID); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "AlreadyApproved" {
			return fmt.Errorf("approving twice is a conflict: %v", err)
		}
		byName, err := client.EvalSets.Get(ctx, setName)
		if err != nil {
			return err
		}
		if byName.ID != set.ID {
			return errors.New("read a set by name")
		}

		run, err := client.EvalRuns.Create(ctx, garrison.EvalRunRequest{SetID: setName, TargetType: str(garrison.EvalRunTargetDeployment), DeploymentID: str(base.ID), Threshold: num(0.5)})
		if err != nil {
			return err
		}
		if !strings.HasPrefix(run.ID, "evr_") || run.TotalCases != 3 || run.SetVersion != 1 {
			return fmt.Errorf("start an eval run: %+v", run)
		}
		deadline := time.Now().Add(90 * time.Second)
		for run.Status == garrison.EvalRunStatusPending || run.Status == garrison.EvalRunStatusRunning {
			if time.Now().After(deadline) {
				return fmt.Errorf("eval run still %s", run.Status)
			}
			time.Sleep(time.Second)
			if run, err = client.EvalRuns.Get(ctx, run.ID); err != nil {
				return err
			}
		}
		if run.Status != garrison.EvalRunStatusCompleted || run.Score == nil || *run.Score != 1 || run.Passed == nil || !*run.Passed || run.PassedCases != 3 {
			return fmt.Errorf("eval run outcome: %+v", run)
		}
		results, err := client.EvalRuns.Results(ctx, run.ID)
		if err != nil {
			return err
		}
		if len(results) != 3 {
			return fmt.Errorf("results: %d", len(results))
		}
		for _, r := range results {
			if !r.Passed || r.RunID == nil || r.OutputText == nil || !strings.Contains(*r.OutputText, "case-"+strconv.Itoa(r.Order)) || len(r.CheckResults) != 1 {
				return fmt.Errorf("result %d: %+v", r.Order, r)
			}
		}
		runs, err := client.EvalRuns.List(ctx, garrison.EvalRunFilter{Set: setName})
		if err != nil {
			return err
		}
		if len(runs.Objects) != 1 || runs.Objects[0].ID != run.ID {
			return errors.New("list eval runs by set")
		}
		if _, err := client.EvalRuns.Cancel(ctx, run.ID, "too late"); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "EvalRunFinished" {
			return fmt.Errorf("cancelling a finished run is a conflict: %v", err)
		}

		next, err := client.EvalSets.DeleteCase(ctx, set.ID, cases[1].ID)
		if err != nil {
			return err
		}
		if next.ID == set.ID || next.Version != 2 || next.State != garrison.EvalSetStateDraft || next.CaseCount != 2 {
			return fmt.Errorf("removing a case from an approved set makes version 2: %+v", next)
		}
		if err := client.EvalSets.Delete(ctx, next.ID); err != nil {
			return err
		}
		if err := client.EvalSets.Delete(ctx, set.ID); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "EvalSetImmutable" {
			return fmt.Errorf("an approved version is kept: %v", err)
		}

		trial, err := client.ShadowTrials.Create(ctx, garrison.ShadowTrial{Name: str("sdk-go-shadow"), SourceDeploymentID: base.ID, CandidateDeploymentID: cand.Name, SamplePercent: 50})
		if err != nil {
			return err
		}
		stopped := false
		defer func() {
			if !stopped {
				_, _ = client.ShadowTrials.Stop(ctx, trial.ID, "")
			}
		}()
		if !strings.HasPrefix(trial.ID, "shd_") || trial.Status != garrison.ShadowTrialStatusRunning || trial.CandidateDeploymentID != cand.ID || trial.SamplePercent != 50 || trial.AgentID == nil || *trial.AgentID != agent.ID {
			return fmt.Errorf("start a shadow trial: %+v", trial)
		}
		readTrial, err := client.ShadowTrials.Get(ctx, trial.ID)
		if err != nil {
			return err
		}
		trials, err := client.ShadowTrials.List(ctx, garrison.ShadowTrialFilter{Source: base.ID, Status: garrison.ShadowTrialStatusRunning})
		if err != nil {
			return err
		}
		if readTrial.ID != trial.ID || len(trials.Objects) != 1 || trials.Objects[0].ID != trial.ID {
			return errors.New("read and list shadow trials")
		}
		halted, err := client.ShadowTrials.Stop(ctx, trial.ID, "done")
		if err != nil {
			return err
		}
		stopped = true
		if halted.Status != garrison.ShadowTrialStatusStopped || halted.StopReason == nil || *halted.StopReason != "done" {
			return fmt.Errorf("stop a shadow trial: %+v", halted)
		}
		if _, err := client.ShadowTrials.Stop(ctx, trial.ID, ""); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "ShadowTrialNotRunning" {
			return fmt.Errorf("stopping twice is a conflict: %v", err)
		}

		if _, err := client.CanaryReleases.Create(ctx, garrison.CanaryRelease{AgentID: agent.ID, CandidateDeploymentID: cand.ID, BaselineDeploymentID: base.ID,
			Steps: []garrison.CanaryReleaseStep{{WeightPercent: 50, MinimumRuns: 1, MinimumMinutes: 1}}}); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["steps[0].weightPercent"] != "LastStepNotFull" {
			return fmt.Errorf("a last step below 100 is refused: %v", err)
		}
		release, err := client.CanaryReleases.Create(ctx, garrison.CanaryRelease{AgentID: agent.Name, CandidateDeploymentID: cand.ID, BaselineDeploymentID: base.ID, MaxErrorRatePercent: num(10),
			Steps: []garrison.CanaryReleaseStep{{WeightPercent: 25, MinimumRuns: 1000, MinimumMinutes: 60}, {WeightPercent: 100, MinimumRuns: 1000, MinimumMinutes: 60}}})
		if err != nil {
			return err
		}
		aborted := false
		defer func() {
			if !aborted {
				_, _ = client.CanaryReleases.Abort(ctx, release.ID, "")
			}
		}()
		if !strings.HasPrefix(release.ID, "cnr_") || release.Status != garrison.CanaryStatusRunning || release.AgentID != agent.ID || release.CurrentStepIndex != 0 || len(release.Steps) != 2 || release.BaselineInitialWeight != 100 || release.CandidateInitialWeight != 100 {
			return fmt.Errorf("start a canary release: %+v", release)
		}
		var candWeighted, baseWeighted garrison.Deployment
		if err := client.Deployments.Get(ctx, cand.ID, &candWeighted); err != nil {
			return err
		}
		if err := client.Deployments.Get(ctx, base.ID, &baseWeighted); err != nil {
			return err
		}
		if candWeighted.Weight == nil || baseWeighted.Weight == nil || *candWeighted.Weight*3 != *baseWeighted.Weight {
			return errors.New("the first step gives the candidate 25 percent of the weight")
		}
		readRelease, err := client.CanaryReleases.Get(ctx, release.ID)
		if err != nil {
			return err
		}
		releases, err := client.CanaryReleases.List(ctx, garrison.CanaryReleaseFilter{Agent: agent.ID, Status: garrison.CanaryStatusRunning})
		if err != nil {
			return err
		}
		if readRelease.ID != release.ID || len(releases.Objects) != 1 || releases.Objects[0].ID != release.ID {
			return errors.New("read and list canary releases")
		}
		ended, err := client.CanaryReleases.Abort(ctx, release.ID, "sdk")
		if err != nil {
			return err
		}
		aborted = true
		if ended.Status != garrison.CanaryStatusAborted || ended.RollbackReason == nil || *ended.RollbackReason != "sdk" {
			return fmt.Errorf("abort a canary release: %+v", ended)
		}
		for _, id := range []string{base.ID, cand.ID} {
			var after garrison.Deployment
			if err := client.Deployments.Get(ctx, id, &after); err != nil {
				return err
			}
			if after.Weight == nil || *after.Weight != 100 {
				return errors.New("abort restores weight 100")
			}
		}
		return nil
	})

	check("notification endpoints", func(ctx context.Context) error {
		var refused garrison.NotificationEndpoint
		err := client.NotificationEndpoints.Create(ctx, garrison.NotificationEndpoint{Name: "sdk-go-local-" + suffix, URL: "http://127.0.0.1:9/x", Events: []string{garrison.NotificationEventRunFailed}}, &refused)
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["url"] != "DestinationBlocked" {
			return fmt.Errorf("loopback URL refused: %v", err)
		}
		var endpoint garrison.NotificationEndpoint
		if err := client.NotificationEndpoints.Create(ctx, garrison.NotificationEndpoint{Name: "sdk-go-notify-" + suffix, URL: "https://example.invalid/hook", Events: []string{garrison.NotificationEventRunSucceeded, garrison.NotificationEventRunFailed}}, &endpoint); err != nil {
			return err
		}
		defer func() { _ = client.NotificationEndpoints.Delete(ctx, endpoint.ID) }()
		if !strings.HasPrefix(endpoint.ID, "nep_") || endpoint.SigningSecret == nil || len(endpoint.Events) != 2 {
			return errors.New("endpoint create")
		}
		var read garrison.NotificationEndpoint
		if err := client.NotificationEndpoints.Get(ctx, endpoint.Name, &read); err != nil {
			return err
		}
		if read.SigningSecret != nil || read.SigningSecretLast4 == nil {
			return errors.New("get hides the secret")
		}
		test, err := client.NotificationEndpoints.Test(ctx, endpoint.ID)
		if err != nil {
			return err
		}
		if test.Event != garrison.NotificationEventTest || test.Attempts != 1 || (test.Status != garrison.NotificationDeliveryPending && test.Status != garrison.NotificationDeliveryFailed) {
			return fmt.Errorf("test delivery %+v", test)
		}
		deliveries, err := client.NotificationEndpoints.ListDeliveries(ctx, endpoint.ID, "", nil)
		if err != nil || len(deliveries.Objects) == 0 {
			return fmt.Errorf("delivery log: %v", err)
		}
		one, err := client.NotificationEndpoints.GetDelivery(ctx, endpoint.ID, test.ID)
		if err != nil {
			return fmt.Errorf("delivery payload: %v", err)
		}
		var payload struct {
			Event string `json:"event"`
		}
		if err := json.Unmarshal(one.Payload, &payload); err != nil || payload.Event != "Test" {
			return fmt.Errorf("delivery payload is not an object with event Test: %v", err)
		}
		inactive := false
		read.Active = &inactive
		var updated garrison.NotificationEndpoint
		if err := client.NotificationEndpoints.Update(ctx, endpoint.ID, read, &updated); err != nil {
			return err
		}
		if updated.Active == nil || *updated.Active {
			return errors.New("endpoint update")
		}
		return nil
	})
	check("stdio MCP worker diagnostic", func(ctx context.Context) error {
		var nodes garrison.EnumerationResult[garrison.Node]
		if err := client.Nodes.List(ctx, nil, &nodes); err != nil {
			return err
		}
		nodeID := ""
		for _, node := range nodes.Objects {
			if node.SupportsMcpTests && node.Status == "Ready" {
				nodeID = node.ID
				break
			}
		}
		if nodeID == "" {
			return errors.New("compatible worker")
		}
		var server struct {
			ID string `json:"id"`
		}
		if err := client.McpServers.Create(ctx, map[string]any{"name": "sdk-go-stdio-" + suffix, "transport": "Stdio", "command": "garrison-fake-harness", "arguments": []string{"--mcp-stdio"}, "requiredTools": []string{"fixture_status"}}, &server); err != nil {
			return err
		}
		defer client.McpServers.Delete(ctx, server.ID)
		result, err := client.TestMcpServer(ctx, server.ID, nodeID)
		if err != nil {
			return err
		}
		found := false
		for _, name := range result.Tools {
			if name == "fixture_status" {
				found = true
			}
		}
		if !result.Success || result.NodeID != nodeID || !found {
			return errors.New("worker stdio diagnostic")
		}
		return nil
	})
	check("pipelines round trip", func(ctx context.Context) error {
		ctx, cancel := context.WithTimeout(context.Background(), 4*time.Minute)
		defer cancel()
		var editor garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-editor-" + suffix, Description: "Go SDK harness pipeline stage."}, &editor); err != nil {
			return err
		}
		defer client.Agents.Delete(ctx, editor.ID)
		var editorDeployment garrison.Deployment
		if err := client.Deployments.Create(ctx, garrison.Deployment{Name: "sdk-go-editor-" + suffix + "-fake", AgentID: editor.ID, HarnessProfileID: fakeID}, &editorDeployment); err != nil {
			return err
		}
		defer client.Deployments.Delete(ctx, editorDeployment.ID)

		name := "sdk-go-pipeline-" + suffix
		var created garrison.Pipeline
		definition := garrison.Pipeline{Name: name, Stages: []garrison.PipelineStage{
			{Name: "write", AgentID: agentID, RequiresReview: true},
			{Name: "edit", AgentID: editor.ID},
		}}
		if err := client.Pipelines.Create(ctx, definition, &created); err != nil {
			return err
		}
		deleted := false
		defer func() {
			if !deleted {
				_ = client.Pipelines.Delete(ctx, created.ID)
			}
		}()
		if !strings.HasPrefix(created.ID, "ppl_") || created.Version != 1 || len(created.Stages) != 2 || created.Stages[1].Position != 2 {
			return fmt.Errorf("created %+v", created)
		}
		var byName garrison.Pipeline
		if err := client.Pipelines.Get(ctx, name, &byName); err != nil {
			return err
		}
		if byName.ID != created.ID {
			return errors.New("get by name")
		}
		description := "Updated by the Go SDK harness."
		byName.Description = &description
		var updated garrison.Pipeline
		if err := client.Pipelines.Update(ctx, created.ID, byName, &updated); err != nil {
			return err
		}
		if updated.Version != 2 || updated.Description == nil || *updated.Description != description {
			return fmt.Errorf("update version %d", updated.Version)
		}
		var page garrison.EnumerationResult[garrison.Pipeline]
		if err := client.Pipelines.List(ctx, &garrison.ListOptions{Search: name}, &page); err != nil {
			return err
		}
		if len(page.Objects) != 1 || page.Objects[0].ID != created.ID {
			return errors.New("pipeline list")
		}
		preview, err := client.Pipelines.Preview(ctx, created.ID, garrison.PipelinePreviewRequest{Input: "Preview input", SampleOutputs: []string{"Sample stage one output"}})
		if err != nil {
			return err
		}
		if len(preview.Stages) != 2 || !preview.Stages[0].Success || preview.Stages[0].Prompt == nil || !strings.Contains(*preview.Stages[0].Prompt, "Preview input") {
			return fmt.Errorf("preview %+v", preview.Stages)
		}

		key := "sdk-go-pipeline-key-" + suffix
		started, err := client.Pipelines.Start(ctx, created.ID, garrison.PipelineStartRequest{Input: "Write a Go haiku", Wait: true, WaitSeconds: 30}, key)
		if err != nil {
			return err
		}
		if started.Status != garrison.PipelineRunStatusAwaitingReview || !strings.HasPrefix(started.ID, "plr_") || len(started.Stages) != 2 {
			return fmt.Errorf("started status %s", started.Status)
		}
		repeated, err := client.Pipelines.Start(ctx, created.ID, garrison.PipelineStartRequest{Input: "Write a Go haiku"}, key)
		if err != nil {
			return err
		}
		if repeated.ID != started.ID {
			return errors.New("idempotency key started a second pipeline run")
		}
		reviews, err := client.PipelineReviews.List(ctx, garrison.PipelineReviewFilter{Status: garrison.PipelineReviewStatusPending, PipelineRunID: started.ID})
		if err != nil {
			return err
		}
		if len(reviews.Objects) != 1 {
			return fmt.Errorf("pending reviews %d", len(reviews.Objects))
		}
		review, err := client.PipelineReviews.Get(ctx, reviews.Objects[0].ID)
		if err != nil {
			return err
		}
		decided, err := client.PipelineReviews.Decide(ctx, review.ID, garrison.PipelineReviewDecideRequest{Decision: garrison.PipelineReviewDecisionApprove, Comment: "Looks good from Go"})
		if err != nil {
			return err
		}
		if decided.Status != garrison.PipelineReviewStatusApproved || decided.DecisionSource == nil || *decided.DecisionSource != garrison.PipelineReviewSourceUser {
			return fmt.Errorf("decided status %s", decided.Status)
		}
		if _, err := client.PipelineReviews.Decide(ctx, review.ID, garrison.PipelineReviewDecideRequest{Decision: garrison.PipelineReviewDecisionReject}); !garrison.IsStatus(err, http.StatusConflict) {
			return fmt.Errorf("second decision: %v", err)
		}
		finished, err := waitPipelineRun(ctx, client, started.ID, garrison.PipelineRunStatusSucceeded)
		if err != nil {
			return err
		}
		if finished.Outcome != garrison.PipelineRunOutcomeSucceeded || len(finished.Runs) != 2 || len(finished.Reviews) != 1 {
			return fmt.Errorf("finished outcome %s runs %d reviews %d", finished.Outcome, len(finished.Runs), len(finished.Reviews))
		}
		runs, err := client.PipelineRuns.List(ctx, garrison.PipelineRunFilter{PipelineID: created.ID})
		if err != nil {
			return err
		}
		if len(runs.Objects) != 1 || runs.Objects[0].ID != started.ID {
			return fmt.Errorf("pipeline runs listed %d", len(runs.Objects))
		}

		second, err := client.Pipelines.Start(ctx, created.ID, garrison.PipelineStartRequest{Input: "Write another"}, "")
		if err != nil {
			return err
		}
		if _, err := client.PipelineRuns.Cancel(ctx, second.ID); err != nil {
			return err
		}
		if _, err := waitPipelineRun(ctx, client, second.ID, garrison.PipelineRunStatusCancelled); err != nil {
			return err
		}
		resumed, err := client.PipelineRuns.Retry(ctx, second.ID)
		if err != nil {
			return err
		}
		if resumed.Status == garrison.PipelineRunStatusCancelled {
			return errors.New("retry did not reopen the pipeline run")
		}
		if resumed.Status == garrison.PipelineRunStatusRunning || resumed.Status == garrison.PipelineRunStatusAwaitingReview {
			if _, err := client.PipelineRuns.Cancel(ctx, second.ID); err != nil {
				return err
			}
		}
		final, err := client.PipelineRuns.Get(ctx, second.ID, 30)
		if err != nil {
			return err
		}
		if final.Status == garrison.PipelineRunStatusCancelling {
			if final, err = waitPipelineRun(ctx, client, second.ID, garrison.PipelineRunStatusCancelled); err != nil {
				return err
			}
		}
		if err := client.PipelineRuns.Delete(ctx, second.ID); err != nil {
			return err
		}
		if _, err := client.PipelineRuns.Get(ctx, second.ID, 0); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("deleted pipeline run: %v", err)
		}
		if err := client.Pipelines.Delete(ctx, created.ID); err != nil {
			return err
		}
		deleted = true
		return nil
	})
	check("effect operation metadata", func(ctx context.Context) error {
		if finished == nil {
			return errors.New("no finished run")
		}
		databaseUsage, err := client.Runs.DatabaseUsage(ctx, finished.ID)
		if err != nil {
			return err
		}
		if len(databaseUsage) == 0 {
			return errors.New("missing database attribution")
		}
		for _, usage := range databaseUsage {
			if usage.RunID != finished.ID || usage.TenantID != tenant || usage.Statements == 0 {
				return errors.New("per-run database attribution")
			}
		}
		placement, err := client.Runs.Placement(ctx, finished.ID)
		if err != nil {
			return err
		}
		if placement.RunID != finished.ID || placement.Eligible {
			return errors.New("terminal placement diagnostic")
		}
		operations, err := client.Runs.Operations(ctx, finished.ID)
		if err != nil {
			return err
		}
		for _, operation := range operations {
			if operation.TenantID != tenant {
				return errors.New("journal tenant isolation")
			}
		}
		_, err = client.Runs.Operations(ctx, "run_missing_sdk")
		if !garrison.IsStatus(err, 404) {
			return errors.New("unknown journal must be 404")
		}
		if garrison.IsTerminal(garrison.RunStatusSuspended) {
			return errors.New("suspended must remain active")
		}
		return nil
	})
	check("scheduling, pinned sessions, remote admission, and key rotation", func(ctx context.Context) error {
		administrator := garrison.NewClient(baseURL)
		key := os.Getenv("GARRISON_SDK_ADMIN_API_KEY")
		if key == "" {
			key = "garrisonadmin"
		}
		administrator.UseAdminAPIKey(key, tenant)
		var scratch garrison.Tenant
		if err := administrator.Tenants.Create(ctx, map[string]any{"name": "sdk-go-weight-" + suffix, "schedulingWeight": 7}, &scratch); err != nil {
			return err
		}
		defer administrator.Tenants.Delete(ctx, scratch.ID)
		if scratch.SchedulingWeight != 7 {
			return errors.New("tenant weight create")
		}
		weight := 3
		if err := administrator.Tenants.Update(ctx, scratch.ID, garrison.TenantRequest{SchedulingWeight: &weight}, &scratch); err != nil {
			return err
		}
		if scratch.SchedulingWeight != 3 {
			return errors.New("tenant weight update")
		}
		rotated, err := administrator.Settings.RotateMasterKey(ctx)
		if err != nil {
			return err
		}
		if rotated.KeyVersion < 1 || rotated.Failed != 0 || rotated.Conflicts != 0 {
			return errors.New("rotation pass")
		}
		repeated, err := administrator.Settings.RotateMasterKey(ctx)
		if err != nil {
			return err
		}
		if repeated.Rotated != 0 || repeated.Failed != 0 {
			return errors.New("rotation idempotence")
		}
		var brokerMetadata garrison.Secret
		if err := client.Secrets.Create(ctx, map[string]any{"name": "sdk-go-broker-" + suffix, "kind": "LeaseBroker", "brokerResource": "tenant-scoped-fixture", "brokerAudience": "fixture"}, &brokerMetadata); err != nil {
			return err
		}
		defer client.Secrets.Delete(ctx, brokerMetadata.ID)
		if err := client.Secrets.Get(ctx, brokerMetadata.ID, &brokerMetadata); err != nil {
			return err
		}
		if brokerMetadata.BrokerResource == nil || *brokerMetadata.BrokerResource != "tenant-scoped-fixture" {
			return errors.New("provider metadata round trip")
		}
		err = client.Do(ctx, http.MethodPut, client.TenantPath("/secrets/"+brokerMetadata.ID+"/value"), nil, map[string]any{"value": "forbidden-static-value"}, nil)
		if !garrison.IsStatus(err, 400) {
			return errors.New("broker metadata must reject reusable static values")
		}
		if _, err := client.Secrets.SetValue(ctx, brokerMetadata.ID, "forbidden-static-value"); !garrison.IsStatus(err, 400) {
			return errors.New("typed SetValue must reject broker static values")
		}
		var revealErr *garrison.Error
		if _, err := client.Secrets.Reveal(ctx, brokerMetadata.ID); !errors.As(err, &revealErr) || revealErr.StatusCode != 409 || revealErr.Code != "NotRevealable" {
			return fmt.Errorf("broker reveal must be 409 NotRevealable: %v", err)
		}
		var revealable garrison.Secret
		if err := client.Secrets.Create(ctx, map[string]any{"name": "sdk-go-reveal-" + suffix, "kind": "GenericEnv", "value": "sdk-go-reveal-one-" + suffix}, &revealable); err != nil {
			return err
		}
		defer client.Secrets.Delete(ctx, revealable.ID)
		first, err := client.Secrets.Reveal(ctx, revealable.ID)
		if err != nil {
			return err
		}
		if first.ID != revealable.ID || first.Name != revealable.Name || first.Kind != "GenericEnv" || first.Value != "sdk-go-reveal-one-"+suffix {
			return fmt.Errorf("reveal returns the created value: %+v", first)
		}
		if _, err := client.Secrets.Rotate(ctx, revealable.ID, "sdk-go-reveal-two-"+suffix); err != nil {
			return err
		}
		second, err := client.Secrets.Reveal(ctx, revealable.ID)
		if err != nil {
			return err
		}
		if second.Value != "sdk-go-reveal-two-"+suffix || second.ValueLast4 == nil || *second.ValueLast4 != second.Value[len(second.Value)-4:] || second.RevealedUTC == "" {
			return fmt.Errorf("reveal returns the rotated value: %+v", second)
		}
		if _, err := client.Secrets.Reveal(ctx, "sec_missing_sdk_go"); !garrison.IsStatus(err, 404) {
			return fmt.Errorf("unknown secret reveal must be 404: %v", err)
		}
		var pinned garrison.HarnessProfile
		if err := client.HarnessProfiles.Create(ctx, map[string]any{"name": "sdk-go-session-" + suffix, "harnessType": "Generic", "executable": "garrison-fake-harness", "sessionFormat": "sdk-fixture-v1"}, &pinned); err != nil {
			return err
		}
		defer client.HarnessProfiles.Delete(ctx, pinned.ID)
		if err := client.HarnessProfiles.Get(ctx, pinned.ID, &pinned); err != nil {
			return err
		}
		if pinned.SessionFormat == nil || *pinned.SessionFormat != "sdk-fixture-v1" {
			return errors.New("session format round trip")
		}
		protocol, endpoint := "A2A", "http://127.0.0.1:9/a2a"
		var remote garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-remote-" + suffix, Kind: "Remote", RemoteProtocol: &protocol, RemoteEndpointURL: &endpoint}, &remote); err != nil {
			return err
		}
		defer client.Agents.Delete(ctx, remote.ID)
		_, err = client.Agents.Invoke(ctx, remote.ID, garrison.InvokeRequest{Input: "fixture", DeploymentID: deploymentID})
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != 409 || apiErr.Code != "RemoteDeploymentUnsupported" {
			return fmt.Errorf("remote admission: %v", err)
		}
		var current garrison.Deployment
		if err := client.Deployments.Get(ctx, deploymentID, &current); err != nil {
			return err
		}
		if current.SuspensionEnabled {
			return errors.New("suspension defaults to opt out")
		}
		return nil
	})
	check("conversation file spaces", func(ctx context.Context) error {
		if conversationDeploymentID == "" {
			return errors.New("no conversation deployment")
		}
		// The conversation cases delete their conversation, so this case starts its own.
		started, err := client.Agents.Invoke(ctx, agentID, garrison.InvokeRequest{Input: "File space turn from the Go SDK", Wait: true, WaitSeconds: 90, DeploymentID: conversationDeploymentID, StartConversation: true})
		if err != nil {
			return err
		}
		if started.ConversationID == nil {
			return errors.New("file space conversation missing")
		}
		conversationID := *started.ConversationID
		owner := garrison.FileSpaceOwnerConversations
		text := "# Notes\n\nWritten by the Go SDK harness.\n"
		zero := 0
		first, err := client.FileSpaces.WriteText(ctx, owner, conversationID, "notes/a.md", text, garrison.FileSpaceWriteOptions{BaseVersion: &zero, MediaType: "text/markdown"})
		if err != nil {
			return err
		}
		if first.Version != 1 || first.Conflict || first.Path != "notes/a.md" {
			return fmt.Errorf("first write %+v", *first)
		}
		second, err := client.FileSpaces.WriteText(ctx, owner, conversationID, "notes/a.md", "conflicting edit\n", garrison.FileSpaceWriteOptions{BaseVersion: &zero})
		if err != nil {
			return err
		}
		if !second.Conflict || second.Path == "notes/a.md" {
			return fmt.Errorf("stale write %+v", *second)
		}
		listing, err := client.FileSpaces.List(ctx, owner, conversationID, false)
		if err != nil {
			return err
		}
		hasPath := func(files []garrison.ConversationFile, path string) bool {
			for _, f := range files {
				if f.Path == path {
					return true
				}
			}
			return false
		}
		if !hasPath(listing.Files, "notes/a.md") || !hasPath(listing.Files, second.Path) {
			return fmt.Errorf("listing has %d files", len(listing.Files))
		}
		if listing.FileSpaceID == nil || *listing.FileSpaceID == "" {
			return errors.New("listing fileSpaceId")
		}
		versions, err := client.FileSpaces.Versions(ctx, owner, conversationID, "notes/a.md")
		if err != nil {
			return err
		}
		if len(versions) == 0 || versions[len(versions)-1].Number != 1 {
			return fmt.Errorf("versions %d", len(versions))
		}
		content, err := client.FileSpaces.Read(ctx, owner, conversationID, "notes/a.md", 0)
		if err != nil {
			return err
		}
		if string(content) != text {
			return fmt.Errorf("content %q", string(content))
		}
		link, err := client.FileSpaces.DownloadURL(ctx, owner, conversationID, "notes/a.md", 1)
		if err != nil {
			return err
		}
		request, err := http.NewRequestWithContext(ctx, http.MethodGet, link.URL, nil)
		if err != nil {
			return err
		}
		response, err := http.DefaultClient.Do(request)
		if err != nil {
			return err
		}
		fetched, err := io.ReadAll(response.Body)
		response.Body.Close()
		if err != nil {
			return err
		}
		if response.StatusCode != http.StatusOK || !bytes.Equal(fetched, content) {
			return fmt.Errorf("download url status %d", response.StatusCode)
		}
		if err := client.FileSpaces.Delete(ctx, owner, conversationID, second.Path); err != nil {
			return err
		}
		after, err := client.FileSpaces.List(ctx, owner, conversationID, false)
		if err != nil {
			return err
		}
		if hasPath(after.Files, second.Path) {
			return errors.New("conflict file not deleted")
		}
		turns, err := client.Conversations.ListRuns(ctx, conversationID, 25, 0)
		if err != nil {
			return err
		}
		if len(turns.Objects) == 0 {
			return errors.New("no conversation turns")
		}
		run, err := client.Runs.Get(ctx, turns.Objects[0].ID)
		if err != nil {
			return err
		}
		if run.FileSpaceID == nil || *run.FileSpaceID == "" {
			return errors.New("run fileSpaceId missing")
		}
		byRun, err := client.FileSpaces.List(ctx, garrison.FileSpaceOwnerRuns, run.ID, false)
		if err != nil {
			return err
		}
		if !hasPath(byRun.Files, "notes/a.md") {
			return errors.New("run listing missing notes/a.md")
		}
		return nil
	})
	check("capability catalog", func(ctx context.Context) error {
		catalog, err := client.Capabilities.List(ctx, nil)
		if err != nil {
			return err
		}
		if catalog.TotalRecords != int64(len(catalog.Objects)) {
			return fmt.Errorf("totalRecords %d objects %d", catalog.TotalRecords, len(catalog.Objects))
		}
		var mine *garrison.CapabilityDescriptor
		for i := range catalog.Objects {
			d := &catalog.Objects[i]
			if d.Kind == garrison.CapabilityKindAgent && d.SourceAgentID != nil && *d.SourceAgentID == agentID {
				mine = d
			}
		}
		if mine == nil {
			return errors.New("test agent has no Agent descriptor")
		}
		if mine.Origin != garrison.CapabilityOriginDerived || mine.SourceRevisionID == nil || !strings.HasPrefix(mine.ID, "cap_") {
			return fmt.Errorf("agent descriptor %+v", *mine)
		}
		agents, err := client.Capabilities.List(ctx, &garrison.CapabilityListOptions{Kind: garrison.CapabilityKindAgent})
		if err != nil {
			return err
		}
		for _, d := range agents.Objects {
			if d.Kind != garrison.CapabilityKindAgent {
				return fmt.Errorf("kind filter returned %s", d.Kind)
			}
		}
		name := "sdk-go-cap-" + suffix
		tag := "sdk-go-tag-" + suffix
		summary := "Manual descriptor from the Go SDK harness."
		schema := `{"type":"object","properties":{"text":{"type":"string"}},"required":["text"]}`
		created, err := client.Capabilities.Create(ctx, garrison.CapabilityDescriptor{
			Name: name, Kind: garrison.CapabilityKindMcpTool, Summary: &summary, InputSchema: json.RawMessage(schema), Tags: []string{tag},
			Requirements: []garrison.CapabilityRequirement{{Key: "garrison.io/sdk-fixture", Value: "true"}},
		})
		if err != nil {
			return err
		}
		deleted := false
		defer func() {
			if !deleted {
				_ = client.Capabilities.Delete(ctx, created.ID)
			}
		}()
		if created.Origin != garrison.CapabilityOriginManual || created.SourceKey != "manual:"+created.ID {
			return fmt.Errorf("manual descriptor %+v", *created)
		}
		hasTag := false
		for _, t := range created.Tags {
			if t == tag {
				hasTag = true
			}
		}
		if !hasTag || len(created.Requirements) != 1 || created.Requirements[0].Key != "garrison.io/sdk-fixture" {
			return fmt.Errorf("tags %v requirements %v", created.Tags, created.Requirements)
		}
		byID, err := client.Capabilities.Get(ctx, created.ID)
		if err != nil {
			return err
		}
		if byID.Name != name {
			return fmt.Errorf("read by id returned %s", byID.Name)
		}
		byName, err := client.Capabilities.Get(ctx, name)
		if err != nil {
			return err
		}
		if byName.ID != created.ID {
			return fmt.Errorf("read by name returned %s", byName.ID)
		}
		tagged, err := client.Capabilities.List(ctx, &garrison.CapabilityListOptions{Tag: tag})
		if err != nil {
			return err
		}
		if len(tagged.Objects) != 1 || tagged.Objects[0].ID != created.ID {
			return fmt.Errorf("tag filter returned %d", len(tagged.Objects))
		}
		badSchema := "[1,2]"
		var apiErr *garrison.Error
		if _, err := client.Capabilities.Create(ctx, garrison.CapabilityDescriptor{Name: name + "-bad", Kind: garrison.CapabilityKindMcpTool, InputSchema: json.RawMessage(badSchema)}); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.Code != "InvalidJsonSchema" {
			return fmt.Errorf("invalid schema should fail with 400 InvalidJsonSchema, got %v", err)
		}
		if _, err := client.Capabilities.Create(ctx, garrison.CapabilityDescriptor{Name: name, Kind: garrison.CapabilityKindMcpTool}); !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "NameConflict" {
			return fmt.Errorf("duplicate name should fail with 409 NameConflict, got %v", err)
		}
		changed := "Updated by the Go SDK harness."
		edit := *created
		edit.Summary = &changed
		updated, err := client.Capabilities.Update(ctx, created.ID, edit)
		if err != nil {
			return err
		}
		if updated.Summary == nil || *updated.Summary != changed || len(updated.Tags) != 1 {
			return fmt.Errorf("update returned %+v", *updated)
		}
		refreshed, err := client.Capabilities.Refresh(ctx, "")
		if err != nil {
			return err
		}
		if refreshed.Agents < 0 || refreshed.HarnessBuiltIns < 0 || refreshed.Hints < 0 {
			return fmt.Errorf("refresh %+v", *refreshed)
		}
		for _, m := range refreshed.McpServers {
			if m.McpServerID == "" {
				return errors.New("refresh server entry without mcpServerId")
			}
		}
		if err := client.Capabilities.Delete(ctx, created.ID); err != nil {
			return err
		}
		deleted = true
		if _, err := client.Capabilities.Get(ctx, created.ID); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("deleted descriptor read should be 404, got %v", err)
		}
		return nil
	})
	check("fan-out groups", func(ctx context.Context) error {
		if finished == nil {
			return errors.New("no finished run")
		}
		groups, err := client.FanOutGroups.ListByRun(ctx, finished.ID)
		if err != nil {
			return err
		}
		if len(groups) != 0 {
			return fmt.Errorf("expected no fan-out groups, got %d", len(groups))
		}
		if _, err := client.FanOutGroups.Get(ctx, "fog_missing"); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("missing group read should be 404, got %v", err)
		}
		if _, err := client.FanOutGroups.Cancel(ctx, "fog_missing"); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("missing group cancel should be 404, got %v", err)
		}
		return nil
	})
	check("agentic app, delegation plan, and app revision", func(ctx context.Context) (err error) {
		if agentID == "" {
			return errors.New("no scratch agent")
		}
		name := "sdk-go-app-" + suffix
		description := "Go SDK harness app."
		role := "Talks to people"
		app, err := client.Apps.Create(ctx, garrison.AgenticApp{
			Name: name, Description: &description, EntryAgentID: agentID,
			Members:  []garrison.AgenticAppMember{{AgentID: agentID, Role: &role}},
			AuthMode: garrison.AppAuthModeAnonymous, AnonymousEnabled: true,
		})
		if err != nil {
			return err
		}
		defer func() {
			if derr := client.Apps.Delete(ctx, app.ID); derr != nil && err == nil {
				err = derr
			}
		}()
		if !strings.HasPrefix(app.ID, "app_") || app.Slug != name {
			return fmt.Errorf("app id %s slug %s", app.ID, app.Slug)
		}
		byName, err := client.Apps.Get(ctx, name)
		if err != nil {
			return err
		}
		if byName.ID != app.ID || byName.AuthMode != garrison.AppAuthModeAnonymous || !byName.AnonymousEnabled || len(byName.Members) != 1 || byName.Members[0].AgentID != agentID {
			return fmt.Errorf("read by name: %+v", byName)
		}
		plan, err := client.Apps.Delegation(ctx, app.ID)
		if err != nil {
			return err
		}
		if plan.AppID != app.ID || len(plan.Members) != 1 {
			return fmt.Errorf("delegation plan: %+v", plan)
		}
		draft, err := client.Apps.CreateRevision(ctx, app.ID, "sdk harness")
		if err != nil {
			return err
		}
		if draft.State != garrison.AgentRevisionStateDraft || len(draft.Members) != 1 {
			return fmt.Errorf("app revision: %+v", draft)
		}
		published, err := client.Apps.PublishRevision(ctx, app.ID, strconv.Itoa(draft.Number))
		if err != nil {
			return err
		}
		if published.State != garrison.AgentRevisionStatePublished || published.ID != draft.ID {
			return fmt.Errorf("published: %+v", published)
		}
		read, err := client.Apps.GetRevision(ctx, app.ID, published.ID)
		if err != nil {
			return err
		}
		if read.Number != published.Number {
			return fmt.Errorf("revision read number %d", read.Number)
		}
		revisions, err := client.Apps.Revisions(ctx, app.ID)
		if err != nil {
			return err
		}
		listed := false
		for _, r := range revisions {
			listed = listed || r.ID == published.ID
		}
		if !listed {
			return errors.New("published revision not listed")
		}
		after, err := client.Apps.Get(ctx, app.ID)
		if err != nil {
			return err
		}
		if after.LatestPublishedRevisionID == nil || *after.LatestPublishedRevisionID != published.ID {
			return fmt.Errorf("latestPublishedRevisionId %v", after.LatestPublishedRevisionID)
		}
		return nil
	})
	check("studio draft, graph, and approved apply", func(ctx context.Context) (err error) {
		var live garrison.Agent
		liveName := "sdk-go-studio-" + suffix
		if err := client.Agents.Create(ctx, garrison.Agent{Name: liveName, Description: "Go SDK studio member."}, &live); err != nil {
			return err
		}
		draftAgent := "sdk-go-draft-" + suffix
		appName := "sdk-go-studio-app-" + suffix
		draft, err := client.StudioDrafts.Create(ctx, "sdk go studio "+suffix, "")
		if err != nil {
			_ = client.Agents.Delete(ctx, live.ID)
			return err
		}
		defer func() {
			_ = client.StudioDrafts.Delete(ctx, draft.ID)
			if derr := client.Apps.Delete(ctx, appName); derr != nil && !garrison.IsStatus(derr, http.StatusNotFound) && err == nil {
				err = derr
			}
			if derr := client.Agents.Delete(ctx, draftAgent); derr != nil && !garrison.IsStatus(derr, http.StatusNotFound) && err == nil {
				err = derr
			}
			if derr := client.Agents.Delete(ctx, live.ID); derr != nil && err == nil {
				err = derr
			}
		}()
		if draft.Status != garrison.StudioDraftStatusOpen || len(draft.Items) != 0 {
			return fmt.Errorf("new draft: status %s, %d items", draft.Status, len(draft.Items))
		}
		document := "apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: " + draftAgent + "\n  description: x\nspec:\n  displayName: x\n"
		edited, err := client.StudioDrafts.PutItem(ctx, draft.ID, "Agent", draftAgent, draft.Version, document, garrison.StudioDraftOperationUpsert)
		if err != nil {
			return err
		}
		if edited.Version <= draft.Version || len(edited.Items) != 1 || edited.Items[0].Name != draftAgent {
			return fmt.Errorf("after put: version %d, %d items", edited.Version, len(edited.Items))
		}
		var apiErr *garrison.Error
		_, err = client.StudioDrafts.PutItem(ctx, draft.ID, "Agent", draftAgent, draft.Version, document, "")
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusConflict || apiErr.Code != "DraftVersionConflict" {
			return fmt.Errorf("expected 409 DraftVersionConflict for a stale version, got %v", err)
		}
		graph, err := client.StudioDrafts.GraphOperation(ctx, draft.ID, garrison.StudioGraphOperationRequest{
			Version: edited.Version, Operation: garrison.StudioGraphOperationAddMember, App: appName, Agent: liveName,
		})
		if err != nil {
			return err
		}
		hasApp, isEntry := false, false
		for _, n := range graph.Nodes {
			if n.Kind == "AgenticApp" && n.Name == appName {
				hasApp = true
			}
			if n.Kind == "Agent" && n.Name == liveName {
				for _, e := range n.EntryOf {
					isEntry = isEntry || e == appName
				}
			}
		}
		if !hasApp || !isEntry || graph.Version <= edited.Version {
			return fmt.Errorf("graph after AddMember: %+v", graph)
		}
		read, err := client.StudioDrafts.Graph(ctx, draft.ID)
		if err != nil {
			return err
		}
		if read.Version != graph.Version || len(read.Nodes) != len(graph.Nodes) {
			return fmt.Errorf("graph read: version %d, %d nodes", read.Version, len(read.Nodes))
		}
		checkDiff := func(diff *garrison.StudioDraftDiff) error {
			if !diff.Valid || len(diff.Items) != 2 {
				return fmt.Errorf("diff: valid %v, %d items", diff.Valid, len(diff.Items))
			}
			for _, item := range diff.Items {
				if item.Change != "Create" {
					return fmt.Errorf("diff item %s/%s is %s", item.Kind, item.Name, item.Change)
				}
			}
			return nil
		}
		diff, err := client.StudioDrafts.Diff(ctx, draft.ID)
		if err != nil {
			return err
		}
		if err := checkDiff(diff); err != nil {
			return err
		}
		validated, err := client.StudioDrafts.Validate(ctx, draft.ID)
		if err != nil {
			return err
		}
		if err := checkDiff(validated); err != nil {
			return err
		}
		approval, err := client.StudioDrafts.RequestApply(ctx, draft.ID, graph.Version)
		if err != nil {
			return err
		}
		if approval.Kind != garrison.ApprovalKindDraftApply || approval.DraftID == nil || *approval.DraftID != draft.ID || approval.Status != garrison.ApprovalStatusPending {
			return fmt.Errorf("draft approval: kind %s status %s", approval.Kind, approval.Status)
		}
		if _, err := client.Approvals.Decide(ctx, approval.ID, garrison.ApprovalDecideRequest{Decision: garrison.ApprovalDecisionAllow}); err != nil {
			return err
		}
		applied, err := client.StudioDrafts.Get(ctx, draft.ID)
		if err != nil {
			return err
		}
		if applied.Status != garrison.StudioDraftStatusApplied {
			return fmt.Errorf("draft status after allow: %s", applied.Status)
		}
		if _, err := client.Apps.Get(ctx, appName); err != nil {
			return fmt.Errorf("applied app: %w", err)
		}
		return nil
	})
	check("studio graph preview and manifest seed", func(ctx context.Context) error {
		writer := "sdk-go-preview-writer-" + suffix
		editor := "sdk-go-preview-editor-" + suffix
		pipeline := "sdk-go-preview-pipe-" + suffix
		manifest := "apiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: " + writer + "\n  description: x\nspec:\n  displayName: x\n" +
			"---\napiVersion: garrison/v1\nkind: Agent\nmetadata:\n  name: " + editor + "\n  description: x\nspec:\n  displayName: x\n" +
			"---\napiVersion: garrison/v1\nkind: Pipeline\nmetadata:\n  name: " + pipeline + "\nspec:\n  stages:\n" +
			"    - name: first\n      agent: " + writer + "\n    - name: second\n      agent: " + editor + "\n      requiresReview: true\n"
		preview, err := client.StudioDrafts.PreviewGraph(ctx, manifest)
		if err != nil {
			return err
		}
		if preview.DraftID != "" || preview.Version != 0 || len(preview.Nodes) == 0 {
			return fmt.Errorf("preview header: draftId %q version %d nodes %d", preview.DraftID, preview.Version, len(preview.Nodes))
		}
		pipelineNode := false
		for _, n := range preview.Nodes {
			if !n.InDraft {
				return fmt.Errorf("preview node %s not inDraft", n.Key)
			}
			if n.Kind == "Pipeline" && n.Key == "Pipeline/"+pipeline {
				pipelineNode = true
			}
		}
		if !pipelineNode {
			return fmt.Errorf("pipeline node missing")
		}
		var first, second *garrison.StudioGraphEdge
		for i := range preview.Edges {
			e := &preview.Edges[i]
			if e.Kind != "Stage" || e.Index == nil {
				continue
			}
			switch *e.Index {
			case 1:
				first = e
			case 2:
				second = e
			}
		}
		if first == nil || first.From != pipeline || first.To != writer || first.Pipeline == nil || *first.Pipeline != pipeline || first.Depth != 0 || first.FanOut {
			return fmt.Errorf("stage 1 edge %+v", first)
		}
		if second == nil || second.From != writer || second.To != editor || second.RequiresReview == nil || !*second.RequiresReview {
			return fmt.Errorf("stage 2 edge %+v", second)
		}
		_, err = client.StudioDrafts.PreviewGraph(ctx, "apiVersion: garrison/v1\nkind: Secret\nmetadata:\n  name: sdk-go-preview-secret\nspec:\n  value: x\n")
		var apiErr *garrison.Error
		if !errors.As(err, &apiErr) || apiErr.StatusCode != http.StatusBadRequest || apiErr.FieldCodes["manifest"] != "SecretsNotAllowed" {
			return fmt.Errorf("secret preview: %v", err)
		}
		seeded, err := client.StudioDrafts.CreateFromManifest(ctx, "sdk go seeded "+suffix, manifest)
		if err != nil {
			return err
		}
		defer func() { _ = client.StudioDrafts.Delete(ctx, seeded.ID) }()
		if len(seeded.Items) != 3 || seeded.Status != garrison.StudioDraftStatusOpen {
			return fmt.Errorf("seeded: status %s, %d items", seeded.Status, len(seeded.Items))
		}
		graph, err := client.StudioDrafts.Graph(ctx, seeded.ID)
		if err != nil {
			return err
		}
		stages := 0
		for _, e := range graph.Edges {
			if e.Kind == "Stage" {
				stages++
			}
		}
		if stages != 2 {
			return fmt.Errorf("seeded stage edges %d", stages)
		}
		return nil
	})

	check("architect prompts", func(ctx context.Context) (err error) {
		page, err := client.StudioDrafts.ArchitectPrompts(ctx, nil)
		if err != nil {
			return err
		}
		prompts := page.Objects
		if len(prompts) == 0 || prompts[0].Name != "builtin/agent-architect" || !prompts[0].IsBuiltIn {
			return fmt.Errorf("architect prompts: %+v", prompts)
		}
		clone, err := client.PromptTemplates.Clone(ctx, prompts[0].ID, "sdk-go-architect-"+suffix)
		if err != nil {
			return err
		}
		var dep garrison.Deployment
		defer func() {
			if dep.ID != "" {
				if derr := client.Deployments.Delete(ctx, dep.ID); derr != nil && err == nil {
					err = derr
				}
			}
			if derr := client.PromptTemplates.Delete(ctx, clone.ID); derr != nil && err == nil {
				err = derr
			}
		}()
		var architect garrison.Agent
		if err := client.Agents.Get(ctx, "agent-architect", &architect); err != nil {
			return err
		}
		if err := client.Deployments.Create(ctx, garrison.Deployment{
			Name: "sdk-go-architect-" + suffix, AgentID: architect.ID, HarnessProfileID: "hrn_builtin_fake", ArchitectPromptTemplateID: &clone.ID,
		}, &dep); err != nil {
			return err
		}
		if dep.ManagementAccess != garrison.ManagementAccessDrafts {
			return fmt.Errorf("architect deployment managementAccess %q", dep.ManagementAccess)
		}
		selection, err := client.StudioDrafts.ArchitectPrompt(ctx, dep.ID)
		if err != nil {
			return err
		}
		if selection.ArchitectPromptTemplateID != clone.ID {
			return fmt.Errorf("architect prompt %s, want %s", selection.ArchitectPromptTemplateID, clone.ID)
		}
		changed, err := client.StudioDrafts.SetArchitectPrompt(ctx, dep.ID, "builtin/agent-architect", nil)
		if err != nil {
			return err
		}
		if changed.ArchitectPromptName != "builtin/agent-architect" {
			return fmt.Errorf("architect prompt after set: %s", changed.ArchitectPromptName)
		}
		if _, err := client.PromptTemplates.Reset(ctx, clone.ID); err != nil {
			return err
		}
		rendered, err := client.PromptTemplates.RenderContent(ctx, "Architect for {{agent.displayName}}", map[string]any{"agent": map[string]any{"displayName": "Render Bot"}})
		if err != nil {
			return err
		}
		if !strings.Contains(rendered.Rendered, "Render Bot") {
			return fmt.Errorf("ad hoc render %q", rendered.Rendered)
		}
		return nil
	})
	check("agent architects", func(ctx context.Context) (err error) {
		name := "sdk-go-arch-" + suffix
		renamed := name + "-renamed"
		architectID := ""
		var credential garrison.Secret
		if err := client.Secrets.Create(ctx, map[string]any{"name": "sdk-go-arch-cred-" + suffix, "kind": "AnthropicApiKey", "value": "sk-ant-fake-" + suffix}, &credential); err != nil {
			return err
		}
		defer func() {
			if derr := client.Secrets.Delete(ctx, credential.ID); derr != nil && err == nil {
				err = derr
			}
		}()
		defer func() {
			if architectID != "" {
				if derr := client.StudioDrafts.DeleteArchitect(ctx, architectID); derr != nil && !garrison.IsStatus(derr, 404) && err == nil {
					err = derr
				}
			}
		}()
		description := "SDK harness architect"
		created, err := client.StudioDrafts.CreateArchitect(ctx, garrison.ArchitectRequest{Name: name, Description: &description, HarnessProfileID: "hrn_builtin_fake", CredentialSecretID: &credential.Name})
		if err != nil {
			return err
		}
		architectID = created.ID
		if created.CredentialSecretID == nil || *created.CredentialSecretID != credential.ID || created.CredentialSecretName == nil || *created.CredentialSecretName != credential.Name {
			return fmt.Errorf("created architect credential %v %v", created.CredentialSecretID, created.CredentialSecretName)
		}
		if created.Name != name || created.HarnessProfileID != "hrn_builtin_fake" || !created.Active || created.AgentName == nil || *created.AgentName != "agent-architect" {
			return fmt.Errorf("created architect %+v", created)
		}
		if created.ArchitectPromptName != "builtin/agent-architect" || created.ArchitectPromptVersion != nil {
			return fmt.Errorf("created architect prompt %s", created.ArchitectPromptName)
		}
		page, err := client.StudioDrafts.Architects(ctx, &garrison.ListOptions{MaxResults: 1, Search: name})
		if err != nil {
			return err
		}
		if len(page.Objects) != 1 || page.Objects[0].ID != created.ID || page.TotalRecords != 1 || page.MaxResults != 1 {
			return fmt.Errorf("architect list page %+v", page)
		}
		byID, err := client.StudioDrafts.Architect(ctx, created.ID)
		if err != nil {
			return err
		}
		if byID.Name != name {
			return fmt.Errorf("architect by id %s", byID.Name)
		}
		byName, err := client.StudioDrafts.Architect(ctx, name)
		if err != nil {
			return err
		}
		if byName.ID != created.ID {
			return fmt.Errorf("architect by name %s", byName.ID)
		}
		model := "fake-model"
		guided := "builtin/agent-architect-guided"
		inactive := false
		updated, err := client.StudioDrafts.UpdateArchitect(ctx, created.ID, garrison.ArchitectRequest{Name: renamed, HarnessProfileID: "hrn_builtin_fake", Model: &model, Active: &inactive, ArchitectPromptTemplateID: &guided})
		if err != nil {
			return err
		}
		if updated.ID != created.ID || updated.Name != renamed || updated.Model == nil || *updated.Model != model || updated.Active {
			return fmt.Errorf("updated architect %+v", updated)
		}
		if updated.ArchitectPromptName != guided {
			return fmt.Errorf("updated architect prompt %s", updated.ArchitectPromptName)
		}
		unbind := ""
		unbound, err := client.StudioDrafts.UpdateArchitect(ctx, created.ID, garrison.ArchitectRequest{Name: renamed, HarnessProfileID: "hrn_builtin_fake", Active: &inactive, CredentialSecretID: &unbind})
		if err != nil {
			return err
		}
		if unbound.CredentialSecretID != nil || unbound.CredentialSecretName != nil {
			return fmt.Errorf("unbound architect credential %v %v", unbound.CredentialSecretID, unbound.CredentialSecretName)
		}
		first, err := client.StudioDrafts.ArchitectPrompts(ctx, &garrison.ListOptions{MaxResults: 1})
		if err != nil {
			return err
		}
		if len(first.Objects) != 1 || first.Objects[0].Name != "builtin/agent-architect" || first.TotalRecords < 2 || first.EndOfResults {
			return fmt.Errorf("architect prompt page 1 %+v", first)
		}
		second, err := client.StudioDrafts.ArchitectPrompts(ctx, &garrison.ListOptions{MaxResults: 1, Skip: 1})
		if err != nil {
			return err
		}
		if len(second.Objects) != 1 || second.Objects[0].Name != guided || !slices.Contains(second.Objects[0].Deployments, created.ID) {
			return fmt.Errorf("architect prompt page 2 %+v", second)
		}
		if err := client.StudioDrafts.DeleteArchitect(ctx, created.ID); err != nil {
			return err
		}
		architectID = ""
		if _, err := client.StudioDrafts.Architect(ctx, created.ID); !garrison.IsStatus(err, 404) {
			return fmt.Errorf("read after delete: expected HTTP 404, got %v", err)
		}
		return nil
	})
	check("app gateway chat with the support triage bundle", func(ctx context.Context) error {
		bundlePath := findExample("support-triage/support-triage.yaml")
		if bundlePath == "" {
			fmt.Println("      (examples/agentic-apps not found above the working directory; gateway chat skipped)")
			return nil
		}
		bundle, err := os.ReadFile(bundlePath)
		if err != nil {
			return err
		}
		applied, err := client.Manifests.Apply(ctx, string(bundle), false, false)
		if err != nil {
			return err
		}
		if applied.FailedCount != 0 {
			return fmt.Errorf("bundle apply failed %d", applied.FailedCount)
		}
		app, err := client.Apps.Get(ctx, "support-triage")
		if err != nil {
			return err
		}
		gateway := client.AppGateway(app.Slug)
		info, err := gateway.Info(ctx)
		if err != nil {
			return err
		}
		if info.Slug != app.Slug || info.AuthMode != garrison.AppAuthModeAnonymous || !info.AnonymousAllowed {
			return fmt.Errorf("app info %+v", info)
		}
		if app.PaletteID == nil || *app.PaletteID != "ocean" || len(app.StarterPrompts) != 3 || app.DarkPrimaryColor == nil || *app.DarkPrimaryColor != "#38BDF8" || app.CornerStyle != garrison.AppCornerStyleRounded || app.ShowPoweredBy == nil || !*app.ShowPoweredBy {
			return fmt.Errorf("app appearance %+v", app)
		}
		if info.PaletteID == nil || *info.PaletteID != "ocean" || len(info.StarterPrompts) != 3 || info.DarkFilesColor == nil || *info.DarkFilesColor != "#072A40" || info.WelcomeTitle == nil || *info.WelcomeTitle != "How can we help?" ||
			info.AgentDisplayName == nil || *info.AgentDisplayName != "Support" || info.ThemeDefault != garrison.AppThemeDefaultSystem || info.Density != garrison.AppDensityComfortable || !info.AllowThemeSwitch || info.AgentAvatarURL != nil {
			return fmt.Errorf("info appearance %+v", info)
		}
		if !strings.HasSuffix(gateway.LogoURL(), "/v1.0/apps/"+app.Slug+"/logo") {
			return fmt.Errorf("logo URL %s", gateway.LogoURL())
		}
		if _, err := gateway.Logo(ctx); !garrison.IsStatus(err, http.StatusNotFound) {
			return fmt.Errorf("logo of an app without one: %v", err)
		}
		session, err := gateway.StartSession(ctx, "", "")
		if err != nil {
			return err
		}
		if !session.Anonymous || !strings.HasPrefix(session.Token, "gas_") || gateway.Token() != session.Token {
			return fmt.Errorf("session %+v", session)
		}
		started, err := gateway.StartConversation(ctx, "My invoice was charged twice.")
		if err != nil {
			return err
		}
		var names []string
		if err := gateway.StreamTurn(ctx, started.ConversationID, started.Turn.RunID, 0, func(item garrison.AppTurnStreamItem) bool {
			names = append(names, item.Name)
			return true
		}); err != nil {
			return err
		}
		if len(names) == 0 || names[len(names)-1] != "turn.completed" {
			return fmt.Errorf("turn stream %v", names)
		}
		turn, err := gateway.WaitForTurn(ctx, started.ConversationID, started.Turn.RunID)
		if err != nil {
			return err
		}
		if turn.Status != "Succeeded" || turn.Answer == nil || *turn.Answer == "" {
			return fmt.Errorf("turn %+v", turn)
		}
		view, err := gateway.Conversation(ctx, started.ConversationID)
		if err != nil {
			return err
		}
		if view.ID != started.ConversationID || len(view.Turns) != 1 {
			return fmt.Errorf("conversation %+v", view)
		}
		listed, err := gateway.Conversations(ctx)
		if err != nil {
			return err
		}
		found := false
		for _, c := range listed {
			found = found || c.ID == started.ConversationID
		}
		if !found {
			return fmt.Errorf("conversation not listed")
		}
		if _, err := gateway.Files(ctx, started.ConversationID); err != nil {
			return err
		}
		var first *garrison.AppFilesChanged
		if err := gateway.StreamFiles(ctx, started.ConversationID, func(changed garrison.AppFilesChanged) bool {
			first = &changed
			return false
		}); err != nil {
			return err
		}
		if first == nil || first.ConversationID != started.ConversationID {
			return fmt.Errorf("files.changed %+v", first)
		}
		if err := gateway.EndSession(ctx); err != nil {
			return err
		}
		if gateway.Token() != "" {
			return fmt.Errorf("EndSession kept the token")
		}
		if _, err := gateway.Conversations(ctx); !garrison.IsStatus(err, http.StatusUnauthorized) {
			return fmt.Errorf("conversations without a session: %v", err)
		}
		return nil
	})
	check("playground and compile preview of a draft revision", func(ctx context.Context) (err error) {
		var agent garrison.Agent
		if err := client.Agents.Create(ctx, garrison.Agent{Name: "sdk-go-playground-" + suffix, Description: "Go SDK harness playground agent."}, &agent); err != nil {
			return err
		}
		var dev garrison.Deployment
		defer func() {
			if dev.ID != "" {
				if derr := client.Deployments.Delete(ctx, dev.ID); derr != nil && err == nil {
					var apiErr *garrison.Error
					if !errors.As(derr, &apiErr) || apiErr.StatusCode != http.StatusNotFound {
						err = derr
					}
				}
			}
			if derr := client.Agents.Delete(ctx, agent.ID); derr != nil && err == nil {
				err = derr
			}
		}()
		if err := client.Deployments.Create(ctx, garrison.Deployment{
			Name: "sdk-go-playground-" + suffix, AgentID: agent.ID, HarnessProfileID: "hrn_builtin_fake", Environment: "dev",
		}, &dev); err != nil {
			return err
		}
		draft, err := client.Agents.SaveDraft(ctx, agent.ID, garrison.AgentRevision{Description: "Go SDK playground draft " + suffix})
		if err != nil {
			return err
		}
		if draft.State != garrison.AgentRevisionStateDraft {
			return fmt.Errorf("draft state %s", draft.State)
		}
		wait := true
		run, err := client.Agents.PlaygroundInvoke(ctx, agent.Name, garrison.PlaygroundInvokeRequest{
			Input: "Hello from the Go SDK playground", AgentRevisionID: draft.ID, Wait: &wait, WaitSeconds: 60,
		})
		if err != nil {
			return err
		}
		if run.Status != "Succeeded" {
			return fmt.Errorf("playground status %s", run.Status)
		}
		if run.Kind != garrison.RunKindPlayground {
			return fmt.Errorf("playground kind %s", run.Kind)
		}
		if run.AgentRevisionID == nil || *run.AgentRevisionID != draft.ID {
			return fmt.Errorf("playground revision %v, want %s", run.AgentRevisionID, draft.ID)
		}
		preview, err := client.Deployments.CompilePreview(ctx, dev.ID, garrison.CompilePreviewRequest{Input: "Preview the draft", AgentRevisionID: draft.ID})
		if err != nil {
			return err
		}
		if preview.AgentRevisionID == nil || *preview.AgentRevisionID != draft.ID {
			return fmt.Errorf("preview revision %v, want %s", preview.AgentRevisionID, draft.ID)
		}
		if preview.DeploymentID != dev.ID {
			return fmt.Errorf("preview deployment %s, want %s", preview.DeploymentID, dev.ID)
		}
		return nil
	})
	check("cleanup", func(ctx context.Context) error {
		if conversationDeploymentID != "" {
			if err := client.Deployments.Delete(ctx, conversationDeploymentID); err != nil {
				return err
			}
		}
		if deploymentID != "" {
			if err := client.Deployments.Delete(ctx, deploymentID); err != nil {
				return err
			}
		}
		if agentID != "" {
			return client.Agents.Delete(ctx, agentID)
		}
		return nil
	})

	fmt.Printf("\nPassed: %d  Failed: %d\n", passed, len(failures))
	for _, f := range failures {
		fmt.Println("  FAIL " + f)
	}
	if len(failures) > 0 {
		os.Exit(1)
	}
}

// waitPipelineRun waits until a pipeline run reaches status (or any terminal status) and fails otherwise.
func waitPipelineRun(ctx context.Context, client *garrison.Client, id, status string) (*garrison.PipelineRun, error) {
	deadline := time.Now().Add(90 * time.Second)
	for {
		run, err := client.PipelineRuns.Get(ctx, id, 20)
		if err != nil {
			return nil, err
		}
		if run.Status == status {
			return run, nil
		}
		terminal := run.Status == garrison.PipelineRunStatusSucceeded || run.Status == garrison.PipelineRunStatusFailed || run.Status == garrison.PipelineRunStatusCancelled || run.Status == garrison.PipelineRunStatusTimedOut
		if terminal || time.Now().After(deadline) {
			message := ""
			if run.ErrorMessage != nil {
				message = *run.ErrorMessage
			}
			return nil, fmt.Errorf("pipeline run %s is %s (%s), expected %s", id, run.Status, message, status)
		}
		time.Sleep(200 * time.Millisecond)
	}
}

// findExample looks for examples/agentic-apps/<relative> in the working directory and each directory above it.
func findExample(relative string) string {
	directory, err := os.Getwd()
	if err != nil {
		return ""
	}
	for {
		candidate := filepath.Join(directory, "examples", "agentic-apps", filepath.FromSlash(relative))
		if _, err := os.Stat(candidate); err == nil {
			return candidate
		}
		parent := filepath.Dir(directory)
		if parent == directory {
			return ""
		}
		directory = parent
	}
}
