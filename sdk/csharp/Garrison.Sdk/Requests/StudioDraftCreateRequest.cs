namespace Garrison.Sdk.Requests
{
    /// <summary>
    /// Start a studio draft, empty, from an existing app, or seeded from a manifest bundle. Not thread-safe.
    /// </summary>
    public class StudioDraftCreateRequest
    {
        #region Public-Members

        /// <summary>
        /// Title, or null for a generated one: the app name (FromApp, or the only AgenticApp a Manifest seed holds), or
        /// Untitled draft.
        /// </summary>
        public string? Title { get; set; } = null;

        /// <summary>
        /// App identifier or name to start from, or null for an empty draft. The app is exported with everything it
        /// references (members, their deployments, prompt templates, assets, and so on), one item per document. Needs Read
        /// on AgenticApp.
        /// </summary>
        public string? FromApp { get; set; } = null;

        /// <summary>
        /// A manifest bundle (multi-document YAML or JSON) to seed the draft with, or null to seed nothing: one item per
        /// document, created with the draft in one call. Cannot be combined with FromApp (400 ConflictingSeed). Secret
        /// documents are refused with SecretsNotAllowed, other kinds a draft cannot hold with UnsupportedKind, unparseable
        /// or unnamed documents with InvalidDocument, and duplicates with DuplicateDocument; a refused document
        /// creates nothing. When the manifest holds exactly one AgenticApp, the draft's target app is that app.
        /// </summary>
        public string? Manifest { get; set; } = null;

        /// <summary>
        /// The conversation the draft belongs to, or null.
        /// </summary>
        public string? ConversationId { get; set; } = null;

        #endregion
    }
}
