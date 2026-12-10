# App UI

The app UI is the chat page end users see for an [agentic app](APPS.md). It lives in `app-ui/` and is a separate single-page app from the operator dashboard, with its own code, its own sign-in, and its own URL: `/apps/{slug}/`. One build serves every app. The page reads the slug from the address bar and loads the app's name, colors, logo, and welcome text from the server when it opens, so changing an app's branding never needs a rebuild.

It talks only to the app gateway (`/v1.0/apps/{slug}/...`, described in [APPS.md](APPS.md#the-app-gateway)) and never to the management API.

## What a user sees

1. **Sign-in.** The app's logo and name, an email and password form, and, when the app allows anonymous use, a "Continue without signing in" button. Which accounts may sign in depends on the app's `authMode`: any user of the tenant for `TenantUsers`, users holding the `AppUser` role on the app for `AppUsers`. An `Anonymous` app with `anonymousEnabled` adds the guest button.
2. **Chat.** A list of the user's conversations on the side, a "New conversation" button, and the conversation itself. Before the first message the page shows a welcome screen: the welcome title (the display name unless the app sets `welcomeTitle`), the subtitle, the welcome text (Markdown), and up to four starter prompts. A starter prompt is a button, and clicking it sends its text as the first message. Answers stream in as the agent writes them, and a "working" line with animated dots stays under the turn until it ends, including between tool calls. While a turn runs, Send becomes **Stop**, which cancels the turn (`POST .../conversations/{id}/stop`); the agent's text so far stays in the conversation.
3. **Files.** A panel listing the files the agent wrote in the conversation's [file space](FILE_SPACES.md), with each file's version, size, and last change. Each file can be viewed in the panel, edited there when it is a text file such as Markdown, downloaded, or opened in its version history. The list updates while the agent works.
4. **Activity.** When the app sets `showOperatorDetail`, a second panel shows everything the agent did in the conversation, laid out in time. See [Activity](#activity).

The conversation list has a filter box that matches conversation names, and a sort menu: most recent, oldest, or name. Each conversation can be renamed in place. Deleting one asks for confirmation in a dialog first (Delete "title"? This cannot be undone.), and the delete button is disabled while a turn in that conversation is still running; stop the turn to delete it. A conversation is busy only while its latest turn has not finished, so failed and finished conversations can always be deleted.

The file list uses compact rows and sorts by newest, oldest, largest, smallest, or name.

Two dividers set the pane widths: one between the conversation list and the chat (200 to 520 px) and one between the chat and the side panel (240 to 640 px for files, 300 to 900 px for activity). Drag a divider, or focus it and use the arrow keys. The browser remembers the widths. On narrow screens, where the panes become overlays, the dividers are hidden.

The header has the logo, the name with the app's subtitle under it, the signed-in user's email (or Guest), a files toggle, an activity toggle (only with `showOperatorDetail`; a pulsing dot shows while a turn runs), a language picker, a light and dark theme toggle, and sign out. An app can hide the files toggle and the file list (`showFilesPanel: false`), the language picker (`showLanguagePicker: false`), and the theme toggle (`allowThemeSwitch: false`). A small "Built with Garrison Agent Studio" line sits under the message box and at the foot of the sign-in page unless the app sets `showPoweredBy: false`.

Agent answers carry the agent's name and, when the app has one, its avatar (`agentAvatarUrl`, served at `/v1.0/apps/{slug}/avatar`). The name is `agentDisplayName`, which the server fills with the entry agent's name when the app leaves it empty. The message box shows `composerPlaceholder` when the app sets one.

## URLs and routing

| Path | What it is |
| --- | --- |
| `/apps/{slug}/` | The app: sign-in, or the chat with no conversation selected |
| `/apps/{slug}/c/{conversationId}` | One conversation. Reloading or sharing the link reopens it for the same user |
| `/apps/_ui/...` | Hashed scripts and styles. `_ui` can never be a slug (slugs are 2 to 63 lowercase letters, digits, and hyphens) |
| `/apps/config.js` | Runtime configuration written by the image at start (`window.GARRISON_CONFIG.apiUrl`) |
| `/v1.0/apps/{slug}/...` | The app gateway on the Garrison server's main REST port |

Any other path under `/apps/` returns the app UI's `index.html` (SPA fallback). A path that names no valid slug shows "No app selected", and a slug the server does not know shows "App not found".

## Serving

The dashboard image serves both front ends (AD-020). Its Dockerfile builds `dashboard/` into the web root and `app-ui/` into `/apps/`, so the image is built from the repository root:

```bash
docker build -f dashboard/Dockerfile -t jchristn77/garrison-dashboard:v0.2.0 .
```

`dashboard/Dockerfile.dockerignore` limits the build context to `dashboard/` and `app-ui/`. Compose (`docker/compose.yaml`), `build-dashboard.sh`, `k8s/scripts/publish-images.sh`, and the minikube and k3s deploy scripts already build it this way.

nginx in the image (`dashboard/nginx.conf`) has three locations for the app UI:

- `/apps/config.js`, never cached;
- `/apps/_ui/`, cached for a year (file names carry a content hash);
- `/apps/`, which serves real files and otherwise falls back to `/apps/index.html`.

The gateway needs nothing extra. The image already proxies every `/v1.0/` request to `GARRISON_API_UPSTREAM` (default `http://garrison-server:8700`) with buffering off and hour-long timeouts, which covers `/v1.0/apps/` and its event streams. `GARRISON_API_URL`, when set, is written to both `/config.js` and `/apps/config.js`, so the console and the app UI call the same API origin.

The image's Content-Security-Policy applies to the app UI too: scripts and styles from this origin only, images from this origin and `data:`, API calls to this origin plus `GARRISON_API_URL`. The logo and the favicon are served by the gateway (`/v1.0/apps/{slug}/logo` and `/v1.0/apps/{slug}/favicon`), so they load under that policy. Images in agent answers that point at another site are removed before they render.

### Kubernetes

The supplied ingresses (`k8s/overlays/k3s`, `k8s/overlays/production`, and the Helm chart's `templates/ingress.yaml`) send `/v1.0` to the server and `/` to the dashboard. `/v1.0/apps/` falls under the first and `/apps/` under the second, so apps work without new rules. If you write your own ingress, keep both prefixes, and turn off proxy buffering for `/v1.0` so turn and file events stream.

## How it works

| File | Role |
| --- | --- |
| `src/api/gateway.js` | Creates the JS SDK's `AppGatewayClient` (`@garrison/sdk/gateway`) for the app: same-origin API, the session kept in `sessionStorage`, and the 401 handler. The SDK client covers every gateway route, error codes, and server-sent event streams with resume, backoff, and duplicate dropping |
| `src/hooks/useConversation.js` | Loads a conversation, sends messages, follows running turns |
| `src/hooks/useFiles.js` | The file listing, refreshed on `files.changed` |
| `src/hooks/useActivity.js` | Detail events of every turn for the Activity panel, replaying finished turns' streams |
| `src/utils/timeline.js` | Lays a turn out in time: step categories, targets, offsets, durations, and what the conversation touched |
| `src/utils/turns.js` | Folds stream events into a turn (text, status, operator detail) |
| `src/utils/branding.js` | Branding colors (light and dark) and typeface to CSS variables, corner style and density attributes, the page title, and the tab icon |
| `src/utils/theme.js` | Light and dark theme, and the app's theme rule (`appTheme`) |
| `src/utils/location.js` | Slug and conversation from the URL |
| `src/components/` | Screens and controls |
| `src/i18n/` | Locale registry and catalogs |

### Sessions

`POST /v1.0/apps/{slug}/session` returns a `gas_` token, which the page keeps in `sessionStorage` under `garrison.app.session.{slug}`. That makes a session last for one browser tab and one app. Every gateway call sends it as `Authorization: Bearer <token>`. Event streams cannot send headers from a browser, so their URLs carry `?session=<token>`. A 401 from any gateway call drops the token and returns to sign-in with "Your session ended". Sign out calls `DELETE .../session` and forgets the token even if that call fails.

### Streaming and recovery

Sending a message returns the new turn at once. The page then opens `GET .../turns/{runId}/stream` and appends each `AssistantText` event to the answer as it arrives. `turn.status` updates the status and the approval notice ("Waiting for an operator to approve a step" while `awaitingApproval` is true). `turn.completed` closes the stream, and the server's final `answer` replaces the streamed text.

The browser's own EventSource retry keeps the first URL and gives up for good on an error status, so the page handles drops itself. When a stream fails before `turn.completed`, it closes the connection, shows "The connection dropped. Reconnecting", waits (500 ms, doubling up to 15 s, no limit on attempts), and reconnects with `afterSequence` set to the last event it received. The server resumes after that sequence. The page also drops any event whose sequence it has already seen, so a replay never doubles the text. After a second failed attempt it makes one ordinary request, which finds out whether the session ended (a 401 sends the user to sign-in) instead of retrying a dead session forever.

The file stream (`.../files/stream`) reconnects the same way. Its first message after every connect lists every file, so a reconnect catches up by itself.

### Errors

| Situation | What the user sees |
| --- | --- |
| 409 `ConversationBusy` | The agent is still answering the previous message. The text stays in the box |
| 409 `AppRateLimited` | Sending too quickly; wait a minute. The text stays in the box |
| 409 `AppNotDeployed` | The app is not ready yet |
| A failed, cancelled, timed-out, or rejected turn | "This turn did not finish", with any error text the agent streamed |
| Sign-in failures | `InvalidCredentials`, `AppSignInRequired`, `AnonymousDisabled`, `AppAccessDenied` each have their own message |
| No connection | The server could not be reached |

While a turn runs, Send is off and the hint under the box says why. The box stays editable.

### Operator detail

The gateway sends `Thinking`, `ToolCall`, `ToolResult`, `Progress`, and `Warning` events only when the app sets `showOperatorDetail`. When they arrive, each answer gets a collapsed "Agent activity" list under it. Otherwise end users see the answer text and nothing else.

With `showOperatorDetail` on, the turn view also carries `telemetry` (`AppTurnTelemetry`: served model, timings, tokens, tool calls, cost). The chat shows it behind an (i) beside each answer, with tool time summed from the tool call and result times in the activity log.

### Activity

The Activity panel opens from the header, next to Files, and takes the same side of the screen. It needs `showOperatorDetail`, since that is what sends tool events to the browser. A turn streamed in the tab already has its events; for a finished turn loaded from history the panel replays the turn's stream once (the gateway sends every visible event of a finished run, then `turn.completed`), three turns at a time, newest first.

The overview at the top draws the whole conversation. A ring splits the wall clock into the model's own time (hatched) and the time inside each kind of tool, in the step colors (web blue, shell orange, files teal, agents violet, MCP pink, other gray), with a legend giving each kind's count, time, and share, and a count of failed steps. Four tiles give the number of turns, tool calls, time in tools, and total time. Below, a connection map puts the agent in the middle and everything it reached around it: one node per web host, MCP server, and other agent, and one each for files, the shell, and other tools. A line's thickness follows how often the agent used it, each node shows its count and time, a node with a failed step has a red ring, and past nine nodes the rest are grouped as "+N more". Chips list the web hosts and files by name.

With more than one turn, a column chart of the turns comes next. It always fits the panel's width: each turn is a column as tall as the turn was long (against the longest turn), banded by where its time went, and previous and next buttons step through them beside a "Turn N of M" label and the turn's message. The newest turn is shown until another is picked.

The picked turn has a header with its message and pills for its length, tool count, tool time, and model time. Its timeline is a set of swimlanes on one time axis: a model lane with a mark at each moment of thinking, then one lane per kind of tool, with each call a bar where it ran (a diamond when the harness did not time it, red stripes when it failed, moving stripes while it runs). Clicking a bar opens that step below. The steps follow along a rail: each has a node with its kind's icon, its title, tool name, host, duration, what it touched, and a small bar placed in the turn. Where the model worked for a while between two steps, the rail says how long. Thinking and warnings sit on the rail in order. A step opens to show its status, start, duration, and tool, then the request and the response, each with a copy button.

Times come from the event timestamps. A step's duration runs from its call to its result; a harness that reports a step as one event (Codex reports a finished web search that way) leaves it "Not timed". Model time is the turn's wall clock minus timed tool time. While a turn runs, its open steps grow each second. Delegated agents appear as the step that asked them; their own steps are in their runs, which the app gateway does not expose.

Every message has a copy button in its top right corner. It works on http and https (it falls back when the Clipboard API is not available) and turns into a green check once the text is copied.

### Viewing files

View shows a file inside the files panel, so it can be read without downloading it. Markdown is rendered (with the same sanitizing as answers), JSON is indented (each line of JSON Lines on its own), other text files are shown as they are, and images are displayed. PDF, Office documents, archives, other binary files, and files over 5 MiB show a short note and the download button instead, because the image's Content-Security-Policy does not allow embedding documents. The viewer has a back button to the list and a download button, and it reloads when the agent writes a new version. Links in a viewed Markdown file to other files of the conversation open those files in the viewer.

### Editing files

Text files can be edited: Markdown, plain text, JSON, YAML, CSV, logs, configuration, and source code, up to 5 MiB. Each such file has a pencil in its row, between view and versions, and the viewer has one too. Word, PDF, images, and files of unknown type have none, and the server refuses them as well (`NotEditable`). The pencil opens the editor in a dialog that takes 95% of the window. It loads the exact version listed into a monospace text box. Markdown files can be shown as Write, Side by side (the text and its rendered preview next to each other, the default on wide screens), or Preview. JSON that does not parse gets a warning but can still be saved. The toolbar shows the version, the size, and whether there are unsaved changes, and the footer counts lines. Save (or Ctrl+S, Cmd+S on a Mac) writes the text as the next version through `PUT .../files/content` with the loaded version as `baseVersion`, closes the dialog, and shows "Saved as version N" in the files panel. Cancel, Escape, or the close button leaves without saving.

If the file changed while it was open (the agent or another tab saved a newer version), the server writes nothing and answers `FileChanged`. The editor keeps the text and offers two choices: save it anyway as the newest version (the other version stays in the history) or discard it. Editing is paused while the agent is answering, because the run copies the file space in when it starts and back when it ends; the pencils are disabled and Save waits until the turn finishes. Closing the dialog or the tab with unsaved changes asks first.

The agent sees the edited file in its next turn. Saved versions name the person as their writer in the version history.

### Cleaning up files

The agent can clean up the conversation's files when asked. Ask it in the chat, for example "delete revisions 1 to 9 of the report" or "remove the old drafts": it deletes the older versions with `garrison_files_delete_versions` (the current version is always kept) or removes whole files, and says what it removed. It also offers on its own: when a file it worked on keeps five or more versions, or drafts and conflict copies pile up, it ends a reply with one short question naming what it would remove, and deletes nothing until the person says yes. The files panel and the versions dialog update as soon as it is done. This comes from the built-in files fragment, so an agent whose system prompt does not include `builtin/garrison-files-instructions` gets the tools but not the guidance. Deleted versions cannot be restored.

### File links in answers

Harnesses link the files they write in forms a browser cannot open: Codex writes `sandbox:/workspaces/.../work/files/report.pdf`, others write `file://` URLs, absolute worker paths, or paths relative to the working directory. The chat turns these into file links that open the file in the files panel's viewer instead of navigating. A link resolves to the longest listed path it ends with; failing that, to the one listed file with the same name (agents sometimes name the wrong folder, such as `output/` for a file saved under `reports/`). A `sandbox:` or `file:` link that matches nothing falls back to the part after the last `/files/` segment. A relative link whose last segment has a file extension is always treated as a file link, because inside the app a relative link would only reach the app's own sign-in page; other links (`https:` and `mailto:`) open in a new tab as before.

### Downloads

Download asks `POST .../files/download-url` for a short-lived link that needs no credentials, then lets the browser fetch it, so large files go straight to disk. If that request fails for any reason other than a lost session, the page fetches `.../files/content` with the session and saves the bytes instead. The versions dialog downloads any version the same way.

## Theming

Everything an operator chooses in the app's [Branding](APPS.md#branding) and [Appearance](APPS.md#appearance) fields reaches the page in one response, `GET /v1.0/apps/{slug}` (`AppInfo`), which `App.jsx` fetches when the page opens. The page settles the theme first (see [Theme](#theme) below), then `applyBranding` in `src/utils/branding.js` writes CSS variables, two layout attributes, the page title, and the tab icon onto `<html>`. When the theme changes, from the toggle or from the system, the variables are written again for the new theme, because an app's dark colors are separate values and not a filter over the light ones. An edit to the app shows on the next page load.

APPS.md is the reference for what each field means and what the server accepts. This section covers what the page does with them.

### Variables

`src/index.css` defines the page's own tokens on `:root` (`--color-background`, `--color-surface`, `--color-surface-alt`, `--color-border`, `--color-text`, `--color-text-muted`, `--color-link`, `--color-agent-bubble`, the notice colors, spacing, radii, and fonts) and swaps the colors under `[data-theme='dark']`. Branding never touches those. It sets a separate family of `--app-*` variables, and every rule that uses one names a theme token as its fallback, for example `background: var(--app-header, var(--color-surface))`. Removing an `--app-*` variable puts that part of the page back on the theme.

| Variable | Set from | Used for | When the app leaves it empty |
| --- | --- | --- | --- |
| `--app-primary` | `primaryColor`, or `darkPrimaryColor` in the dark theme | Buttons, the user's messages, the rule along the top of the header | `#0f766e` (teal) in both themes |
| `--app-on-primary` | computed | Text on primary | Follows the primary color |
| `--app-accent` | `accentColor` / `darkAccentColor` | Focus rings, the selected conversation, "New" and working badges, the working dots, divider highlights | `#b45309` (amber) in both themes |
| `--app-on-accent` | computed | Text on accent | Follows the accent color |
| `--app-background` | `backgroundColor` / `darkBackgroundColor` | The page and the area behind the conversation | Not set: `--color-background` (`#f8fafc` light, `#0b1220` dark) |
| `--app-header` | `headerColor` / `darkHeaderColor` | The top bar | Not set: `--color-surface` (`#ffffff` light, `#111a2b` dark) |
| `--app-agent-bubble` | `agentBubbleColor` / `darkAgentBubbleColor` | The agent's messages | Not set: `--color-agent-bubble` (`#ffffff` light, `#162034` dark) |
| `--app-conversations` | `conversationListColor` / `darkConversationListColor` | The conversation list | Not set: `--color-surface` |
| `--app-composer` | `composerColor` / `darkComposerColor` | The message box area and the footer line under it | Not set: `--color-surface` |
| `--app-files` | `filesColor` / `darkFilesColor` | The file panel | Not set: `--color-surface` |
| `--app-on-background`, `--app-on-header`, `--app-on-agent-bubble`, `--app-on-conversations`, `--app-on-composer`, `--app-on-files` | computed | Body text on each surface | Not set: `--color-text` |
| `--app-muted-background`, `--app-muted-header`, `--app-muted-agent-bubble`, `--app-muted-conversations`, `--app-muted-composer`, `--app-muted-files` | computed | Secondary text on each surface: timestamps, hints, the subtitle, the activity summary | Not set: `--color-text-muted` |
| `--app-font` | `fontFamily` | The typeface of the whole page | Not set for `System`: the page's locale-aware default stack |

Primary and accent are always written, so they are the only two that never fall back to the theme. The six surface variables are written only when the app (or the dark derivation below) produces a color for them, and their text and muted companions come and go with them.

Each "on" color is pure black or pure white, whichever has the higher WCAG contrast against the surface. One of the two always reaches at least 4.5:1, whatever the background. The muted color is that same choice softened: `rgba(0, 0, 0, 0.62)` on light surfaces and `rgba(255, 255, 255, 0.75)` on dark ones. Operators pick surfaces, never text colors, so a dark header or a pale bubble cannot end up unreadable.

Only `#rgb` and `#rrggbb` reach the page as colors. `normalizeColor` drops anything else before it gets near a style property. The server already rejects other values (`InvalidColor`), but the values are stored strings, and the page does not trust them to be free of other CSS.

### Dark colors

Each of the eight colors has a dark field. In the dark theme the page writes the same variables from those, so the table above describes both themes. When a dark field is null, `roleColor` decides what to show, in this order:

1. The dark color, when the app set one.
2. A color derived from the light one, but only when the app has a `paletteId`. Any value counts, including `custom`.
3. The light color unchanged, when there is no `paletteId`. Apps saved before palettes existed had only light colors and showed them in both themes, and this rule keeps them looking the same.
4. Nothing, when the light color is null too, so the theme's own color applies.

The derivation (`deriveDarkColor`) works in OKLCH, which separates lightness from hue, so the derived color keeps the hue of the one the operator picked. Surfaces and brand colors go in opposite directions.

A surface (background, header, agent messages, conversation list, composer, files) with an OKLCH lightness `L` of 0.5 or more moves to lightness `max(0.12, 0.22 - (1 - L) * 1.3)`, with its chroma capped at 0.04. Pure white lands at 0.22, and anything below a lightness of about 0.92 lands on the 0.12 floor. A white panel on an off-white page therefore still comes out a little lighter than the page in the dark theme. The chroma cap keeps a faint tint of the original hue without turning the whole page green or purple. A surface already darker than 0.5 is left alone.

Primary and accent need the reverse, since a dark teal button disappears on a dark page. A brand color below OKLCH lightness 0.72 is lifted to 0.72 with its hue and chroma kept, and one at or above 0.72 is used as it is. When the lifted color falls outside sRGB, `fromOklch` lowers the chroma until it fits rather than clipping the channels, which would shift the hue.

Text and muted colors are then computed from the derived color like any other. The dashboard has a copy of this code in `dashboard/src/utils/appColors.js`, so the app editor's preview and its "Derived from light" swatches show what the page will draw, and a dashboard test fails if the two copies ever disagree.

### Presets and `paletteId`

The app page has no list of presets. The dashboard's app editor has eight (Garrison teal, Slate, Ocean, Forest, Sunset, Plum, Graphite, and High contrast, in `dashboard/src/utils/appPalettes.js`). Choosing one writes all sixteen color fields, light and dark, into the form and sets `paletteId` to the preset's id. Editing any single color afterwards changes `paletteId` to `custom`, and clearing the colors clears it. The server stores what the form sends, and the page draws the stored colors.

The page reads `paletteId` for one thing only: whether it is set, which turns on the dark derivation for any dark field the operator emptied. Garrison teal is the built-in look written out as explicit colors. Every preset passes WCAG AA (4.5:1) for body text, muted text, and theme text on every surface in both themes, including when its dark colors are cleared and left to the derivation (`dashboard/src/utils/appPalettes.test.js`).

### Welcome screen and starter prompts

`ChatPane.jsx` draws the welcome screen from the same `AppInfo` whenever the open conversation has no turns: `welcomeTitle` (or the display name), `subtitle`, `welcomeText` as Markdown (or a built-in line in the user's language), and the starter prompts. The server keeps `starterPrompts` as an ordered list of at most four. The page shows them in that order, skips any blank entry, and stops at four regardless. Each one is a button labeled with the prompt, and clicking it sends that text as the first message, exactly as if the user had typed it. The buttons are disabled while a send or a turn is in progress. Once the conversation has a turn, the welcome screen and its prompts are gone for good.

`composerPlaceholder` is the hint in the empty message box, and `agentDisplayName` and the avatar label the agent's messages. None of this text is translated.

### Corners and density

`cornerStyle` and `density` become attributes on `<html>`. The defaults set none, so an app that leaves them alone looks the same as before:

| Field | Value | Effect |
| --- | --- | --- |
| `cornerStyle` | `Rounded` (default) | No attribute: `--radius-md` 0.5rem, `--radius-lg` 0.875rem |
| | `Sharp` | `data-corners="sharp"`: `--radius-md` 2px, `--radius-lg` 4px, and all four corners of a message bubble match |
| | `Pill` | `data-corners="pill"`: buttons, inputs, selects, and the list filters fully rounded, `--radius-md` 1.25rem and `--radius-lg` 1.5rem elsewhere |
| `density` | `Comfortable` (default) | No attribute |
| | `Compact` | `data-density="compact"`: `--spacing-sm` 0.375rem, `--spacing-md` 0.625rem, `--spacing-lg` 0.875rem, a 40px header, 30px buttons, 28px icon buttons, smaller message text, and tighter gaps between turns |

Comfortable is already dense: a 46px header, 34px buttons and 32px icon buttons, 0.9375rem message text with 1.5 line height, agent answers using the chat's full width, and small gaps between turns and around the panels.

### Typeface, title, and icon

`fontFamily` picks a font stack the browser already has, so no font is downloaded and the Content-Security-Policy needs nothing extra:

| `fontFamily` | Stack |
| --- | --- |
| `System` (default) | The operating system's interface font (the page's default stack, which a locale can override) |
| `Sans` | Helvetica Neue, Helvetica, Arial |
| `Serif` | Georgia, Times New Roman |
| `Rounded` | `ui-rounded` (SF Pro Rounded), then Nunito, Varela Round, Arial Rounded MT Bold where installed |
| `Mono` | `ui-monospace`, SF Mono, Cascadia Code, Consolas, Menlo |

The page title becomes the display name, which may contain any characters (up to 128); the app's `name` and `slug` stay lowercase letters, digits, and hyphens because they identify the app and its URL. The logo shows on sign-in and in the header. The browser tab icon is `faviconUrl` from `AppInfo`: the favicon asset, else the logo, else the built-in icon.

### Theme

Light and dark themes are `data-theme` on `<html>`. The page picks the theme this way (`appTheme` in `src/utils/theme.js`):

1. A choice the user saved with the toggle (`localStorage`, `garrison.app.theme`), but only when the app allows switching (`allowThemeSwitch`, default true). With switching off, the toggle is hidden and a saved choice is ignored.
2. Otherwise the app's `themeDefault`: `Light` or `Dark`.
3. Otherwise (`System`, the default) the system setting, which the page keeps following as it changes.

Until the app's settings load, the page shows the saved choice or the system theme, in the default teal and amber.

## Languages

The app UI has the dashboard's locale set: English, German, Japanese, Spanish, French, Italian, Simplified and Traditional Mandarin, and Cantonese, plus the `zz` pseudo-locale (accented, padded, right to left) for layout testing. The language comes from `?lang=`, then the saved choice (`garrison.app.locale`), then the browser. Catalogs are in `src/i18n/locales/`, one file per locale with tooltips under `tips`. To add a locale, add an entry to `src/i18n/localeRegistry.js`, a catalog that mirrors `en.js`, and its import in `src/i18n/resources.js`. The unit tests fail when a catalog misses a key or loses a placeholder. Layout uses logical CSS properties, so right-to-left languages mirror without extra rules.

App content (display name, subtitle, description, welcome title and text, starter prompts, the agent's name, and the message box placeholder) is shown as the app owner wrote it and is not translated.

## Accessibility

- Every control has a visible label or an `aria-label`, and every interactive element has a tooltip (`data-tip`, the same tooltip layer as the dashboard) that shows on hover and on keyboard focus.
- A skip link jumps to the message box. Enter sends and Shift+Enter starts a new line.
- The versions dialog traps focus, closes with Escape, and returns focus to the button that opened it.
- New text in the conversation is announced through a polite live region. The approval notice, reconnecting note, and errors use status and alert roles.
- The layout works down to 360 px wide: the conversation list and file panel open over the chat on narrow screens.

## Development

```bash
cd app-ui
npm install
npm run dev            # http://127.0.0.1:3100/apps/{slug}/, proxies /v1.0 to GARRISON_API_URL (default http://127.0.0.1:8700)
npm run lint
npm test               # unit tests (vitest, jsdom)
npm run build          # dist/, served at /apps/
npm run test:e2e       # browser tests (Playwright) against a mock gateway
```

The browser tests run the production build under `vite preview`, which proxies `/v1.0` to `tests/e2e/mockGateway.mjs`. That mock speaks the gateway's JSON and streams real server-sent events with timing, so the tests cover streamed text, a dropped stream that resumes, files that appear mid-turn and download with a matching SHA-256, branding, a tooltip audit, every locale, and an axe WCAG audit in both themes. `playwright.image.config.js` runs the same tests against a running dashboard image to check the nginx side; its header shows the commands.
