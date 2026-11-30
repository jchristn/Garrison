namespace Garrison.Core.Requests
{
    using System;

    /// <summary>
    /// Body of POST .../studio/graph-preview (BH-004): a manifest bundle to draw as a graph without creating anything.
    /// </summary>
    public class StudioGraphPreviewRequest
    {
        /// <summary>
        /// Multi-document YAML (or JSON) manifest. Required. Every document must be a kind a draft may hold; Secret
        /// documents are refused with SecretsNotAllowed, any other kind with UnsupportedKind.
        /// </summary>
        public string Manifest { get; set; } = String.Empty;
    }
}
