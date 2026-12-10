// Spanish catalog for the Garrison app UI. Mirrors en.js key for key.

const es = {
  common: {
    loading: 'Cargando',
    close: 'Cerrar',
    cancel: 'Cancelar',
    retry: 'Volver a intentarlo',
    defaultTitle: 'App de Garrison'
  },
  app: {
    notFoundTitle: 'No se encontró la app',
    notFoundBody: 'No hay ninguna app en esta dirección. Revisa el enlace que te dieron.',
    noSlugTitle: 'No hay ninguna app seleccionada',
    noSlugBody: 'Abre el enlace de una app concreta. Los enlaces de las apps tienen este aspecto: /apps/your-app/.',
    loadErrorTitle: 'No se pudo cargar la app',
    loadErrorBody: 'El servidor no respondió. Revisa tu conexión y vuelve a intentarlo.',
    skipToChat: 'Ir a la conversación'
  },
  signIn: {
    title: 'Inicia sesión en {{name}}',
    email: 'Correo electrónico',
    password: 'Contraseña',
    submit: 'Iniciar sesión',
    submitting: 'Iniciando sesión',
    anonymous: 'Continuar sin iniciar sesión',
    anonymousNote: 'Las conversaciones que empieces sin iniciar sesión solo se guardan en esta pestaña del navegador.',
    or: 'o',
    poweredBy: 'Creada con Garrison Agent Studio',
    sessionEnded: 'Tu sesión ha terminado. Vuelve a iniciar sesión para continuar.'
  },
  header: {
    conversations: 'Conversaciones',
    files: 'Archivos',
    signOut: 'Cerrar sesión',
    signedInAs: 'Sesión iniciada como {{name}}',
    guest: 'Invitado',
    themeLight: 'Cambiar al tema claro',
    themeDark: 'Cambiar al tema oscuro',
    language: 'Idioma',
    logoAlt: 'Logotipo de {{name}}'
  },
  conversations: {
    title: 'Conversaciones',
    new: 'Nueva conversación',
    empty: 'Todavía no hay conversaciones. Envía un mensaje para empezar una.',
    untitled: 'Conversación del {{date}}',
    messages: 'Mensajes: {{count}}',
    working: 'Trabajando',
    loadError: 'No se pudieron cargar tus conversaciones.'
  },
  chat: {
    welcomeDefault: 'Haz una pregunta para empezar.',
    composerLabel: 'Mensaje',
    composerPlaceholder: 'Escribe un mensaje',
    composerHint: 'Intro envía el mensaje. Mayús e Intro crean una línea nueva.',
    send: 'Enviar',
    sending: 'Enviando',
    you: 'Tú',
    waiting: 'El agente está trabajando en ello',
    approval: 'Esperando a que un operador apruebe un paso',
    reconnecting: 'Se perdió la conexión. Reconectando',
    failed: 'Esta respuesta no terminó.',
    details: 'Actividad del agente',
    loadError: 'No se pudo cargar esta conversación.',
    missing: 'No se encontró esa conversación. Puede que pertenezca a otra sesión.',
    busyComposer: 'El agente sigue respondiendo. Envía tu siguiente mensaje cuando termine, o usa Detener para terminar esta respuesta.',
    stop: 'Detener',
    stopping: 'Deteniendo',
    dismiss: 'Descartar'
  },
  statuses: {
    Pending: 'Esperando para empezar',
    Queued: 'Esperando para empezar',
    Leased: 'Iniciando',
    Running: 'Trabajando',
    Cancelling: 'Deteniendo',
    Succeeded: 'Listo',
    Failed: 'Falló',
    Cancelled: 'Cancelado',
    TimedOut: 'Tiempo agotado',
    Rejected: 'No permitido',
    Suspended: 'En pausa'
  },
  detailTypes: {
    Thinking: 'Razonamiento',
    ToolCall: 'Llamada a herramienta',
    ToolResult: 'Resultado de herramienta',
    Progress: 'Progreso',
    Warning: 'Aviso'
  },
  activity: {
    title: 'Actividad del agente ({{count}})',
    thinking: 'Razonamiento',
    thinkingNow: 'Pensando',
    ask: 'Consultando a {{agent}}',
    askMany: 'Consultando a {{agents}} a la vez',
    askSeveral: 'Consultando a varios agentes a la vez',
    gather: 'Reuniendo las respuestas',
    check: 'Revisando otro agente',
    tool: 'Usando {{tool}}',
    running: 'En curso',
    done: 'Listo',
    failed: 'Falló',
    sent: 'Enviado',
    returned: 'Devuelto',
    nothing: 'Nada',
    waiting: 'Esperando la respuesta'
  },
  copy: {
    copy: 'Copiar',
    copied: 'Copiado',
    failed: 'El navegador no permitió copiar',
    message: 'Copiar su mensaje',
    answer: 'Copiar la respuesta',
    messageTip: 'Copia su mensaje al portapapeles',
    answerTip: 'Copia la respuesta al portapapeles'
  },
  telemetry: {
    title: 'Cómo se generó esta respuesta',
    model: 'Modelo',
    ttft: 'Tiempo hasta el primer token',
    streaming: 'Tiempo de transmisión',
    tools: 'Tiempo en herramientas',
    delegation: 'Esperando a otros agentes',
    approval: 'Esperando aprobación',
    queue: 'Esperando un worker',
    execution: 'Tiempo de ejecución',
    total: 'Tiempo total',
    inputTokens: 'Tokens de entrada',
    outputTokens: 'Tokens de salida',
    cachedTokens: 'Tokens en caché',
    reasoningTokens: 'Tokens de razonamiento',
    rate: 'Velocidad de salida',
    rateValue: '{{value}} tokens/s',
    toolCalls: 'Llamadas a herramientas',
    cost: 'Costo'
  },
  files: {
    title: 'Archivos',
    empty: 'El agente todavía no ha escrito ningún archivo en esta conversación.',
    noConversation: 'Los archivos que escriba el agente aparecerán aquí cuando empiece una conversación.',
    summary: 'Archivos: {{count}} ({{size}})',
    download: 'Descargar',
    view: 'Ver',
    back: 'Volver a los archivos',
    viewError: 'No se pudo cargar el archivo.',
    previewUnavailable: 'Este archivo no se puede mostrar aquí. Descárgalo para abrirlo.',
    previewTooLarge: 'Este archivo es demasiado grande para mostrarlo aquí ({{size}}). Descárgalo para abrirlo.',
    versions: 'Versiones',
    versionsTitle: 'Versiones de {{path}}',
    version: 'Versión {{number}}',
    current: 'Actual',
    updated: 'Actualizado {{when}}',
    size: 'Tamaño',
    newBadge: 'Nuevo',
    downloadFailed: 'No se pudo iniciar la descarga. Vuelve a intentarlo.',
    loadError: 'No se pudieron cargar los archivos.',
    versionsError: 'No se pudieron cargar las versiones.',
    close: 'Cerrar archivos'
  },
  errors: {
    InvalidCredentials: 'El correo electrónico o la contraseña no son correctos.',
    AppSignInRequired: 'Inicia sesión para usar esta app.',
    AnonymousDisabled: 'El uso anónimo de esta app está desactivado. Inicia sesión.',
    AppAccessDenied: 'Esta cuenta no tiene acceso a esta app. Pide acceso al propietario de la app.',
    AppSessionRequired: 'Tu sesión ha terminado. Vuelve a iniciar sesión para continuar.',
    ConversationBusy: 'El agente sigue respondiendo al mensaje anterior. Espera a que termine y vuelve a enviarlo.',
    AppRateLimited: 'Estás enviando mensajes demasiado rápido. Espera un minuto y vuelve a intentarlo.',
    AppNotDeployed: 'Esta app aún no está lista. Inténtalo más tarde.',
    NetworkError: 'No se pudo conectar con el servidor. Revisa tu conexión y vuelve a intentarlo.',
    generic: 'Algo salió mal (HTTP {{status}}). Vuelve a intentarlo.'
  },
  tips: {
    email: 'La dirección de correo de tu cuenta en esta app.',
    password: 'La contraseña de tu cuenta. Solo se envía a este servidor para iniciar tu sesión.',
    submit: 'Comprueba tu correo y tu contraseña y abre la app.',
    anonymous: 'Usa la app como invitado. Tus conversaciones solo duran lo que dure esta pestaña del navegador.',
    language: 'Elige el idioma de la app. Tu elección se guarda en este navegador.',
    themeLight: 'Usa colores claros. Tu elección se guarda en este navegador y tiene prioridad sobre la del sistema.',
    themeDark: 'Usa colores oscuros. Tu elección se guarda en este navegador y tiene prioridad sobre la del sistema.',
    signOut: 'Cierra tu sesión en este dispositivo y vuelve a la pantalla de inicio de sesión.',
    conversationsToggle: 'Muestra u oculta tu lista de conversaciones.',
    filesToggle: 'Muestra u oculta los archivos que el agente escribió en esta conversación.',
    newConversation: 'Empieza una conversación nueva. Las anteriores siguen en la lista.',
    conversation: 'Abre esta conversación y sigue donde la dejaste.',
    composer: 'Escribe tu mensaje para el agente. Intro lo envía; Mayús e Intro crean una línea nueva.',
    send: 'Envía tu mensaje al agente. La respuesta aparece debajo a medida que se escribe.',
    stop: 'Detiene la respuesta actual del agente. Lo que ya escribió se queda en la conversación y puedes enviar un mensaje nuevo.',
    dismiss: 'Oculta este mensaje de la pantalla.',
    retry: 'Vuelve a cargar la app desde el principio.',
    download: 'Guarda la versión actual de este archivo en tu dispositivo.',
    view: 'Muestra este archivo en el panel para que puedas leerlo sin descargarlo.',
    backToFiles: 'Vuelve de este archivo a la lista de todos los archivos de la conversación.',
    versions: 'Muestra todas las versiones de este archivo para descargar una anterior.',
    downloadVersion: 'Guarda esta versión del archivo en tu dispositivo.',
    closeDialog: 'Cierra este cuadro de diálogo y vuelve a la conversación.',
    closeFiles: 'Oculta el panel de archivos y vuelve a la conversación.',
    details: 'Muestra los pasos que siguió el agente al responder: llamadas a herramientas, progreso y avisos.',
    answerLink: 'Abre un enlace de la respuesta en una pestaña nueva: {{href}}',
    fileLink: 'Abre en el panel de archivos este archivo que escribió el agente para que puedas leerlo: {{path}}',
    tableHeader: 'Columna de una tabla de la respuesta: {{text}}',
    poweredBy: 'Abre usegarrison.ai en una pestaña nueva para conocer Garrison Agent Studio, la plataforma en la que funciona esta aplicación.',
    skipToChat: 'Salta el encabezado y la lista de conversaciones para ir al cuadro de mensaje.',
    activityRunning: 'Este paso sigue en curso; el resultado aparecerá aquí cuando vuelva.',
    activityDone: 'Este paso terminó. Ábralo para ver lo que se envió y lo que volvió.',
    activityFailed: 'Este paso falló. Ábralo para ver lo que se envió y el error que volvió.',
    activityStep: 'Muestra lo que el agente envió en este paso y lo que volvió.'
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
})(es, {
  "conversations": {
    "filter": "Filtrar por nombre",
    "sort": "Ordenar conversaciones",
    "noMatch": "Ninguna conversación coincide con el filtro.",
    "renameLabel": "Nombre nuevo",
    "save": "Guardar",
    "cancel": "Cancelar",
    "rename": "Cambiar el nombre de {{title}}",
    "delete": "Eliminar {{title}}",
    "deleteTitle": "Eliminar conversación",
    "confirmDelete": "¿Eliminar «{{title}}»? No se puede deshacer.",
    "deleteConfirm": "Eliminar",
    "sorts": {
      "recent": "Recientes primero",
      "oldest": "Antiguas primero",
      "nameAsc": "Nombre de la A a la Z",
      "nameDesc": "Nombre de la Z a la A"
    }
  },
  "files": {
    "sort": "Ordenar archivos",
    "sorts": {
      "newest": "Más nuevos primero",
      "oldest": "Más antiguos primero",
      "largest": "Más grandes primero",
      "smallest": "Más pequeños primero",
      "nameAsc": "Nombre de la A a la Z",
      "nameDesc": "Nombre de la Z a la A"
    }
  },
  "layout": {
    "resizeConversations": "Cambiar el ancho de la lista de conversaciones",
    "resizeFiles": "Cambiar el ancho de la lista de archivos"
  },
  "tips": {
    "conversationFilter": "Muestra solo las conversaciones cuyo nombre contiene este texto.",
    "conversationSort": "Elige el orden de las conversaciones: por actividad o por nombre.",
    "conversationRenameInput": "Escriba el nombre nuevo y pulse Intro para guardarlo, o Escape para cancelar.",
    "conversationRenameSave": "Guarda el nombre nuevo de esta conversación.",
    "conversationRenameCancel": "Mantiene el nombre actual de esta conversación.",
    "conversationRename": "Da un nombre nuevo a esta conversación.",
    "conversationDelete": "Elimina esta conversación después de confirmarlo.",
    "conversationDeleteBusy": "Podrá eliminar esta conversación cuando el agente termine de responder.",
    "conversationDeleteConfirm": "Elimina la conversación para siempre, junto con sus archivos.",
    "conversationDeleteCancel": "Mantiene la conversación.",
    "fileSort": "Elige el orden de los archivos: por antigüedad, tamaño o nombre.",
    "resizeConversations": "Arrastre, o use las flechas, para ensanchar o estrechar la lista de conversaciones.",
    "resizeFiles": "Arrastre, o use las flechas, para ensanchar o estrechar la lista de archivos."
  }
});

export default es;

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(es, {
  "chat": {
    "starterPrompts": "Preguntas sugeridas"
  },
  "tips": {
    "starterPrompt": "Envía esta pregunta al agente para empezar la conversación."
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
})(es, {
  "header": {
    "activity": "Actividad"
  },
  "layout": {
    "resizeActivity": "Cambiar el ancho del panel de actividad"
  },
  "activityPanel": {
    "title": "Actividad",
    "close": "Cerrar actividad",
    "summary": "Resumen de la actividad",
    "noConversation": "Lo que hace el agente aparece aquí en cuanto empieza una conversación.",
    "empty": "Todavía no ha pasado nada en esta conversación.",
    "turn": "Turno {{number}}",
    "turns": "Turnos",
    "steps": "Llamadas a herramientas",
    "inTools": "En herramientas",
    "total": "Tiempo total",
    "toolCount": "Herramientas: {{count}}",
    "fileCount": "Archivos: {{count}}",
    "commandCount": "Comandos: {{count}}",
    "touched": "Utilizado",
    "toolTime": "Tiempo en herramientas {{duration}}",
    "modelTime": "Tiempo del modelo {{duration}}",
    "running": "En curso",
    "failed": "Error",
    "ok": "Hecho",
    "status": "Estado",
    "started": "Inicio",
    "duration": "Duración",
    "tool": "Herramienta",
    "untimed": "Sin medir",
    "request": "Solicitud",
    "response": "Respuesta",
    "noRequest": "El harness no informó detalles de la solicitud.",
    "noResponse": "El harness no informó ninguna respuesta.",
    "copyRequest": "Copiar la solicitud",
    "copyResponse": "Copiar la respuesta",
    "loading": "Cargando la actividad de este turno...",
    "loadError": "No se pudo cargar la actividad de este turno.",
    "noSteps": "El agente respondió este turno sin usar herramientas.",
    "categories": {
      "web": "Web",
      "shell": "Terminal",
      "file": "Archivos",
      "agent": "Agentes",
      "mcp": "Herramientas MCP",
      "other": "Otras herramientas",
      "thinking": "Razonamiento"
    }
  },
  "tips": {
    "activityToggle": "Muestra lo que hizo el agente en esta conversación: cada llamada a herramientas, lo que utilizó y cuánto tardó cada paso.",
    "closeActivity": "Cierra el panel de actividad y deja más espacio a la conversación.",
    "activityTurn": "Abre o pliega los pasos de este turno y su línea de tiempo.",
    "activityPanelStep": "Abre este paso para ver su duración, la solicitud enviada y la respuesta recibida.",
    "activityThinking": "Muestra el razonamiento del agente en este punto del turno.",
    "copyRequest": "Copia al portapapeles la solicitud que envió este paso.",
    "copyResponse": "Copia al portapapeles la respuesta que recibió este paso.",
    "resizeActivity": "Arrastre, o use las flechas, para ensanchar o estrechar el panel de actividad."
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
})(es, {
  "editor": {
    "edit": "Editar",
    "save": "Guardar",
    "saving": "Guardando...",
    "cancel": "Cancelar",
    "write": "Escribir",
    "preview": "Vista previa",
    "label": "Contenido de {{path}}",
    "unsaved": "Cambios sin guardar",
    "noChanges": "Sin cambios",
    "shortcut": "Ctrl+S o Cmd+S guarda",
    "lines": "Líneas: {{count}}",
    "saved": "Guardado como versión {{number}}.",
    "conflict": "Este archivo cambió mientras lo editabas. Ahora está en la versión {{number}}.",
    "overwrite": "Guardar el mío de todos modos",
    "discard": "Descartar mis cambios",
    "discardConfirm": "¿Descartar los cambios sin guardar de {{path}}?",
    "busy": "El agente está trabajando en esta conversación. Podrás guardar cuando termine.",
    "saveFailed": "No se pudo guardar el archivo.",
    "loadFailed": "No se pudo abrir el archivo para editarlo.",
    "invalidJson": "Esto no es JSON válido. Aun así puedes guardarlo.",
    "notEditable": "Aquí solo se pueden editar archivos de texto."
  },
  "errors": {
    "FileChanged": "Este archivo cambió desde que lo abriste. Vuelve a cargarlo para ver la nueva versión."
  },
  "tips": {
    "editFile": "Edita este archivo como texto. El agente verá tus cambios en su próximo turno.",
    "editBusy": "La edición está en pausa mientras el agente trabaja, porque también puede cambiar este archivo.",
    "saveFile": "Guarda tus cambios como una nueva versión de este archivo. Las versiones anteriores quedan en el historial.",
    "cancelEdit": "Deja de editar. Los cambios que no hayas guardado se pierden.",
    "writeMode": "Muestra el editor de texto de este archivo Markdown.",
    "previewMode": "Muestra cómo se verá tu Markdown sin salir del editor.",
    "overwrite": "Guarda tu texto como la versión más reciente aunque el archivo haya cambiado. La otra versión queda en el historial.",
    "discardEdit": "Descarta tus cambios y muestra el archivo tal como está ahora."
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
})(es, {
  "activityPanel": {
    "connections": "Conexiones",
    "agentNode": "Agente",
    "moreNodes": "+{{count}} más",
    "modelLane": "Modelo",
    "timeline": "Línea de tiempo",
    "trace": "Pasos",
    "thinkingGap": "{{duration}} pensando",
    "failedCount": "Pasos fallidos: {{count}}"
  },
  "tips": {
    "activityTurnPick": "Muestra abajo la línea de tiempo y los pasos de este turno."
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
})(es, {
  "tips": {
    "activityBar": "Abre este paso abajo para ver su solicitud y su respuesta."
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
})(es, {
  "activityPanel": {
    "previousTurn": "Turno anterior",
    "nextTurn": "Turno siguiente",
    "turnOf": "Turno {{number}} de {{count}}"
  },
  "tips": {
    "previousTurn": "Muestra abajo el turno anterior con su línea de tiempo y sus pasos.",
    "nextTurn": "Muestra abajo el turno siguiente con su línea de tiempo y sus pasos."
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
})(es, {
  "editor": {
    "split": "En paralelo"
  },
  "tips": {
    "splitMode": "Muestra el texto y su vista previa de Markdown uno al lado del otro."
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
})(es, {
  "tips": {
    "editorText": "El texto del archivo. Cámbialo aquí y guárdalo como nueva versión con Ctrl+S o Cmd+S."
  }
});
