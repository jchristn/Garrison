namespace Garrison.Worker.Execution
{
    using System;
    using System.IO;
    using System.Threading;
    using System.Threading.Tasks;

    /// <summary>
    /// A pass-through stream that refuses any write which would take the inner stream past a byte limit, so an archive
    /// written through it stops at the limit (with <see cref="TransferLimitExceededException"/>) instead of growing until
    /// it is checked afterwards. Seeks pass through, so a ZIP writer can patch headers. The inner stream is not disposed
    /// with this one; the caller owns it. Not thread-safe, like the streams it wraps.
    /// </summary>
    public class SizeLimitedStream : Stream
    {
        #region Public-Members

        /// <summary>
        /// Most bytes the inner stream may hold. Minimum 0.
        /// </summary>
        public long MaxBytes
        {
            get
            {
                return _MaxBytes;
            }
        }

        /// <summary>
        /// True once a write was refused for passing the limit.
        /// </summary>
        public bool Exceeded
        {
            get
            {
                return _Exceeded;
            }
        }

        /// <inheritdoc />
        public override bool CanRead
        {
            get
            {
                return _Inner.CanRead;
            }
        }

        /// <inheritdoc />
        public override bool CanSeek
        {
            get
            {
                return _Inner.CanSeek;
            }
        }

        /// <inheritdoc />
        public override bool CanWrite
        {
            get
            {
                return _Inner.CanWrite;
            }
        }

        /// <inheritdoc />
        public override long Length
        {
            get
            {
                return _Inner.Length;
            }
        }

        /// <inheritdoc />
        public override long Position
        {
            get
            {
                return _Inner.Position;
            }
            set
            {
                _Inner.Position = value;
            }
        }

        #endregion

        #region Private-Members

        private readonly Stream _Inner;
        private readonly long _MaxBytes;
        private long _Written = 0;
        private bool _Exceeded = false;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="inner">Writable inner stream; not disposed with this stream.</param>
        /// <param name="maxBytes">Most bytes the inner stream may hold. Values below 0 are treated as 0.</param>
        /// <exception cref="ArgumentNullException">Thrown when inner is null.</exception>
        public SizeLimitedStream(Stream inner, long maxBytes)
        {
            _Inner = inner ?? throw new ArgumentNullException(nameof(inner));
            _MaxBytes = Math.Max(0, maxBytes);
        }

        #endregion

        #region Public-Methods

        /// <inheritdoc />
        public override void Flush()
        {
            _Inner.Flush();
        }

        /// <inheritdoc />
        public override Task FlushAsync(CancellationToken cancellationToken)
        {
            return _Inner.FlushAsync(cancellationToken);
        }

        /// <inheritdoc />
        public override int Read(byte[] buffer, int offset, int count)
        {
            return _Inner.Read(buffer, offset, count);
        }

        /// <inheritdoc />
        public override long Seek(long offset, SeekOrigin origin)
        {
            return _Inner.Seek(offset, origin);
        }

        /// <inheritdoc />
        public override void SetLength(long value)
        {
            Check(value - Position);
            _Inner.SetLength(value);
        }

        /// <inheritdoc />
        public override void Write(byte[] buffer, int offset, int count)
        {
            Check(count);
            _Inner.Write(buffer, offset, count);
            _Written += count;
        }

        /// <inheritdoc />
        public override void Write(ReadOnlySpan<byte> buffer)
        {
            Check(buffer.Length);
            _Inner.Write(buffer);
            _Written += buffer.Length;
        }

        /// <inheritdoc />
        public override async Task WriteAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
        {
            Check(count);
            await _Inner.WriteAsync(buffer.AsMemory(offset, count), cancellationToken).ConfigureAwait(false);
            _Written += count;
        }

        /// <inheritdoc />
        public override async ValueTask WriteAsync(ReadOnlyMemory<byte> buffer, CancellationToken cancellationToken = default)
        {
            Check(buffer.Length);
            await _Inner.WriteAsync(buffer, cancellationToken).ConfigureAwait(false);
            _Written += buffer.Length;
        }

        #endregion

        #region Private-Methods

        private void Check(long count)
        {
            long end = CanSeek ? _Inner.Position + count : _Written + count;
            if (end > _MaxBytes || _Exceeded)
            {
                _Exceeded = true;
                throw new TransferLimitExceededException("The archive passed the limit of " + _MaxBytes + " bytes.", _MaxBytes);
            }
        }

        #endregion
    }
}
