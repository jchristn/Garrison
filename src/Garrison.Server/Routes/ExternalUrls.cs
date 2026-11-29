namespace Garrison.Server.Routes
{
    using System;
    using WatsonWebserver.Core;

    /// <summary>
    /// Builds the URLs Garrison shows to people and external clients (A2A agent cards, server info). These use
    /// Rest.ExternalBaseUrl when it is set, and otherwise the scheme and host of the request being answered. They never
    /// use Rest.PublicBaseUrl, which is the internal URL handed to runs. Stateless and thread-safe.
    /// </summary>
    public static class ExternalUrls
    {
        #region Public-Methods

        /// <summary>
        /// External REST base URL without a trailing slash.
        /// </summary>
        /// <param name="context">Server context.</param>
        /// <param name="http">HTTP context of the request being answered, or null when there is none.</param>
        /// <returns>URL.</returns>
        /// <exception cref="ArgumentNullException">Thrown when context is null.</exception>
        public static string RestBaseUrl(ServerContext context, HttpContextBase? http)
        {
            if (context == null) throw new ArgumentNullException(nameof(context));
            if (!String.IsNullOrWhiteSpace(context.Settings.Rest.ExternalBaseUrl)) return context.Settings.Rest.ExternalBaseUrl!.Trim().TrimEnd('/');

            string? host = http?.Request.Headers["Host"];
            if (!String.IsNullOrWhiteSpace(host)) return Scheme(context, http!) + "://" + host.Trim();
            return BindBaseUrl(context);
        }

        /// <summary>
        /// External MCP URL including the path, for example http://127.0.0.1:8701/mcp: Mcp.ExternalUrl when it is set,
        /// and otherwise the scheme and host of <see cref="RestBaseUrl"/> with the MCP port. Never Mcp.PublicUrl, which
        /// is the internal URL handed to runs.
        /// </summary>
        /// <param name="context">Server context.</param>
        /// <param name="http">HTTP context of the request being answered, or null when there is none.</param>
        /// <returns>URL, or null when MCP is disabled.</returns>
        /// <exception cref="ArgumentNullException">Thrown when context is null.</exception>
        public static string? McpUrl(ServerContext context, HttpContextBase? http)
        {
            if (context == null) throw new ArgumentNullException(nameof(context));
            if (!context.Settings.Mcp.Enable) return null;
            string path = context.Settings.Mcp.Path.StartsWith("/", StringComparison.Ordinal) ? context.Settings.Mcp.Path : "/" + context.Settings.Mcp.Path;
            if (!String.IsNullOrWhiteSpace(context.Settings.Mcp.ExternalUrl)) return context.Settings.Mcp.ExternalUrl!.Trim().TrimEnd('/') + path;

            string rest = RestBaseUrl(context, http);
            Uri? parsed;
            if (Uri.TryCreate(rest, UriKind.Absolute, out parsed) && !String.IsNullOrEmpty(parsed.Host))
            {
                UriBuilder builder = new UriBuilder(parsed.Scheme, parsed.Host, context.Settings.Mcp.Port, path);
                return builder.Uri.GetLeftPart(UriPartial.Path);
            }
            return "http://127.0.0.1:" + context.Settings.Mcp.Port + path;
        }

        /// <summary>
        /// REST base URL derived from the bind address, for example http://127.0.0.1:8700. Used when nothing better is known.
        /// </summary>
        /// <param name="context">Server context.</param>
        /// <returns>URL.</returns>
        /// <exception cref="ArgumentNullException">Thrown when context is null.</exception>
        public static string BindBaseUrl(ServerContext context)
        {
            if (context == null) throw new ArgumentNullException(nameof(context));
            string hostname = context.Settings.Rest.Hostname;
            string host = hostname == "*" || hostname == "0.0.0.0" || hostname == "+" ? "127.0.0.1" : hostname;
            return (context.Settings.Rest.Ssl ? "https://" : "http://") + host + ":" + context.Settings.Rest.Port;
        }

        #endregion

        #region Private-Methods

        private static string Scheme(ServerContext context, HttpContextBase http)
        {
            string? forwarded = http.Request.Headers["X-Forwarded-Proto"];
            if (!String.IsNullOrWhiteSpace(forwarded))
            {
                string first = forwarded.Split(',')[0].Trim().ToLowerInvariant();
                if (first == "http" || first == "https") return first;
            }
            return context.Settings.Rest.Ssl ? "https" : "http";
        }

        #endregion
    }
}
