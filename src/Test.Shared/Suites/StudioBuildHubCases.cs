namespace Test.Shared.Suites
{
    using System;
    using System.Collections.Generic;
    using System.IO;
    using System.Linq;
    using System.Net.Http;
    using System.Threading;
    using System.Threading.Tasks;
    using Garrison.Core.Enumeration;
    using Garrison.Core.Enums;
    using Garrison.Core.Models;
    using Garrison.Core.Requests;
    using Garrison.Core.Responses;
    using Garrison.Core.Serialization;
    using Garrison.Server.Routes;
    using Test.Shared.Infrastructure;
    using Touchstone.Core;

    /// <summary>
    /// Build hub server cases (BH-004 to BH-006): graph preview of a manifest bundle without side effects, drafts seeded
    /// with a manifest in one call, and the Pipeline and Keeper nodes with Stage and Keeps edges of the draft graph.
    /// </summary>
    public static class StudioBuildHubCases
    {
        #region Public-Methods

        /// <summary>
        /// The cases for one provider, added to the studio suite.
        /// </summary>
        /// <param name="id">Suite identifier.</param>
        /// <param name="provider">Database provider.</param>
        /// <returns>Cases.</returns>
        public static List<TestCaseDescriptor> Cases(string id, DatabaseTypeEnum provider)
        {
            List<TestCaseDescriptor> cases = new List<TestCaseDescriptor>();
            cases.Add(new TestCaseDescriptor(id, "graph-preview", "graph-preview draws an org template and a pipeline manifest with every node and edge kind, marks every item inDraft, matches the graph of a draft seeded with the same manifest, creates nothing, and is StudioDraft Read in the scope map (" + provider + ")", ct => PreviewAsync(provider, ct)));
            cases.Add(new TestCaseDescriptor(id, "graph-preview-refusals", "graph-preview refuses Secret documents with SecretsNotAllowed, other kinds with UnsupportedKind, and empty, malformed, unnamed, or duplicate documents; another tenant gets 404 and a user without design permissions 403 (" + provider + ")", ct => RefusalsAsync(provider, ct)));
            cases.Add(new TestCaseDescriptor(id, "seeded-create", "A draft seeded with a manifest holds every document as an item based on live records, with the only app as its target; fromApp with manifest is ConflictingSeed; a refused document leaves no draft (" + provider + ")", ct => SeededAsync(provider, ct)));
            cases.Add(new TestCaseDescriptor(id, "graph-unchanged", "A draft without pipelines or mandates draws the same nodes, edges, and order as before, and leaves the new fields out of the JSON (" + provider + ")", ct => UnchangedAsync(provider, ct)));
            return cases;
        }

        #endregion

        #region Private-Methods

        private static string T(TestServerHost host)
        {
            return "/v1.0/api/tenants/" + host.TenantId;
        }

        private static string P(TestServerHost host)
        {
            return T(host) + "/studio/graph-preview";
        }

        private static string D(TestServerHost host)
        {
            return T(host) + "/studio/drafts";
        }

        private static void Code(TestResponse response, int status, string code, string what)
        {
            Assert.Equal(status, response.StatusCode, what + " status (" + response.Body + ")");
            Assert.True(response.Body.Contains(code, StringComparison.Ordinal), what + " answers " + code + ": " + response.Body);
        }

        private static string OrgTemplate()
        {
            string? directory = AppContext.BaseDirectory;
            while (directory != null && !Directory.Exists(Path.Combine(directory, "examples", "autonomous"))) directory = Path.GetDirectoryName(directory);
            string root = Assert.NotNull(directory, "Repository root with examples/autonomous");
            return File.ReadAllText(Path.Combine(root, "examples", "autonomous", "site-reliability-org", "org.yaml"));
        }

        private static string PipelineManifest()
        {
            return String.Join("\n", new[]
            {
                "apiVersion: garrison/v1",
                "kind: Agent",
                "metadata: { name: bh-writer }",
                "spec: { displayName: Writer }",
                "---",
                "apiVersion: garrison/v1",
                "kind: Agent",
                "metadata: { name: bh-editor }",
                "spec: { displayName: Editor }",
                "---",
                "apiVersion: garrison/v1",
                "kind: Agent",
                "metadata: { name: bh-publisher }",
                "spec: { displayName: Publisher }",
                "---",
                "apiVersion: garrison/v1",
                "kind: Pipeline",
                "metadata: { name: bh-publish }",
                "spec:",
                "  stages:",
                "    - { name: draft, agent: bh-writer }",
                "    - { name: edit, agent: bh-editor, requiresReview: true }",
                "    - { name: ship, agent: bh-publisher }",
                "---",
                "apiVersion: garrison/v1",
                "kind: AgenticApp",
                "metadata: { name: bh-desk }",
                "spec:",
                "  entry: bh-writer",
                "  members: [ { agent: bh-writer }, { agent: bh-editor } ]",
                "  edges: [ { from: bh-writer, to: bh-editor, fanOut: true } ]",
                ""
            });
        }

        private static string Doc(string kind, string name, string spec)
        {
            return "apiVersion: garrison/v1\nkind: " + kind + "\nmetadata:\n  name: " + name + "\nspec: " + spec + "\n";
        }

        private static async Task<int> DraftCountAsync(TestServerHost host, CancellationToken token)
        {
            EnumerationResult<StudioDraft> page = await HttpTestHelpers.SendAsync<EnumerationResult<StudioDraft>>(host.AdminClient, HttpMethod.Get, D(host) + "?maxResults=1000", null, 200, token).ConfigureAwait(false);
            return page.Objects.Count;
        }

        private static string Shape(StudioGraph graph)
        {
            IEnumerable<string> nodes = graph.Nodes.Select(n => n.Key + "|" + n.Kind + "|" + n.InDraft + "|" + n.Agent + "|" + n.Organization + "|" + n.ParentUnit + "|" + n.Lead + "|" + String.Join(",", n.UnitOf) + "|" + String.Join(",", n.MemberOf) + "|" + String.Join(",", n.EntryOf));
            IEnumerable<string> edges = graph.Edges.Select(e => e.Kind + "|" + e.App + "|" + e.From + "|" + e.To + "|" + e.FanOut + "|" + e.Depth + "|" + e.Organization + "|" + e.Pipeline + "|" + e.Index + "|" + e.RequiresReview);
            return String.Join("\n", nodes) + "\n--\n" + String.Join("\n", edges);
        }

        private static async Task PreviewAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, null, token).ConfigureAwait(false))
            {
                string manifest = OrgTemplate() + "\n---\n" + PipelineManifest();
                int draftsBefore = await DraftCountAsync(host, token).ConfigureAwait(false);
                StudioGraph graph = await HttpTestHelpers.SendAsync<StudioGraph>(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = manifest }, 200, token).ConfigureAwait(false);
                Assert.True(graph.DraftId == String.Empty && graph.Version == 0, "A preview has no draft: " + graph.DraftId + " v" + graph.Version);
                foreach (string kind in new[] { "Organization", "OrgUnit", "AgenticApp", "Pipeline", "Agent", "Keeper" })
                    Assert.True(graph.Nodes.Any(n => n.Kind == kind), "A " + kind + " node: " + Shape(graph));
                foreach (string kind in new[] { "Call", "Peer", "Stage", "Keeps" })
                    Assert.True(graph.Edges.Any(e => e.Kind == kind), "A " + kind + " edge: " + Shape(graph));
                Assert.True(graph.Nodes.All(n => n.InDraft && !n.Deleted), "Every node of a preview is in the draft: " + Shape(graph));
                List<string> order = graph.Nodes.Select(n => n.Kind).Distinct().ToList();
                Assert.Equal("Organization,OrgUnit,AgenticApp,Pipeline,Agent,Keeper", String.Join(",", order), "Node order by kind");

                // The org template: units with parent lines, leads, peers, and one keeper per mandate.
                StudioGraphNode latency = Assert.NotNull(graph.Nodes.FirstOrDefault(n => n.Key == "OrgUnit/site-reliability-org/latency"), "The latency unit");
                Assert.True(latency.ParentUnit == "reliability" && latency.Lead == "latency-keeper" && latency.Organization == "site-reliability-org", "Unit fields: " + Serializer.Serialize(latency));
                Assert.Equal(2, graph.Edges.Count(e => e.Kind == "Peer" && e.From == "latency"), "Latency's two peer lines");
                Assert.Equal(5, graph.Nodes.Count(n => n.Kind == "Keeper"), "One keeper per Mandate document");
                StudioGraphNode keeper = Assert.NotNull(graph.Nodes.FirstOrDefault(n => n.Key == "Mandate/reliability-lead-brief"), "The lead's keeper, keyed Mandate/name");
                Assert.True(keeper.Kind == "Keeper" && keeper.Name == "reliability-lead-brief" && keeper.Agent == "reliability-lead", "Keeper fields: " + Serializer.Serialize(keeper));
                StudioGraphEdge keeps = Assert.NotNull(graph.Edges.FirstOrDefault(e => e.Kind == "Keeps" && e.From == "reliability-lead-brief"), "The lead's keeps edge");
                Assert.True(keeps.To == "reliability-lead" && !keeps.FanOut && keeps.Depth == 0 && keeps.Pipeline == null && keeps.Index == null && keeps.RequiresReview == null, "Keeps edge: " + Serializer.Serialize(keeps));
                Assert.True(graph.Nodes.Where(n => n.Kind != "Keeper").All(n => n.Agent == null), "Only keepers carry agent");

                // The pipeline: pipeline to stage 1, then stage to stage, with the review gate on its target stage.
                Assert.True(graph.Nodes.Any(n => n.Key == "Pipeline/bh-publish" && n.Kind == "Pipeline"), "The pipeline node");
                List<StudioGraphEdge> stages = graph.Edges.Where(e => e.Kind == "Stage" && e.Pipeline == "bh-publish").OrderBy(e => e.Index).ToList();
                Assert.Equal(3, stages.Count, "One stage edge per stage");
                Assert.True(stages[0].From == "bh-publish" && stages[0].To == "bh-writer" && stages[0].Index == 1 && stages[0].RequiresReview == false, "Stage 1: " + Serializer.Serialize(stages[0]));
                Assert.True(stages[1].From == "bh-writer" && stages[1].To == "bh-editor" && stages[1].Index == 2 && stages[1].RequiresReview == true, "Stage 2 is reviewed: " + Serializer.Serialize(stages[1]));
                Assert.True(stages[2].From == "bh-editor" && stages[2].To == "bh-publisher" && stages[2].Index == 3 && stages[2].RequiresReview == false && stages.All(e => !e.FanOut && e.Depth == 0 && e.App == String.Empty), "Stage 3: " + Serializer.Serialize(stages[2]));
                StudioGraphEdge call = Assert.NotNull(graph.Edges.FirstOrDefault(e => e.Kind == "Call"), "The app's call edge");
                Assert.True(call.App == "bh-desk" && call.From == "bh-writer" && call.To == "bh-editor" && call.FanOut && call.Depth == 1 && call.Pipeline == null && call.Index == null, "Call edge: " + Serializer.Serialize(call));
                StudioGraphNode writer = Assert.NotNull(graph.Nodes.FirstOrDefault(n => n.Key == "Agent/bh-writer"), "The writer");
                Assert.True(writer.EntryOf.Contains("bh-desk") && writer.MemberOf.Contains("bh-desk"), "App membership: " + Serializer.Serialize(writer));

                // Nothing was created.
                Assert.Equal(draftsBefore, await DraftCountAsync(host, token).ConfigureAwait(false), "A preview creates no draft");
                Assert.True(await host.Server.Context.Database.Agents.ReadByNameAsync(host.TenantId, "bh-writer", token).ConfigureAwait(false) == null, "A preview creates no agent");
                Assert.True(await host.Server.Context.Database.Organizations.ReadByNameAsync(host.TenantId, "site-reliability-org", token).ConfigureAwait(false) == null, "A preview creates no organization");

                // The same shape as GET .../graph of a draft seeded with the manifest.
                StudioDraft seeded = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Manifest = manifest }, 201, token).ConfigureAwait(false);
                StudioGraph drawn = await HttpTestHelpers.SendAsync<StudioGraph>(host.AdminClient, HttpMethod.Get, D(host) + "/" + seeded.Id + "/graph", null, 200, token).ConfigureAwait(false);
                // Stored items come back in the database's collation, so compare the lines without their order.
                Assert.Equal(String.Join("\n", Shape(graph).Split('\n').OrderBy(l => l, StringComparer.Ordinal)), String.Join("\n", Shape(drawn).Split('\n').OrderBy(l => l, StringComparer.Ordinal)), "Preview and draft graph agree");

                OperationScope? scope = host.Server.Context.Scopes.Find("POST", "/v1.0/api/tenants/{tenantId}/studio/graph-preview");
                Assert.True(scope != null && scope.ResourceType == ResourceTypeEnum.StudioDraft && scope.Operation == OperationTypeEnum.Read, "graph-preview is StudioDraft Read in the scope map");
            }
        }

        private static async Task RefusalsAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, null, token).ConfigureAwait(false))
            {
                string agent = Doc("Agent", "bh-ok", "{ displayName: Ok }");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = agent + "---\n" + Doc("Secret", "bh-key", "{ value: hunter2 }") }, token).ConfigureAwait(false), 400, "SecretsNotAllowed", "A Secret document");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = agent + "---\n" + Doc("Widget", "bh-thing", "{}") }, token).ConfigureAwait(false), 400, "UnsupportedKind", "A kind drafts do not hold");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = String.Empty }, token).ConfigureAwait(false), 400, "InvalidDocument", "An empty manifest");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = "kind: [unclosed" }, token).ConfigureAwait(false), 400, "InvalidDocument", "A manifest that does not parse");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = "apiVersion: garrison/v1\nkind: Agent\nspec: {}\n" }, token).ConfigureAwait(false), 400, "InvalidDocument", "A document without a name");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = agent + "---\n" + agent }, token).ConfigureAwait(false), 400, "DuplicateDocument", "The same document twice");
                TestResponse secret = await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = Doc("Secret", "bh-key", "{ value: hunter2 }") }, token).ConfigureAwait(false);
                Assert.True(!secret.Body.Contains("hunter2", StringComparison.Ordinal), "The refusal does not echo the secret value: " + secret.Body);

                Tenant other = await HttpTestHelpers.SendAsync<Tenant>(host.AdminClient, HttpMethod.Post, "/v1.0/api/tenants", new TenantRequest { Name = "Build Hub Other" }, 201, token).ConfigureAwait(false);
                await HttpTestHelpers.SendAsync<User>(host.AdminClient, HttpMethod.Post, "/v1.0/api/tenants/" + other.Id + "/users", new UserRequest { Email = "bh-outsider@example.com", Password = "password123", IsTenantAdmin = true }, 201, token).ConfigureAwait(false);
                using (HttpClient outsider = await host.UserClientAsync("bh-outsider@example.com", "password123", other.Id, token).ConfigureAwait(false))
                {
                    Assert.Equal(404, (await HttpTestHelpers.SendAsync(outsider, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = agent }, token).ConfigureAwait(false)).StatusCode, "Another tenant's preview route");
                    StudioGraph theirs = await HttpTestHelpers.SendAsync<StudioGraph>(outsider, HttpMethod.Post, "/v1.0/api/tenants/" + other.Id + "/studio/graph-preview", new StudioGraphPreviewRequest { Manifest = agent }, 200, token).ConfigureAwait(false);
                    Assert.True(theirs.Nodes.Count == 1 && theirs.Nodes[0].Key == "Agent/bh-ok", "Their own tenant previews");
                }

                await HttpTestHelpers.SendAsync<User>(host.AdminClient, HttpMethod.Post, T(host) + "/users", new UserRequest { Email = "bh-nobody@example.com", Password = "password123" }, 201, token).ConfigureAwait(false);
                using (HttpClient nobody = await host.UserClientAsync("bh-nobody@example.com", "password123", host.TenantId, token).ConfigureAwait(false))
                {
                    Assert.Equal(403, (await HttpTestHelpers.SendAsync(nobody, HttpMethod.Post, P(host), new StudioGraphPreviewRequest { Manifest = agent }, token).ConfigureAwait(false)).StatusCode, "No Read on StudioDraft");
                }
            }
        }

        private static async Task SeededAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, null, token).ConfigureAwait(false))
            {
                await HttpTestHelpers.SendAsync<Agent>(host.AdminClient, HttpMethod.Post, T(host) + "/agents", new Agent { Name = "bh-editor", Description = "Live already." }, 201, token).ConfigureAwait(false);
                StudioDraft draft = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Manifest = PipelineManifest() }, 201, token).ConfigureAwait(false);
                Assert.True(draft.Version == 1 && draft.Status == StudioDraftStatusEnum.Open && draft.Items.Count == 5, "Created with every document: " + String.Join(", ", draft.Items.Select(i => i.Kind + "/" + i.Name)));
                Assert.True(draft.Items.All(i => i.Operation == StudioDraftOperationEnum.Upsert && i.Document.Contains("kind: " + i.Kind, StringComparison.Ordinal)), "Upserts of normalized documents");
                Assert.True(draft.Items.Single(i => i.Name == "bh-editor").BaseHash != null && draft.Items.Single(i => i.Name == "bh-writer").BaseHash == null, "Items are based on live records, like PUT items");
                Assert.True(draft.TargetApp == "bh-desk" && draft.Title == "bh-desk", "The only app is the target and the title: " + draft.TargetApp + ", " + draft.Title);
                StudioDraftDiff diff = await HttpTestHelpers.SendAsync<StudioDraftDiff>(host.AdminClient, HttpMethod.Get, D(host) + "/" + draft.Id + "/diff", null, 200, token).ConfigureAwait(false);
                Assert.True(diff.Items.Count == 5 && diff.Items.Single(i => i.Name == "bh-writer").Change == "Create", "The seeded draft diffs like any draft: " + Serializer.Serialize(diff));

                StudioDraft titled = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Title = "Org from a template", Manifest = OrgTemplate() }, 201, token).ConfigureAwait(false);
                Assert.True(titled.Title == "Org from a template" && titled.TargetApp == null && titled.Items.Any(i => i.Kind == "Organization") && titled.Items.Count(i => i.Kind == "Mandate") == 5, "An org template seeds a draft");

                int before = await DraftCountAsync(host, token).ConfigureAwait(false);
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { FromApp = "bh-desk", Manifest = PipelineManifest() }, token).ConfigureAwait(false), 400, "ConflictingSeed", "fromApp with manifest");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Title = "Half", Manifest = PipelineManifest() + "---\n" + Doc("Secret", "bh-key", "{ value: x }") }, token).ConfigureAwait(false), 400, "SecretsNotAllowed", "A Secret after good documents");
                Code(await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Title = "Half", Manifest = Doc("Agent", "bh-first", "{}") + "---\n" + Doc("Tenant", "bh-tenant", "{}") }, token).ConfigureAwait(false), 400, "UnsupportedKind", "A kind drafts do not hold");
                Assert.Equal(before, await DraftCountAsync(host, token).ConfigureAwait(false), "A refused seed leaves no draft");
                EnumerationResult<StudioDraft> all = await HttpTestHelpers.SendAsync<EnumerationResult<StudioDraft>>(host.AdminClient, HttpMethod.Get, D(host) + "?maxResults=1000", null, 200, token).ConfigureAwait(false);
                Assert.True(all.Objects.All(d => d.Title != "Half"), "No half-created draft");

                StudioDraft empty = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Title = "Still empty", Manifest = "  " }, 201, token).ConfigureAwait(false);
                Assert.True(empty.Items.Count == 0 && empty.TargetApp == null, "A blank manifest seeds nothing");
            }
        }

        private static async Task UnchangedAsync(DatabaseTypeEnum provider, CancellationToken token)
        {
            await using (TestServerHost host = await TestServerHost.StartAsync(provider, null, token).ConfigureAwait(false))
            {
                string org = Doc("Organization", "bh-org", "{ units: [ { name: top, lead: bh-lead, members: [ { agent: bh-helper } ], units: [ { name: left, lead: bh-left, peers: [ right ] }, { name: right, lead: bh-right } ] } ] }");
                string app = Doc("AgenticApp", "bh-app", "{ entry: bh-lead, members: [ { agent: bh-lead }, { agent: bh-helper } ], edges: [ { from: bh-lead, to: bh-helper } ] }");
                StudioDraft draft = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Post, D(host), new StudioDraftCreateRequest { Title = "Old shape" }, 201, token).ConfigureAwait(false);
                draft = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Put, D(host) + "/" + draft.Id + "/items/Organization/bh-org", new StudioDraftItemRequest { Version = draft.Version, Document = org }, 200, token).ConfigureAwait(false);
                draft = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Put, D(host) + "/" + draft.Id + "/items/AgenticApp/bh-app", new StudioDraftItemRequest { Version = draft.Version, Document = app }, 200, token).ConfigureAwait(false);
                draft = await HttpTestHelpers.SendAsync<StudioDraft>(host.AdminClient, HttpMethod.Put, D(host) + "/" + draft.Id + "/items/Agent/bh-lead", new StudioDraftItemRequest { Version = draft.Version, Document = Doc("Agent", "bh-lead", "{ capabilities: [ pandoc ] }") }, 200, token).ConfigureAwait(false);
                TestResponse raw = await HttpTestHelpers.SendAsync(host.AdminClient, HttpMethod.Get, D(host) + "/" + draft.Id + "/graph", null, token).ConfigureAwait(false);
                Assert.Equal(200, raw.StatusCode, "Graph (" + raw.Body + ")");
                StudioGraph graph = Assert.NotNull(Serializer.Deserialize<StudioGraph>(raw.Body), "Graph body");
                string expected = String.Join("\n", new[]
                {
                    "Organization/bh-org|Organization|True|||||||",
                    "OrgUnit/bh-org/left|OrgUnit|True||bh-org|top|bh-left|||",
                    "OrgUnit/bh-org/right|OrgUnit|True||bh-org|top|bh-right|||",
                    "OrgUnit/bh-org/top|OrgUnit|True||bh-org||bh-lead|||",
                    "AgenticApp/bh-app|AgenticApp|True|||||||",
                    "Agent/bh-helper|Agent|False|||||bh-org/top|bh-app|",
                    "Agent/bh-lead|Agent|True|||||bh-org/top|bh-app|bh-app",
                    "Agent/bh-left|Agent|False|||||bh-org/left||",
                    "Agent/bh-right|Agent|False|||||bh-org/right||",
                    "--",
                    "Call|bh-app|bh-lead|bh-helper|True|1||||",
                    "Peer||left|right|False|0|bh-org|||"
                });
                Assert.Equal(expected, Shape(graph), "The 0.3.0 graph shape");
                Assert.True(graph.Nodes.Single(n => n.Key == "Agent/bh-lead").Capabilities.SequenceEqual(new[] { "pandoc" }), "Capabilities still drawn");
                foreach (string field in new[] { "\"pipeline\"", "\"index\"", "\"requiresReview\"", "\"agent\"" })
                    Assert.True(!raw.Body.Contains(field, StringComparison.Ordinal), "No " + field + " in a graph without pipelines or keepers: " + raw.Body);
            }
        }

        #endregion
    }
}
