namespace Garrison.Core.Database
{
    using System;
    using System.Collections.Generic;
    using Garrison.Core.Database.Sql;

    /// <summary>
    /// Resolves raw table names to prefixed, quoted, optionally schema-qualified references. Thread-safe.
    /// </summary>
    public class TableCatalog
    {
        #region Public-Members

        /// <summary>
        /// Every data table in the schema, unprefixed.
        /// </summary>
        public static IReadOnlyList<string> AllTables
        {
            get
            {
                return _AllTables;
            }
        }

        /// <summary>
        /// Optional schema.
        /// </summary>
        public string? Schema { get; }

        /// <summary>
        /// Table name prefix.
        /// </summary>
        public string Prefix { get; }

        #endregion

        #region Private-Members

        private static readonly List<string> _AllTables = new List<string>
        {
                "credential_leases",
                "effect_operations",
                "run_database_usage",
                "effect_checkpoints",
                "tenants",
                "users",
                "credentials",
                "authsessions",
                "userroles",
                "permissions",
                "permission_resource_types",
                "permission_operation_types",
                "rolepermissionmaps",
                "userroleassignments",
                "credentialscopeassignments",
                "audit_records",
                "request_history",
                "request_history_headers",
                "harness_profiles",
                "harness_profile_args",
                "harness_profile_env",
                "harness_profile_files",
                "harness_profile_exit_codes",
                "harness_profile_probe_args",
                "harness_profile_cred_env",
                "prompt_templates",
                "prompt_template_variables",
                "prompt_template_versions",
                "mcp_servers",
                "mcp_server_args",
                "mcp_server_env",
                "mcp_server_headers",
                "mcp_server_required_tools",
                "secrets",
                "workspace_templates",
                "workspace_template_files",
                "artifact_stores",
                "artifacts", "run_checkpoints", "mcp_tests", "mcp_test_tools",
                "deployment_artifact_globs",
                "model_prices",
                "usage_quotas",
                "run_usage",
                "agents",
                "agent_skills",
                "agent_tags",
                "agent_delegation_allowlist",
                "deployments",
                "deployment_prompt_bindings",
                "deployment_resource_bindings",
                "deployment_arg_overrides",
                "deployment_env_overrides",
                "deployment_file_overrides",
                "deployment_node_selectors",
                "deployment_parameters",
                "deployment_run_overrides",
                "node_pools",
                "node_pool_tenants",
                "nodes",
                "node_labels",
                "node_capabilities",
                "node_executors",
                "runs",
                "run_parameters",
                "run_requirements",
                "run_template_versions",
                "run_events",
                "coordination_leases",
                "cluster_settings",
                "manifest_applies",
                "manifest_apply_items",
                "manifest_apply_changes",
                "manifest_apply_warnings",
                "request_nonces",
                "rate_limit_buckets",
                "mcp_sessions",
                "backplane_messages",
                "control_nodes",
                "conversations",
                "deployment_approval_rules",
                "approvals",
                "pipelines",
                "pipeline_stages",
                "pipeline_stage_parameters",
                "pipeline_runs",
                "pipeline_run_stages",
                "pipeline_run_stage_parameters",
                "pipeline_reviews",
                "run_child_waits",
                "deployment_egress_rules",
                "triggers",
                "trigger_fires",
                "notification_endpoints",
                "notification_endpoint_events",
                "notification_deliveries",
                "notification_cursors",
                "agent_revisions",
                "agent_revision_prompt_pins",
                "agent_revision_allowlist",
                "agent_revision_capabilities",
                "agent_revision_tags",
                "tenant_environments",
                "promotion_records",
                "promotion_record_items",
                "agent_assets",
                "agent_asset_tags",
                "agent_asset_versions",
                "agent_asset_version_files",
                "agent_asset_blobs",
                "agent_revision_asset_pins",
                "harness_profile_asset_placements",
                "conversation_file_spaces",
                "conversation_files",
                "conversation_file_versions",
                "file_space_blobs",
                "capability_descriptors",
                "capability_descriptor_tags",
                "capability_descriptor_requirements",
                "harness_profile_tool_probes",
                "fan_out_groups",
                "fan_out_group_members",
                "agentic_apps",
                "agentic_app_members",
                "agentic_app_edges",
                "agentic_app_environments",
                "agentic_app_starter_prompts",
                "app_revisions",
                "app_revision_members",
                "app_revision_edges",
                "app_sessions",
                "studio_drafts",
                "studio_draft_items",
                "studio_draft_layout",
                "deployment_inference_endpoints",
                "deployment_inference_credentials",
                "harness_runtime_settings",
                "harness_runtime_credentials",
                "mandates",
                "mandate_revisions",
                "mandate_revision_signals",
                "mandate_ticks",
                "escalations",
                "escalation_options",
                "freezes",
                "memory_entries",
                "memory_entry_tags",
                "reports",
                "report_metrics",
                "report_issues",
                "report_decisions",
                "agent_messages",
                "agent_message_artifacts",
                "organizations",
                "org_units",
                "org_unit_members",
                "org_unit_peer_lines",
                "org_unit_budgets",
                "org_credential_grants",
                "org_revisions",
                "org_revision_units",
                "org_revision_members",
                "org_revision_peer_lines",
                "org_revision_budgets",
                "org_revision_mandates",
                "change_rules",
                "change_rule_classes",
                "change_rule_limits",
                "eval_sets",
                "eval_set_tags",
                "eval_cases",
                "eval_case_checks",
                "eval_case_files",
                "eval_runs",
                "eval_case_results",
                "eval_case_check_results",
                "shadow_trials",
                "canary_releases",
                "canary_release_steps",
        };

        private readonly SqlDialect _Dialect;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="prefix">Table name prefix, or null for none.</param>
        /// <param name="schema">Optional schema.</param>
        /// <param name="dialect">Dialect.</param>
        /// <exception cref="ArgumentNullException">Thrown when dialect is null.</exception>
        public TableCatalog(string? prefix, string? schema, SqlDialect dialect)
        {
            _Dialect = dialect ?? throw new ArgumentNullException(nameof(dialect));
            Prefix = prefix ?? String.Empty;
            Schema = String.IsNullOrWhiteSpace(schema) ? null : schema;
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// Prefixed raw table name.
        /// </summary>
        /// <param name="rawName">Unprefixed name.</param>
        /// <returns>Prefixed name.</returns>
        public string RawName(string rawName)
        {
            if (String.IsNullOrEmpty(rawName)) throw new ArgumentNullException(nameof(rawName));
            return Prefix + rawName;
        }

        /// <summary>
        /// Quoted, prefixed, optionally schema-qualified reference.
        /// </summary>
        /// <param name="rawName">Unprefixed name.</param>
        /// <returns>Reference.</returns>
        public string Reference(string rawName)
        {
            return _Dialect.QualifiedReference(Schema, RawName(rawName));
        }

        #endregion
    }
}
