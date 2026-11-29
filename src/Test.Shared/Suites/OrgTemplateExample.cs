namespace Test.Shared.Suites
{
    using System;
    using System.Collections.Generic;
    using Garrison.Core.Enums;

    /// <summary>
    /// One organization template under examples/autonomous and what one round of its scripted ticks should show, for
    /// <see cref="AutonomyExampleCases.OrganizationTemplatesAsync"/>. Immutable after construction.
    /// </summary>
    internal class OrgTemplateExample
    {
        #region Internal-Members

        /// <summary>
        /// Directory under examples/autonomous that holds org.yaml and fake-harness.yaml.
        /// </summary>
        internal string Directory { get; }

        /// <summary>
        /// Name of the organization the manifest creates.
        /// </summary>
        internal string Organization { get; }

        /// <summary>
        /// Number of units in the published organization, the root included. At least 1.
        /// </summary>
        internal int UnitCount { get; }

        /// <summary>
        /// The outcome each mandate's scripted tick completes with, by mandate name.
        /// </summary>
        internal Dictionary<string, TickOutcomeEnum> Outcomes { get; }

        /// <summary>
        /// The recipient of the message each sending agent's tick sends, by sender agent name. Empty when no tick sends one.
        /// </summary>
        internal Dictionary<string, string> Messages { get; }

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="directory">Directory under examples/autonomous.</param>
        /// <param name="organization">Organization name.</param>
        /// <param name="unitCount">Unit count, the root included.</param>
        /// <param name="outcomes">Expected tick outcome by mandate name.</param>
        /// <param name="messages">Expected message recipient by sender agent name.</param>
        /// <exception cref="ArgumentNullException">A string or dictionary argument is null.</exception>
        /// <exception cref="ArgumentOutOfRangeException">unitCount is below 1.</exception>
        internal OrgTemplateExample(string directory, string organization, int unitCount, Dictionary<string, TickOutcomeEnum> outcomes, Dictionary<string, string> messages)
        {
            if (unitCount < 1) throw new ArgumentOutOfRangeException(nameof(unitCount), "An organization has at least its root unit.");
            Directory = directory ?? throw new ArgumentNullException(nameof(directory));
            Organization = organization ?? throw new ArgumentNullException(nameof(organization));
            UnitCount = unitCount;
            Outcomes = outcomes ?? throw new ArgumentNullException(nameof(outcomes));
            Messages = messages ?? throw new ArgumentNullException(nameof(messages));
        }

        #endregion
    }
}
