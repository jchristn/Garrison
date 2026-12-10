import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip.jsx';
import { ActivityIcon, FilesIcon, MenuIcon, SignOutIcon } from './Icons.jsx';
import ActivityPanel from './ActivityPanel.jsx';
import ChatPane from './ChatPane.jsx';
import ConversationList from './ConversationList.jsx';
import FilePanel from './FilePanel.jsx';
import LanguageSelect from './LanguageSelect.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import useConversation from '../hooks/useConversation.js';
import useFiles from '../hooks/useFiles.js';
import useActivity from '../hooks/useActivity.js';
import Splitter from './Splitter.jsx';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js';
import { themeSwitchAllowed } from '../utils/theme.js';
import PoweredBy from './PoweredBy.jsx';

const WIDE = '(min-width: 1100px)';
const NARROW = '(max-width: 760px)';

// Pane widths in pixels: the default, and the range the dividers allow. Widths are remembered in this browser.
const LIST_WIDTH = 280;
const LIST_MIN = 200;
const LIST_MAX = 520;
const FILES_WIDTH = 340;
const FILES_MIN = 240;
const FILES_MAX = 640;
const ACTIVITY_WIDTH = 480;
const ACTIVITY_MIN = 300;
const ACTIVITY_MAX = 900;

function storedWidth(key, fallback) {
  const value = Number(readStorage(key));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function matches(query) {
  try {
    return !!(window.matchMedia && window.matchMedia(query).matches);
  } catch {
    return false;
  }
}

// The signed-in app: header (logo, name and subtitle, files, activity, theme, language, sign out), the conversation
// list, the chat, and one side panel: the files, or the agent's activity. On narrow screens the list and the side
// panel open over the chat. The app may hide the file panel (showFilesPanel), the language picker
// (showLanguagePicker), and the theme switch (allowThemeSwitch), and shows a small Powered by Garrison line under the
// chat unless showPoweredBy is false. The Activity tab needs operator detail (showOperatorDetail), which is what
// sends the agent's tool events to the browser.
export default function ChatShell({ client, info, logoUrl, avatarUrl = null, session, conversationId, onNavigate, onSignOut, theme, onToggleTheme }) {
  const { t } = useTranslation();
  const [conversations, setConversations] = useState(null);
  const [listError, setListError] = useState(null);
  const [listOpen, setListOpen] = useState(() => !matches(NARROW));
  const showFiles = info.showFilesPanel !== false;
  const showActivity = !!info.showOperatorDetail;
  const [panelState, setPanel] = useState(() => (matches(WIDE) ? 'files' : null));
  const panel = (panelState === 'files' && showFiles) || (panelState === 'activity' && showActivity) ? panelState : null;
  const filesOpen = panel === 'files';
  const activityOpen = panel === 'activity';
  const togglePanel = (name) => setPanel((p) => (p === name ? null : name));
  const [missing, setMissing] = useState(false);
  const name = info.displayName || info.slug;
  const [listWidth, setListWidth] = useState(() => storedWidth(STORAGE_KEYS.conversationsWidth, LIST_WIDTH));
  const [filesWidth, setFilesWidth] = useState(() => storedWidth(STORAGE_KEYS.filesWidth, FILES_WIDTH));
  const [activityWidth, setActivityWidth] = useState(() => storedWidth(STORAGE_KEYS.activityWidth, ACTIVITY_WIDTH));
  const resizeActivity = (value) => {
    setActivityWidth(value);
    writeStorage(STORAGE_KEYS.activityWidth, String(value));
  };
  const resizeList = (value) => {
    setListWidth(value);
    writeStorage(STORAGE_KEYS.conversationsWidth, String(value));
  };
  const resizeFiles = (value) => {
    setFilesWidth(value);
    writeStorage(STORAGE_KEYS.filesWidth, String(value));
  };

  const loadConversations = useCallback(() => {
    client
      .conversations()
      .then((list) => {
        setConversations(Array.isArray(list) ? list : []);
        setListError(null);
      })
      .catch((err) => setListError(err));
  }, [client]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    setMissing(false);
  }, [conversationId]);

  const conversation = useConversation(client, conversationId, {
    onStarted: (id) => {
      onNavigate(id, { replace: false });
      loadConversations();
    },
    onTurnFinished: loadConversations,
    onMissing: () => setMissing(true)
  });
  const files = useFiles(client, conversationId);
  const activity = useActivity(client, conversationId, conversation.turns, activityOpen);
  // While a turn runs and the Activity panel is open, the clock ticks so running steps grow.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!activityOpen || !conversation.busy) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [activityOpen, conversation.busy]);
  const filePaths = useMemo(() => (files.listing && Array.isArray(files.listing.files) ? files.listing.files.filter((f) => !f.deleted).map((f) => f.path) : []), [files.listing]);
  const fileCount = filePaths.length;
  const [viewing, setViewingState] = useState(null);
  useEffect(() => setViewingState(null), [conversationId]);
  // Unsaved edits in the file viewer: leaving the file or the conversation asks first.
  const editDirty = useRef(false);
  const onEditDirty = useCallback((dirty) => {
    editDirty.current = dirty;
  }, []);
  const keepEdits = useCallback(() => editDirty.current && !window.confirm(t('editor.discardConfirm', { path: viewing || '' })), [t, viewing]);
  const setViewing = useCallback(
    (path) => {
      if (path !== viewing && keepEdits()) return;
      setViewingState(path);
    },
    [viewing, keepEdits]
  );
  // A file link in the conversation opens the file in the files panel.
  const openFile = useCallback(
    (path) => {
      if (path !== viewing && keepEdits()) return;
      setViewingState(path);
      setPanel('files');
    },
    [viewing, keepEdits]
  );

  const select = (id) => {
    if (id !== conversationId && keepEdits()) return;
    onNavigate(id);
    if (matches(NARROW)) setListOpen(false);
  };
  const rename = async (id, title) => {
    await client.renameConversation(id, title);
    loadConversations();
  };
  const remove = async (id) => {
    await client.deleteConversation(id);
    if (id === conversationId) onNavigate(null);
    loadConversations();
  };

  return (
    <div className={`shell ${listOpen ? 'list-open' : ''} ${panel ? 'files-open' : ''}`} style={{ '--conversations-width': `${listWidth}px`, '--files-width': `${activityOpen ? activityWidth : filesWidth}px` }}>
      <a className="skip-link" href="#composer-input" {...tip(t('tips.skipToChat'))}>
        {t('app.skipToChat')}
      </a>
      <header className="app-header">
        <button
          type="button"
          className="icon-button"
          onClick={() => setListOpen((v) => !v)}
          aria-expanded={listOpen}
          aria-controls="conversation-sidebar"
          aria-label={t('header.conversations')}
          {...tip(t('tips.conversationsToggle'))}
          data-testid="toggle-conversations"
        >
          <MenuIcon />
        </button>
        <div className="brand">
          {logoUrl ? <img className="brand-logo" src={logoUrl} alt={t('header.logoAlt', { name })} data-testid="brand-logo" /> : null}
          <span className="brand-text">
            <span className="brand-name" data-testid="brand-name" dir="auto">
              {name}
            </span>
            {info.subtitle ? (
              <span className="brand-subtitle" data-testid="brand-subtitle" dir="auto">
                {info.subtitle}
              </span>
            ) : null}
          </span>
        </div>
        <div className="header-tools">
          {showFiles ? (
            <button
              type="button"
              className={`button ghost files-toggle ${filesOpen ? 'is-active' : ''}`}
              onClick={() => togglePanel('files')}
              aria-expanded={filesOpen}
              aria-controls="file-sidebar"
              {...tip(t('tips.filesToggle'))}
              data-testid="toggle-files"
            >
              <FilesIcon />
              <span className="files-toggle-label">{t('header.files')}</span>
              {fileCount ? <span className="count-badge">{fileCount}</span> : null}
            </button>
          ) : null}
          {showActivity ? (
            <button
              type="button"
              className={`button ghost files-toggle ${activityOpen ? 'is-active' : ''}`}
              onClick={() => togglePanel('activity')}
              aria-expanded={activityOpen}
              aria-controls="file-sidebar"
              {...tip(t('tips.activityToggle'))}
              data-testid="toggle-activity"
            >
              <ActivityIcon />
              <span className="files-toggle-label">{t('header.activity')}</span>
              {conversation.busy ? <span className="live-dot" aria-hidden="true" /> : null}
            </button>
          ) : null}
          {info.showLanguagePicker !== false ? <LanguageSelect className="header-lang" /> : null}
          {themeSwitchAllowed(info) ? <ThemeToggle theme={theme} onToggle={onToggleTheme} /> : null}
          <span className="principal" dir="auto">
            {session.anonymous ? t('header.guest') : t('header.signedInAs', { name: session.principalName })}
          </span>
          <button type="button" className="icon-button" onClick={onSignOut} aria-label={t('header.signOut')} {...tip(t('tips.signOut'))} data-testid="sign-out">
            <SignOutIcon />
          </button>
        </div>
      </header>
      <div className="shell-body">
        <div id="conversation-sidebar" className="sidebar" hidden={!listOpen}>
          <ConversationList conversations={conversations} error={listError} selectedId={conversationId} onSelect={select} onNew={() => select(null)} onRename={rename} onDelete={remove} />
        </div>
        {listOpen ? <Splitter edge="start" width={listWidth} min={LIST_MIN} max={LIST_MAX} onChange={resizeList} label={t('layout.resizeConversations')} tipText={t('tips.resizeConversations')} testId="resize-conversations" /> : null}
        <ChatPane key={conversationId || 'new'} info={info} avatarUrl={avatarUrl} conversation={conversation} conversationMissing={missing} filePaths={filePaths} onFile={showFiles ? openFile : null} footer={info.showPoweredBy !== false ? <PoweredBy className="chat-powered" /> : null} />
        {filesOpen ? <Splitter edge="end" width={filesWidth} min={FILES_MIN} max={FILES_MAX} onChange={resizeFiles} label={t('layout.resizeFiles')} tipText={t('tips.resizeFiles')} testId="resize-files" /> : null}
        {activityOpen ? <Splitter edge="end" width={activityWidth} min={ACTIVITY_MIN} max={ACTIVITY_MAX} onChange={resizeActivity} label={t('layout.resizeActivity')} tipText={t('tips.resizeActivity')} testId="resize-activity" /> : null}
        {showFiles || showActivity ? (
          <div id="file-sidebar" className={`files-sidebar${activityOpen ? ' is-activity' : ''}`} hidden={!panel}>
            {showFiles ? (
              <div hidden={!filesOpen}>
                <FilePanel client={client} conversationId={conversationId} files={files} viewing={viewing} onView={setViewing} onClose={() => setPanel(null)} busy={!!conversation.busy} onDirty={onEditDirty} />
              </div>
            ) : null}
            {activityOpen ? <ActivityPanel conversationId={conversationId} entries={activity} now={now} agentName={info.agentDisplayName || info.displayName} onClose={() => setPanel(null)} /> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
