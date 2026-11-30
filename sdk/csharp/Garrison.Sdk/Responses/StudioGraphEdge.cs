namespace Garrison.Sdk.Responses
{
    using System;

    /// <summary>
    /// One edge of a studio draft's graph: a Call one member of an app may make to another, a Peer line between org units,
    /// a Stage step of a pipeline, or a Keeps line from a keeper to its agent. Not thread-safe.
    /// </summary>
    public class StudioGraphEdge
    {
        #region Public-Members

        /// <summary>
        /// App name for a Call edge; empty for other kinds. Never null.
        /// </summary>
        public string App
        {
            get
            {
                return _App;
            }
            set
            {
                _App = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Source: the calling agent (Call), a unit (Peer), the pipeline name or the previous stage's agent (Stage), or the
        /// Mandate name (Keeps). Never null.
        /// </summary>
        public string From
        {
            get
            {
                return _From;
            }
            set
            {
                _From = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Target: the called agent (Call), a unit (Peer), the agent of stage Index (Stage), or the kept agent (Keeps). Never
        /// null.
        /// </summary>
        public string To
        {
            get
            {
                return _To;
            }
            set
            {
                _To = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Whether the caller may reach the callee through garrison_fan_out. Default true; false for Peer, Stage, and Keeps
        /// edges.
        /// </summary>
        public bool FanOut { get; set; } = true;

        /// <summary>
        /// For a Call edge, the delegation depth the edge needs: one plus the longest chain of calls below the called member
        /// (1 or more). Peer, Stage, and Keeps edges carry 0. Minimum 0; default 1. Values below 0 are raised to 0.
        /// </summary>
        public int Depth
        {
            get
            {
                return _Depth;
            }
            set
            {
                _Depth = Math.Max(0, value);
            }
        }

        /// <summary>
        /// Edge kind: Call (an app edge; App, From, and To name agents), Peer (a peer line between two units of
        /// Organization), Stage (one step of Pipeline), or Keeps (from a keeper's Mandate name to the agent it keeps).
        /// Default Call; null is stored as Call.
        /// </summary>
        public string Kind
        {
            get
            {
                return _Kind;
            }
            set
            {
                _Kind = String.IsNullOrEmpty(value) ? "Call" : value;
            }
        }

        /// <summary>
        /// For a Peer edge, the organization; otherwise null.
        /// </summary>
        public string? Organization { get; set; } = null;

        /// <summary>
        /// For a Stage edge, the pipeline name; otherwise null.
        /// </summary>
        public string? Pipeline { get; set; } = null;

        /// <summary>
        /// For a Stage edge, the 1-based position of the stage the edge leads to; otherwise null. For index 1, From is the
        /// pipeline name; otherwise From is the previous stage's agent.
        /// </summary>
        public int? Index { get; set; } = null;

        /// <summary>
        /// For a Stage edge, whether a person reviews the result of the stage the edge leads to; otherwise null.
        /// </summary>
        public bool? RequiresReview { get; set; } = null;

        #endregion

        #region Private-Members

        private string _App = String.Empty;
        private string _From = String.Empty;
        private string _To = String.Empty;
        private int _Depth = 1;
        private string _Kind = "Call";

        #endregion
    }
}
