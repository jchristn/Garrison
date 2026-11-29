namespace Garrison.Worker.Execution
{
    using System;
    using System.IO;

    /// <summary>
    /// Thrown when a download, archive, or upload passes its configured size limit while it streams, so the worker stops
    /// reading or writing at the limit instead of buffering the whole transfer first. A subclass of
    /// <see cref="IOException"/>, so callers that already treat an oversized transfer as an I/O failure keep working.
    /// </summary>
    public class TransferLimitExceededException : IOException
    {
        #region Public-Members

        /// <summary>
        /// The limit that was passed, in bytes. Zero when unknown.
        /// </summary>
        public long LimitBytes { get; } = 0;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        public TransferLimitExceededException() : base("The transfer passed its size limit.")
        {
        }

        /// <summary>
        /// Instantiate with a message.
        /// </summary>
        /// <param name="message">Message naming what passed the limit.</param>
        public TransferLimitExceededException(string message) : base(message)
        {
        }

        /// <summary>
        /// Instantiate with a message and the limit.
        /// </summary>
        /// <param name="message">Message naming what passed the limit.</param>
        /// <param name="limitBytes">The limit in bytes.</param>
        public TransferLimitExceededException(string message, long limitBytes) : base(message)
        {
            LimitBytes = limitBytes;
        }

        /// <summary>
        /// Instantiate with a message and an inner exception.
        /// </summary>
        /// <param name="message">Message naming what passed the limit.</param>
        /// <param name="inner">Inner exception.</param>
        public TransferLimitExceededException(string message, Exception inner) : base(message, inner)
        {
        }

        #endregion
    }
}
