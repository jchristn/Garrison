namespace Garrison.Core.Requests
{
    /// <summary>
    /// Body of POST .../studio/drafts (AD7.2).
    /// </summary>
    public class StudioDraftCreateRequest
    {
        /// <summary>
        /// Title, up to 256 characters. Default: the app name (FromApp, or the only AgenticApp a manifest seed holds), or "Untitled draft".
        /// </summary>
        public string? Title { get; set; } = null;

        /// <summary>
        /// An existing app to start from: the draft gets its export with every record it needs. Null starts empty.
        /// </summary>
        public string? FromApp { get; set; } = null;

        /// <summary>
        /// A manifest bundle (multi-document YAML or JSON) to seed the draft with (BH-005): one item per document, created
        /// with the draft in one call and checked like PUT items. Secret documents are refused with SecretsNotAllowed and
        /// other kinds a draft cannot hold with UnsupportedKind; a refused document creates nothing. Cannot be combined
        /// with FromApp (400 ConflictingSeed). Null or empty seeds nothing.
        /// </summary>
        public string? Manifest { get; set; } = null;

        /// <summary>
        /// The architect conversation working on the draft, or null.
        /// </summary>
        public string? ConversationId { get; set; } = null;
    }
}
