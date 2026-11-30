namespace Garrison.Sdk.Requests
{
    using System;

    /// <summary>
    /// Draw a manifest bundle as a studio graph without creating anything. Not thread-safe.
    /// </summary>
    public class StudioGraphPreviewRequest
    {
        #region Public-Members

        /// <summary>
        /// Multi-document YAML (or JSON) manifest. Required. Every document must be a kind a draft may hold. Never null.
        /// </summary>
        public string Manifest
        {
            get
            {
                return _Manifest;
            }
            set
            {
                _Manifest = value ?? String.Empty;
            }
        }

        #endregion

        #region Private-Members

        private string _Manifest = String.Empty;

        #endregion
    }
}
