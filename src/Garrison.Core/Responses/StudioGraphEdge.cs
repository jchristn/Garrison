namespace Garrison.Core.Responses
{
    using System;

    /// <summary>
    /// One edge of a draft graph: a Call edge of an app, a Peer line between org units, a Stage step of a pipeline, or a
    /// Keeps line from a keeper to its agent.
    /// </summary>
    public class StudioGraphEdge
    {
        /// <summary>
        /// App name for a Call edge; empty for other kinds.
        /// </summary>
        public string App { get; set; } = String.Empty;

        /// <summary>
        /// Calling agent name.
        /// </summary>
        public string From { get; set; } = String.Empty;

        /// <summary>
        /// Called agent name.
        /// </summary>
        public string To { get; set; } = String.Empty;

        /// <summary>
        /// Whether the edge allows fan-out. False for Peer, Stage, and Keeps edges.
        /// </summary>
        public bool FanOut { get; set; } = true;

        /// <summary>
        /// For a Call edge, the delegation depth the edge needs: one plus the longest chain of calls below the called member
        /// (minimum 1). 0 for Peer, Stage, and Keeps edges.
        /// </summary>
        public int Depth { get; set; } = 1;

        /// <summary>
        /// Call for an app edge (App, From, and To name agents); Peer for a peer line between two units of Organization
        /// (From and To name units); Stage for one step of Pipeline (BH-006: for Index 1, From is the pipeline name and To
        /// stage 1's agent; otherwise From is the previous stage's agent and To the agent of stage Index); Keeps from a
        /// keeper (From is the Mandate name) to the agent it keeps (To).
        /// </summary>
        public string Kind { get; set; } = "Call";

        /// <summary>
        /// For a Peer edge, the organization; otherwise null.
        /// </summary>
        public string? Organization { get; set; } = null;

        /// <summary>
        /// For a Stage edge, the pipeline name; otherwise null.
        /// </summary>
        public string? Pipeline { get; set; } = null;

        /// <summary>
        /// For a Stage edge, the 1-based position of the stage the edge leads to; otherwise null.
        /// </summary>
        public int? Index { get; set; } = null;

        /// <summary>
        /// For a Stage edge, whether a person reviews the result of the stage the edge leads to; otherwise null.
        /// </summary>
        public bool? RequiresReview { get; set; } = null;
    }
}
