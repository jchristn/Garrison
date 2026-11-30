namespace Garrison.Core.Responses
{
    using System;
    using System.Collections.Generic;

    /// <summary>
    /// A draft drawn as a graph (AD7.5, AD8, BH-006): agent, app, organization, unit, pipeline, and keeper nodes with their
    /// positions, and the call, peer, stage, and keeps edges between them. A graph preview (BH-004) has the same shape.
    /// </summary>
    public class StudioGraph
    {
        /// <summary>
        /// Draft identifier; empty for a graph preview.
        /// </summary>
        public string DraftId { get; set; } = String.Empty;

        /// <summary>
        /// Draft version the graph was read at; 0 for a graph preview.
        /// </summary>
        public int Version { get; set; } = 0;

        /// <summary>
        /// Nodes.
        /// </summary>
        public List<StudioGraphNode> Nodes { get; set; } = new List<StudioGraphNode>();

        /// <summary>
        /// Edges: Call, Peer, Stage, and Keeps.
        /// </summary>
        public List<StudioGraphEdge> Edges { get; set; } = new List<StudioGraphEdge>();
    }
}
