namespace Garrison.Worker.Hosting
{
    using System;
    using System.IO;
    using System.Threading;

    /// <summary>
    /// Decides whether the volume holding a directory has enough free space for the worker to lease runs. The free space
    /// is read with <see cref="DriveInfo"/> at most once per <see cref="CacheMilliseconds"/>, so the check is cheap enough
    /// to make before every lease request. A change between open and closed is logged once, not on every check.
    /// Thread-safe.
    /// </summary>
    public class DiskSpaceGate
    {
        #region Public-Members

        /// <summary>
        /// Directory whose volume is checked, normally the worker's work root. It need not exist yet: the nearest existing
        /// parent is checked instead.
        /// </summary>
        public string Path { get; }

        /// <summary>
        /// Free bytes the volume must keep for the gate to stay open. 0 disables the check and the gate is always open.
        /// Minimum 0.
        /// </summary>
        public long MinFreeBytes { get; }

        /// <summary>
        /// How long one reading of the free space is reused, in milliseconds. Minimum 0 (read on every check), maximum
        /// 60000, default 5000.
        /// </summary>
        public int CacheMilliseconds
        {
            get
            {
                return _CacheMilliseconds;
            }
            set
            {
                _CacheMilliseconds = Math.Clamp(value, 0, 60000);
            }
        }

        /// <summary>
        /// Optional replacement for the free space reading, given the checked directory and returning its volume's free
        /// bytes. Null reads <see cref="DriveInfo.AvailableFreeSpace"/>. Used by tests. A probe that throws
        /// <see cref="IOException"/> or <see cref="UnauthorizedAccessException"/> closes the gate, since a volume whose
        /// free space cannot be read is not one to run work on.
        /// </summary>
        public Func<string, long>? FreeBytesProbe { get; set; } = null;

        /// <summary>
        /// Free bytes at the last reading, or -1 before the first reading or when the last one failed.
        /// </summary>
        public long LastFreeBytes
        {
            get
            {
                return Interlocked.Read(ref _LastFreeBytes);
            }
        }

        /// <summary>
        /// Whether the last check found enough free space. True before the first check.
        /// </summary>
        public bool Open
        {
            get
            {
                return Volatile.Read(ref _Open) == 1;
            }
        }

        #endregion

        #region Private-Members

        private readonly Action<string>? _Warn;
        private readonly Action<string>? _Info;
        private readonly object _Lock = new object();
        private int _CacheMilliseconds = 5000;
        private long _LastFreeBytes = -1;
        private long _CheckedTicks = 0;
        private int _Open = 1;
        private bool _Checked = false;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate.
        /// </summary>
        /// <param name="path">Directory whose volume is checked.</param>
        /// <param name="minFreeBytes">Free bytes the volume must keep; 0 or less disables the check.</param>
        /// <param name="warn">Optional callback for the message logged when the gate closes.</param>
        /// <param name="info">Optional callback for the message logged when the gate opens again.</param>
        /// <exception cref="ArgumentNullException">Thrown when path is null.</exception>
        public DiskSpaceGate(string path, long minFreeBytes, Action<string>? warn = null, Action<string>? info = null)
        {
            if (path == null) throw new ArgumentNullException(nameof(path));
            Path = System.IO.Path.GetFullPath(path);
            MinFreeBytes = Math.Max(0, minFreeBytes);
            _Warn = warn;
            _Info = info;
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// Check the free space, reading it again only when the cached reading is older than
        /// <see cref="CacheMilliseconds"/>, and log a change between open and closed.
        /// </summary>
        /// <returns>True when the worker may lease.</returns>
        public bool Check()
        {
            if (MinFreeBytes <= 0) return true;
            long now = Environment.TickCount64;
            lock (_Lock)
            {
                if (_Checked && now - _CheckedTicks < _CacheMilliseconds) return _Open == 1;
                _Checked = true;
                _CheckedTicks = now;
                long free;
                string? failure = null;
                try
                {
                    free = ReadFreeBytes();
                }
                catch (Exception e) when (e is IOException || e is UnauthorizedAccessException || e is ArgumentException)
                {
                    free = -1;
                    failure = e.Message;
                }
                Interlocked.Exchange(ref _LastFreeBytes, free);
                bool open = failure == null && free >= MinFreeBytes;
                int previous = Interlocked.Exchange(ref _Open, open ? 1 : 0);
                if (previous == 1 && !open)
                {
                    _Warn?.Invoke(failure != null
                        ? "cannot read the free space of the volume holding " + Path + " (" + failure + "); not leasing runs until it can be read. Set MinFreeDiskBytes to 0 to skip this check."
                        : "the volume holding " + Path + " has " + free + " bytes free, below MinFreeDiskBytes " + MinFreeBytes + "; not leasing runs until space returns");
                }
                else if (previous == 0 && open)
                {
                    _Info?.Invoke("the volume holding " + Path + " has " + free + " bytes free again; leasing resumes");
                }
                return open;
            }
        }

        #endregion

        #region Private-Methods

        private long ReadFreeBytes()
        {
            string directory = Path;
            while (!Directory.Exists(directory))
            {
                string? parent = System.IO.Path.GetDirectoryName(directory);
                if (String.IsNullOrEmpty(parent)) break;
                directory = parent;
            }
            if (FreeBytesProbe != null) return FreeBytesProbe(directory);
            return new DriveInfo(directory).AvailableFreeSpace;
        }

        #endregion
    }
}
