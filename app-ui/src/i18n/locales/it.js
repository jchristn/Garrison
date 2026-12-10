// Italian catalog for the Garrison app UI. Mirrors en.js key for key.

const it = {
  common: {
    loading: 'Caricamento',
    close: 'Chiudi',
    cancel: 'Annulla',
    retry: 'Riprova',
    defaultTitle: 'App Garrison'
  },
  app: {
    notFoundTitle: 'App non trovata',
    notFoundBody: "A questo indirizzo non c'è nessuna app. Controlla il link che hai ricevuto.",
    noSlugTitle: 'Nessuna app selezionata',
    noSlugBody: "Apri il link di un'app specifica. I link delle app hanno questo formato: /apps/your-app/.",
    loadErrorTitle: "Non è stato possibile caricare l'app",
    loadErrorBody: 'Il server non ha risposto. Controlla la connessione e riprova.',
    skipToChat: 'Vai alla conversazione'
  },
  signIn: {
    title: 'Accedi a {{name}}',
    email: 'Email',
    password: 'Password',
    submit: 'Accedi',
    submitting: 'Accesso in corso',
    anonymous: 'Continua senza accedere',
    anonymousNote: 'Le conversazioni avviate senza accedere restano solo in questa scheda del browser.',
    or: 'oppure',
    poweredBy: 'Realizzata con Garrison Agent Studio',
    sessionEnded: 'La sessione è scaduta. Accedi di nuovo per continuare.'
  },
  header: {
    conversations: 'Conversazioni',
    files: 'File',
    signOut: 'Esci',
    signedInAs: 'Accesso effettuato come {{name}}',
    guest: 'Ospite',
    themeLight: 'Passa al tema chiaro',
    themeDark: 'Passa al tema scuro',
    language: 'Lingua',
    logoAlt: 'Logo di {{name}}'
  },
  conversations: {
    title: 'Conversazioni',
    new: 'Nuova conversazione',
    empty: 'Ancora nessuna conversazione. Invia un messaggio per iniziarne una.',
    untitled: 'Conversazione del {{date}}',
    messages: 'Messaggi: {{count}}',
    working: 'In corso',
    loadError: 'Non è stato possibile caricare le tue conversazioni.'
  },
  chat: {
    welcomeDefault: 'Fai una domanda per iniziare.',
    composerLabel: 'Messaggio',
    composerPlaceholder: 'Scrivi un messaggio',
    composerHint: 'Invio manda il messaggio. Maiusc e Invio vanno a capo.',
    send: 'Invia',
    sending: 'Invio in corso',
    you: 'Tu',
    waiting: "L'agente ci sta lavorando",
    approval: 'In attesa che un operatore approvi un passaggio',
    reconnecting: 'La connessione si è interrotta. Riconnessione in corso',
    failed: 'Questa risposta non è stata completata.',
    details: "Attività dell'agente",
    loadError: 'Non è stato possibile caricare questa conversazione.',
    missing: "Conversazione non trovata. Potrebbe appartenere a un'altra sessione.",
    busyComposer: 'L’agente sta ancora rispondendo. Invia il prossimo messaggio quando avrà finito, oppure usa Interrompi per chiudere questa risposta.',
    stop: 'Interrompi',
    stopping: 'Interruzione',
    dismiss: 'Chiudi avviso'
  },
  statuses: {
    Pending: 'In attesa di avvio',
    Queued: 'In attesa di avvio',
    Leased: 'Avvio',
    Running: 'In corso',
    Cancelling: 'Arresto in corso',
    Succeeded: 'Completato',
    Failed: 'Non riuscito',
    Cancelled: 'Annullato',
    TimedOut: 'Tempo scaduto',
    Rejected: 'Non consentito',
    Suspended: 'In pausa'
  },
  detailTypes: {
    Thinking: 'Ragionamento',
    ToolCall: 'Chiamata a strumento',
    ToolResult: 'Risultato dello strumento',
    Progress: 'Avanzamento',
    Warning: 'Avviso'
  },
  activity: {
    title: 'Attività dell\'agente ({{count}})',
    thinking: 'Ragionamento',
    thinkingNow: 'Sta pensando',
    ask: 'Chiede a {{agent}}',
    askMany: 'Chiede a {{agents}} in parallelo',
    askSeveral: 'Chiede a più agenti in parallelo',
    gather: 'Raccoglie le risposte',
    check: 'Controlla un altro agente',
    tool: 'Usa {{tool}}',
    running: 'In corso',
    done: 'Fatto',
    failed: 'Non riuscito',
    sent: 'Inviato',
    returned: 'Restituito',
    nothing: 'Niente',
    waiting: 'In attesa della risposta'
  },
  copy: {
    copy: 'Copia',
    copied: 'Copiato',
    failed: 'Il browser non ha permesso la copia',
    message: 'Copia il tuo messaggio',
    answer: 'Copia la risposta',
    messageTip: 'Copia il tuo messaggio negli appunti',
    answerTip: 'Copia la risposta negli appunti'
  },
  telemetry: {
    title: 'Come è stata prodotta questa risposta',
    model: 'Modello',
    ttft: 'Tempo al primo token',
    streaming: 'Tempo di streaming',
    tools: 'Tempo negli strumenti',
    delegation: 'Attesa di altri agenti',
    approval: 'Attesa di approvazione',
    queue: 'Attesa di un worker',
    execution: 'Tempo di esecuzione',
    total: 'Tempo totale',
    inputTokens: 'Token in ingresso',
    outputTokens: 'Token in uscita',
    cachedTokens: 'Token in cache',
    reasoningTokens: 'Token di ragionamento',
    rate: 'Velocità di uscita',
    rateValue: '{{value}} token/s',
    toolCalls: 'Chiamate agli strumenti',
    cost: 'Costo'
  },
  files: {
    title: 'File',
    empty: "L'agente non ha ancora scritto file in questa conversazione.",
    noConversation: "I file scritti dall'agente compariranno qui quando inizia una conversazione.",
    summary: 'File: {{count}} ({{size}})',
    download: 'Scarica',
    view: 'Visualizza',
    back: 'Torna ai file',
    viewError: 'Impossibile caricare il file.',
    previewUnavailable: 'Questo file non può essere mostrato qui. Scaricalo per aprirlo.',
    previewTooLarge: 'Questo file è troppo grande per essere mostrato qui ({{size}}). Scaricalo per aprirlo.',
    versions: 'Versioni',
    versionsTitle: 'Versioni di {{path}}',
    version: 'Versione {{number}}',
    current: 'Attuale',
    updated: 'Aggiornato {{when}}',
    size: 'Dimensione',
    newBadge: 'Nuovo',
    downloadFailed: 'Non è stato possibile avviare il download. Riprova.',
    loadError: 'Non è stato possibile caricare i file.',
    versionsError: 'Non è stato possibile caricare le versioni.',
    close: 'Chiudi i file'
  },
  errors: {
    InvalidCredentials: "L'email o la password non sono corrette.",
    AppSignInRequired: 'Accedi per usare questa app.',
    AnonymousDisabled: "L'uso anonimo di questa app è disattivato. Accedi per continuare.",
    AppAccessDenied: "Questo account non ha accesso all'app. Chiedi l'accesso al proprietario dell'app.",
    AppSessionRequired: 'La sessione è scaduta. Accedi di nuovo per continuare.',
    ConversationBusy: "L'agente sta ancora rispondendo al messaggio precedente. Attendi che finisca, poi invia di nuovo.",
    AppRateLimited: 'Stai inviando messaggi troppo velocemente. Attendi un minuto e riprova.',
    AppNotDeployed: 'Questa app non è ancora pronta. Riprova più tardi.',
    NetworkError: 'Impossibile raggiungere il server. Controlla la connessione e riprova.',
    generic: 'Si è verificato un problema (HTTP {{status}}). Riprova.'
  },
  tips: {
    email: "L'indirizzo email del tuo account per questa app.",
    password: 'La password del tuo account. Viene inviata solo a questo server per avviare la sessione.',
    submit: "Verifica email e password e apre l'app.",
    anonymous: "Usa l'app come ospite. Le conversazioni durano solo quanto questa scheda del browser.",
    language: "Scegli la lingua dell'app. La scelta viene salvata in questo browser.",
    themeLight: 'Usa colori chiari. La scelta viene salvata in questo browser e ha la precedenza sulle impostazioni di sistema.',
    themeDark: 'Usa colori scuri. La scelta viene salvata in questo browser e ha la precedenza sulle impostazioni di sistema.',
    signOut: 'Chiude la sessione su questo dispositivo e torna alla schermata di accesso.',
    conversationsToggle: 'Mostra o nasconde la lista delle tue conversazioni.',
    filesToggle: "Mostra o nasconde i file scritti dall'agente in questa conversazione.",
    newConversation: 'Avvia una nuova conversazione. Quelle precedenti restano nella lista.',
    conversation: 'Apre questa conversazione per riprendere da dove avevi lasciato.',
    composer: "Scrivi il tuo messaggio per l'agente. Invio lo manda; Maiusc e Invio vanno a capo.",
    send: "Invia il messaggio all'agente. La risposta compare qui sotto mentre viene scritta.",
    stop: 'Interrompe la risposta in corso dell’agente. Quello che ha già scritto resta nella conversazione e puoi inviare un nuovo messaggio.',
    dismiss: 'Nasconde questo messaggio dalla schermata.',
    retry: "Carica di nuovo l'app da capo.",
    download: 'Salva la versione attuale di questo file sul tuo dispositivo.',
    view: 'Mostra questo file nel pannello per leggerlo senza scaricarlo.',
    backToFiles: 'Torna da questo file all’elenco di tutti i file della conversazione.',
    versions: 'Mostra tutte le versioni di questo file per scaricarne una precedente.',
    downloadVersion: 'Salva questa versione del file sul tuo dispositivo.',
    closeDialog: 'Chiude questa finestra e torna alla conversazione.',
    closeFiles: 'Nasconde il pannello dei file e torna alla conversazione.',
    details: "Mostra i passaggi seguiti dall'agente per rispondere: chiamate a strumenti, avanzamento e avvisi.",
    answerLink: 'Apre un link della risposta in una nuova scheda: {{href}}',
    fileLink: 'Apre nel pannello dei file questo file scritto dall’agente, così puoi leggerlo: {{path}}',
    tableHeader: 'Colonna di una tabella nella risposta: {{text}}',
    poweredBy: 'Apre usegarrison.ai in una nuova scheda per scoprire Garrison Agent Studio, la piattaforma su cui funziona questa app.',
    skipToChat: "Salta l'intestazione e la lista delle conversazioni e passa alla casella del messaggio.",
    activityRunning: 'Questo passaggio è ancora in corso; il risultato comparirà qui quando torna.',
    activityDone: 'Questo passaggio è terminato. Aprilo per vedere cosa è stato inviato e cosa è tornato.',
    activityFailed: 'Questo passaggio non è riuscito. Aprilo per vedere cosa è stato inviato e l\'errore restituito.',
    activityStep: 'Mostra cosa ha inviato l\'agente in questo passaggio e cosa è tornato.'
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
})(it, {
  "conversations": {
    "filter": "Filtra per nome",
    "sort": "Ordina le conversazioni",
    "noMatch": "Nessuna conversazione corrisponde al filtro.",
    "renameLabel": "Nuovo nome",
    "save": "Salva",
    "cancel": "Annulla",
    "rename": "Rinomina {{title}}",
    "delete": "Elimina {{title}}",
    "deleteTitle": "Elimina conversazione",
    "confirmDelete": "Eliminare «{{title}}»? Non si può annullare.",
    "deleteConfirm": "Elimina",
    "sorts": {
      "recent": "Recenti prima",
      "oldest": "Meno recenti prima",
      "nameAsc": "Nome dalla A alla Z",
      "nameDesc": "Nome dalla Z alla A"
    }
  },
  "files": {
    "sort": "Ordina i file",
    "sorts": {
      "newest": "Più recenti prima",
      "oldest": "Meno recenti prima",
      "largest": "Più grandi prima",
      "smallest": "Più piccoli prima",
      "nameAsc": "Nome dalla A alla Z",
      "nameDesc": "Nome dalla Z alla A"
    }
  },
  "layout": {
    "resizeConversations": "Ridimensiona la lista delle conversazioni",
    "resizeFiles": "Ridimensiona la lista dei file"
  },
  "tips": {
    "conversationFilter": "Mostra solo le conversazioni il cui nome contiene questo testo.",
    "conversationSort": "Sceglie l'ordine delle conversazioni: per attività o per nome.",
    "conversationRenameInput": "Scrivi il nuovo nome e premi Invio per salvarlo, o Esc per annullare.",
    "conversationRenameSave": "Salva il nuovo nome di questa conversazione.",
    "conversationRenameCancel": "Mantiene il nome attuale di questa conversazione.",
    "conversationRename": "Dà un nuovo nome a questa conversazione.",
    "conversationDelete": "Elimina questa conversazione dopo la conferma.",
    "conversationDeleteBusy": "Potrai eliminare questa conversazione quando l'agente avrà finito di rispondere.",
    "conversationDeleteConfirm": "Elimina la conversazione per sempre, insieme ai suoi file.",
    "conversationDeleteCancel": "Mantiene la conversazione.",
    "fileSort": "Sceglie l'ordine dei file: per età, dimensione o nome.",
    "resizeConversations": "Trascina, o usa le frecce, per allargare o restringere la lista delle conversazioni.",
    "resizeFiles": "Trascina, o usa le frecce, per allargare o restringere la lista dei file."
  }
});

export default it;

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(it, {
  "chat": {
    "starterPrompts": "Domande suggerite"
  },
  "tips": {
    "starterPrompt": "Invia questa domanda all'agente per iniziare la conversazione."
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
})(it, {
  "header": {
    "activity": "Attività"
  },
  "layout": {
    "resizeActivity": "Ridimensiona il pannello attività"
  },
  "activityPanel": {
    "title": "Attività",
    "close": "Chiudi attività",
    "summary": "Riepilogo dell'attività",
    "noConversation": "Ciò che fa l'agente compare qui appena inizia una conversazione.",
    "empty": "In questa conversazione non è ancora successo nulla.",
    "turn": "Turno {{number}}",
    "turns": "Turni",
    "steps": "Chiamate a strumenti",
    "inTools": "Negli strumenti",
    "total": "Tempo totale",
    "toolCount": "Strumenti: {{count}}",
    "fileCount": "File: {{count}}",
    "commandCount": "Comandi: {{count}}",
    "touched": "Utilizzato",
    "toolTime": "Tempo strumenti {{duration}}",
    "modelTime": "Tempo modello {{duration}}",
    "running": "In corso",
    "failed": "Non riuscito",
    "ok": "Fatto",
    "status": "Stato",
    "started": "Inizio",
    "duration": "Durata",
    "tool": "Strumento",
    "untimed": "Non cronometrato",
    "request": "Richiesta",
    "response": "Risposta",
    "noRequest": "L'harness non ha riportato dettagli della richiesta.",
    "noResponse": "L'harness non ha riportato alcuna risposta.",
    "copyRequest": "Copia la richiesta",
    "copyResponse": "Copia la risposta",
    "loading": "Caricamento dell'attività di questo turno...",
    "loadError": "Non è stato possibile caricare l'attività di questo turno.",
    "noSteps": "L'agente ha risposto a questo turno senza usare strumenti.",
    "categories": {
      "web": "Web",
      "shell": "Terminale",
      "file": "File",
      "agent": "Agenti",
      "mcp": "Strumenti MCP",
      "other": "Altri strumenti",
      "thinking": "Ragionamento"
    }
  },
  "tips": {
    "activityToggle": "Mostra cosa ha fatto l'agente in questa conversazione: ogni chiamata a strumenti, cosa ha usato e quanto è durato ogni passo.",
    "closeActivity": "Chiude il pannello attività e lascia più spazio alla conversazione.",
    "activityTurn": "Apre o chiude i passi di questo turno e la loro sequenza temporale.",
    "activityPanelStep": "Apre questo passo per vederne la durata, la richiesta inviata e la risposta ricevuta.",
    "activityThinking": "Mostra il ragionamento dell'agente in questo punto del turno.",
    "copyRequest": "Copia negli appunti la richiesta inviata da questo passo.",
    "copyResponse": "Copia negli appunti la risposta ricevuta da questo passo.",
    "resizeActivity": "Trascina, o usa le frecce, per allargare o restringere il pannello attività."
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
})(it, {
  "editor": {
    "edit": "Modifica",
    "save": "Salva",
    "saving": "Salvataggio...",
    "cancel": "Annulla",
    "write": "Scrivi",
    "preview": "Anteprima",
    "label": "Contenuto di {{path}}",
    "unsaved": "Modifiche non salvate",
    "noChanges": "Nessuna modifica",
    "shortcut": "Ctrl+S o Cmd+S salva",
    "lines": "Righe: {{count}}",
    "saved": "Salvato come versione {{number}}.",
    "conflict": "Questo file è cambiato mentre lo modificavi. Ora è alla versione {{number}}.",
    "overwrite": "Salva comunque il mio",
    "discard": "Scarta le mie modifiche",
    "discardConfirm": "Scartare le modifiche non salvate a {{path}}?",
    "busy": "L'agente sta lavorando in questa conversazione. Potrai salvare quando avrà finito.",
    "saveFailed": "Impossibile salvare il file.",
    "loadFailed": "Impossibile aprire il file per la modifica.",
    "invalidJson": "Questo non è JSON valido. Puoi comunque salvarlo.",
    "notEditable": "Qui si possono modificare solo file di testo."
  },
  "errors": {
    "FileChanged": "Questo file è cambiato da quando l'hai aperto. Ricaricalo per vedere la nuova versione."
  },
  "tips": {
    "editFile": "Modifica questo file come testo. L'agente vedrà le tue modifiche al suo prossimo turno.",
    "editBusy": "La modifica è in pausa mentre l'agente lavora, perché anche lui può cambiare questo file.",
    "saveFile": "Salva le modifiche come nuova versione di questo file. Le versioni precedenti restano nella cronologia.",
    "cancelEdit": "Smetti di modificare. Le modifiche non salvate vanno perse.",
    "writeMode": "Mostra l'editor di testo per questo file Markdown.",
    "previewMode": "Mostra come apparirà il tuo Markdown senza lasciare l'editor.",
    "overwrite": "Salva il tuo testo come versione più recente anche se il file è cambiato. L'altra versione resta nella cronologia.",
    "discardEdit": "Scarta le tue modifiche e mostra il file com'è adesso."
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
})(it, {
  "activityPanel": {
    "connections": "Connessioni",
    "agentNode": "Agente",
    "moreNodes": "+{{count}} altri",
    "modelLane": "Modello",
    "timeline": "Cronologia",
    "trace": "Passaggi",
    "thinkingGap": "{{duration}} di ragionamento",
    "failedCount": "Passaggi non riusciti: {{count}}"
  },
  "tips": {
    "activityTurnPick": "Mostra qui sotto la cronologia e i passaggi di questo turno."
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
})(it, {
  "tips": {
    "activityBar": "Apre questo passaggio qui sotto con richiesta e risposta."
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
})(it, {
  "activityPanel": {
    "previousTurn": "Turno precedente",
    "nextTurn": "Turno successivo",
    "turnOf": "Turno {{number}} di {{count}}"
  },
  "tips": {
    "previousTurn": "Mostra qui sotto il turno precedente con cronologia e passaggi.",
    "nextTurn": "Mostra qui sotto il turno successivo con cronologia e passaggi."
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
})(it, {
  "editor": {
    "split": "Affiancati"
  },
  "tips": {
    "splitMode": "Mostra il testo e la sua anteprima Markdown uno accanto all'altro."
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
})(it, {
  "tips": {
    "editorText": "Il testo del file. Modificalo qui, poi salvalo come nuova versione con Ctrl+S o Cmd+S."
  }
});
