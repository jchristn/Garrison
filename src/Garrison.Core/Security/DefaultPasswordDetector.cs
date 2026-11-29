namespace Garrison.Core.Security
{
    using System;
    using System.Collections.Concurrent;

    /// <summary>
    /// Tells whether a stored password hash still matches the password the documentation publishes for the seeded
    /// administrator (UXP2-016), so the dashboard can ask the person to change it. Only the yes or no answer leaves this
    /// class; the hash and the password never do. A verification costs one PBKDF2 derivation, so answers are cached by
    /// user ID and stored hash: a changed password has a new hash and is checked again. Thread-safe.
    /// </summary>
    public class DefaultPasswordDetector
    {
        #region Public-Members

        /// <summary>
        /// The password the documentation publishes for the seeded administrator. Default "password". Null or empty
        /// turns the check off (every answer is false).
        /// </summary>
        public string? DocumentedDefaultPassword { get; set; } = "password";

        /// <summary>
        /// Most cached answers before the cache is cleared. Default 10,000; minimum 1; maximum 1,000,000.
        /// </summary>
        /// <exception cref="ArgumentOutOfRangeException">Thrown when the value is outside 1 to 1,000,000.</exception>
        public int MaxCachedEntries
        {
            get
            {
                return _MaxCachedEntries;
            }
            set
            {
                if (value < 1 || value > 1000000) throw new ArgumentOutOfRangeException(nameof(MaxCachedEntries), "MaxCachedEntries must be between 1 and 1,000,000.");
                _MaxCachedEntries = value;
            }
        }

        #endregion

        #region Private-Members

        private readonly ConcurrentDictionary<string, bool> _Answers = new ConcurrentDictionary<string, bool>(StringComparer.Ordinal);
        private int _MaxCachedEntries = 10000;

        #endregion

        #region Constructors-and-Factories

        /// <summary>
        /// Instantiate with the documented default password "password".
        /// </summary>
        public DefaultPasswordDetector()
        {
        }

        #endregion

        #region Public-Methods

        /// <summary>
        /// True when the stored hash verifies against <see cref="DocumentedDefaultPassword"/>.
        /// </summary>
        /// <param name="userId">ID of the user the hash belongs to; part of the cache key.</param>
        /// <param name="passwordHash">The user's stored password hash. Null or empty answers false.</param>
        /// <returns>True when the password is still the documented default.</returns>
        /// <exception cref="ArgumentNullException">Thrown when userId is null or empty.</exception>
        public bool IsDocumentedDefault(string userId, string? passwordHash)
        {
            if (String.IsNullOrEmpty(userId)) throw new ArgumentNullException(nameof(userId));
            string? documented = DocumentedDefaultPassword;
            if (String.IsNullOrEmpty(documented) || String.IsNullOrEmpty(passwordHash)) return false;
            string key = userId + "\n" + passwordHash;
            if (_Answers.TryGetValue(key, out bool known)) return known;
            bool answer = PasswordHasher.Verify(documented, passwordHash);
            if (_Answers.Count >= _MaxCachedEntries) _Answers.Clear();
            _Answers[key] = answer;
            return answer;
        }

        #endregion
    }
}
