// German catalog for the Garrison app UI. Mirrors en.js key for key.

const de = {
  common: {
    loading: 'Wird geladen',
    close: 'Schließen',
    cancel: 'Abbrechen',
    retry: 'Erneut versuchen',
    defaultTitle: 'Garrison-App'
  },
  app: {
    notFoundTitle: 'App nicht gefunden',
    notFoundBody: 'Unter dieser Adresse gibt es keine App. Prüfen Sie den Link, den Sie erhalten haben.',
    noSlugTitle: 'Keine App ausgewählt',
    noSlugBody: 'Öffnen Sie den Link zu einer bestimmten App. App-Links sehen so aus: /apps/your-app/.',
    loadErrorTitle: 'Die App konnte nicht geladen werden',
    loadErrorBody: 'Der Server hat nicht geantwortet. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    skipToChat: 'Zur Unterhaltung springen'
  },
  signIn: {
    title: 'Bei {{name}} anmelden',
    email: 'E-Mail',
    password: 'Passwort',
    submit: 'Anmelden',
    submitting: 'Anmeldung läuft',
    anonymous: 'Ohne Anmeldung fortfahren',
    anonymousNote: 'Unterhaltungen ohne Anmeldung bleiben nur in diesem Browser-Tab erhalten.',
    or: 'oder',
    poweredBy: 'Erstellt mit Garrison Agent Studio',
    sessionEnded: 'Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an, um fortzufahren.'
  },
  header: {
    conversations: 'Unterhaltungen',
    files: 'Dateien',
    signOut: 'Abmelden',
    signedInAs: 'Angemeldet als {{name}}',
    guest: 'Gast',
    themeLight: 'Zum hellen Design wechseln',
    themeDark: 'Zum dunklen Design wechseln',
    language: 'Sprache',
    logoAlt: 'Logo von {{name}}'
  },
  conversations: {
    title: 'Unterhaltungen',
    new: 'Neue Unterhaltung',
    empty: 'Noch keine Unterhaltungen. Senden Sie eine Nachricht, um eine zu beginnen.',
    untitled: 'Unterhaltung vom {{date}}',
    messages: 'Nachrichten: {{count}}',
    working: 'In Arbeit',
    loadError: 'Ihre Unterhaltungen konnten nicht geladen werden.'
  },
  chat: {
    welcomeDefault: 'Stellen Sie eine Frage, um loszulegen.',
    composerLabel: 'Nachricht',
    composerPlaceholder: 'Nachricht schreiben',
    composerHint: 'Mit Enter senden. Umschalt und Enter beginnen eine neue Zeile.',
    send: 'Senden',
    sending: 'Wird gesendet',
    you: 'Sie',
    waiting: 'Der Agent arbeitet daran',
    approval: 'Wartet darauf, dass ein Operator einen Schritt freigibt',
    reconnecting: 'Die Verbindung wurde unterbrochen. Verbindung wird wiederhergestellt',
    failed: 'Diese Antwort wurde nicht abgeschlossen.',
    details: 'Aktivität des Agenten',
    loadError: 'Diese Unterhaltung konnte nicht geladen werden.',
    missing: 'Diese Unterhaltung wurde nicht gefunden. Sie gehört eventuell zu einer anderen Sitzung.',
    busyComposer: 'Der Agent antwortet noch. Senden Sie Ihre nächste Nachricht, sobald er fertig ist, oder beenden Sie die Antwort mit Stoppen.',
    stop: 'Stoppen',
    stopping: 'Wird gestoppt',
    dismiss: 'Ausblenden'
  },
  statuses: {
    Pending: 'Wartet auf Start',
    Queued: 'Wartet auf Start',
    Leased: 'Startet',
    Running: 'In Arbeit',
    Cancelling: 'Wird gestoppt',
    Succeeded: 'Fertig',
    Failed: 'Fehlgeschlagen',
    Cancelled: 'Abgebrochen',
    TimedOut: 'Zeitüberschreitung',
    Rejected: 'Nicht erlaubt',
    Suspended: 'Pausiert'
  },
  detailTypes: {
    Thinking: 'Überlegung',
    ToolCall: 'Werkzeugaufruf',
    ToolResult: 'Werkzeugergebnis',
    Progress: 'Fortschritt',
    Warning: 'Warnung'
  },
  activity: {
    title: 'Agentenaktivität ({{count}})',
    thinking: 'Überlegung',
    thinkingNow: 'Denkt nach',
    ask: 'Fragt {{agent}}',
    askMany: 'Fragt {{agents}} gleichzeitig',
    askSeveral: 'Fragt mehrere Agenten gleichzeitig',
    gather: 'Sammelt die Antworten',
    check: 'Prüft einen anderen Agenten',
    tool: 'Verwendet {{tool}}',
    running: 'Läuft',
    done: 'Fertig',
    failed: 'Fehlgeschlagen',
    sent: 'Gesendet',
    returned: 'Zurückgegeben',
    nothing: 'Nichts',
    waiting: 'Wartet auf die Antwort'
  },
  copy: {
    copy: 'Kopieren',
    copied: 'Kopiert',
    failed: 'Der Browser hat das Kopieren nicht erlaubt',
    message: 'Ihre Nachricht kopieren',
    answer: 'Antwort kopieren',
    messageTip: 'Kopiert Ihre Nachricht in die Zwischenablage',
    answerTip: 'Kopiert die Antwort in die Zwischenablage'
  },
  telemetry: {
    title: 'So lief diese Antwort',
    model: 'Modell',
    ttft: 'Zeit bis zum ersten Token',
    streaming: 'Streaming-Zeit',
    tools: 'Zeit in Werkzeugen',
    delegation: 'Warten auf andere Agenten',
    approval: 'Warten auf Freigabe',
    queue: 'Warten auf einen Worker',
    execution: 'Laufzeit',
    total: 'Gesamtzeit',
    inputTokens: 'Eingabe-Tokens',
    outputTokens: 'Ausgabe-Tokens',
    cachedTokens: 'Zwischengespeicherte Tokens',
    reasoningTokens: 'Reasoning-Tokens',
    rate: 'Ausgabegeschwindigkeit',
    rateValue: '{{value}} Tokens/s',
    toolCalls: 'Werkzeugaufrufe',
    cost: 'Kosten'
  },
  files: {
    title: 'Dateien',
    empty: 'Der Agent hat in dieser Unterhaltung noch keine Dateien geschrieben.',
    noConversation: 'Dateien, die der Agent schreibt, erscheinen hier, sobald eine Unterhaltung beginnt.',
    summary: 'Dateien: {{count}} ({{size}})',
    download: 'Herunterladen',
    view: 'Ansehen',
    back: 'Zurück zu den Dateien',
    viewError: 'Die Datei konnte nicht geladen werden.',
    previewUnavailable: 'Diese Datei kann hier nicht angezeigt werden. Laden Sie sie herunter, um sie zu öffnen.',
    previewTooLarge: 'Diese Datei ist zu groß für die Anzeige hier ({{size}}). Laden Sie sie herunter, um sie zu öffnen.',
    versions: 'Versionen',
    versionsTitle: 'Versionen von {{path}}',
    version: 'Version {{number}}',
    current: 'Aktuell',
    updated: 'Aktualisiert {{when}}',
    size: 'Größe',
    newBadge: 'Neu',
    downloadFailed: 'Der Download konnte nicht starten. Versuchen Sie es erneut.',
    loadError: 'Die Dateien konnten nicht geladen werden.',
    versionsError: 'Die Versionen konnten nicht geladen werden.',
    close: 'Dateien schließen'
  },
  errors: {
    InvalidCredentials: 'E-Mail-Adresse oder Passwort ist nicht korrekt.',
    AppSignInRequired: 'Melden Sie sich an, um diese App zu nutzen.',
    AnonymousDisabled: 'Die anonyme Nutzung dieser App ist deaktiviert. Melden Sie sich stattdessen an.',
    AppAccessDenied: 'Dieses Konto hat keinen Zugriff auf diese App. Bitten Sie den Besitzer der App um Zugriff.',
    AppSessionRequired: 'Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an, um fortzufahren.',
    ConversationBusy: 'Der Agent beantwortet noch die vorherige Nachricht. Warten Sie, bis er fertig ist, und senden Sie dann erneut.',
    AppRateLimited: 'Sie senden Nachrichten zu schnell. Warten Sie eine Minute und versuchen Sie es dann erneut.',
    AppNotDeployed: 'Diese App ist noch nicht bereit. Versuchen Sie es später noch einmal.',
    NetworkError: 'Der Server ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    generic: 'Etwas ist schiefgelaufen (HTTP {{status}}). Versuchen Sie es erneut.'
  },
  tips: {
    email: 'Die E-Mail-Adresse Ihres Kontos für diese App.',
    password: 'Das Passwort Ihres Kontos. Es wird nur an diesen Server gesendet, um Ihre Sitzung zu starten.',
    submit: 'Prüft E-Mail-Adresse und Passwort und öffnet die App.',
    anonymous: 'Nutzen Sie die App als Gast. Ihre Unterhaltungen bleiben nur so lange erhalten wie dieser Browser-Tab.',
    language: 'Wählen Sie die Sprache der App. Ihre Auswahl wird in diesem Browser gespeichert.',
    themeLight: 'Helle Farben verwenden. Die Auswahl wird in diesem Browser gespeichert und hat Vorrang vor der Systemeinstellung.',
    themeDark: 'Dunkle Farben verwenden. Die Auswahl wird in diesem Browser gespeichert und hat Vorrang vor der Systemeinstellung.',
    signOut: 'Beendet Ihre Sitzung auf diesem Gerät und kehrt zur Anmeldung zurück.',
    conversationsToggle: 'Blendet die Liste Ihrer Unterhaltungen ein oder aus.',
    filesToggle: 'Blendet die Dateien ein oder aus, die der Agent in dieser Unterhaltung geschrieben hat.',
    newConversation: 'Beginnt eine neue Unterhaltung. Ihre früheren Unterhaltungen bleiben in der Liste.',
    conversation: 'Öffnet diese Unterhaltung, damit Sie dort weitermachen können, wo Sie aufgehört haben.',
    composer: 'Schreiben Sie Ihre Nachricht an den Agenten. Enter sendet sie, Umschalt und Enter beginnen eine neue Zeile.',
    send: 'Sendet Ihre Nachricht an den Agenten. Die Antwort erscheint darunter, während sie entsteht.',
    stop: 'Beendet die aktuelle Antwort des Agenten. Bereits Geschriebenes bleibt in der Unterhaltung, und Sie können eine neue Nachricht senden.',
    dismiss: 'Blendet diesen Hinweis aus.',
    retry: 'Lädt die App noch einmal.',
    download: 'Speichert die aktuelle Version dieser Datei auf Ihrem Gerät.',
    view: 'Zeigt diese Datei im Bereich an, sodass Sie sie ohne Herunterladen lesen können.',
    backToFiles: 'Kehrt von dieser Datei zur Liste aller Dateien der Unterhaltung zurück.',
    versions: 'Zeigt alle Versionen dieser Datei, damit Sie eine ältere herunterladen können.',
    downloadVersion: 'Speichert diese Version der Datei auf Ihrem Gerät.',
    closeDialog: 'Schließt diesen Dialog und kehrt zur Unterhaltung zurück.',
    closeFiles: 'Blendet den Dateibereich aus und kehrt zur Unterhaltung zurück.',
    details: 'Zeigt die Schritte, die der Agent beim Antworten ausgeführt hat: Werkzeugaufrufe, Fortschritt und Warnungen.',
    answerLink: 'Öffnet einen Link aus der Antwort in einem neuen Tab: {{href}}',
    fileLink: 'Öffnet diese vom Agenten geschriebene Datei im Dateibereich, damit Sie sie lesen können: {{path}}',
    tableHeader: 'Spalte einer Tabelle in der Antwort: {{text}}',
    poweredBy: 'Öffnet usegarrison.ai in einem neuen Tab: mehr über Garrison Agent Studio, die Plattform, auf der diese App läuft.',
    skipToChat: 'Springt über Kopfzeile und Unterhaltungsliste hinweg direkt zum Nachrichtenfeld.',
    activityRunning: 'Dieser Schritt läuft noch; das Ergebnis erscheint hier, sobald es zurückkommt.',
    activityDone: 'Dieser Schritt ist abgeschlossen. Öffnen Sie ihn, um Gesendetes und Ergebnis zu sehen.',
    activityFailed: 'Dieser Schritt ist fehlgeschlagen. Öffnen Sie ihn, um Gesendetes und den Fehler zu sehen.',
    activityStep: 'Zeigt, was der Agent in diesem Schritt gesendet hat und was zurückkam.'
  }
};

// Conversation list and file list controls, and the pane dividers.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "conversations": {
    "filter": "Nach Namen filtern",
    "sort": "Unterhaltungen sortieren",
    "noMatch": "Keine Unterhaltung passt zum Filter.",
    "renameLabel": "Neuer Name",
    "save": "Speichern",
    "cancel": "Abbrechen",
    "rename": "{{title}} umbenennen",
    "delete": "{{title}} löschen",
    "deleteTitle": "Unterhaltung löschen",
    "confirmDelete": "„{{title}}“ löschen? Das lässt sich nicht rückgängig machen.",
    "deleteConfirm": "Löschen",
    "sorts": {
      "recent": "Neueste zuerst",
      "oldest": "Älteste zuerst",
      "nameAsc": "Name A bis Z",
      "nameDesc": "Name Z bis A"
    }
  },
  "files": {
    "sort": "Dateien sortieren",
    "sorts": {
      "newest": "Neueste zuerst",
      "oldest": "Älteste zuerst",
      "largest": "Größte zuerst",
      "smallest": "Kleinste zuerst",
      "nameAsc": "Name A bis Z",
      "nameDesc": "Name Z bis A"
    }
  },
  "layout": {
    "resizeConversations": "Breite der Unterhaltungsliste ändern",
    "resizeFiles": "Breite der Dateiliste ändern"
  },
  "tips": {
    "conversationFilter": "Zeigt nur Unterhaltungen, deren Name diesen Text enthält.",
    "conversationSort": "Wählt die Reihenfolge der Unterhaltungen: nach Aktivität oder Name.",
    "conversationRenameInput": "Neuen Namen eingeben, mit Enter speichern oder mit Escape abbrechen.",
    "conversationRenameSave": "Speichert den neuen Namen dieser Unterhaltung.",
    "conversationRenameCancel": "Behält den bisherigen Namen dieser Unterhaltung.",
    "conversationRename": "Gibt dieser Unterhaltung einen neuen Namen.",
    "conversationDelete": "Löscht diese Unterhaltung nach einer Bestätigung.",
    "conversationDeleteBusy": "Sie können diese Unterhaltung löschen, sobald der Agent fertig geantwortet hat.",
    "conversationDeleteConfirm": "Löscht die Unterhaltung endgültig, mitsamt ihren Dateien.",
    "conversationDeleteCancel": "Behält die Unterhaltung und schließt diese Frage.",
    "fileSort": "Wählt die Reihenfolge der Dateien: nach Alter, Größe oder Name.",
    "resizeConversations": "Ziehen oder Pfeiltasten verwenden, um die Unterhaltungsliste breiter oder schmaler zu machen.",
    "resizeFiles": "Ziehen oder Pfeiltasten verwenden, um die Dateiliste breiter oder schmaler zu machen."
  }
});

export default de;

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "chat": {
    "starterPrompts": "Vorgeschlagene Fragen"
  },
  "tips": {
    "starterPrompt": "Sendet diese Frage an den Agenten und beginnt damit die Unterhaltung."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "header": {
    "activity": "Aktivität"
  },
  "layout": {
    "resizeActivity": "Breite des Aktivitätsbereichs ändern"
  },
  "activityPanel": {
    "title": "Aktivität",
    "close": "Aktivität schließen",
    "summary": "Zusammenfassung der Aktivität",
    "noConversation": "Was der Agent tut, erscheint hier, sobald eine Unterhaltung beginnt.",
    "empty": "In dieser Unterhaltung ist noch nichts passiert.",
    "turn": "Runde {{number}}",
    "turns": "Runden",
    "steps": "Werkzeugaufrufe",
    "inTools": "In Werkzeugen",
    "total": "Gesamtzeit",
    "toolCount": "Werkzeuge: {{count}}",
    "fileCount": "Dateien: {{count}}",
    "commandCount": "Befehle: {{count}}",
    "touched": "Berührt",
    "toolTime": "Werkzeugzeit {{duration}}",
    "modelTime": "Modellzeit {{duration}}",
    "running": "Läuft",
    "failed": "Fehlgeschlagen",
    "ok": "Fertig",
    "status": "Status",
    "started": "Gestartet",
    "duration": "Dauer",
    "tool": "Werkzeug",
    "untimed": "Ohne Zeitmessung",
    "request": "Anfrage",
    "response": "Antwort",
    "noRequest": "Der Harness hat keine Details zur Anfrage gemeldet.",
    "noResponse": "Der Harness hat keine Antwort gemeldet.",
    "copyRequest": "Anfrage kopieren",
    "copyResponse": "Antwort kopieren",
    "loading": "Aktivität dieser Runde wird geladen...",
    "loadError": "Die Aktivität dieser Runde konnte nicht geladen werden.",
    "noSteps": "Der Agent hat in dieser Runde ohne Werkzeuge geantwortet.",
    "categories": {
      "web": "Web",
      "shell": "Shell",
      "file": "Dateien",
      "agent": "Agenten",
      "mcp": "MCP-Werkzeuge",
      "other": "Andere Werkzeuge",
      "thinking": "Überlegung"
    }
  },
  "tips": {
    "activityToggle": "Zeigt, was der Agent in dieser Unterhaltung getan hat: jeden Werkzeugaufruf, was er berührt hat und wie lange jeder Schritt dauerte.",
    "closeActivity": "Schließt den Aktivitätsbereich und gibt der Unterhaltung mehr Platz.",
    "activityTurn": "Öffnet oder schließt die Schritte dieser Runde und ihre Zeitleiste.",
    "activityPanelStep": "Öffnet diesen Schritt mit Zeitangaben, der gesendeten Anfrage und der erhaltenen Antwort.",
    "activityThinking": "Öffnet die Überlegungen des Agenten an dieser Stelle der Runde.",
    "copyRequest": "Kopiert die Anfrage dieses Schritts in die Zwischenablage.",
    "copyResponse": "Kopiert die Antwort dieses Schritts in die Zwischenablage.",
    "resizeActivity": "Ziehen oder Pfeiltasten verwenden, um den Aktivitätsbereich breiter oder schmaler zu machen."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "editor": {
    "edit": "Bearbeiten",
    "save": "Speichern",
    "saving": "Wird gespeichert...",
    "cancel": "Abbrechen",
    "write": "Schreiben",
    "preview": "Vorschau",
    "label": "Inhalt von {{path}}",
    "unsaved": "Ungespeicherte Änderungen",
    "noChanges": "Keine Änderungen",
    "shortcut": "Strg+S oder Cmd+S speichert",
    "lines": "Zeilen: {{count}}",
    "saved": "Als Version {{number}} gespeichert.",
    "conflict": "Die Datei wurde geändert, während Sie sie bearbeitet haben. Sie ist jetzt bei Version {{number}}.",
    "overwrite": "Meine trotzdem speichern",
    "discard": "Meine Änderungen verwerfen",
    "discardConfirm": "Ungespeicherte Änderungen an {{path}} verwerfen?",
    "busy": "Der Agent arbeitet in dieser Unterhaltung. Sie können speichern, sobald er fertig ist.",
    "saveFailed": "Die Datei konnte nicht gespeichert werden.",
    "loadFailed": "Die Datei konnte nicht zum Bearbeiten geöffnet werden.",
    "invalidJson": "Das ist kein gültiges JSON. Sie können es trotzdem speichern.",
    "notEditable": "Hier können nur Textdateien bearbeitet werden."
  },
  "errors": {
    "FileChanged": "Die Datei wurde geändert, seit Sie sie geöffnet haben. Laden Sie sie neu, um die neue Version zu sehen."
  },
  "tips": {
    "editFile": "Diese Datei als Text bearbeiten. Der Agent sieht Ihre Änderungen in seinem nächsten Zug.",
    "editBusy": "Bearbeiten ist pausiert, solange der Agent arbeitet, weil er diese Datei ebenfalls ändern kann.",
    "saveFile": "Speichert Ihre Änderungen als neue Version dieser Datei. Frühere Versionen bleiben im Verlauf.",
    "cancelEdit": "Bearbeiten beenden. Nicht gespeicherte Änderungen gehen verloren.",
    "writeMode": "Zeigt den Texteditor für diese Markdown-Datei.",
    "previewMode": "Zeigt, wie Ihr Markdown aussehen wird, ohne den Editor zu verlassen.",
    "overwrite": "Speichert Ihren Text als neueste Version, obwohl die Datei geändert wurde. Die andere Version bleibt im Verlauf.",
    "discardEdit": "Verwirft Ihre Änderungen und zeigt die Datei so, wie sie jetzt ist."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "activityPanel": {
    "connections": "Verbindungen",
    "agentNode": "Agent",
    "moreNodes": "+{{count}} weitere",
    "modelLane": "Modell",
    "timeline": "Zeitachse",
    "trace": "Schritte",
    "thinkingGap": "{{duration}} Nachdenken",
    "failedCount": "Fehlgeschlagene Schritte: {{count}}"
  },
  "tips": {
    "activityTurnPick": "Zeigt unten die Zeitachse und die Schritte dieses Zugs."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "tips": {
    "activityBar": "Öffnet diesen Schritt unten mit Anfrage und Antwort."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "activityPanel": {
    "previousTurn": "Vorheriger Zug",
    "nextTurn": "Nächster Zug",
    "turnOf": "Zug {{number}} von {{count}}"
  },
  "tips": {
    "previousTurn": "Zeigt unten den Zug vor diesem mit Zeitachse und Schritten.",
    "nextTurn": "Zeigt unten den Zug nach diesem mit Zeitachse und Schritten."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "editor": {
    "split": "Nebeneinander"
  },
  "tips": {
    "splitMode": "Zeigt den Text und seine Markdown-Vorschau nebeneinander."
  }
});

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(de, {
  "tips": {
    "editorText": "Der Text der Datei. Ändern Sie ihn hier und speichern Sie ihn mit Strg+S oder Cmd+S als neue Version."
  }
});
