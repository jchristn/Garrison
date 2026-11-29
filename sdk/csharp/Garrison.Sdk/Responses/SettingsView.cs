namespace Garrison.Sdk.Responses
{
    using System;
    using System.Collections.Generic;
    using Garrison.Sdk.Enums;

    /// <summary>
    /// Settings with metadata.
    /// </summary>
    public class SettingsView
    {
        /// <summary>
        /// Settings file path.
        /// </summary>
        public string? SettingsFile { get; set; } = null;

        /// <summary>
        /// Whether file settings can be saved.
        /// </summary>
        public bool SettingsFileWritable { get; set; } = true;

        /// <summary>
        /// Where a read-only settings file is managed: Kubernetes (a ConfigMap) or File (a read-only file such as a
        /// Docker Compose bind mount). Null when the file is writable.
        /// </summary>
        public string? SettingsFileManagedBy { get; set; } = null;

        /// <summary>
        /// Where a person changes a read-only settings file (Cluster.SettingsFileHint), or null.
        /// </summary>
        public string? SettingsFileHint { get; set; } = null;

        /// <summary>
        /// Whether a restart-required change was saved since start.
        /// </summary>
        public bool RestartPending { get; set; } = false;

        /// <summary>
        /// Fields.
        /// </summary>
        public List<SettingField> Fields { get; set; } = new List<SettingField>();
    }
}
