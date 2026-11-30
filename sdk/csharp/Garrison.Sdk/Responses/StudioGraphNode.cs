namespace Garrison.Sdk.Responses
{
    using System;
    using System.Collections.Generic;

    /// <summary>
    /// One node in a studio draft's graph: an agent, an app, an organization, an org unit, a pipeline, or a keeper.
    /// Not thread-safe.
    /// </summary>
    public class StudioGraphNode
    {
        #region Public-Members

        /// <summary>
        /// Node key: Agent/{name}, AgenticApp/{name}, Organization/{name}, OrgUnit/{organization}/{unit}, Pipeline/{name},
        /// or Mandate/{name} for a keeper. Never null.
        /// </summary>
        public string Key
        {
            get
            {
                return _Key;
            }
            set
            {
                _Key = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Agent, AgenticApp, Organization, OrgUnit, Pipeline, or Keeper (one per Mandate item). Never null.
        /// </summary>
        public string Kind
        {
            get
            {
                return _Kind;
            }
            set
            {
                _Kind = value ?? String.Empty;
            }
        }

        /// <summary>
        /// Resource name. Never null.
        /// </summary>
        public string Name
        {
            get
            {
                return _Name;
            }
            set
            {
                _Name = value ?? String.Empty;
            }
        }

        /// <summary>
        /// True when the draft holds an item for the node; false for a live agent an app refers to.
        /// </summary>
        public bool InDraft { get; set; } = false;

        /// <summary>
        /// True when the draft deletes the resource.
        /// </summary>
        public bool Deleted { get; set; } = false;

        /// <summary>
        /// Apps this agent is the entry agent of. Never null.
        /// </summary>
        public List<string> EntryOf
        {
            get
            {
                return _EntryOf;
            }
            set
            {
                _EntryOf = value ?? new List<string>();
            }
        }

        /// <summary>
        /// Apps this agent is a member of. Never null.
        /// </summary>
        public List<string> MemberOf
        {
            get
            {
                return _MemberOf;
            }
            set
            {
                _MemberOf = value ?? new List<string>();
            }
        }

        /// <summary>
        /// For an agent the draft holds: the capabilities its document names (host tools such as pandoc, AD7.8). Never null.
        /// </summary>
        public List<string> Capabilities
        {
            get
            {
                return _Capabilities;
            }
            set
            {
                _Capabilities = value ?? new List<string>();
            }
        }

        /// <summary>
        /// Horizontal canvas position, or null when the node was never placed.
        /// </summary>
        public double? X { get; set; } = null;

        /// <summary>
        /// Vertical canvas position, or null when the node was never placed.
        /// </summary>
        public double? Y { get; set; } = null;

        /// <summary>
        /// For an OrgUnit node, its organization; otherwise null.
        /// </summary>
        public string? Organization { get; set; } = null;

        /// <summary>
        /// For an OrgUnit node, its parent unit's name, or null for the root unit and for other kinds.
        /// </summary>
        public string? ParentUnit { get; set; } = null;

        /// <summary>
        /// For an OrgUnit node, its lead agent's name, or null.
        /// </summary>
        public string? Lead { get; set; } = null;

        /// <summary>
        /// For an Agent node, the units it leads or works in, as organization/unit. Never null.
        /// </summary>
        public List<string> UnitOf
        {
            get
            {
                return _UnitOf;
            }
            set
            {
                _UnitOf = value ?? new List<string>();
            }
        }

        /// <summary>
        /// For a Keeper node, the agent its mandate keeps, or null when the mandate names none; null for other kinds.
        /// </summary>
        public string? Agent { get; set; } = null;

        #endregion

        #region Private-Members

        private string _Key = String.Empty;
        private string _Kind = String.Empty;
        private string _Name = String.Empty;
        private List<string> _EntryOf = new List<string>();
        private List<string> _MemberOf = new List<string>();
        private List<string> _Capabilities = new List<string>();
        private List<string> _UnitOf = new List<string>();

        #endregion
    }
}
