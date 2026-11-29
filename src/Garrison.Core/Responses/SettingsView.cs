namespace Garrison.Core.Responses
{
    using System;
    using System.Collections.Generic;
    using Garrison.Core.Enums;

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
        /// Where the settings file is managed when the server may not write it (UXP2-203): Kubernetes (a ConfigMap) when
        /// the server runs in a Kubernetes pod, File (a read-only file, such as a Docker Compose bind mount) otherwise,
        /// and null when the file is writable.
        /// </summary>
        public string? SettingsFileManagedBy { get; set; } = null;

        /// <summary>
        /// Where a person changes a read-only settings file, from Cluster.SettingsFileHint (for example
        /// docker/server/garrison.json). Null when not configured.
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
