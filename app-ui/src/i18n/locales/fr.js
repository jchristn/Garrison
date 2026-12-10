// French catalog for the Garrison app UI. Mirrors en.js key for key.

const fr = {
  common: {
    loading: 'Chargement',
    close: 'Fermer',
    cancel: 'Annuler',
    retry: 'Réessayer',
    defaultTitle: 'Application Garrison'
  },
  app: {
    notFoundTitle: 'Application introuvable',
    notFoundBody: "Il n'y a aucune application à cette adresse. Vérifiez le lien que vous avez reçu.",
    noSlugTitle: 'Aucune application sélectionnée',
    noSlugBody: "Ouvrez le lien d'une application précise. Les liens d'application ressemblent à /apps/your-app/.",
    loadErrorTitle: "L'application n'a pas pu être chargée",
    loadErrorBody: "Le serveur n'a pas répondu. Vérifiez votre connexion et réessayez.",
    skipToChat: 'Aller à la conversation'
  },
  signIn: {
    title: 'Se connecter à {{name}}',
    email: 'E-mail',
    password: 'Mot de passe',
    submit: 'Se connecter',
    submitting: 'Connexion en cours',
    anonymous: 'Continuer sans se connecter',
    anonymousNote: 'Les conversations commencées sans connexion restent dans cet onglet du navigateur.',
    or: 'ou',
    poweredBy: 'Créée avec Garrison Agent Studio',
    sessionEnded: 'Votre session a expiré. Reconnectez-vous pour continuer.'
  },
  header: {
    conversations: 'Conversations',
    files: 'Fichiers',
    signOut: 'Se déconnecter',
    signedInAs: 'Connecté en tant que {{name}}',
    guest: 'Invité',
    themeLight: 'Passer au thème clair',
    themeDark: 'Passer au thème sombre',
    language: 'Langue',
    logoAlt: 'Logo de {{name}}'
  },
  conversations: {
    title: 'Conversations',
    new: 'Nouvelle conversation',
    empty: 'Aucune conversation pour le moment. Envoyez un message pour en commencer une.',
    untitled: 'Conversation du {{date}}',
    messages: 'Messages : {{count}}',
    working: 'En cours',
    loadError: "Vos conversations n'ont pas pu être chargées."
  },
  chat: {
    welcomeDefault: 'Posez une question pour commencer.',
    composerLabel: 'Message',
    composerPlaceholder: 'Écrivez un message',
    composerHint: 'Entrée envoie le message. Maj et Entrée ajoutent une nouvelle ligne.',
    send: 'Envoyer',
    sending: 'Envoi en cours',
    you: 'Vous',
    waiting: "L'agent s'en occupe",
    approval: "En attente de l'approbation d'une étape par un opérateur",
    reconnecting: 'La connexion a été perdue. Reconnexion en cours',
    failed: "Cette réponse n'a pas abouti.",
    details: "Activité de l'agent",
    loadError: "Cette conversation n'a pas pu être chargée.",
    missing: "Cette conversation est introuvable. Elle appartient peut-être à une autre session.",
    busyComposer: 'L’agent répond encore. Envoyez votre prochain message quand il aura terminé, ou utilisez Arrêter pour mettre fin à cette réponse.',
    stop: 'Arrêter',
    stopping: 'Arrêt en cours',
    dismiss: 'Masquer'
  },
  statuses: {
    Pending: 'En attente de démarrage',
    Queued: 'En attente de démarrage',
    Leased: 'Démarrage',
    Running: 'En cours',
    Cancelling: 'Arrêt en cours',
    Succeeded: 'Terminé',
    Failed: 'Échec',
    Cancelled: 'Annulé',
    TimedOut: 'Délai dépassé',
    Rejected: 'Non autorisé',
    Suspended: 'En pause'
  },
  detailTypes: {
    Thinking: 'Réflexion',
    ToolCall: "Appel d'outil",
    ToolResult: "Résultat d'outil",
    Progress: 'Progression',
    Warning: 'Avertissement'
  },
  activity: {
    title: 'Activité de l\'agent ({{count}})',
    thinking: 'Réflexion',
    thinkingNow: 'Réfléchit',
    ask: 'Interroge {{agent}}',
    askMany: 'Interroge {{agents}} en parallèle',
    askSeveral: 'Interroge plusieurs agents en parallèle',
    gather: 'Rassemble les réponses',
    check: 'Vérifie un autre agent',
    tool: 'Utilise {{tool}}',
    running: 'En cours',
    done: 'Terminé',
    failed: 'Échec',
    sent: 'Envoyé',
    returned: 'Renvoyé',
    nothing: 'Rien',
    waiting: 'En attente de la réponse'
  },
  copy: {
    copy: 'Copier',
    copied: 'Copié',
    failed: 'Le navigateur n\'a pas autorisé la copie',
    message: 'Copier votre message',
    answer: 'Copier la réponse',
    messageTip: 'Copie votre message dans le presse-papiers',
    answerTip: 'Copie la réponse dans le presse-papiers'
  },
  telemetry: {
    title: 'Comment cette réponse a été produite',
    model: 'Modèle',
    ttft: 'Délai du premier token',
    streaming: 'Durée du flux',
    tools: 'Temps dans les outils',
    delegation: 'Attente d\'autres agents',
    approval: 'Attente d\'approbation',
    queue: 'Attente d\'un worker',
    execution: 'Durée d\'exécution',
    total: 'Durée totale',
    inputTokens: 'Tokens d\'entrée',
    outputTokens: 'Tokens de sortie',
    cachedTokens: 'Tokens en cache',
    reasoningTokens: 'Tokens de raisonnement',
    rate: 'Débit de sortie',
    rateValue: '{{value}} tokens/s',
    toolCalls: 'Appels d\'outils',
    cost: 'Coût'
  },
  files: {
    title: 'Fichiers',
    empty: "L'agent n'a encore écrit aucun fichier dans cette conversation.",
    noConversation: "Les fichiers écrits par l'agent apparaîtront ici dès qu'une conversation commencera.",
    summary: 'Fichiers : {{count}} ({{size}})',
    download: 'Télécharger',
    view: 'Afficher',
    back: 'Retour aux fichiers',
    viewError: 'Le fichier n’a pas pu être chargé.',
    previewUnavailable: 'Ce fichier ne peut pas être affiché ici. Téléchargez-le pour l’ouvrir.',
    previewTooLarge: 'Ce fichier est trop volumineux pour être affiché ici ({{size}}). Téléchargez-le pour l’ouvrir.',
    versions: 'Versions',
    versionsTitle: 'Versions de {{path}}',
    version: 'Version {{number}}',
    current: 'Actuelle',
    updated: 'Mis à jour {{when}}',
    size: 'Taille',
    newBadge: 'Nouveau',
    downloadFailed: "Le téléchargement n'a pas pu démarrer. Réessayez.",
    loadError: "Les fichiers n'ont pas pu être chargés.",
    versionsError: "Les versions n'ont pas pu être chargées.",
    close: 'Fermer les fichiers'
  },
  errors: {
    InvalidCredentials: "L'e-mail ou le mot de passe est incorrect.",
    AppSignInRequired: 'Connectez-vous pour utiliser cette application.',
    AnonymousDisabled: "L'utilisation anonyme de cette application est désactivée. Connectez-vous.",
    AppAccessDenied: "Ce compte n'a pas accès à cette application. Demandez l'accès au propriétaire de l'application.",
    AppSessionRequired: 'Votre session a expiré. Reconnectez-vous pour continuer.',
    ConversationBusy: "L'agent répond encore au message précédent. Attendez qu'il ait terminé, puis renvoyez votre message.",
    AppRateLimited: 'Vous envoyez des messages trop vite. Patientez une minute, puis réessayez.',
    AppNotDeployed: "Cette application n'est pas encore prête. Réessayez plus tard.",
    NetworkError: 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.',
    generic: "Une erreur s'est produite (HTTP {{status}}). Réessayez."
  },
  tips: {
    email: "L'adresse e-mail de votre compte pour cette application.",
    password: "Le mot de passe de votre compte. Il n'est envoyé qu'à ce serveur pour ouvrir votre session.",
    submit: "Vérifie votre e-mail et votre mot de passe, puis ouvre l'application.",
    anonymous: "Utilisez l'application en tant qu'invité. Vos conversations ne durent que le temps de cet onglet.",
    language: "Choisissez la langue de l'application. Votre choix est enregistré dans ce navigateur.",
    themeLight: 'Utilise des couleurs claires. Ce choix est enregistré dans ce navigateur et remplace le réglage du système.',
    themeDark: 'Utilise des couleurs sombres. Ce choix est enregistré dans ce navigateur et remplace le réglage du système.',
    signOut: "Ferme votre session sur cet appareil et revient à l'écran de connexion.",
    conversationsToggle: 'Affiche ou masque la liste de vos conversations.',
    filesToggle: "Affiche ou masque les fichiers écrits par l'agent dans cette conversation.",
    newConversation: 'Commence une nouvelle conversation. Vos conversations précédentes restent dans la liste.',
    conversation: 'Ouvre cette conversation pour reprendre là où vous vous étiez arrêté.',
    composer: "Écrivez votre message à l'agent. Entrée l'envoie ; Maj et Entrée ajoutent une nouvelle ligne.",
    send: "Envoie votre message à l'agent. La réponse s'affiche en dessous au fur et à mesure.",
    stop: 'Arrête la réponse en cours de l’agent. Ce qu’il a déjà écrit reste dans la conversation, et vous pouvez envoyer un nouveau message.',
    dismiss: 'Masque ce message de l\'écran.',
    retry: "Recharge l'application depuis le début.",
    download: 'Enregistre la version actuelle de ce fichier sur votre appareil.',
    view: 'Affiche ce fichier dans le panneau pour le lire sans le télécharger.',
    backToFiles: 'Revient de ce fichier à la liste de tous les fichiers de la conversation.',
    versions: 'Affiche toutes les versions de ce fichier pour en télécharger une plus ancienne.',
    downloadVersion: 'Enregistre cette version du fichier sur votre appareil.',
    closeDialog: 'Ferme cette fenêtre et revient à la conversation.',
    closeFiles: 'Masque le panneau des fichiers et revient à la conversation.',
    details: "Affiche les étapes suivies par l'agent pour répondre : appels d'outils, progression et avertissements.",
    answerLink: 'Ouvre un lien de la réponse dans un nouvel onglet : {{href}}',
    fileLink: 'Ouvre ce fichier écrit par l’agent dans le panneau des fichiers pour le lire : {{path}}',
    tableHeader: "Colonne d'un tableau de la réponse : {{text}}",
    poweredBy: 'Ouvre usegarrison.ai dans un nouvel onglet pour découvrir Garrison Agent Studio, la plateforme sur laquelle fonctionne cette application.',
    skipToChat: "Passe l'en-tête et la liste des conversations pour aller directement à la zone de message.",
    activityRunning: 'Cette étape est en cours ; le résultat apparaîtra ici à son retour.',
    activityDone: 'Cette étape est terminée. Ouvrez-la pour voir ce qui a été envoyé et ce qui est revenu.',
    activityFailed: 'Cette étape a échoué. Ouvrez-la pour voir ce qui a été envoyé et l\'erreur renvoyée.',
    activityStep: 'Affiche ce que l\'agent a envoyé à cette étape et ce qui est revenu.'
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
})(fr, {
  "conversations": {
    "filter": "Filtrer par nom",
    "sort": "Trier les conversations",
    "noMatch": "Aucune conversation ne correspond au filtre.",
    "renameLabel": "Nouveau nom",
    "save": "Enregistrer",
    "cancel": "Annuler",
    "rename": "Renommer {{title}}",
    "delete": "Supprimer {{title}}",
    "deleteTitle": "Supprimer la conversation",
    "confirmDelete": "Supprimer « {{title}} » ? Cette action est définitive.",
    "deleteConfirm": "Supprimer",
    "sorts": {
      "recent": "Récentes d'abord",
      "oldest": "Anciennes d'abord",
      "nameAsc": "Nom de A à Z",
      "nameDesc": "Nom de Z à A"
    }
  },
  "files": {
    "sort": "Trier les fichiers",
    "sorts": {
      "newest": "Plus récents d'abord",
      "oldest": "Plus anciens d'abord",
      "largest": "Plus gros d'abord",
      "smallest": "Plus petits d'abord",
      "nameAsc": "Nom de A à Z",
      "nameDesc": "Nom de Z à A"
    }
  },
  "layout": {
    "resizeConversations": "Redimensionner la liste des conversations",
    "resizeFiles": "Redimensionner la liste des fichiers"
  },
  "tips": {
    "conversationFilter": "Affiche seulement les conversations dont le nom contient ce texte.",
    "conversationSort": "Choisit l'ordre des conversations : par activité ou par nom.",
    "conversationRenameInput": "Saisissez le nouveau nom, puis Entrée pour enregistrer ou Échap pour annuler.",
    "conversationRenameSave": "Enregistre le nouveau nom de cette conversation.",
    "conversationRenameCancel": "Garde le nom actuel de cette conversation.",
    "conversationRename": "Donne un nouveau nom à cette conversation.",
    "conversationDelete": "Supprime cette conversation après confirmation.",
    "conversationDeleteBusy": "Vous pourrez supprimer cette conversation quand l'agent aura fini de répondre.",
    "conversationDeleteConfirm": "Supprime définitivement la conversation et ses fichiers.",
    "conversationDeleteCancel": "Garde la conversation et ferme cette question.",
    "fileSort": "Choisit l'ordre des fichiers : par âge, par taille ou par nom.",
    "resizeConversations": "Faites glisser, ou utilisez les flèches, pour élargir ou rétrécir la liste des conversations.",
    "resizeFiles": "Faites glisser, ou utilisez les flèches, pour élargir ou rétrécir la liste des fichiers."
  }
});

export default fr;

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(fr, {
  "chat": {
    "starterPrompts": "Questions suggérées"
  },
  "tips": {
    "starterPrompt": "Envoie cette question à l'agent pour commencer la conversation."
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
})(fr, {
  "header": {
    "activity": "Activité"
  },
  "layout": {
    "resizeActivity": "Redimensionner le panneau d'activité"
  },
  "activityPanel": {
    "title": "Activité",
    "close": "Fermer l'activité",
    "summary": "Résumé de l'activité",
    "noConversation": "Ce que fait l'agent apparaît ici dès qu'une conversation commence.",
    "empty": "Rien ne s'est encore passé dans cette conversation.",
    "turn": "Tour {{number}}",
    "turns": "Tours",
    "steps": "Appels d'outils",
    "inTools": "Dans les outils",
    "total": "Durée totale",
    "toolCount": "Outils : {{count}}",
    "fileCount": "Fichiers : {{count}}",
    "commandCount": "Commandes : {{count}}",
    "touched": "Utilisé",
    "toolTime": "Temps des outils {{duration}}",
    "modelTime": "Temps du modèle {{duration}}",
    "running": "En cours",
    "failed": "Échec",
    "ok": "Terminé",
    "status": "État",
    "started": "Début",
    "duration": "Durée",
    "tool": "Outil",
    "untimed": "Non chronométré",
    "request": "Requête",
    "response": "Réponse",
    "noRequest": "Le harness n'a signalé aucun détail de requête.",
    "noResponse": "Le harness n'a signalé aucune réponse.",
    "copyRequest": "Copier la requête",
    "copyResponse": "Copier la réponse",
    "loading": "Chargement de l'activité de ce tour...",
    "loadError": "L'activité de ce tour n'a pas pu être chargée.",
    "noSteps": "L'agent a répondu à ce tour sans utiliser d'outil.",
    "categories": {
      "web": "Web",
      "shell": "Terminal",
      "file": "Fichiers",
      "agent": "Agents",
      "mcp": "Outils MCP",
      "other": "Autres outils",
      "thinking": "Réflexion"
    }
  },
  "tips": {
    "activityToggle": "Montre ce que l'agent a fait dans cette conversation : chaque appel d'outil, ce qu'il a utilisé et la durée de chaque étape.",
    "closeActivity": "Ferme le panneau d'activité et laisse plus de place à la conversation.",
    "activityTurn": "Ouvre ou replie les étapes de ce tour et leur chronologie.",
    "activityPanelStep": "Ouvre cette étape pour voir sa durée, la requête envoyée et la réponse reçue.",
    "activityThinking": "Affiche le raisonnement de l'agent à ce moment du tour.",
    "copyRequest": "Copie dans le presse-papiers la requête envoyée par cette étape.",
    "copyResponse": "Copie dans le presse-papiers la réponse reçue par cette étape.",
    "resizeActivity": "Faites glisser, ou utilisez les flèches, pour élargir ou rétrécir le panneau d'activité."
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
})(fr, {
  "editor": {
    "edit": "Modifier",
    "save": "Enregistrer",
    "saving": "Enregistrement...",
    "cancel": "Annuler",
    "write": "Écrire",
    "preview": "Aperçu",
    "label": "Contenu de {{path}}",
    "unsaved": "Modifications non enregistrées",
    "noChanges": "Aucune modification",
    "shortcut": "Ctrl+S ou Cmd+S enregistre",
    "lines": "Lignes : {{count}}",
    "saved": "Enregistré comme version {{number}}.",
    "conflict": "Ce fichier a changé pendant que vous le modifiiez. Il est maintenant à la version {{number}}.",
    "overwrite": "Enregistrer le mien quand même",
    "discard": "Abandonner mes modifications",
    "discardConfirm": "Abandonner les modifications non enregistrées de {{path}} ?",
    "busy": "L'agent travaille dans cette conversation. Vous pourrez enregistrer quand il aura fini.",
    "saveFailed": "Le fichier n'a pas pu être enregistré.",
    "loadFailed": "Le fichier n'a pas pu être ouvert pour modification.",
    "invalidJson": "Ce n'est pas du JSON valide. Vous pouvez quand même l'enregistrer.",
    "notEditable": "Seuls les fichiers texte peuvent être modifiés ici."
  },
  "errors": {
    "FileChanged": "Ce fichier a changé depuis que vous l'avez ouvert. Rechargez-le pour voir la nouvelle version."
  },
  "tips": {
    "editFile": "Modifier ce fichier comme du texte. L'agent verra vos modifications à son prochain tour.",
    "editBusy": "La modification est en pause pendant que l'agent travaille, car il peut aussi changer ce fichier.",
    "saveFile": "Enregistre vos modifications comme nouvelle version de ce fichier. Les versions précédentes restent dans l'historique.",
    "cancelEdit": "Arrêter la modification. Les changements non enregistrés sont perdus.",
    "writeMode": "Affiche l'éditeur de texte de ce fichier Markdown.",
    "previewMode": "Montre le rendu de votre Markdown sans quitter l'éditeur.",
    "overwrite": "Enregistre votre texte comme version la plus récente même si le fichier a changé. L'autre version reste dans l'historique.",
    "discardEdit": "Abandonne vos modifications et affiche le fichier tel qu'il est maintenant."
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
})(fr, {
  "activityPanel": {
    "connections": "Connexions",
    "agentNode": "Agent IA",
    "moreNodes": "+{{count}} de plus",
    "modelLane": "Modèle",
    "timeline": "Chronologie",
    "trace": "Étapes",
    "thinkingGap": "{{duration}} de réflexion",
    "failedCount": "Étapes en échec : {{count}}"
  },
  "tips": {
    "activityTurnPick": "Affiche ci-dessous la chronologie et les étapes de ce tour."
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
})(fr, {
  "tips": {
    "activityBar": "Ouvre cette étape ci-dessous avec sa requête et sa réponse."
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
})(fr, {
  "activityPanel": {
    "previousTurn": "Tour précédent",
    "nextTurn": "Tour suivant",
    "turnOf": "Tour {{number}} sur {{count}}"
  },
  "tips": {
    "previousTurn": "Affiche ci-dessous le tour précédent, sa chronologie et ses étapes.",
    "nextTurn": "Affiche ci-dessous le tour suivant, sa chronologie et ses étapes."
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
})(fr, {
  "editor": {
    "split": "Côte à côte"
  },
  "tips": {
    "splitMode": "Affiche le texte et son aperçu Markdown côte à côte."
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
})(fr, {
  "tips": {
    "editorText": "Le texte du fichier. Modifiez-le ici, puis enregistrez une nouvelle version avec Ctrl+S ou Cmd+S."
  }
});
