// Spanish catalog for the Garrison dashboard. Mirrors every key in en.js.

import { tips, explainers } from './es.tips.js';

const rp = (title, subtitle, add, create, edit, view, deleteTitle, emptyTitle, emptyBody) => ({ title, subtitle, add, create, edit, view, deleteTitle, emptyTitle, emptyBody });

const es = {
  processSecurity: { trustedOnly: "Ejecutor Process: solo para tareas de confianza. Las ejecuciones comparten el usuario, sistema de archivos y red del worker, con acceso a otras ejecuciones y sus credenciales. Use KubernetesJob para entradas no confiables." },
  common: {
    eventCodes: { ApprovalRequested: 'Aprobación solicitada', ApprovalDecided: 'Aprobación decidida', StructuredOutputInvalid: 'Salida estructurada no válida', RunBlocked: 'Ejecución bloqueada', EventsDropped: 'Eventos descartados', HarnessExited: 'Harness terminado', McpPreflightWarning: 'Aviso de comprobación previa de MCP', McpPreflightPassed: 'Comprobación previa de MCP superada', RepairAttemptStarted: 'Reparación de salida iniciada', WorkspacePrepared: 'Espacio de trabajo preparado', RunGuardTriggered: 'Una protección detuvo la ejecución', ConversationFallback: 'Conversación reconstruida', ConversationResumed: 'Conversación reanudada', ConversationStateLost: 'Estado de la conversación perdido' },
    fieldCodes: { ExpiryInPast: 'Elige un momento en el futuro.', ParameterInvalid: 'Este valor no es válido para este parámetro.', ParameterNotAllowed: 'Este despliegue no permite que quien llama sobrescriba este parámetro.', SettingsFileReadOnly: 'El archivo de ajustes es de solo lectura, así que este cambio no se puede guardar.', OverriddenByEnvironment: 'Una variable de entorno fija este valor, así que no se puede cambiar aquí.', PathRequired: 'Hace falta la ruta del ajuste.', UnknownSetting: 'Este servidor no tiene este ajuste.', TooLong: 'Este valor es demasiado largo.', NotAllowedValue: 'Elige uno de los valores permitidos.', NotABoolean: 'Elige verdadero o falso.', NotAnInteger: 'Escribe un número entero.', OutOfRange: 'El valor está fuera del rango permitido.' },
    serverText: {
      approvalWaitingExpires: 'Esperando a que una persona apruebe {{subject}}; la aprobación {{id}} caduca el {{expires}}.',
      approvalWaiting: 'Esperando a que una persona apruebe {{subject}}; aprobación {{id}}.',
      notApplied: 'No se aplicó porque otro documento no superó la validación.',
      wouldBeUnchanged: 'Ya está al día; no cambiaría nada.',
      wouldBeUpdated: 'Se actualizaría.',
      wouldBeCreated: 'Se crearía.',
      inUse: '{{what}} sigue vinculado a estos despliegues: {{deployments}}. Quita antes los vínculos.',
      noActiveDeployment: 'El agente {{agent}} no tiene ningún despliegue activo con peso mayor que cero. Añade un despliegue o sube el peso de uno y vuelve a intentarlo.',
      toolCallDenied: 'Llamada a herramienta denegada: {{id}}',
      threadStarted: 'Hilo iniciado.',
      runStartedModel: 'Ejecución iniciada ({{model}}).',
      runStarted: 'Ejecución iniciada.',
      sessionInitializedModel: 'Sesión inicializada ({{model}}).',
      sessionInitialized: 'Sesión inicializada.',
      harnessFailed: 'El harness informó de un error.',
      exitedNoResult: 'El harness terminó con el código {{code}} sin un resultado final.',
      harnessExited: 'El harness terminó: {{status}} ({{outcome}}).',
      harnessExitedCode: 'El harness terminó con el código {{code}}: {{status}} ({{outcome}}).',
      mcpPreflight: 'Comprobación previa de MCP superada. Servidores comprobados: {{count}}.',
      repairAttempt: 'Intento {{attempt}} de reparación de salida estructurada: se reanuda la sesión del harness en {{path}}.',
      workspacePrepared: 'Espacio de trabajo preparado en {{path}}.',
      guardRepetitionUnit: 'Protección contra repeticiones: los últimos {{window}} caracteres del texto del asistente son la unidad de {{size}} caracteres "{{unit}}" repetida {{count}} veces.',
      guardDegenerate: 'Protección contra repeticiones: los últimos {{window}} caracteres del texto del asistente no contienen letras ni dígitos (solo espacios, puntuación o símbolos) y terminan en "{{tail}}".',
      guardNoProgress: 'La ejecución no avanzó durante {{seconds}} segundos (sin texto del asistente, razonamiento, llamada a herramienta ni resultado de herramienta, y sin ninguna llamada a herramienta abierta); su límite noProgressSeconds es {{limit}}.',
      guardOutputLimit: 'El texto del asistente superó el límite maxAssistantChars de la ejecución, de {{limit}} caracteres.',
      valueClamped: 'El valor {{given}} de {{field}} está fuera del rango permitido de {{minimum}} a {{maximum}}; se guardó {{stored}}.'
    },
    appName: 'Garrison',
    language: { label: 'Idioma' },
    theme: { switchToLight: 'Cambiar al tema claro', switchToDark: 'Cambiar al tema oscuro' },
    actions: {
      apply: 'Aplicar',
      back: 'Atrás',
      cancel: 'Cancelar',
      clear: 'Borrar',
      clone: 'Clonar',
      close: 'Cerrar',
      confirm: 'Confirmar',
      copied: 'Copiado',
      copy: 'Copiar',
      delete: 'Eliminar',
      duplicate: 'Duplicar',
      edit: 'Editar',
      hide: 'Ocultar valor',
      logout: 'Cerrar sesión',
      next: 'Siguiente',
      openGithub: 'Abrir el repositorio de Garrison en GitHub',
      remove: 'Quitar',
      retry: 'Reintentar',
      reveal: 'Mostrar valor',
      save: 'Guardar',
      view: 'Ver',
      viewDetails: 'Ver detalles',
      viewJson: 'Ver JSON'
    },
    boolean: { yes: 'Sí', no: 'No' },
    confirm: {
      deleteNamed: '¿Eliminar "{{name}}"? Esta acción no se puede deshacer.',
      bulkDelete: '¿Eliminar {{count}} registros seleccionados? Esta acción no se puede deshacer.'
    },
    errors: {
      listItem: 'Elemento {{index}}: {{message}}',
      chooseOne: 'Elige al menos una opción.',
      fixFields: 'Algunos campos requieren atención. Revisa los valores resaltados.',
      invalidEmail: 'Introduce una dirección de correo electrónico válida.',
      invalidJson: 'No es un JSON válido.',
      loadFailed: 'No se pudieron cargar los datos.',
      requestId: 'Solicitud {{id}}.',
      required: 'Este campo es obligatorio.',
      requiredPermission: 'Requiere {{permission}} sobre {{resource}}.'
    },
    generic: {
      deletedName: '{{name}} (eliminado)',
      actions: 'Acciones',
      active: 'Activo',
      all: 'Todos',
      any: 'Cualquiera',
      builtIn: 'Integrado',
      custom: 'Personalizado',
      inactive: 'Inactivo',
      loading: 'Cargando...',
      never: 'Nunca',
      none: 'Ninguno',
      notAvailable: 'n/d',
      saving: 'Guardando...'
    },
    relativeTime: { now: 'ahora mismo' },
    states: {
      forbiddenTitle: 'No tienes acceso a esta página',
      forbiddenBody: 'Pide a un administrador un rol que conceda acceso, o elige otra página.',
      unavailableTitle: 'Aún no disponible en este servidor',
      unavailableBody: 'El servidor no expone los endpoints de {{resource}}. Actualiza el servidor o consulta el Explorador de API para ver qué admite.'
    },
    toasts: {
      bulkDeleted: 'Se eliminaron {{count}} registros ({{failed}} con error).',
      cloned: 'Clonado.',
      created: 'Creado.',
      deleted: 'Eliminado.',
      saved: 'Guardado.'
    },
    units: { msShort: 'ms', sShort: 's', mShort: 'min', tokPerSec: 'tok/s' }
  },
  errorCodes: {
    ApprovalNotPending: 'Esta aprobación ya se decidió, así que no se puede volver a decidir.',
    MessageIdConflict: 'Este ID de mensaje A2A ya se usó con otro contenido. Envía el mensaje con un ID nuevo.',
    IdempotencyKeyConflict: 'Esta clave de idempotencia ya se usó para otra solicitud. Usa una clave nueva.',
    DeploymentDeleted: 'El despliegue de esta ejecución se eliminó, así que la ejecución no se puede reintentar. Invoca de nuevo al agente.',
    AgentDeleted: 'El agente de esta ejecución se eliminó, así que la ejecución no se puede reintentar.',
    NoActiveDeployment: 'Este agente no tiene ningún despliegue activo con peso mayor que cero. Añade un despliegue o sube el peso de uno.',
    TenantNotFound: 'Ese inquilino no existe. Revisa el ID del inquilino.',
    NetworkError: 'No se pudo contactar con el servidor. Comprueba la URL del servidor y que esté en ejecución.',
    AuthenticationRequired: 'Tu sesión ha caducado. Vuelve a iniciar sesión.',
    InvalidCredentials: 'El inquilino, el correo electrónico, la contraseña o las claves son incorrectos.',
    RateLimited: 'Demasiados intentos de inicio de sesión. Espera un minuto e inténtalo de nuevo.',
    AuthorizationDenied: 'No tienes permiso para esta acción.',
    NotFound: 'No se encontró el registro.',
    RouteNotFound: 'Este servidor no admite ese endpoint.',
    ValidationFailed: 'Algunos valores no son válidos.',
    InvalidBody: 'El cuerpo de la solicitud no es válido.',
    InvalidJson: 'El cuerpo de la solicitud no es un JSON válido.',
    Conflict: 'Entra en conflicto con un registro existente.',
    BuiltInImmutable: 'Los registros integrados no se pueden modificar. Clónalo para personalizarlo.',
    Protected: 'Este registro está protegido y no se puede eliminar.',
    StaleLease: 'Ese nodo ya no tiene la concesión de la ejecución.',
    InternalError: 'El servidor sufrió un error interno. Revisa los registros del servidor con el ID de la solicitud.',
    Http400: 'La solicitud se rechazó por no ser válida.',
    Http403: 'No tienes permiso para esta acción.',
    Http404: 'No encontrado.',
    Http409: 'Conflicto con el estado actual.',
    Http500: 'El servidor sufrió un error interno.',
    Http503: 'El servidor no está disponible.',
    ConversationBusy: 'Esta conversación todavía está procesando su turno anterior. Espera a que termine esa ejecución, o cancélala, y vuelve a intentarlo.',
    ConversationAgentMismatch: 'Esta conversación pertenece a otro agente. Envía el turno a ese agente o inicia una conversación nueva.',
    ConversationDeploymentMismatch: 'Cada turno de una conversación se ejecuta en el despliegue de su primer turno. Deja el despliegue vacío o inicia una conversación nueva.',
    ConversationDeploymentUnavailable: 'Se eliminó el despliegue de esta conversación, así que la conversación no puede continuar. Inicia una conversación nueva.'
  },
  enums: {
    approvalStatus: {
      Pending: 'Pendiente',
      Approved: 'Aprobada',
      Denied: 'Denegada',
      Expired: 'Caducada',
      Cancelled: 'Cancelada'
    },
    approvalDecision: {
      Allow: 'Permitir',
      Deny: 'Denegar'
    },
    approvalSource: {
      DurableResume: "Aprobación conservada",
      Rule: 'Regla',
      Default: 'Valor predeterminado del despliegue',
      User: 'Persona',
      Timeout: 'Tiempo de espera agotado',
      Cancelled: 'Ejecución detenida'
    },
    approvalRuleAction: {
      Allow: 'Permitir',
      Deny: 'Denegar',
      Ask: 'Preguntar a una persona'
    },
    approvalKind: {
      Tool: 'Llamada a herramienta',
      Command: 'Comando',
      FileChange: 'Cambio de archivo'
    },
    principalType: { Administrator: 'Administrador del sistema', User: 'Usuario', Credential: 'Clave de acceso', Run: 'Token de ejecución' },
    runBlockedReason: {
      NoReadyWorker: 'Ningún nodo de trabajo listo',
      NoCapableWorker: 'Ningún nodo de trabajo compatible',
      NoMatchingPool: 'Ningún grupo de nodos coincide'
    },
    promptDelivery: { Stdin: 'Entrada estándar', Argument: 'Argumento de línea de comandos', File: 'Archivo', CodexAppServer: 'Servidor de aplicaciones de Codex (JSON-RPC)' },
    systemPromptDelivery: {
      File: 'Archivo',
      Argument: 'Argumento de línea de comandos',
      Environment: 'Variable de entorno',
      PrependToPrompt: 'Antepuesto al prompt',
      None: 'No se entrega'
    },
    mcpConfigFormat: {
      None: 'Sin configuración MCP',
      ClaudeJson: 'Claude Code JSON',
      CodexToml: 'Codex TOML',
      MuxJson: 'Mux JSON',
      GeminiSettings: 'Ajustes de Gemini CLI'
    },
    outputParser: {
      ClaudeStreamJson: 'JSON en streaming de Claude Code',
      CodexJsonl: 'Codex JSONL',
      CodexAppServer: 'JSON-RPC del servidor de aplicaciones de Codex',
      MuxJsonl: 'Mux JSONL',
      GeminiStreamJson: 'JSON en streaming de Gemini CLI',
      GenericJsonl: 'JSONL genérico',
      PlainText: 'Texto sin formato'
    },
    resultSource: { ParserFinalEvent: 'Evento final del analizador', LastMessageFile: 'Archivo del último mensaje', Stdout: 'Stdout' },
    successPolicy: { FinalEvent: 'Evento final', ExitCode: 'Código de salida', FinalEventAndExitCode: 'Evento final y código de salida' },
    fileBaseDirectory: { Config: 'Directorio de configuración', Workspace: 'Espacio de trabajo', Home: 'Directorio personal' },
    artifactStoreKind: { Database: 'Base de datos', Filesystem: 'Sistema de archivos', S3: 'S3' },
    agentInputMode: { Text: 'Texto', Structured: 'JSON estructurado' },
    argumentOverrideOperation: { Append: 'Añadir al final', Prepend: 'Añadir al principio', Remove: 'Quitar', Replace: 'Reemplazar' },
    runOverrideValidation: { Any: 'Cualquier valor', Enum: 'Uno de una lista', Regex: 'Expresión regular', IntegerRange: 'Rango de enteros' },
    credentialAuthMode: {
      DirectHeader: 'Cabeceras directas',
      SignedRequest: 'Solicitudes firmadas',
      SessionExchange: 'Intercambio por token de sesión',
      Hybrid: 'Cualquier método'
    },
    operationType: {
      All: 'Todas las operaciones',
      Create: 'Crear',
      Read: 'Leer',
      Write: 'Escribir',
      Update: 'Actualizar',
      Delete: 'Eliminar',
      Execute: 'Ejecutar',
      Admin: 'Administrar'
    },
    usageQuotaScope: {"Tenant": "Inquilino", "Agent": "Agente", "Deployment": "Despliegue"},
    resourceType: {
      All: 'Todos los recursos',
      Account: 'Cuenta',
      Tenant: 'Inquilino',
      Admin: 'Administración',
      User: 'Usuario',
      Credential: 'Clave de acceso',
      Session: 'Sesión',
      Role: 'Rol',
      Permission: 'Permiso',
      Assignment: 'Asignación',
      Audit: 'Registro de auditoría',
      RequestHistory: 'Historial de solicitudes',
      Settings: 'Ajustes',
      HarnessProfile: 'Conexión',
      PromptTemplate: 'Plantilla de prompt',
      Agent: 'Agente',
      Deployment: 'Despliegue',
      McpServer: 'Servidor MCP',
      Secret: 'Secreto',
      Workspace: 'Espacio de trabajo',
      ArtifactStore: 'Almacén de artefactos',
      ModelPrice: "Precio de modelo",
      UsageQuota: "Cuota de uso",
      Run: 'Ejecución',
      Node: 'Nodo',
      NodePool: 'Grupo de nodos',
      Manifest: 'Manifiesto',
      Conversation: 'Conversación',
      Approval: 'Aprobación',
      Artifact: 'Artefacto'
    },
    runStatus: {
      Pending: 'Pendiente',
      Queued: 'En cola',
      Leased: 'Concedida',
      Running: 'En ejecución',
      Cancelling: 'Cancelando',
      Succeeded: 'Correcta',
      Failed: 'Fallida',
      Cancelled: 'Cancelada',
      TimedOut: 'Tiempo agotado',
      Rejected: 'Rechazada'
    },
    runOutcome: {
      None: 'Ninguno',
      Succeeded: 'Correcto',
      HarnessFailed: 'Fallo del harness',
      NotInstalled: 'Harness no instalado',
      NotCredentialed: 'Faltan credenciales',
      McpPreflightFailed: 'Falló la comprobación previa de MCP',
      NodeLost: 'Nodo perdido',
      OutputLimitExceeded: 'Límite de salida superado',
      SchemaValidationFailed: 'Esquema de salida no válido',
      TimedOut: 'Tiempo agotado',
      Cancelled: 'Cancelado',
      StaleLease: 'Concesión obsoleta',
      CompileFailed: 'Error de compilación',
      WorkspaceFailed: 'Error del espacio de trabajo',
      Rejected: 'Rechazado',
      InternalError: 'Error interno',
      NoCapableWorker: 'Ningún nodo de trabajo compatible',
      RepetitionDetected: 'Repetición detectada',
      NoProgress: 'Sin avance',
      PodFailed: 'Falló el pod de ejecución',
      ConversationStateLost: 'Estado de la conversación perdido'
    },
    runEventType: {
      Lifecycle: 'Ciclo de vida',
      AssistantText: 'Asistente',
      Thinking: 'Razonamiento',
      ToolCall: 'Llamada a herramienta',
      ToolResult: 'Resultado de herramienta',
      Usage: 'Uso',
      Progress: 'Progreso',
      Warning: 'Advertencia',
      Error: 'Error',
      Stdout: 'Stdout',
      Stderr: 'Stderr',
      Result: 'Resultado'
    },
    nodeStatus: { Ready: 'Listo', Draining: 'Drenando', Cordoned: 'Acordonado', Lost: 'Perdido', Offline: 'Desconectado' },
    controlNodeStatus: { Starting: 'Iniciando', Ready: 'Listo', Draining: 'Drenando', Offline: 'Desconectado' },
    backplane: { Local: 'Local (una réplica)', Polling: 'Sondeo de la base de datos', PostgresNotify: 'Notificaciones de PostgreSQL' },
    harnessType: { ClaudeCode: 'Claude Code', Codex: 'Codex', Mux: 'Mux', GeminiCli: 'Gemini CLI', Generic: 'Genérico' },
    agentKind: { Hosted: 'Alojado', Remote: 'Remoto' },
    delegationMode: { None: 'Sin delegación', AllowList: 'Lista de permitidos', Any: 'Cualquier agente' },
    secretStatus: { Ok: 'Correcto', NeedsReauthentication: 'Requiere volver a iniciar sesión' },
    secretKind: {
      AnthropicApiKey: 'Clave de API de Anthropic',
      ClaudeCodeOAuthToken: 'Token OAuth de Claude Code',
      OpenAiApiKey: 'Clave de API de OpenAI',
      CodexAuthJson: 'auth.json de Codex',
      GeminiApiKey: 'Clave de API de Gemini',
      GenericEnv: 'Valor de entorno',
      GenericFile: 'Contenido de archivo',
      BearerToken: 'Token Bearer',
      BasicAuth: 'Autenticación básica',
      GitCredential: 'Credencial de Git'
    },
    workspaceKind: { Empty: 'Vacío', GitRepository: 'Repositorio Git', Seeded: 'Archivos precargados', PersistentVolume: 'Volumen persistente' },
    runExecutor: { Process: 'Proceso', KubernetesJob: 'Job de Kubernetes' },
    workspaceRetention: { Delete: 'Eliminar', Keep: 'Conservar', KeepOnFailure: 'Conservar si falla' },
    promptTemplateKind: { System: 'Sistema', Task: 'Tarea', Fragment: 'Fragmento', ToolDescription: 'Descripción de herramienta', ConfigFile: 'Archivo de configuración', Other: 'Otro' },
    permissionType: { Permit: 'Permitir', Deny: 'Denegar' },
    resourceScope: { Tenant: 'Inquilino', Resource: 'Recurso' },
    resourceBindingKind: { McpServer: 'Servidor MCP', Secret: 'Secreto' },
    mcpTransport: { Http: 'HTTP', Stdio: 'stdio' },
    remoteProtocol: { A2A: 'A2A', Mcp: 'MCP' },
    manifestApplyResult: { Created: 'Creado', Updated: 'Actualizado', Unchanged: 'Sin cambios', Failed: 'Fallido', Validated: 'Validado' },
    auditEventType: {
      ApprovalDecided: 'Aprobación decidida',
      AuthSuccess: 'Inicio de sesión correcto',
      AuthFailure: 'Inicio de sesión fallido',
      SessionIssued: 'Sesión emitida',
      SessionRevoked: 'Sesión revocada',
      CredentialCreated: 'Clave de acceso creada',
      CredentialRotated: 'Clave de acceso rotada',
      CredentialUsed: 'Clave de acceso usada',
      AuthorizationDenied: 'Autorización denegada',
      AuthorizationBypass: 'Omisión de autorización',
      RoleChanged: 'Rol modificado',
      PermissionChanged: 'Permiso modificado',
      AssignmentChanged: 'Asignación modificada',
      ConfigurationChanged: 'Configuración modificada',
      SecretChanged: 'Secreto modificado',
      SettingsChanged: 'Ajustes del servidor modificados',
      RestartRequested: 'Reinicio solicitado',
      ManifestApplied: 'Manifiesto aplicado',
      NodeRegistered: 'Nodo registrado',
      NodeStatusChanged: 'Estado del nodo modificado',
      RunCancelled: 'Ejecución cancelada',
      ConversationDeleted: 'Conversación eliminada'
    },
    conversationFallbackReason: {
      AffinityNodeLost: 'Nodo de afinidad no disponible',
      AffinityWaitExpired: 'Espera de afinidad agotada',
      WorkspaceLost: 'Espacio de trabajo perdido',
      SessionMissing: 'Sin sesión que reanudar',
      HarnessChanged: 'Conexión cambiada',
      ResumeUnsupported: 'Reanudación no admitida',
      ExecutorWithoutState: 'El ejecutor no guarda estado'
    }
  },
  nav: {
    approvalsPending_one: '{{count}} aprobación en espera',
    approvalsPending_other: '{{count}} aprobaciones en espera',
    approvalsPending_many: '{{count}} aprobaciones en espera',
    primary: 'Navegación principal',
    sections: {
      operate: 'Operación',
      platform: 'Plataforma',
      administration: 'Administración'
    },
    hubs: {
      approvals: {
        label: 'Aprobaciones',
        tip: 'Llamadas a herramientas que esperan a una persona, y todas las decisiones'
      },
      home: { label: 'Inicio', tip: 'Estado de la flota y de las ejecuciones de un vistazo' },
      invoke: { label: 'Invocar', tip: 'Prueba un agente de forma interactiva' },
      runs: { label: 'Ejecuciones', tip: 'Ejecuciones y la cola de planificación' },
      analytics: { label: 'Analítica', tip: 'Velocidad, tokens, coste y resultados de las ejecuciones a lo largo del tiempo' },
      agents: { label: 'Agentes', tip: 'Agentes y los despliegues que los ejecutan' },
      configuration: { label: 'Configuración', tip: 'Perfiles de harness, plantillas de prompt, servidores MCP, secretos, espacios de trabajo, almacenes de artefactos y manifiestos' },
      fleet: { label: 'Flota', tip: 'Plano de control, nodos de trabajo y grupos de nodos' },
      access: { label: 'Acceso', tip: 'Inquilinos, usuarios, claves de acceso, roles y asignaciones' },
      monitoring: { label: 'Supervisión', tip: 'Historial de solicitudes, auditoría y el Explorador de API' },
      system: { label: 'Sistema', tip: 'Ajustes e información del servidor' }
    },
    items: {
      approvals: {
        label: 'Aprobaciones',
        tip: 'Permite o deniega las llamadas a herramientas que piden los agentes'
      },
      home: { label: 'Inicio', tip: 'Estado de la flota y de las ejecuciones de un vistazo' },
      invoke: { label: 'Invocar', tip: 'Prueba un agente de forma interactiva' },
      runs: { label: 'Ejecuciones', tip: 'Busca, inspecciona, cancela y reintenta ejecuciones' },
      queue: { label: 'Cola', tip: 'Presión de planificación por agente y harness' },
      analytics: { label: 'Analítica', tip: 'Velocidad, tokens, coste y resultados de las ejecuciones a lo largo del tiempo' },
      nodes: { label: 'Nodos de trabajo', tip: 'Nodos de trabajo y las capacidades de harness de cada uno' },
      controlNodes: { label: 'Plano de control', tip: 'Réplicas del servidor que sirven la API y planifican las ejecuciones' },
      nodePools: { label: 'Grupos de nodos', tip: 'Agrupa nodos y dedícalos a inquilinos' },
      agents: { label: 'Agentes', tip: 'Agentes expuestos mediante REST, MCP y A2A' },
      deployments: { label: 'Despliegues', tip: 'Vincula agentes a harnesses, prompts y recursos' },
      harnessProfiles: { label: 'Perfiles de harness', tip: 'Cómo se ejecuta cada harness sin interfaz' },
      promptTemplates: { label: 'Plantillas de prompt', tip: 'Todos los prompts que envía Garrison, con versiones' },
      mcpServers: { label: 'Servidores MCP', tip: 'Herramientas disponibles para los agentes' },
      secrets: { label: 'Secretos', tip: 'Credenciales de harnesses e integraciones' },
      workspaces: { label: 'Espacios de trabajo', tip: 'Cómo se preparan los espacios de trabajo de las ejecuciones' },
      artifactStores: { label: 'Almacenes de artefactos', tip: 'Dónde se guardan los artefactos de las ejecuciones' },
      modelPrices: { label: "Precios de modelos", tip: "Tarifas en USD configuradas por el operador para estimar el coste cuando el harness no lo informa. El coste informado, incluso cero, tiene prioridad." },
      usageQuotas: { label: "Cuotas de uso", tip: "Límites diarios en UTC de ejecuciones, tokens, coste conocido y concurrencia actual para un inquilino, agente o despliegue." },
      manifests: { label: 'Manifiestos', tip: 'Aplica y exporta la configuración como código' },
      requests: { label: 'Historial de solicitudes', tip: 'Inspecciona el tráfico HTTP y los errores' },
      audit: { label: 'Auditoría', tip: 'Eventos de seguridad y de configuración' },
      explorer: { label: 'Explorador de API', tip: 'Ejecuta llamadas reales a la API' },
      tenants: { label: 'Inquilinos', tip: 'Administra los inquilinos' },
      users: { label: 'Usuarios', tip: 'Administra los usuarios' },
      credentials: { label: 'Claves de acceso', tip: 'Claves de acceso para automatización' },
      roles: { label: 'Roles', tip: 'Roles y permisos' },
      assignments: { label: 'Asignaciones', tip: 'Concede roles a usuarios y claves de acceso' },
      settings: { label: 'Ajustes', tip: 'Edita los ajustes del servidor y del clúster' },
      serverInfo: { label: 'Información del servidor', tip: 'Endpoints, versión y tu identidad' },
      conversations: {
        label: 'Conversaciones',
        tip: 'Intercambios de varios turnos con un agente'
      }
    },
    setup: 'Asistente de configuración',
    setupTip: 'Guarda una credencial, aplica un agente de ejemplo y pruébalo',
    tour: 'Visita guiada',
    tourTip: 'Repetir la visita guiada',
    version: 'Versión {{version}}',
    collapseSidebar: 'Mostrar u ocultar la navegación',
    skipToContent: 'Saltar al contenido'
  },
  login: {
    title: 'Garrison',
    subtitle: 'Inicia sesión en el plano de control de agentes',
    tabs: { password: 'Correo electrónico y contraseña', accessKey: 'Clave de acceso' },
    serverUrl: 'URL del servidor',
    serverInUse: 'Servidor en uso:',
    useDifferentServer: 'Usar otro servidor',
    useDefaultServer: 'Usar el servidor predeterminado',
    tenantId: 'ID del inquilino',
    email: 'Correo electrónico',
    password: 'Contraseña',
    accessKey: 'Clave de acceso',
    secretKey: 'Clave secreta',
    submit: 'Iniciar sesión',
    connecting: 'Iniciando sesión...',
    restoring: 'Restaurando tu sesión...',
    errorGeneric: 'No se pudo iniciar sesión. Comprueba tus credenciales y que el servidor esté accesible.',
    footerHint: 'Credenciales predeterminadas: admin@garrison / password en el inquilino default.'
  },
  topbar: {
    server: 'Servidor',
    tenant: 'Inquilino',
    switchTenant: 'Cambiar de inquilino',
    copyServer: 'Copiar la URL del servidor',
    live: 'En vivo',
    polling: 'Sondeo',
    liveOn: 'Recibiendo actualizaciones en vivo por WebSocket',
    liveOff: 'Actualizaciones en vivo no disponibles; las páginas se actualizan por sondeo',
    health: { healthy: 'Correcto', unhealthy: 'Inaccesible', unknown: 'Comprobando' }
  },
  roles: {
    systemAdmin: 'Administrador del sistema',
    tenantAdmin: 'Administrador del inquilino',
    user: 'Usuario',
    credential: 'Clave de acceso',
    run: 'Token de ejecución'
  },
  components: {
    fieldWarnings: { title_one: 'Guardado con {{count}} valor ajustado', title_other: 'Guardado con {{count}} valores ajustados', body: 'El servidor aceptó la solicitud, pero guardó estos valores de forma distinta a como se enviaron.', dismiss: 'Descartar', codes: { ValueClamped: 'Valor ajustado al rango permitido' } },
    approvals: {
      awaiting: 'Pendiente de aprobación',
      decideTitle: 'Decidir {{tool}}',
      decision: 'Decisión',
      reason: 'Motivo',
      reasonPlaceholder: 'Opcional. Lo ven el agente y el registro de auditoría.',
      remember: 'Recordar como regla para este despliegue',
      rulePattern: 'Patrón de regla',
      rememberHint: 'Añade al despliegue una regla con la acción {{action}}, para que las llamadas coincidentes se decidan sin preguntar. También requiere permiso para actualizar el despliegue.',
      submitAllow: 'Permitir',
      submitDeny: 'Denegar',
      timeoutThen: 'después {{decision}}',
      toasts: {
        allowed: 'Se permitió {{tool}}.',
        denied: 'Se denegó {{tool}}.',
        allowedRemembered: 'Se permitió {{tool}} y se añadió la regla {{pattern}}.',
        deniedRemembered: 'Se denegó {{tool}} y se añadió la regla {{pattern}}.',
        notPending: 'Otra persona o su tiempo de espera ya decidió esta aprobación. La lista muestra ahora el resultado.',
        forbidden: 'Puedes leer aprobaciones, pero no decidirlas. Pide a un administrador el permiso Approval Update.',
        forbiddenRemember: 'Recordar una regla también requiere permiso para actualizar el despliegue. Decide sin recordar, o pide Deployment Update.'
      }
    },
    approvalCheck: {
      title: 'Probar una llamada a herramienta',
      saveFirst: 'Guarda primero el despliegue. La prueba comprueba las reglas que el servidor tiene guardadas.',
      hint: 'Comprueba las reglas guardadas, así que guarda tus cambios antes de probarlos. No se registra nada.',
      toolName: 'Herramienta',
      inputs: {
        command: 'Comando',
        url: 'URL',
        query: 'Consulta de búsqueda',
        file_path: 'Ruta del archivo',
        notebook_path: 'Ruta del notebook',
        pattern: 'Patrón'
      },
      run: 'Comprobar',
      checking: 'Comprobando...',
      byRule: '{{action}} por esta regla:',
      byDefault: '{{action}} por el valor predeterminado del despliegue, porque ninguna regla coincidió.',
      suggestedRule: 'Regla sugerida:',
      disabled: 'Las aprobaciones están desactivadas en este despliegue, así que sus ejecuciones nunca preguntan. Actívalas y guarda para aplicar estas reglas.'
    },
    blocked: {
      title: 'Esperando un nodo de trabajo',
      body: 'Esta ejecución está en cola, pero ahora mismo ningún nodo de trabajo puede tomarla.',
      reasons: {
        NoReadyWorker: 'Ningún nodo de trabajo está listo. Inicia un nodo de trabajo o registra uno nuevo y revisa en la página Flota los nodos perdidos, desconectados, drenando o acordonados.',
        NoCapableWorker: 'Hay nodos de trabajo listos, pero ninguno informa del harness {{harness}} como disponible. Inicia o registra un nodo de trabajo con ese harness instalado, o revisa sus credenciales y los resultados de las sondas en la página Flota.',
        NoMatchingPool: 'Un nodo de trabajo listo puede ejecutar {{harness}}, pero ninguno coincide con el grupo de nodos o los selectores de nodo de este despliegue. Revisa la ubicación del despliegue o añade un nodo de trabajo a ese grupo.'
      },
      failNote: 'Si el ajuste de clúster Runtime.FailBlockedAfterSeconds es mayor que 0, una ejecución que siga bloqueada ese tiempo falla con el resultado «Ningún nodo de trabajo compatible».',
      openFleet: 'Abrir Flota',
      openAgent: 'Abrir los despliegues del agente',
      homeBanner_one: '{{count}} ejecución en cola no puede empezar: ningún nodo de trabajo listo puede ejecutarla.',
      homeBanner_many: '{{count}} ejecuciones en cola no pueden empezar: ningún nodo de trabajo listo puede ejecutarlas.',
      homeBanner_other: '{{count}} ejecuciones en cola no pueden empezar: ningún nodo de trabajo listo puede ejecutarlas.',
      showRuns: 'Ver ejecuciones en cola',
      queueColumn: 'Bloqueadas',
      queueCount_one: '{{count}} bloqueada',
      queueCount_many: '{{count}} bloqueadas',
      queueCount_other: '{{count}} bloqueadas'
    },
    autoRefresh: {
      label: 'Actualización automática',
      none: 'Desactivada',
      seconds_one: 'Cada {{count}} segundo',
      seconds_other: 'Cada {{count}} segundos',
      seconds_many: 'Cada {{count}} segundos'
    },
    chart: {
      success: 'Correctas',
      failure: 'Fallidas',
      total: 'Total',
      avgDuration: 'Duración media',
      noData: 'No hay actividad en este intervalo.',
      range: 'Intervalo de tiempo',
      ranges: { hour: 'Última hora', day: 'Último día', week: 'Última semana', month: 'Último mes', custom: 'Personalizado' }
    },
    compilePreview: {
      title: 'Vista previa de compilación',
      input: 'Entrada de ejemplo',
      compile: 'Compilar',
      compiling: 'Compilando...',
      commandLine: 'Línea de comandos',
      stdin: 'Entrada estándar',
      environment: 'Entorno',
      files_one: '{{count}} archivo',
      files_other: '{{count}} archivos',
      files_many: '{{count}} archivos'
    },
    confirm: { title: 'Confirma la acción', message: '¿Seguro que quieres continuar?' },
    diff: { before: 'Antes', after: 'Después' },
    explainer: { about: 'Acerca de {{topic}}', dismiss: 'Ocultar esta explicación' },
    export: { label: 'Exportar', csv: 'CSV (datos)', png: 'Imagen PNG', svg: 'Imagen SVG', json: 'JSON (datos)', failed: 'Error al exportar. {{message}}', tableTitle: 'tabla {{table}}' },
    filters: {
      allTenants: 'Todos los inquilinos',
      clear: 'Borrar filtros',
      from: 'Desde',
      to: 'Hasta',
      method: 'Método',
      path: 'La ruta contiene',
      pathPlaceholder: 'por ejemplo /v1.0/api/tenants',
      searchName: 'Buscar por nombre',
      status: 'Código de estado',
      statusPlaceholder: 'por ejemplo 404',
      tenant: 'Inquilino'
    },
    form: {
      addItem: 'Añadir elemento',
      addRow: 'Añadir fila',
      key: 'Clave',
      value: 'Valor',
      moveUp: 'Subir',
      moveDown: 'Bajar',
      noItems: 'Aún no hay elementos.',
      onePerLine: 'Un valor por línea',
      steps: 'Pasos del formulario'
    },
    mcpTest: {
      title: 'Prueba de conexión MCP',
      testing: 'Conectando y listando herramientas...',
      ok: 'Conectado',
      failed: 'Error',
      tools_one: '{{count}} herramienta',
      tools_other: '{{count}} herramientas',
      tools_many: '{{count}} herramientas'
    },
    permissions: {
      title: 'Permisos efectivos',
      none: 'Sin concesiones. Esta entidad solo puede usar reglas de omisión, si las hay.',
      source: 'Rol',
      type: 'Tipo',
      resources: 'Tipos de recurso',
      operations: 'Operaciones',
      scope: 'Ámbito'
    },
    requestDetails: {
      title: 'Detalles de la solicitud',
      metadata: 'Metadatos',
      requestHeaders: 'Encabezados de la solicitud',
      requestBody: 'Cuerpo de la solicitud',
      responseHeaders: 'Encabezados de la respuesta',
      responseBody: 'Cuerpo de la respuesta',
      rawJson: 'JSON sin procesar',
      truncated: 'Truncado ({{bytes}} bytes en el original)',
      empty: 'Sin contenido.',
      fields: {
        id: 'ID de la solicitud',
        method: 'Método',
        path: 'Ruta',
        url: 'URL',
        status: 'Estado',
        duration: 'Duración',
        createdUtc: 'Creada',
        completedUtc: 'Completada',
        sourceIp: 'IP de origen',
        principal: 'Entidad',
        tenant: 'Inquilino',
        user: 'Usuario'
      }
    },
    secretOnce: {
      title: 'Copia este secreto ahora',
      warning: 'Es la única vez que se muestra el secreto. Guárdalo en un lugar seguro antes de cerrar.',
      accessKey: 'Clave de acceso',
      secretKey: 'Clave secreta',
      done: 'Ya lo he guardado'
    },
    table: {
      bulkActions: 'Acciones masivas',
      bulkDelete: 'Eliminar seleccionados',
      clearSelection: 'Borrar selección',
      empty: 'No hay registros que mostrar.',
      first: 'Primera página',
      jump: 'Ir a la página',
      last: 'Última página',
      loading: 'Cargando registros...',
      next: 'Página siguiente',
      noMatches: 'Ningún registro coincide con los filtros actuales.',
      pageOf: 'Página {{page}} de {{total}}',
      pageSize: 'Por página',
      pinned: 'Siempre visible',
      prev: 'Página anterior',
      records_one: 'registro',
      records_other: 'registros',
      records_many: 'registros',
      refresh: 'Actualizar',
      selectAll: 'Seleccionar todas las filas de esta página',
      selectColumns: 'Seleccionar columnas',
      selected_one: '{{formattedCount}} seleccionado',
      selected_other: '{{formattedCount}} seleccionados',
      selected_many: '{{formattedCount}} seleccionados',
      selectRow: 'Seleccionar fila',
      showing: 'Mostrando del {{from}} al {{to}}',
      sortBy: 'Ordenar por {{column}}',
      sortPageOnly: 'Ordena solo la página actual'
    }
  },
  resources: {
    approvals: {
      ...rp('Aprobaciones', 'Llamadas a herramientas que los agentes pidieron hacer, decididas por una regla del despliegue, el valor predeterminado del despliegue, una persona o un tiempo de espera. Las pendientes te esperan.', 'Añadir aprobación', 'Crear aprobación', 'Editar aprobación', 'Detalles de la aprobación', 'Eliminar aprobación', 'Aún no hay aprobaciones', 'Las aprobaciones aparecen cuando un despliegue con aprobaciones activadas pregunta antes de una llamada a herramienta.'),
      columns: {
        createdUtc: 'Solicitada',
        agentName: 'Agente',
        toolName: 'Herramienta',
        summary: 'Solicitud',
        status: 'Estado',
        decision: 'Decisión',
        decisionSource: 'Origen',
        decidedBy: 'Decidida por',
        expiresUtc: 'Caduca',
        kind: 'Tipo',
        harnessType: 'Harness',
        runId: 'Ejecución',
        waitMs: 'Espera',
        reason: 'Motivo',
        decidedUtc: 'Decidida',
        id: 'ID'
      },
      fields: {
        status: 'Estado',
        decision: 'Decisión',
        decisionSource: 'Origen de la decisión',
        decidedBy: 'Decidida por',
        toolName: 'Herramienta',
        kind: 'Tipo',
        harnessType: 'Harness',
        agentName: 'Agente',
        runId: 'Ejecución',
        rootRunId: 'Ejecución raíz',
        deploymentId: 'Despliegue',
        leaseEpoch: 'Época de la concesión',
        requestedUtc: 'Solicitada',
        expiresUtc: 'Caduca',
        decidedUtc: 'Decidida',
        waitMs: 'Duración de la espera',
        timeoutDecision: 'Decisión al agotarse el tiempo',
        toolCallId: 'ID de la llamada a herramienta',
        reason: 'Motivo',
        summary: 'Resumen',
        inputPreview: 'Entrada (censurada)',
        rulePattern: 'Regla coincidente',
        ruleId: 'ID de la regla',
        suggestedRule: 'Regla sugerida',
        rememberedRuleId: 'ID de la regla recordada'
      },
      filters: {
        runId: 'ID de ejecución',
        runIdPlaceholder: 'ID de ejecución (run_...)'
      },
      actions: {
        allow: 'Permitir',
        deny: 'Denegar',
        openRun: 'Abrir ejecución'
      }
    },
    tenants: {
      ...rp('Inquilinos', 'Espacios aislados, cada uno con sus propios usuarios, agentes, secretos y ejecuciones.', 'Añadir inquilino', 'Crear inquilino', 'Editar inquilino', 'Detalles del inquilino', 'Eliminar inquilino', 'Aún no hay inquilinos', 'Crea un inquilino para aislar un equipo o un cliente.'),
      columns: { name: 'Nombre', id: 'ID', description: 'Descripción', active: 'Activo', createdUtc: 'Creado' },
      fields: { name: 'Nombre', description: 'Descripción', active: 'Activo' }
    },
    users: {
      ...rp('Usuarios', 'Personas que inician sesión en este inquilino con un correo electrónico y una contraseña.', 'Añadir usuario', 'Crear usuario', 'Editar usuario', 'Detalles del usuario', 'Eliminar usuario', 'Aún no hay usuarios', 'Añade un usuario para que una persona pueda iniciar sesión en este inquilino.'),
      columns: { email: 'Correo electrónico', name: 'Nombre', id: 'ID', role: 'Rol', active: 'Activo', createdUtc: 'Creado' },
      fields: { email: 'Correo electrónico', password: 'Contraseña', firstName: 'Nombre', lastName: 'Apellidos', isTenantAdmin: 'Administrador del inquilino', isAdmin: 'Administrador del sistema', active: 'Activo' },
      hints: { isAdmin: 'Los administradores del sistema pueden gestionar todos los inquilinos y omitir toda autorización.', password: 'Déjalo en blanco al editar para conservar la contraseña actual.' },
      actions: { permissions: 'Permisos efectivos' }
    },
    credentials: {
      ...rp('Claves de acceso', 'Claves de acceso que usan la automatización, los SDK y las integraciones. Los secretos se muestran una sola vez.', 'Añadir clave de acceso', 'Crear clave de acceso', 'Editar clave de acceso', 'Detalles de la clave de acceso', 'Eliminar clave de acceso', 'Aún no hay claves de acceso', 'Crea una clave de acceso para que un script o un servicio pueda llamar a Garrison.'),
      columns: { name: 'Nombre', accessKey: 'Clave de acceso', secretKeyLast4: 'Secreto', userId: 'Propietario', lastUsedUtc: 'Último uso', expiresUtc: 'Caduca', active: 'Activa', id: 'ID' },
      fields: { name: 'Nombre', userId: 'Propietario', authMode: 'Modo de autenticación', expiresUtc: 'Caduca', active: 'Activa' },
      hints: { userId: 'Una clave de acceso nunca puede superar los permisos de su propietario.' },
      actions: { rotate: 'Rotar secreto' }
    },
    roles: {
      ...rp('Roles', 'Los roles agrupan permisos. Los roles integrados son de solo lectura; clona uno para personalizarlo.', 'Añadir rol', 'Crear rol', 'Editar rol', 'Detalles del rol', 'Eliminar rol', 'Aún no hay roles', 'Crea un rol personalizado o clona un rol integrado.'),
      columns: { name: 'Nombre', description: 'Descripción', isBuiltIn: 'Tipo', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: { name: 'Nombre', description: 'Descripción', active: 'Activo' }
    },
    permissions: {
      ...rp('Permisos', 'Permite o deniega operaciones sobre tipos de recurso. Denegar siempre prevalece.', 'Añadir permiso', 'Crear permiso', 'Editar permiso', 'Detalles del permiso', 'Eliminar permiso', 'Aún no hay permisos', 'Crea un permiso y asócialo a un rol.'),
      columns: { name: 'Nombre', permissionType: 'Tipo', resourceTypes: 'Tipos de recurso', operationTypes: 'Operaciones', isBuiltIn: 'Origen', id: 'ID' },
      fields: { name: 'Nombre', permissionType: 'Tipo', resourceTypes: 'Tipos de recurso', operationTypes: 'Operaciones', active: 'Activo' }
    },
    userAssignments: {
      ...rp('Asignaciones de usuario', 'Concede roles a usuarios en el ámbito del inquilino o de un recurso.', 'Añadir asignación de usuario', 'Crear asignación de usuario', 'Editar asignación de usuario', 'Detalles de la asignación de usuario', 'Eliminar asignación de usuario', 'Aún no hay asignaciones de usuario', 'Asigna un rol a un usuario.'),
      columns: { userId: 'Usuario', roleName: 'Rol', resourceScope: 'Ámbito', resourceId: 'Recurso', active: 'Activa', createdUtc: 'Creada', id: 'ID' },
      fields: { userId: 'Usuario', roleId: 'Rol', resourceScope: 'Ámbito', resourceId: 'ID del recurso', inheritsToChildren: 'Se aplica a los recursos del inquilino', active: 'Activa' }
    },
    credentialAssignments: {
      ...rp('Asignaciones de clave de acceso', 'Concede roles a claves de acceso. Dales menos permisos que a sus propietarios.', 'Añadir asignación de clave de acceso', 'Crear asignación de clave de acceso', 'Editar asignación de clave de acceso', 'Detalles de la asignación de clave de acceso', 'Eliminar asignación de clave de acceso', 'Aún no hay asignaciones de clave de acceso', 'Asigna un rol a una clave de acceso.'),
      columns: { credentialId: 'Clave de acceso', roleName: 'Rol', resourceScope: 'Ámbito', resourceId: 'Recurso', active: 'Activa', createdUtc: 'Creada', id: 'ID' },
      fields: { credentialId: 'Clave de acceso', roleId: 'Rol', resourceScope: 'Ámbito', resourceId: 'ID del recurso', inheritsToChildren: 'Se aplica a los recursos del inquilino', active: 'Activa' }
    },
    harnessProfiles: {
      ...rp('Perfiles de harness', 'Describe con exactitud cómo se ejecuta un harness sin interfaz: ejecutable, argumentos, entorno, archivos y análisis de la salida.', 'Añadir conexión', 'Crear conexión', 'Editar conexión', 'Detalles de la conexión', 'Eliminar conexión', 'Aún no hay conexiones', 'Clona un perfil integrado para personalizar cómo se inicia un harness.'),
      steps: { basics: 'Datos básicos', invocation: 'Invocación', output: 'Salida', limits: 'Límites' },
      columns: { name: 'Nombre', harnessType: 'Harness', executable: 'Ejecutable', outputParser: 'Analizador', isBuiltIn: 'Origen', id: 'ID', createdUtc: 'Creado' },
      fields: {
        name: 'Nombre',
        description: 'Descripción',
        harnessType: 'Tipo de harness',
        executable: 'Ejecutable',
        probeArguments: 'Argumentos para detectar la versión',
        active: 'Activo',
        arguments: 'Argumentos',
        argTemplate: 'Plantilla',
        argCondition: 'Condición',
        argRepeatOver: 'Repetir sobre',
        promptDelivery: 'Entrega del prompt',
        promptArgumentTemplate: 'Argumento o nombre de archivo del prompt',
        systemPromptDelivery: 'Entrega del prompt del sistema',
        systemPromptTarget: 'Destino del prompt del sistema',
        mcpConfigFormat: 'Formato de la configuración MCP',
        mcpConfigFileName: 'Nombre del archivo de configuración MCP',
        environment: 'Entorno',
        envName: 'Nombre',
        envValue: 'Plantilla del valor',
        isSecret: 'Secreto',
        files: 'Archivos',
        fileBase: 'Directorio base',
        filePath: 'Ruta',
        fileContent: 'Plantilla del contenido',
        fileMode: 'Modo',
        credentialEnvironmentAllowlist: 'Variables de credenciales permitidas',
        outputParser: 'Analizador de salida',
        genericTextField: 'Ruta del campo de texto',
        genericFinalField: 'Ruta del campo de resultado final',
        genericSuccessField: 'Ruta del campo de éxito',
        genericSuccessValue: 'Valor de éxito',
        resultSource: 'Origen del resultado',
        resultFileName: 'Nombre del archivo de resultado',
        successPolicy: 'Política de éxito',
        successExitCodes: 'Códigos de salida correctos',
        defaultTimeoutSeconds: 'Tiempo de espera predeterminado (segundos)',
        killGraceSeconds: 'Margen antes de forzar la terminación (segundos)',
        maxOutputBytes: 'Salida máxima (bytes)',
        stderrTailBytes: 'Final de Stderr (bytes)',
        isolateHome: 'Aislar HOME en cada ejecución',
        supportsResume: 'Admite reanudar la sesión'
      },
      hints: {
        arguments: 'Cada plantilla genera un argumento. Si una condición se resuelve como vacía o false, el argumento se omite.',
        executable: 'Nombre del comando en el PATH del nodo de trabajo, o una ruta absoluta.',
        environment: 'Haz referencia a los secretos vinculados con {{secret.alias}}. El entorno del proceso empieza vacío salvo por la lista de permitidos.',
        successPolicy: 'De forma predeterminada, Garrison decide el éxito a partir del último evento del analizador, no del código de salida.'
      },
      errors: { reservedPrefix: 'El prefijo builtin/ está reservado.' }
    },
    promptTemplates: {
      deleteBound_many: '"{{name}}" está vinculada a {{count}} despliegues, así que el servidor rechazará eliminarla. Quita antes los vínculos de estos despliegues:',
      deleteBound_other: '"{{name}}" está vinculada a {{count}} despliegues, así que el servidor rechazará eliminarla. Quita antes los vínculos de estos despliegues:',
      deleteBound_one: '"{{name}}" está vinculada a {{count}} despliegue, así que el servidor rechazará eliminarla. Quita antes el vínculo de este despliegue:',
      deleteUnbound: '¿Eliminar "{{name}}" y todas sus versiones? Ningún despliegue la vincula. Esta acción no se puede deshacer.',
      ...rp('Plantillas de prompt', 'Todos los prompts y archivos de configuración que genera Garrison. Cada guardado crea una versión.', 'Añadir plantilla', 'Crear plantilla', 'Editar plantilla', 'Detalles de la plantilla', 'Eliminar plantilla', 'Aún no hay plantillas de prompt', 'Crea una plantilla o clona una integrada.'),
      add: 'Nueva plantilla',
      columns: { name: 'Nombre', kind: 'Tipo', currentVersion: 'Versión', description: 'Descripción', isBuiltIn: 'Origen', id: 'ID', lastUpdateUtc: 'Actualizada' },
      fields: { name: 'Nombre', kind: 'Tipo', description: 'Descripción' }
    },
    mcpServers: {
      ...rp('Servidores MCP', 'Servidores MCP que pueden usar los agentes. Los encabezados y el entorno pueden hacer referencia a secretos.', 'Añadir servidor MCP', 'Crear servidor MCP', 'Editar servidor MCP', 'Detalles del servidor MCP', 'Eliminar servidor MCP', 'Aún no hay servidores MCP', 'Registra un servidor MCP para que los despliegues puedan vincularlo.'),
      columns: { name: 'Nombre', transport: 'Transporte', endpoint: 'Endpoint', required: 'Obligatorio', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: {
        name: 'Nombre',
        transport: 'Transporte',
        description: 'Descripción',
        url: 'URL base',
        path: 'Ruta MCP',
        headers: 'Encabezados',
        headerName: 'Nombre',
        headerValue: 'Plantilla del valor',
        command: 'Comando',
        arguments: 'Argumentos',
        environment: 'Entorno',
        requiredTools: 'Herramientas obligatorias',
        toolTimeoutSeconds: 'Tiempo de espera de herramienta (segundos)',
        required: 'Hacer fallar la ejecución si no es accesible',
        active: 'Activo'
      },
      hints: { requiredTools: 'La comprobación previa hace fallar la ejecución antes de iniciarla si falta alguna de las herramientas indicadas.' },
      actions: { test: 'Probar conexión' }
    },
    secrets: {
      errors: { expiryPast: 'Elige una caducidad en el futuro, o déjala vacía para que el secreto no caduque nunca.' },
      ...rp('Secretos', 'Credenciales cifradas para harnesses e integraciones. Los valores son de solo escritura.', 'Añadir secreto', 'Crear secreto', 'Editar secreto', 'Detalles del secreto', 'Eliminar secreto', 'Aún no hay secretos', 'Añade la clave de API o el token que necesitan tus agentes, por ejemplo una clave de API de Anthropic.'),
      notSet: 'Sin definir',
      neverRefreshed: 'Todavía no',
      reauth: { title: 'Hay que volver a iniciar sesión con esta cuenta', since: 'Desde {{time}}', action: 'Las ejecuciones que usan este secreto fallan hasta que sustituyas su valor. Vuelve a iniciar sesión con codex login usando un CODEX_HOME aparte y guarda el nuevo auth.json con «Definir valor», o cambia el despliegue a un secreto con clave de API de OpenAI. No sigas usando la misma sesión en otro equipo: ambas copias comparten un mismo token de actualización.' },
      columns: { status: 'Estado', accessTokenExpiresUtc: 'Caducidad del token de acceso', name: 'Nombre', kind: 'Tipo', valueLast4: 'Valor', rotatedUtc: 'Último cambio', expiresUtc: 'Caduca', active: 'Activo', id: 'ID' },
      fields: { refreshedUtc: 'Última renovación por Garrison', accessTokenExpiresUtc: 'Caducidad del token de acceso', name: 'Nombre', kind: 'Tipo', description: 'Descripción', value: 'Valor', newValue: 'Nuevo valor', expiresUtc: 'Caduca', active: 'Activo' },
      hints: { expiresUtc: 'Debe estar en el futuro. Déjala vacía para un secreto que no caduca.', kind: 'Usar tokens de suscripción en servidores compartidos puede infringir las condiciones del proveedor. En despliegues compartidos, es preferible usar claves de API.' },
      actions: { setValue: 'Definir valor', rotate: 'Rotar' }
    },
    workspaces: {
      ...rp('Espacios de trabajo', 'Cómo se prepara el espacio de trabajo de una ejecución: vacío, clonado desde Git o precargado con archivos.', 'Añadir plantilla de espacio de trabajo', 'Crear plantilla de espacio de trabajo', 'Editar plantilla de espacio de trabajo', 'Detalles de la plantilla de espacio de trabajo', 'Eliminar plantilla de espacio de trabajo', 'Aún no hay espacios de trabajo', 'Crea una plantilla de espacio de trabajo para que los despliegues partan de un repositorio o de archivos.'),
      columns: { name: 'Nombre', kind: 'Tipo', gitUrl: 'Repositorio', retention: 'Retención', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: { name: 'Nombre', kind: 'Tipo', description: 'Descripción', gitUrl: 'URL del repositorio', gitRef: 'Rama, etiqueta o commit', gitDepth: 'Profundidad de clonado', gitCredentialSecretId: 'Credencial de Git', persistentVolumeClaim: 'Nombre del PersistentVolumeClaim', files: 'Archivos', filePath: 'Ruta', fileContent: 'Contenido', retention: 'Retención', active: 'Activo' },
      hints: { persistentVolumeClaim: 'Un claim existente en el espacio de nombres de ejecución. Solo las implementaciones con el ejecutor Job de Kubernetes pueden usar este espacio de trabajo; su contenido se conserva entre ejecuciones.' },
      errors: { claimName: 'Use minúsculas, dígitos, guiones y puntos, empezando y terminando con una letra o un dígito.' }
    },
    modelPrices: {
      ...{"title": "Precios de modelos", "subtitle": "Tarifas en USD configuradas por el operador para estimar el coste cuando el harness no lo informa. El coste informado, incluso cero, tiene prioridad.", "add": "Añadir precio de modelo", "create": "Crear precio de modelo", "edit": "Editar precio de modelo", "view": "Detalles del precio de modelo", "deleteTitle": "Eliminar precio de modelo", "emptyTitle": "Aún no hay precios de modelos", "emptyBody": "Añada un precio para un harness y un modelo servido exactos. No hay precios de proveedores precargados."},
      columns: {"name": "Nombre", "active": "Activo", "id": "ID", "createdUtc": "Creado", "model": "Modelo servido", "harnessType": "Harness", "inputUsdPerMillion": "Entrada USD / millón de tokens", "outputUsdPerMillion": "Salida USD / millón de tokens"},
      fields: {"name": "Nombre", "description": "Descripción", "active": "Activo", "model": "Modelo servido", "harnessType": "Harness", "inputUsdPerMillion": "Entrada USD / millón de tokens", "outputUsdPerMillion": "Salida USD / millón de tokens", "cachedInputUsdPerMillion": "Entrada en caché USD / millón de tokens", "reasoningUsdPerMillion": "Razonamiento USD / millón de tokens", "inputIncludesCachedTokens": "La entrada incluye tokens en caché", "outputIncludesReasoningTokens": "La salida incluye tokens de razonamiento"},
      hints: {"cachedInputUsdPerMillion": "Déjelo vacío para usar la tarifa de entrada o salida correspondiente. Cero significa gratis.", "reasoningUsdPerMillion": "Déjelo vacío para usar la tarifa de entrada o salida correspondiente. Cero significa gratis.", "inputIncludesCachedTokens": "Active si la entrada incluye tokens en caché. Desactive para Claude Code, que informa las lecturas de caché por separado.", "outputIncludesReasoningTokens": "Active si la salida incluye tokens de razonamiento. Los subtotales incluidos se restan antes de aplicar su tarifa separada."},
      errors: {"rate": "Introduzca una tarifa finita entre 0 y 1.000.000.000. Cero es válido.", "model": "Introduzca el nombre exacto del modelo, de 1 a 256 caracteres sin caracteres de control."}
    },
    usageQuotas: {"title": "Cuotas de uso", "subtitle": "Límites diarios en UTC de ejecuciones, tokens, coste conocido y concurrencia actual para un inquilino, agente o despliegue.", "add": "Añadir cuota de uso", "create": "Crear cuota de uso", "edit": "Editar cuota de uso", "view": "Detalles de la cuota de uso", "deleteTitle": "Eliminar cuota de uso", "emptyTitle": "Aún no hay cuotas de uso", "emptyBody": "Añada una cuota para un inquilino, agente o despliegue. Los límites vacíos son ilimitados.", "columns": {"name": "Nombre", "active": "Activo", "id": "ID", "createdUtc": "Creado", "scope": "Ámbito", "resourceId": "Recurso de destino", "dailyRunLimit": "Ejecuciones por día UTC", "dailyTokenLimit": "Tokens por día UTC", "dailyCostUsdLimit": "USD conocidos por día UTC", "maxConcurrentRuns": "Máximo de ejecuciones activas", "enforcementEnabled": "Aplicar límites"}, "fields": {"name": "Nombre", "description": "Descripción", "active": "Activo", "scope": "Ámbito", "resourceId": "Recurso de destino", "dailyRunLimit": "Ejecuciones por día UTC", "dailyTokenLimit": "Tokens por día UTC", "dailyCostUsdLimit": "USD conocidos por día UTC", "maxConcurrentRuns": "Máximo de ejecuciones activas", "enforcementEnabled": "Aplicar límites"}, "hints": {"dailyRunLimit": "Déjelo vacío para uso ilimitado. Cero impide el uso. Los contadores diarios se reinician a medianoche UTC; la concurrencia cuenta ejecuciones activas. Los límites solo se aplican si su aplicación está habilitada.", "dailyTokenLimit": "Déjelo vacío para uso ilimitado. Cero impide el uso. Los contadores diarios se reinician a medianoche UTC; la concurrencia cuenta ejecuciones activas. Los límites solo se aplican si su aplicación está habilitada.", "dailyCostUsdLimit": "Déjelo vacío para uso ilimitado. Cero impide el uso. Los contadores diarios se reinician a medianoche UTC; la concurrencia cuenta ejecuciones activas. Los límites solo se aplican si su aplicación está habilitada.", "maxConcurrentRuns": "Déjelo vacío para uso ilimitado. Cero impide el uso. Los contadores diarios se reinician a medianoche UTC; la concurrencia cuenta ejecuciones activas. Los límites solo se aplican si su aplicación está habilitada.", "resourceId": "Añada una cuota para un inquilino, agente o despliegue. Los límites vacíos son ilimitados.", "enforcementEnabled": "Desactivado por defecto. Active para rechazar ejecuciones al alcanzar los límites y reducir presupuestos compatibles. Desactivado, solo se registra el uso."}, "errors": {"limit": "Introduzca un límite no negativo dentro del rango del campo. Los recuentos deben ser enteros."}, "incomplete": "La contabilidad de costos está incompleta: {{count}} ejecuciones finalizadas no tienen costo informado ni estimado. Los límites solo se aplican si están habilitados; la falta de costo por sí sola no bloquea la admisión.", "actions": {"usage": "Uso diario"}, "usage": {"windowStartUtc": "Inicio del periodo (UTC)", "windowEndUtc": "Reinicio diario (UTC)", "runsUsed": "Ejecuciones admitidas", "tokensUsed": "Tokens completados", "costUsd": "Coste conocido (USD)", "unknownCostRuns": "Ejecuciones sin coste", "activeRuns": "Ejecuciones activas"}},
    artifactStores: {
      ...rp('Almacenes de artefactos', 'Dónde se guardan los archivos que producen las ejecuciones.', 'Añadir almacén de artefactos', 'Crear almacén de artefactos', 'Editar almacén de artefactos', 'Detalles del almacén de artefactos', 'Eliminar almacén de artefactos', 'Aún no hay almacenes de artefactos', 'Crea un almacén de artefactos para conservar los resultados de las ejecuciones.'),
      columns: { name: 'Nombre', kind: 'Tipo', description: 'Descripción', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: { name: 'Nombre', kind: 'Tipo', description: 'Descripción', active: 'Activo' }
    },
    agents: {
      deleteWithDeployments_many: '¿Eliminar "{{name}}" y sus {{count}} despliegues? Los despliegues de abajo también se eliminan. Esta acción no se puede deshacer.',
      deleteWithDeployments_other: '¿Eliminar "{{name}}" y sus {{count}} despliegues? Los despliegues de abajo también se eliminan. Esta acción no se puede deshacer.',
      deleteWithDeployments_one: '¿Eliminar "{{name}}" y su {{count}} despliegue? El despliegue de abajo también se elimina. Esta acción no se puede deshacer.',
      deleteNoDeployments: '¿Eliminar "{{name}}"? No tiene despliegues. Esta acción no se puede deshacer.',
      ...rp('Agentes', 'Capacidades con nombre expuestas mediante REST, MCP y A2A. Los despliegues deciden cómo se ejecutan.', 'Añadir agente', 'Crear agente', 'Editar agente', 'Detalles del agente', 'Eliminar agente', 'Aún no hay agentes', 'Añade un agente o aplica el manifiesto de ejemplo desde Configuración > Manifiestos.'),
      sections: { identity: 'Identidad', exposure: 'Exposición', io: 'Entrada y salida', delegation: 'Delegación' },
      columns: { name: 'Nombre', displayName: 'Nombre visible', kind: 'Tipo', exposure: 'Exposición', delegationMode: 'Delegación', tags: 'Etiquetas', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: {
        name: 'Nombre',
        displayName: 'Nombre visible',
        description: 'Descripción',
        kind: 'Tipo',
        agentVersion: 'Versión',
        tags: 'Etiquetas',
        remoteProtocol: 'Protocolo remoto',
        remoteEndpointUrl: 'URL del endpoint remoto',
        exposeA2A: 'Exponer mediante A2A',
        exposeMcpTool: 'Exponer como herramienta MCP propia',
        mcpToolName: 'Nombre de la herramienta MCP',
        skills: 'Habilidades A2A',
        skillId: 'ID de la habilidad',
        skillName: 'Nombre',
        skillDescription: 'Descripción',
        inputMode: 'Modo de entrada',
        inputSchema: 'JSON Schema de entrada',
        outputSchema: 'JSON Schema de salida',
        delegationMode: 'Delegación',
        delegationAllowList: 'Agentes a los que puede llamar',
        delegationMaxDepth: 'Profundidad máxima',
        delegationAllowRecursion: 'Permitir recursión',
        active: 'Activo'
      },
      hints: { name: 'Letras minúsculas, dígitos y guiones. Se usa en las URL y en las tarjetas A2A.' },
      errors: { dnsName: 'Usa letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.' }
    },
    deployments: {
      approvalsOn_one: 'Activadas, {{count}} regla',
      approvalsOn_other: 'Activadas, {{count}} reglas',
      approvalsOn_many: 'Activadas, {{count}} reglas',
      approvalsOff: 'Desactivadas',
      promptRoles: { Repair: 'Reparación de salida estructurada', DelegatedTask: 'Envoltorio de tarea para ejecuciones delegadas', Task: 'Envoltorio de tarea', System: 'Prompt del sistema', ConversationFallback: 'Reconstrucción de conversación (transcripción)' },
      ...rp('Despliegues', 'Vincula un agente a una conexión, prompts, secretos, servidores MCP, ubicación y límites.', 'Añadir despliegue', 'Crear despliegue', 'Editar despliegue', 'Detalles del despliegue', 'Eliminar despliegue', 'Aún no hay despliegues', 'Crea un despliegue para que un agente se pueda ejecutar.'),
      steps: { approvals: 'Aprobaciones', basics: 'Datos básicos', harness: 'Harness', prompts: 'Prompts', resources: 'Recursos', overrides: 'Sobrescrituras', placement: 'Ubicación y límites' },
      columns: { approvalsEnabled: 'Aprobaciones', name: 'Nombre', agentId: 'Agente', harnessProfileId: 'Conexión', model: 'Modelo', executor: 'Ejecutor', weight: 'Peso', configVersion: 'Versión de configuración', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: {
        approvalsEnabled: 'Preguntar antes de las llamadas a herramientas (aprobaciones)',
        approvalDefaultAction: 'Cuando ninguna regla coincide',
        approvalTimeoutSeconds: 'Tiempo de espera de la aprobación (segundos)',
        approvalTimeoutDecision: 'Decisión cuando nadie responde',
        approvalRules: 'Reglas de aprobación',
        ruleAction: 'Acción',
        rulePattern: 'Regla',
        ruleInputPattern: 'Patrón de entrada',
        ruleDescription: 'Descripción',
        approvalTest: 'Probar una llamada a herramienta',
        name: 'Nombre',
        agentId: 'Agente',
        description: 'Descripción',
        weight: 'Peso del tráfico',
        active: 'Activo',
        harnessProfileId: 'Conexión',
        model: 'Modelo',
        fallbackModel: 'Modelo de respaldo',
        effort: 'Esfuerzo',
        maxTurns: 'Turnos máximos',
        maxBudgetUsd: 'Presupuesto máximo (USD)',
        parameters: 'Parámetros',
        paramName: 'Nombre',
        paramValue: 'Valor',
        promptBindings: 'Vínculos de prompt',
        promptRole: 'Rol',
        template: 'Plantilla',
        pinnedVersion: 'Versión fijada',
        resourceBindings: 'Vínculos de recursos',
        bindingKind: 'Tipo',
        alias: 'Alias',
        resource: 'Recurso',
        workspaceTemplateId: 'Plantilla de espacio de trabajo',
        artifactStoreId: 'Almacén de artefactos',
        argumentOverrides: 'Sobrescrituras de argumentos',
        operation: 'Operación',
        match: 'Coincidencia',
        argTemplate: 'Plantilla',
        condition: 'Condición',
        environmentOverrides: 'Sobrescrituras del entorno',
        envName: 'Nombre',
        envValue: 'Plantilla del valor',
        isSecret: 'Secreto',
        fileOverrides: 'Sobrescrituras de archivos',
        allowedRunOverrides: 'Sobrescrituras por ejecución que pueden definir los llamantes',
        validation: 'Validación',
        pattern: 'Patrón o valores',
        nodePoolId: 'Grupo de nodos',
        nodeSelector: 'Selector de nodos',
        maxConcurrentRuns: 'Máximo de ejecuciones simultáneas',
        timeoutSeconds: 'Tiempo de espera (segundos)',
        maxAttempts: 'Intentos máximos',
        repetitionGuard: 'Protección contra repeticiones',
        maxAssistantChars: 'Máximo de caracteres del asistente',
        noProgressSeconds: 'Límite sin avance (segundos)',
        executor: 'Ejecutor',
        podCpuRequest: 'Solicitud de CPU',
        podCpuLimit: 'Límite de CPU',
        podMemoryRequest: 'Solicitud de memoria',
        podMemoryLimit: 'Límite de memoria',
        podEphemeralStorageRequest: 'Solicitud de almacenamiento efímero',
        podEphemeralStorageLimit: 'Límite de almacenamiento efímero'
      },
      hints: {
        approvalsEnabled: 'Funciona con perfiles de Claude Code y con perfiles que usan el app-server de Codex. Los demás harnesses no tienen enlace de aprobación, así que el servidor rechaza este ajuste para ellos.',
        approvalDefaultAction: 'Preguntar a una persona espera en la bandeja de Aprobaciones hasta que alguien decida o pase el tiempo de espera.',
        approvalTimeoutSeconds: 'De 10 a 3.600 segundos. Si lo dejas vacío, se usan 300.',
        approvalRules: 'Denegar prevalece sobre Preguntar, y Preguntar sobre Permitir. Ejemplos: Bash(npm test), Bash(npm run *), Edit(src/**), WebFetch(domain:example.com), mcp__github__*.',
        secretsKinds: 'La conexión {{profile}} necesita cualquier secreto de tipo {{kinds}}. Vincula uno con cualquier alias.',
        secretsAliases: 'La conexión {{profile}} lee secretos vinculados con estos alias: {{aliases}}.',
        secretsNone: 'La conexión {{profile}} no lee ningún secreto, así que no hace falta vincular ninguno.',
        promptBindings: 'Asocia los roles de prompt (System, Task, DelegatedTask y cualquier rol que use la conexión) a plantillas. Deja la versión vacía para seguir la más reciente.',
        resourceBindings: 'Los alias se convierten en variables de plantilla, por ejemplo {{secret.anthropic}}.',
        weight: 'Las solicitudes sin un despliegue explícito se reparten entre los despliegues activos según su peso.',
        maxConcurrentRuns: '0 significa sin límite.',
        timeoutCap: 'El ajuste del clúster {{setting}} limita cada ejecución a {{value}} segundos.',
        zeroUnlimited: '0 significa sin límite.',
        zeroOff: '0 desactiva la protección.',
        guardDefault: 'Vacío usa el valor del clúster, {{value}}, de {{setting}}.',
        guardDefaultUnknown: 'Vacío usa el ajuste del clúster {{setting}}.',
        guardOwn: 'Definido en este despliegue. El valor del clúster ({{setting}}) es {{value}}.',
        guardOwnUnknown: 'Definido en este despliegue en lugar del ajuste del clúster {{setting}}.',
        guardFollowing: 'Sigue el valor del clúster, {{value}}, de {{setting}}.',
        executorInherit: 'Vacío usa el valor predeterminado del grupo de nodos: {{executor}}.',
        executorSet: 'Proceso ejecuta el harness dentro del worker; Job de Kubernetes lo ejecuta en su propio pod.',
        podCpuRequest: 'Los recursos del pod solo se aplican a ejecuciones con Job de Kubernetes. Use cantidades de Kubernetes como 500m, 2, 512Mi o 4Gi; vacío usa el valor predeterminado del worker.'
      },
      actions: { addRule: 'Añadir regla', compilePreview: 'Vista previa de compilación', test: 'Invocación de prueba', useClusterDefault: 'Usar el valor del clúster' },
      sections: {
        guards: 'Protecciones de ejecución',
        execution: 'Ejecutor y recursos del pod'
      },
      placeholders: {
        ruleInputPattern: 'Expresión regular opcional sobre el JSON de entrada',
        clusterDefault: 'Valor del clúster ({{value}})',
        clusterDefaultUnknown: 'Valor del clúster'
      },
      executorInherit: 'Predeterminado del grupo de nodos',
      executorInheritShort: 'Predeterminado del grupo',
      errors: { rulePatternRequired: 'Introduce un patrón de regla.', rulePatternOneLine: 'Un patrón de regla debe caber en una sola línea.', rulePatternTooLong: 'Un patrón de regla puede tener como máximo 1.000 caracteres.', tooManyRules: 'Un despliegue puede tener como máximo 500 reglas de aprobación.', approvalTimeout: 'Introduce un número entero de segundos entre 10 y 3.600.', quantity: 'Use una cantidad de Kubernetes como 500m, 2, 512Mi o 4Gi.' },
      guardStates: {
        on: 'activada',
        off: 'desactivada'
      }
    },
    nodePools: {
      ...rp('Grupos de nodos', 'Agrupa los nodos de trabajo por etiqueta y, opcionalmente, dedícalos a inquilinos.', 'Añadir grupo de nodos', 'Crear grupo de nodos', 'Editar grupo de nodos', 'Detalles del grupo de nodos', 'Eliminar grupo de nodos', 'Aún no hay grupos de nodos', 'Crea un grupo de nodos para dedicar capacidad.'),
      allTenants: 'Todos los inquilinos',
      columns: { name: 'Nombre', description: 'Descripción', tenants: 'Inquilinos', defaultExecutor: 'Ejecutor predeterminado', active: 'Activo', id: 'ID', createdUtc: 'Creado' },
      fields: { name: 'Nombre', description: 'Descripción', defaultExecutor: 'Ejecutor predeterminado', tenants: 'ID de inquilinos permitidos', active: 'Activo' },
      hints: { tenants: 'Déjalo vacío para permitir todos los inquilinos.' }
    },
    runs: {
      ...rp('Ejecuciones', 'Cada invocación de agente con su estado, nodo, duración y resultado.', 'Añadir ejecución', 'Crear ejecución', 'Editar ejecución', 'Detalles de la ejecución', 'Eliminar ejecución', 'Aún no hay ejecuciones', 'Invoca un agente para iniciar una ejecución.'),
      columns: {
        approvalWaitMs: 'Espera de aprobación',
        delegationWaitMs: 'Espera por delegación',
        timeToFirstTokenExcludingDelegationMs: 'TTFT sin delegación',
        id: 'Ejecución',
        agentName: 'Agente',
        status: 'Estado',
        outcome: 'Resultado',
        harnessType: 'Harness',
        leaseNodeName: 'Nodo',
        timeToFirstTokenMs: 'TTFT',
        streamingMs: 'Transmisión',
        executionMs: 'Duración',
        queueMs: 'Tiempo en cola',
        totalMs: 'Tiempo total',
        inputTokens: 'Tokens de entrada',
        outputTokens: 'Tokens de salida',
        cachedTokens: 'Tokens en caché',
        reasoningTokens: 'Tokens de razonamiento',
        outputTokensPerSecond: 'Tokens/s',
        costUsd: 'Coste',
        toolCallCount: 'Llamadas a herramientas',
        depth: 'Profundidad',
        createdUtc: 'Creada',
        conversationId: 'Conversación'
      },
      actions: { cancel: 'Cancelar ejecución', retry: 'Reintentar ejecución' },
      toasts: { cancelRequested: 'Cancelación solicitada.', retried: 'Reintento iniciado.' },
      turn: 'turno {{turn}}'
    },
    nodes: {
      ...rp('Nodos', 'Nodos de trabajo que obtienen concesiones de ejecuciones y las ejecutan. Acordona o drena un nodo antes del mantenimiento.', 'Añadir nodo', 'Crear nodo', 'Editar nodo', 'Detalles del nodo', 'Eliminar nodo', 'Aún no hay nodos', 'Los nodos de trabajo se registran solos al iniciarse. Despliega el StatefulSet de los nodos de trabajo o ejecuta Garrison.Worker en local.'),
      columns: { name: 'Nombre', status: 'Estado', capacity: 'Ejecuciones', harnesses: 'Harnesses', executors: 'Ejecutores', containerized: 'En contenedor', labels: 'Etiquetas', nodeVersion: 'Versión', lastHeartbeatUtc: 'Último latido', id: 'ID' },
      fields: { address: 'Dirección', maxConcurrentRuns: 'Capacidad', childReserveSlots: 'Reserva para hijas', maxResidentWaiters: 'Máximo de ejecuciones en espera', activeRuns: 'Ejecuciones activas', capabilities: 'Capacidades', detectedVersion: 'Versión', available: 'Disponible', detail: 'Detalle' },
      actions: { cordon: 'Acordonar', uncordon: 'Quitar acordonamiento', drain: 'Drenar', runs: 'Ver ejecuciones', grafana: 'Abrir en Grafana' },
      toasts: { cordoned: 'Nodo acordonado.', uncordoned: 'Acordonamiento del nodo retirado.', draining: 'El nodo se está drenando.' }
    },
    controlNodes: {
      ...rp('Plano de control', 'Réplicas del servidor que sirven la API, MCP y A2A y planifican las ejecuciones. Cada una se registra sola y envía un latido cada 5 segundos.', 'Añadir nodo de control', 'Crear nodo de control', 'Editar nodo de control', 'Detalles del nodo de control', 'Eliminar nodo de control', 'No hay nodos de control registrados', 'Los nodos de control aparecen cuando se inicia una réplica del servidor. Los servidores más antiguos que esta consola no los informan.'),
      columns: { name: 'Nombre', status: 'Estado', version: 'Versión', schemaVersion: 'Esquema', backplane: 'Bus de eventos', uptime: 'Tiempo activo', lastHeartbeatUtc: 'Último latido', activeRequests: 'Solicitudes', openStreams: 'Flujos', heldLongPolls: 'Sondeos largos', address: 'Dirección', hostname: 'Nombre de host', startedUtc: 'Iniciado', id: 'ID' },
      fields: { name: 'Nombre', id: 'ID de nodo', hostname: 'Nombre de host', address: 'Dirección', isLeader: 'Líder', leaderEpoch: 'Época del líder', version: 'Versión', schemaVersion: 'Versión del esquema', backplane: 'Bus de eventos', startedUtc: 'Iniciado', uptime: 'Tiempo activo', lastHeartbeatUtc: 'Último latido', activeRequests: 'Solicitudes activas', openStreams: 'Flujos abiertos', heldLongPolls: 'Sondeos largos retenidos', respondingNodeId: 'Respondido por' },
      leader: 'Líder',
      stale: 'Sin latido',
      answeredBy: 'Qué réplica respondió: {{node}}',
      answeredByLeader: 'Qué réplica respondió: {{node}} (el líder)',
      actions: { grafana: 'Abrir en Grafana' }
    },
    audit: {
      ...rp('Auditoría', 'Eventos de autenticación, autorización y configuración de este inquilino.', 'Añadir registro de auditoría', 'Crear registro de auditoría', 'Editar registro de auditoría', 'Detalles del registro de auditoría', 'Eliminar registro de auditoría', 'Aún no hay registros de auditoría', 'Los eventos de seguridad aparecen aquí a medida que las personas y los agentes usan Garrison.'),
      emptyTitle: 'Aún no hay registros de auditoría',
      columns: { createdUtc: 'Hora', eventType: 'Evento', principalName: 'Entidad', resource: 'Recurso', reason: 'Motivo', sourceIp: 'IP de origen', id: 'ID' },
      fields: {
        eventType: 'Evento',
        principalType: 'Tipo de entidad',
        principalName: 'Entidad',
        principalId: 'ID de la entidad',
        resourceType: 'Tipo de recurso',
        resourceId: 'ID del recurso',
        operation: 'Operación',
        method: 'Método',
        path: 'Ruta',
        authResult: 'Resultado de la autenticación',
        authorizationResult: 'Resultado de la autorización',
        reason: 'Motivo',
        bypassReason: 'Motivo de la omisión',
        statusCode: 'Código de estado',
        sourceIp: 'IP de origen',
        requestId: 'ID de la solicitud',
        createdUtc: 'Hora'
      }
    },
    manifestApplies: {
      ...rp('Historial de aplicaciones', 'Cada aplicación y simulación de manifiesto, con resultados por documento.', 'Añadir aplicación', 'Crear aplicación', 'Editar aplicación', 'Detalles de la aplicación', 'Eliminar aplicación', 'Aún no hay aplicaciones', 'Las aplicaciones aparecen aquí después de aplicar o simular un manifiesto.'),
      columns: { createdUtc: 'Hora', principalName: 'Aplicado por', dryRun: 'Simulación', counts: 'Resultados' }
    },
    conversations: {
      title: 'Conversaciones',
      subtitle: 'Intercambios de varios turnos con un agente. Cada turno es una ejecución que reanuda la sesión del harness del turno anterior.',
      add: 'Añadir conversación',
      create: 'Crear conversación',
      edit: 'Editar conversación',
      view: 'Detalles de la conversación',
      deleteTitle: 'Eliminar conversación',
      emptyTitle: 'Aún no hay conversaciones',
      emptyBody: 'Inicia una en la página Invocar con «Iniciar una conversación nueva» o envía un mensaje A2A: cada contexto A2A es una conversación.',
      untitled: 'Conversación sin título',
      columns: {
        title: 'Título',
        agentName: 'Agente',
        state: 'Estado',
        turnCount: 'Turnos',
        affinityNodeName: 'Nodo de afinidad',
        fallbackCount: 'Reconstrucciones',
        lastFallbackReason: 'Última reconstrucción',
        harnessType: 'Harness',
        callerName: 'Iniciada por',
        contextId: 'ID de contexto',
        sessionId: 'ID de sesión',
        lastActivityUtc: 'Última actividad',
        createdUtc: 'Creada',
        id: 'ID'
      },
      states: {
        busy: 'Trabajando',
        idle: 'En espera'
      },
      actions: {
        continue: 'Continuar',
        runs: 'Ver turnos como ejecuciones'
      }
    }
  },
  views: {
    approvalDetail: {
      title: 'Aprobación',
      titleWithTool: 'Aprobación para {{tool}}',
      backToInbox: 'Todas las aprobaciones',
      pending: 'Esperando a que una persona permita o deniegue esta llamada a herramienta.',
      pendingExpires: 'Esperando a una persona. Si nadie decide, caduca {{when}} con la decisión {{decision}}.',
      request: 'Solicitud',
      rules: 'Reglas',
      noRule: 'Ninguna regla coincidió',
      noInput: 'No se registró ninguna entrada.',
      notFoundTitle: 'Aprobación no encontrada',
      notFoundBody: 'Puede pertenecer a otro inquilino, o el ID es incorrecto.'
    },
    home: {
      observabilityState: { reachable: 'Accesible', unreachable: 'No accesible', checking: 'Comprobando', unknown: 'Estado desconocido' },
      observabilityVersion: 'Versión {{version}}',
      observabilityOpen: 'Abrir {{service}}',
      kpisGrafana: 'Abrir el resumen en Grafana',
      grafanaDashboards: 'Paneles de Grafana',
      grafanaSections: { overview: 'Resumen', http: 'API HTTP', runs: 'Ejecuciones', agents: 'Agentes', models: 'Modelos y tokens', workers: 'Nodos de trabajo', kubernetes: 'Ejecutor de Kubernetes', protocols: 'Protocolos', scheduler: 'Planificador y cola', database: 'Base de datos', controlPlane: 'Plano de control', security: 'Seguridad y autenticación', integrations: 'Integraciones', logs: 'Registros y trazas', autonomy: 'Autonomía' },
      observabilitySetup: 'Configurar la observabilidad',
      observabilityNone: 'Esta instalación no tiene configurado ningún servicio de observabilidad (Grafana, Prometheus, Tempo o Loki).',
      observability: 'Observabilidad',
      title: 'Inicio',
      subtitle: 'Lo que están haciendo ahora mismo tus agentes y nodos de trabajo.',
      lastLoaded: 'Actualizado {{time}}',
      partial: 'Algunos paneles no se pudieron cargar. Los valores mostrados son parciales.',
      getStartedTitle: 'Aún no tienes agentes propios',
      getStartedBody: 'El asistente de configuración añade una credencial, aplica un agente de ejemplo y ejecuta una prueba.',
      runSetup: 'Ejecutar configuración',
      kpis: {
        agents: 'Agentes',
        deployments: 'Despliegues',
        activeRuns: 'Ejecuciones activas',
        queued: 'En cola',
        succeeded: 'Correctas',
        failed: 'Fallidas',
        nodes: 'Nodos listos',
        controlNodes: 'Plano de control listo',
        nodesNote: 'Listos / total',
        last24h: 'Últimas 24 horas'
      },
      requestActivity: 'Actividad de solicitudes a la API',
      nodesTitle: 'Nodos',
      noNodesTitle: 'No hay nodos de trabajo registrados',
      noNodesBody: 'Inicia Garrison.Worker o escala el StatefulSet de los nodos de trabajo. Los nodos se registran solos.',
      nodeLoad: '{{active}} de {{max}} ejecuciones',
      controlPlaneSection: 'Plano de control',
      workersSection: 'Nodos de trabajo',
      openControlPlane: 'Ver todo',
      openWorkers: 'Ver todo',
      noControlNodes: 'Todavía no se ha registrado ningún nodo de control.',
      controlNodesUnavailable: 'Los nodos de control no están disponibles: el servidor es más antiguo que esta consola o no puedes leer los nodos.',
      recentFailures: 'Fallos recientes',
      noFailures: 'No hay ejecuciones fallidas recientes.',
      cta: {
        title: 'Tareas habituales',
        invoke: 'Invocar un agente',
        addAgent: 'Añadir un agente',
        applyManifest: 'Aplicar un manifiesto',
        inspectRuns: 'Inspeccionar ejecuciones',
        nodes: 'Revisar los nodos de trabajo',
        apiExplorer: 'Abrir el Explorador de API',
        analytics: 'Ver la analítica de ejecuciones'
      },
      externalServices: 'Servicios externos',
      externalServicesNote: 'Herramientas de observabilidad incluidas. Cambia las credenciales predeterminadas antes de compartir este despliegue.',
      externalServicesNone: 'No hay servicios externos configurados para este despliegue.',
      credentials: 'Credenciales predeterminadas',
      services: { loki: 'Loki', grafana: 'Grafana', prometheus: 'Prometheus', tempo: 'Tempo' }
    },
    markdown: {
      showRaw: 'Ver texto sin formato',
      showRendered: 'Ver con formato'
    },
    invoke: {
      stream: {
        tabsLabel: 'Vistas de la respuesta',
        cardLabel: 'Salida de la ejecución',
        preview: 'Vista previa',
        response: 'Respuesta',
        starting: 'Iniciando la ejecución...',
        live: 'En vivo',
        finished: 'Terminada',
        elapsed: 'Transcurrido',
        firstToken: 'Primer token',
        tokensPerSecond: 'Velocidad',
        finishedHint: 'Ejecución terminada.',
        showResponse: 'Ver la respuesta',
        reasoning: 'Razonamiento',
        waiting: 'Esperando la salida...',
        waitingCodex: 'Esperando la salida. Codex envía su respuesta completa al terminar.',
        codexNote: 'Codex no transmite en streaming: su respuesta aparece aquí completa cuando termina la ejecución.',
        noText: 'La ejecución no transmitió texto. La pestaña Respuesta tiene el resultado.',
        jump: 'Ir a lo más reciente',
        tool: {
          running: 'en curso',
          ok: 'correcta',
          failed: 'fallida'
        }
      },
      noDeployment: 'Este agente no tiene ningún despliegue activo con peso mayor que cero, así que se rechazaría la invocación. Añade un despliegue en la pestaña Despliegues o sube el peso de uno.',
      title: 'Invocar',
      subtitle: 'Envía un mensaje a un agente y observa cómo se transmite la transcripción.',
      request: 'Solicitud',
      agent: 'Agente',
      deployment: 'Despliegue',
      weighted: 'Cualquier despliegue activo (ponderado)',
      default: 'Valor predeterminado del despliegue',
      message: 'Mensaje',
      messagePlaceholder: '¿Qué debe hacer el agente?',
      shortcut: 'Pulsa Ctrl+Enter o Cmd+Enter para enviar.',
      send: 'Enviar',
      sending: 'Enviando...',
      openRun: 'Abrir ejecución',
      idleTitle: 'Aún no hay ninguna ejecución',
      idleBody: 'Envía un mensaje para iniciar una ejecución. La transcripción aparece aquí a medida que se transmite.',
      noAgentsTitle: 'No hay agentes que invocar',
      noAgentsBody: 'Crea un agente y un despliegue, o aplica el manifiesto de ejemplo.',
      applySample: 'Ir a manifiestos',
      stopOnLeave: 'Detener la ejecución al salir',
      cancel: 'Cancelar ejecución',
      cancelling: 'Cancelando...',
      timeLimit: 'Límite de tiempo',
      timeLimitPlaceholder: 'Valor del despliegue',
      timeLimitClear: 'Usar el valor predeterminado',
      timeLimitRange: 'Permitido: de {{min}} a {{max}}.',
      timeLimitAny: 'Segundos que puede durar la ejecución antes de agotar el tiempo.',
      timeLimitCap: 'El clúster detiene toda ejecución tras {{max}}.',
      timeLimitErrors: {
        notInteger: 'Escribe un número entero de segundos.',
        range: 'Escribe un límite de tiempo de {{min}} a {{max}}.',
        aboveCap: 'El clúster permite como máximo {{max}} por ejecución.'
      },
      timeUnits: {
        seconds: '{{value}} s',
        minutes: '{{value}} min',
        hours: '{{value}} h',
        secondsWord: 'segundos'
      },
      conversation: {
        mode: 'Conversación',
        modes: {
          none: 'Ejecución única (sin conversación)',
          start: 'Iniciar una conversación nueva',
          continue: 'Continuar una conversación'
        },
        pick: 'Conversación que continuar',
        choose: 'Elige una conversación',
        option: '{{title}} (turnos: {{turns}})',
        pinned: 'Cada turno se ejecuta en el despliegue del primer turno de la conversación, así que aquí no se puede elegir el despliegue.',
        busy: 'Esta conversación todavía está procesando su turno anterior. Se rechazará un mensaje nuevo hasta que termine esa ejecución.',
        open: 'Abrir conversación (turno {{turn}})'
      }
    },
    runDetail: {
      awaitingApproval_one: 'Esta ejecución espera a que una persona apruebe {{count}} llamada a herramienta.',
      awaitingApproval_other: 'Esta ejecución espera a que una persona apruebe {{count}} llamadas a herramientas.',
      awaitingApproval_many: 'Esta ejecución espera a que una persona apruebe {{count}} llamadas a herramientas.',
      reviewApprovals: 'Revisar',
      approvals_one: 'Aprobaciones ({{count}})',
      approvals_other: 'Aprobaciones ({{count}})',
      approvals_many: 'Aprobaciones ({{count}})',
      noApprovals: 'Esta ejecución no ha pedido ninguna aprobación.',
      openApproval: 'Abrir aprobación',
      viewTrace: 'Ver traza',
      viewLogs: 'Ver registros',
      traceId: 'ID de traza',
      deploymentDeleted: 'El despliegue que usó esta ejecución se eliminó, así que no se puede reintentar. Invoca de nuevo al agente {{agent}}.',
      templatesUsed: 'Plantillas usadas',
      agentDeleted: 'El agente {{agent}} ya no existe, así que esta ejecución no se puede reintentar. Su registro, transcripción y telemetría siguen disponibles aquí.',
      title: 'Ejecución',
      titleWithAgent: 'Ejecución de {{agent}}',
      deployment: 'Despliegue',
      model: 'Modelo servido',
      tokensLabel: 'Tokens',
      tokens: '{{input}} de entrada, {{output}} de salida',
      estimated: 'estimado',
      caller: 'Llamante',
      parent: 'Ejecución principal',
      attempt: 'Intento',
      outputSchema: 'Esquema de salida',
      outputSchemaStates: {
        valid: 'Válido',
        validAfterRepair: 'Válido tras una reparación',
        invalid: 'No válido',
        invalidAfterRepair: 'No válido tras una reparación'
      },
      started: 'Iniciada',
      completed: 'Completada',
      exitCode: 'Código de salida',
      transcript: 'Transcripción',
      result: 'Resultado',
      input: 'Entrada',
      stderr: 'Stderr',
      children_one: 'Ejecuciones secundarias ({{count}})',
      children_other: 'Ejecuciones secundarias ({{count}})',
      children_many: 'Ejecuciones secundarias ({{count}})',
      eventFilter: 'Mostrar',
      eventCount_one: '{{count}} evento',
      eventCount_other: '{{count}} eventos',
      eventCount_many: '{{count}} eventos',
      noEvents: 'Aún no hay eventos. Los eventos aparecen a medida que el harness los genera.',
      failed: 'Fallida',
      noResult: 'La ejecución no generó texto de resultado.',
      pending: 'El resultado aparece cuando termina la ejecución.',
      structuredOutput: 'Salida estructurada',
      templateVersions: 'Versiones de plantillas de prompt utilizadas',
      noStderr: 'No se capturó nada en Stderr.',
      noChildren: 'Esta ejecución no delegó en otros agentes.',
      confirmCancel: '¿Cancelar esta ejecución? El proceso del harness se detiene en su nodo.',
      notFoundTitle: 'Ejecución no encontrada',
      notFoundBody: 'Puede que se haya eliminado o que pertenezca a otro inquilino.',
      telemetry: {
        approvalNote: 'Esta ejecución pasó {{wait}} esperando decisiones de aprobación. El tiempo de ejecución incluye esa espera.',
        delegationNote: 'Esta ejecución esperó {{wait}} a ejecuciones que delegó. El tiempo hasta el primer token es {{ttft}} con esa espera y {{excluding}} sin ella; esta última cifra es la que se compara con agentes que no delegan.',
        title: 'Telemetría',
        phases: 'Tiempo de ejecución por fase',
        phase: { delegation: 'Esperando ejecuciones delegadas', queue: 'Cola', startup: 'Inicio hasta el primer token', streaming: 'Transmisión', tail: 'Tras el último token' },
        fields: {
          approvalWaitMs: 'Espera de aprobación',
          delegationWaitMs: 'Espera por delegación',
          timeToFirstTokenExcludingDelegationMs: 'Tiempo hasta el primer token sin delegación',
          timeToFirstTokenMs: 'Tiempo hasta el primer token',
          streamingMs: 'Tiempo de transmisión',
          executionMs: 'Tiempo de ejecución',
          queueMs: 'Tiempo en cola',
          totalMs: 'Tiempo total',
          outputTokensPerSecond: 'Tokens de salida por segundo',
          inputTokens: 'Tokens de entrada',
          outputTokens: 'Tokens de salida',
          cachedTokens: 'Tokens en caché',
          reasoningTokens: 'Tokens de razonamiento',
          toolCallCount: 'Llamadas a herramientas',
          costUsd: 'Coste',
          firstTokenUtc: 'Primer token a las',
          lastTokenUtc: 'Último token a las'
        }
      },
      conversation: 'Conversación',
      conversationSession: 'Sesión',
      resumeSessionId: 'Sesión reanudada',
      affinityNode: 'Nodo de afinidad',
      affinityUntil: 'hasta {{time}}'
    },
    queue: {
      title: 'Cola',
      subtitle: 'Trabajo que espera un nodo, con concesión o en ejecución, por agente y harness.',
      queued: 'En cola',
      leased: 'Concedidas',
      running: 'En ejecución',
      emptyTitle: 'No hay nada en espera',
      emptyBody: 'Las ejecuciones aparecen aquí mientras esperan un nodo de trabajo.'
    },
    agentDetail: {
      invoke: 'Invocar',
      grafana: 'Abrir en Grafana',
      noActiveDeployment: 'Este agente no tiene ningún despliegue activo, por lo que se rechazarán las invocaciones.',
      deployments_one: 'Despliegues ({{count}})',
      deployments_other: 'Despliegues ({{count}})',
      deployments_many: 'Despliegues ({{count}})',
      recentRuns: 'Ejecuciones recientes',
      card: 'Tarjeta A2A',
      traffic: 'Reparto del tráfico',
      noDeploymentsTitle: 'No hay despliegues',
      noDeploymentsBody: 'Crea un despliegue para vincular este agente a un harness.',
      noRuns: 'Este agente aún no se ha ejecutado.',
      selectionNote: 'Cada invocación sin un despliegue explícito va a un despliegue activo, elegido al azar en proporción a su peso.',
      manageDeployments: 'Administrar despliegues',
      conversations: 'Conversaciones'
    },
    templateEditor: {
      cloneToEdit: 'Clonar para editar',
      builtInReadOnly: 'Las plantillas integradas son de solo lectura, así que todos los campos están bloqueados. Clónala para obtener una copia editable.',
      renameHint: 'Puedes renombrar esta plantilla. Los despliegues conservan sus vínculos porque usan su ID, pero las plantillas que la incluyen por nombre se deben actualizar a mano.',
      cloneDialog: { taken: 'Ya existe una plantilla llamada {{name}}. Elige otro nombre.', reserved: 'Los nombres que empiezan por builtin/ están reservados para las plantillas integradas.', hint: 'Puedes renombrar la copia más tarde en su página.', name: 'Nombre de la copia', body: 'La copia empieza con el contenido actual como versión 1 y se puede editar, renombrar y eliminar.', title: 'Clonar {{name}}' },
      newTitle: 'Nueva plantilla de prompt',
      subtitle: 'Escribe la plantilla, previsualízala con un contexto de ejemplo y guárdala.',
      builtInNote: 'Las plantillas integradas son de solo lectura. Clónala para personalizarla, o restablécela para recuperar el contenido original.',
      content: 'Contenido',
      changeNote: 'Nota del cambio',
      syntaxHint: 'Sintaxis: {{variable}}, {{value | default: "x"}}, {{#if x}}...{{else}}...{{/if}}, {{#each list}}...{{/each}}, {{> template-name}}.',
      variables: 'Variables utilizadas',
      noVariables: 'No se hace referencia a ninguna variable.',
      preview: 'Vista previa en vivo',
      sampleContext: 'Contexto de ejemplo (JSON)',
      rendered: 'Resultado',
      previewEmpty: 'El texto generado aparece aquí.',
      missing: 'Variables que faltan: {{list}}',
      versions_one: 'Versiones ({{count}})',
      versions_other: 'Versiones ({{count}})',
      versions_many: 'Versiones ({{count}})',
      noVersions: 'Aún no hay versiones guardadas.',
      version: 'Versión',
      note: 'Nota',
      author: 'Autor',
      diff: 'Diferencias',
      restore: 'Restaurar',
      diffTitle: 'Versión {{version}} comparada con el editor',
      current: 'Editor',
      reset: 'Restablecer valores predeterminados',
      savedVersion: 'Se guardó una nueva versión.',
      restored: 'Se restauró la versión {{version}}.',
      resetDone: 'Se restableció el contenido original.',
      confirm: {
        restoreTitle: 'Restaurar versión',
        restoreMessage: '¿Restaurar la versión {{version}}? El contenido actual se conserva en el historial.',
        resetTitle: 'Restablecer plantilla',
        resetMessage: '¿Restablecer "{{name}}" al contenido original?',
        deleteTitle: 'Eliminar plantilla',
        deleteMessage: '¿Eliminar "{{name}}"? Los despliegues que la vinculan no podrán compilarse.'
      }
    },
    manifests: {
      warnings_one: '{{count}} advertencia',
      warnings_other: '{{count}} advertencias',
      planned: 'Resultado previsto: {{result}}',
      changes: { count_many: 'Cambian {{count}} campos.', count_other: 'Cambian {{count}} campos.', count_one: 'Cambia {{count}} campo.', empty: '(vacío)', after: 'Después', before: 'Antes', field: 'Campo' },
      title: 'Manifiestos',
      subtitle: 'Aplica la configuración como código. Las simulaciones validan sin escribir nada.',
      applyTab: 'Aplicar',
      exportTab: 'Exportar',
      historyTab: 'Historial',
      upload: 'Subir archivo',
      loadSample: 'Cargar ejemplo',
      document: 'Manifiesto (YAML o JSON, varios documentos)',
      dryRun: 'Simulación',
      apply: 'Aplicar',
      validated: 'Validación finalizada.',
      applied: 'Manifiesto aplicado.',
      results: 'Resultados',
      dryRunResults: 'Resultados de la simulación',
      kind: 'Tipo',
      name: 'Nombre',
      result: 'Resultado',
      message: 'Mensaje',
      confirmTitle: 'Aplicar manifiesto',
      confirmMessage: '¿Aplicar todos los documentos de este manifiesto al inquilino actual?',
      exportHelp: 'Exporta la configuración de este inquilino. Los valores de los secretos nunca se exportan.',
      export: 'Exportar',
      download: 'Descargar',
      counts: '{{created}} creados, {{updated}} actualizados, {{unchanged}} sin cambios, {{failed}} con error'
    },
    requests: {
      grafana: 'Panel HTTP en Grafana',
      title: 'Historial de solicitudes',
      subtitle: 'Tráfico de la API capturado. Examina cualquier solicitud y gestiona la retención.',
      kpis: { total: 'Solicitudes retenidas', success: 'Correctas', failure: 'Con error', avgDuration: 'Duración media' },
      columns: { time: 'Hora', method: 'Método', path: 'Ruta', status: 'Estado', duration: 'Duración', principal: 'Entidad' },
      bulkDeleteTitle: 'Eliminar historial de solicitudes',
      bulkDeleteMessage: '¿Eliminar las {{count}} solicitudes que coinciden con los filtros actuales?',
      bulkDeleteAll: 'Eliminar todas las coincidentes',
      deleteOneTitle: 'Eliminar solicitud',
      deleteOneMessage: '¿Eliminar la solicitud {{id}}?',
      deleted: 'Eliminada.',
      emptyTitle: 'No hay historial de solicitudes',
      emptyBodyNoTraffic: 'Aún no se ha retenido tráfico de la API.',
      emptyBodyNoMatch: 'Ninguna solicitud coincide con los filtros actuales.'
    },
    explorer: {
      title: 'Explorador de API',
      subtitle: 'Ejecuta llamadas reales contra este servidor a partir de su documento OpenAPI.',
      operations: 'Operaciones',
      selectOperation: 'Selecciona una operación para crear una solicitud.',
      selectOperationOption: 'Elige una operación...',
      pathParams: 'Parámetros de ruta',
      queryParams: 'Parámetros de consulta',
      headers: 'Encabezados',
      addHeader: 'Añadir encabezado',
      headerName: 'Nombre del encabezado',
      headerValue: 'Valor del encabezado {{name}}',
      removeHeader: 'Quitar el encabezado {{name}}',
      body: 'Cuerpo de la solicitud',
      resolvedUrl: 'URL resuelta',
      copyUrl: 'Copiar URL',
      execute: 'Ejecutar',
      executing: 'Ejecutando...',
      stop: 'Detener',
      streaming: 'Transmitiendo',
      response: 'Respuesta',
      responseHeaders: 'Encabezados de la respuesta',
      responseBody: 'Cuerpo de la respuesta',
      snippets: 'Fragmentos de código',
      history: 'Solicitudes recientes',
      historyEmpty: 'No hay solicitudes recientes.',
      loadHistory: 'Cargar',
      deleteHistory: 'Eliminar',
      clearHistory: 'Borrar historial',
      required: 'obligatorio',
      confirmTitle: 'Ejecutar operación destructiva',
      confirmMessage: 'Esta solicitud {{method}} puede modificar o eliminar datos. ¿Continuar?',
      noSpecTitle: 'Documento OpenAPI no disponible',
      noSpecBody: 'Este servidor no devolvió un documento /openapi.json utilizable, así que el explorador no puede listar las operaciones.'
    },
    settings: {
      errors: { allowed: 'Elige uno de estos valores: {{values}}.', boolean: 'Elige verdadero o falso.', max: 'Escribe {{max}} o menos.', min: 'Escribe {{min}} o más.', range: 'Escribe un valor entre {{min}} y {{max}}.', integer: 'Escribe un número entero.', number: 'Escribe un número.' },
      notSaved: 'No se guardó nada. Corrige los ajustes marcados y vuelve a guardar.',
      title: 'Ajustes',
      subtitle: 'Ajustes del servidor procedentes del archivo de configuración y ajustes del clúster almacenados en la base de datos.',
      readOnly: 'Estás viendo los ajustes en modo de solo lectura. Solo los administradores del sistema pueden cambiarlos.',
      restartBanner: 'Algunos cambios guardados se aplican tras un reinicio.',
      restarting: 'El servidor se está reiniciando. Esta página se vuelve a conectar automáticamente.',
      restarted: 'El servidor vuelve a estar en línea.',
      restartTimeout: 'El servidor no volvió en tres minutos. Comprueba el estado del pod.',
      restart: 'Reiniciar servidor',
      restartConfirmTitle: 'Reiniciar servidor',
      restartConfirmMessage: '¿Reiniciar ahora este nodo del plano de control? Las solicitudes en curso se drenan y la consola se vuelve a conectar.',
      savedLive: 'Ajustes guardados y aplicados.',
      savedRestart: 'Ajustes guardados. Reinicia el servidor para aplicar todos los cambios.',
      live: 'En vivo',
      restartRequired: 'Requiere reinicio',
      secretSet: 'Definido (introduce un valor nuevo para sustituirlo)',
      secretNotSet: 'Sin definir',
      invalidNumber: 'Introduce un número.',
      range: 'Intervalo permitido: de {{min}} a {{max}}',
      testDatabase: 'Probar la conexión a la base de datos',
      testing: 'Probando...',
      dbOk: 'Conexión correcta',
      dbFailed: 'Error de conexión',
      unavailableTitle: 'Ajustes no disponibles',
      unavailableBody: 'Este servidor no devolvió sus ajustes.',
      sources: { File: 'Archivo de configuración', Environment: 'Entorno', ConfigMap: 'ConfigMap', Database: 'Clúster' },
      lockedBy: {
        Environment: 'Definido por una variable de entorno. El valor del entorno prevalece.',
        ConfigMap: 'Gestionado por un ConfigMap de Kubernetes. Cámbialo en tus manifiestos.',
        other: 'Este ajuste no se puede editar aquí.'
      },
      groups: { Codex: 'Codex', Archive: 'Archivo', General: 'General', Rest: 'REST', Mcp: 'MCP', Database: 'Base de datos', Logging: 'Registro', Auth: 'Autenticación', Security: 'Seguridad', RequestHistory: 'Historial de solicitudes', Telemetry: 'Telemetría', Cluster: 'Clúster', Scheduling: 'Planificación', Runs: 'Ejecuciones', Audit: 'Auditoría', Runtime: 'Tiempo de ejecución', Observability: 'Observabilidad' },
      fields: {
        Observability: {
          GrafanaUrl: 'URL de Grafana',
          PrometheusUrl: 'URL de Prometheus',
          LokiUrl: 'URL de Loki',
          TempoUrl: 'URL de Tempo',
          GrafanaInternalUrl: 'URL interna de Grafana',
          PrometheusInternalUrl: 'URL interna de Prometheus',
          LokiInternalUrl: 'URL interna de Loki',
          TempoInternalUrl: 'URL interna de Tempo'
        },
        Rest: {
          ExternalBaseUrl: 'URL externa de REST',
          PublicBaseUrl: 'URL interna de REST para las ejecuciones',
          Ssl: 'TLS de REST',
          Port: 'Puerto de REST',
          Hostname: 'Nombre de host de escucha de REST'
        },
        Mcp: {
          InternalPort: 'Puerto MCP interno',
          SessionIdleTimeoutSeconds: 'Tiempo de inactividad de las sesiones MCP (segundos)',
          MaxToolWaitSeconds: 'Espera máxima de herramientas MCP (segundos)',
          ExternalUrl: 'URL externa de MCP',
          PublicUrl: 'URL interna de MCP para las ejecuciones',
          Path: 'Ruta de MCP',
          Port: 'Puerto de MCP',
          Hostname: 'Nombre de host de escucha de MCP',
          Enable: 'Servidor MCP activado'
        },
        Database: {
          MinPoolSize: 'Conexiones mínimas del pool',
          ConnectionTimeoutSeconds: 'Espera de conexión (segundos)',
          CommandTimeoutSeconds: 'Tiempo límite de los comandos (segundos)',
          ConnectionIdleLifetimeSeconds: 'Vida de las conexiones inactivas (segundos)',
          MaxPoolSize: 'Tamaño del grupo de conexiones',
          Schema: 'Esquema de la base de datos',
          Password: 'Contraseña de la base de datos',
          Username: 'Usuario de la base de datos',
          DatabaseName: 'Nombre de la base de datos',
          Port: 'Puerto de la base de datos',
          Host: 'Host de la base de datos',
          Filename: 'Archivo de Sqlite',
          Type: 'Proveedor de base de datos'
        },
        Logging: {
          MinimumSeverity: 'Gravedad mínima de registro',
          LogFilename: 'Nombre del archivo de registro',
          LogDirectory: 'Directorio de registros',
          FileLogging: 'Registrar en un archivo',
          ConsoleLogging: 'Registrar en la consola'
        },
        Auth: {
          RateLimitPerMinute: 'Intentos de inicio de sesión por minuto',
          PasswordHashIterations: 'Iteraciones del hash de contraseñas',
          SignedRequestSkewSeconds: 'Desfase de reloj permitido en solicitudes firmadas (segundos)',
          AdminApiKey: 'Clave de API de administrador',
          TokenLifetimeMinutes: 'Duración de la sesión (minutos)',
          SigningKey: 'Clave de firma de tokens',
          Issuer: 'Emisor de tokens'
        },
        Security: {
          NodeSecretKey: 'Clave secreta de los nodos de trabajo',
          NodeAccessKey: 'Clave de acceso de los nodos de trabajo',
          DefaultSecretKey: 'Clave secreta predeterminada',
          DefaultAccessKey: 'Clave de acceso predeterminada',
          AdminPassword: 'Contraseña del administrador inicial',
          AdminEmail: 'Correo del administrador inicial',
          MasterKey: 'Clave maestra de cifrado de secretos'
        },
        RequestHistory: {
          CaptureNodeProtocol: 'Capturar solicitudes correctas del protocolo de workers',
          MaxResponseBodyBytes: 'Cuerpo de respuesta máximo registrado (bytes)',
          MaxRequestBodyBytes: 'Cuerpo de solicitud máximo registrado (bytes)',
          RetentionDays: 'Retención del historial de solicitudes (días)',
          Enabled: 'Registrar el historial de solicitudes'
        },
        Telemetry: {
          OtlpEndpoint: 'Endpoint de OTLP',
          OtlpEnable: 'Exportación OTLP activada',
          PrometheusPort: 'Puerto de Prometheus',
          PrometheusEnable: 'Endpoint de Prometheus activado',
          ServiceName: 'Nombre del servicio de telemetría',
          Enabled: 'Telemetría activada'
        },
        Archive: {
          Directory: 'Directorio de archivo'
        },
        Cluster: {
          Backplane: 'Backplane de eventos',
          BackplanePollMs: 'Intervalo de sondeo del backplane (ms)',
          ExpectedReplicas: 'Réplicas esperadas del plano de control'
        },
        Scheduling: {
          EventPollMs: 'Intervalo de sondeo de eventos (ms)',
          InvocationWaitPollMs: 'Relectura de respaldo al esperar invocaciones (ms)',
          NodeHeartbeatTimeoutMs: 'Tiempo límite de latido de los nodos (ms)',
          LeaseWaitMs: 'Espera de sondeo largo de concesiones (ms)',
          LeaseDurationMs: 'Duración de la concesión de ejecuciones (ms)',
          PauseGraceMs: 'Margen tras una pausa del host (ms)'
        },
        Runs: {
          EventRetentionDays: 'Retención de eventos de ejecución (días)',
          RetentionDays: 'Retención de ejecuciones (días)',
          MaxDelegationDepth: 'Profundidad máxima de delegación',
          DelegationChildQueueDepth: 'Máximo de ejecuciones hijas en cola con padre en espera',
          DelegationRetryAfterSeconds: 'Reintento por capacidad de delegación agotada (segundos)',
          DefaultTimeoutSeconds: 'Tiempo límite predeterminado de ejecución (segundos)'
        },
        Codex: {
          RefreshBeforeExpirySeconds: 'Renovar sesiones de Codex antes de caducar (segundos)',
          RefreshCheckIntervalSeconds: 'Intervalo de la comprobación en segundo plano (segundos)',
          RefreshTimeoutSeconds: 'Tiempo máximo de renovación (segundos)',
          TokenEndpoint: 'Endpoint de tokens OAuth',
          ClientId: 'ID de cliente OAuth'
        },
        Runtime: {
          FailBlockedAfterSeconds: 'Hacer fallar ejecuciones bloqueadas tras (segundos)',
          MaxRunSeconds: 'Duración máxima de una ejecución (segundos)',
          RepetitionGuard: 'Protección contra repeticiones por defecto',
          MaxAssistantChars: 'Máximo de caracteres del asistente por defecto',
          NoProgressSeconds: 'Límite sin avance por defecto (segundos)',
          ConversationAffinityWaitMs: 'Espera de afinidad de conversaciones (ms)',
          ConversationTranscriptTurns: 'Turnos en la transcripción de reconstrucción',
          ConversationTranscriptChars: 'Caracteres por mensaje en la transcripción de reconstrucción'
        },
        Audit: {
          RetentionDays: 'Retención de auditoría (días)'
        }
      }
    },
    analytics: {
      grafana: 'Panel de ejecuciones en Grafana',
      deletedAgent: 'Agente eliminado ({{id}})',
      deletedDeployment: 'Despliegue eliminado ({{id}})',
      title: 'Analítica',
      subtitle: 'Rapidez, coste y fiabilidad de tus ejecuciones a lo largo del tiempo.',
      loading: 'Cargando analítica...',
      filters: { ttft: 'Excluir la espera por delegación del TTFT', range: 'Intervalo', from: 'Desde', to: 'Hasta', agentId: 'Agente', harnessType: 'Harness', deploymentId: 'Despliegue', model: 'Modelo', groupBy: 'Agrupar por' },
      allAgents: 'Todos los agentes',
      allHarnesses: 'Todos los harnesses',
      allDeployments: 'Todos los despliegues',
      allModels: 'Todos los modelos',
      unknownModel: 'Modelo desconocido',
      groupBy: { none: 'Sin agrupar', agent: 'Agente', harness: 'Harness', model: 'Modelo', harnessModel: 'Harness y modelo' },
      export: { window: 'Intervalo de tiempo: de {{from}} a {{to}}' },
      usage: { title: 'Uso por harness y modelo', help: 'Tokens y coste a lo largo del tiempo para cada combinación de harness y modelo del intervalo, más una tabla de desglose.' },
      breakdown: {
        title: 'Desglose de harness por modelo',
        columns: { harness: 'Harness', model: 'Modelo', runs: 'Ejecuciones', inputTokens: 'Tokens de entrada', outputTokens: 'Tokens de salida', cachedTokens: 'Tokens en caché', reasoningTokens: 'Tokens de razonamiento', costUsd: 'Coste', timeToFirstTokenMsAvg: 'TTFT medio' }
      },
      rangeError: {
        incomplete: 'Elige una hora de inicio y una de fin para el intervalo personalizado.',
        reversed: 'El inicio del intervalo personalizado debe ser anterior a su fin.'
      },
      truncated: 'Este intervalo contiene más ejecuciones de las que el servidor agrega en una sola solicitud, así que las cifras solo cubren una parte. Acota el intervalo o añade filtros para obtener cifras exactas.',
      unavailableTitle: 'La analítica aún no está disponible en este servidor',
      unavailableBody: 'Este servidor no expone el endpoint de analítica de ejecuciones. Actualiza el servidor para ver gráficos aquí.',
      emptyTitle: 'No hay ejecuciones en este intervalo',
      emptyBody: 'Nada coincide con el intervalo y los filtros. Amplía el intervalo, quita un filtro o invoca un agente.',
      noDataInChart: 'No hay datos para este gráfico en el intervalo seleccionado.',
      cards: {
        delegationWait: 'Espera media por delegación',
        ttftExcludingDelegation: 'TTFT medio sin delegación',
        runs: 'Ejecuciones',
        runsNote: '{{succeeded}} correctas, {{failed}} fallidas',
        successRate: 'Tasa de éxito',
        ttft: 'Tiempo medio hasta el primer token',
        execution: 'Tiempo medio de ejecución',
        queue: 'Tiempo medio en cola',
        tokens: 'Tokens',
        tokensNote: '{{input}} de entrada, {{output}} de salida',
        throughput: 'Velocidad media de salida',
        cost: 'Coste',
        toolCalls: 'Llamadas a herramientas',
        p95: 'p95 {{value}}'
      },
      charts: {
        outcomes: { title: 'Resultados de las ejecuciones', help: 'Ejecuciones por intervalo según cómo terminaron.' },
        ttft: { helpExcluding: 'Del arranque del harness a la primera salida del modelo, sin el tiempo de espera a las ejecuciones delegadas.', title: 'Tiempo hasta el primer token', help: 'Desde el inicio del harness hasta la primera salida del modelo. Incluye el arranque de la CLI.' },
        duration: { title: 'Tiempo de transmisión y de ejecución', help: 'La transmisión va de la primera a la última salida del modelo; la ejecución, del inicio del proceso a su salida.' },
        queue: { title: 'Tiempo en cola', help: 'Tiempo desde que entra en cola hasta que un nodo de trabajo obtiene la concesión.' },
        tokens: { title: 'Tokens', help: 'Tokens de entrada, salida, en caché y de razonamiento por intervalo.' },
        throughput: { title: 'Tokens de salida por segundo', help: 'Tokens de salida divididos entre el tiempo de transmisión, promediados por intervalo.' },
        cost: { title: 'Coste', help: 'Coste notificado en dólares estadounidenses por intervalo.' },
        toolCalls: { title: 'Llamadas a herramientas', help: 'Eventos de llamada a herramientas por intervalo.' },
        usageTokens: { title: 'Tokens por harness y modelo', help: 'Tokens de entrada más salida por intervalo, apilados por harness y modelo.' },
        usageCost: { title: 'Coste por harness y modelo', help: 'Coste notificado por intervalo, apilado por harness y modelo.' }
      },
      groupedTitle: '{{chart}}: {{metric}}',
      metrics: {
        delegationWaitMsAvg: 'Espera por delegación (media)',
        timeToFirstTokenExcludingDelegationMsP95: 'Sin delegación (p95)',
        timeToFirstTokenExcludingDelegationMsP50: 'Sin delegación (p50)',
        timeToFirstTokenExcludingDelegationMsAvg: 'Sin delegación (media)',
        runs: 'Ejecuciones',
        succeeded: 'Correctas',
        failed: 'Fallidas',
        cancelled: 'Canceladas',
        timedOut: 'Tiempo agotado',
        inputTokens: 'Entrada',
        outputTokens: 'Salida',
        cachedTokens: 'En caché',
        reasoningTokens: 'Razonamiento',
        totalTokens: 'Tokens de entrada más salida',
        costUsd: 'Coste',
        toolCalls: 'Llamadas a herramientas',
        timeToFirstTokenMsAvg: 'Media',
        timeToFirstTokenMsP50: 'Mediana (p50)',
        timeToFirstTokenMsP95: 'p95',
        streamingMsAvg: 'Transmisión (media)',
        executionMsAvg: 'Ejecución (media)',
        executionMsP95: 'Ejecución (p95)',
        queueMsAvg: 'Tiempo medio en cola',
        outputTokensPerSecondAvg: 'Media de tokens por segundo'
      },
      other: 'Otros',
      hiddenGroups_one: 'No se muestra {{count}} grupo con menos actividad.',
      hiddenGroups_other: 'No se muestran {{count}} grupos con menos actividad.',
      hiddenGroups_many: 'No se muestran {{count}} grupos con menos actividad.',
      legend: 'Series de {{chart}}',
      dataTable: 'Tabla de datos',
      bucketStart: 'Inicio del intervalo'
    },
    serverInfo: {
      serverInUse: 'Servidor en uso',
      title: 'Información del servidor',
      subtitle: 'Endpoints, versiones y la identidad con la que has iniciado sesión.',
      endpoints: 'Endpoints',
      rest: 'API REST',
      mcp: 'MCP',
      a2a: 'A2A',
      openapi: 'OpenAPI',
      server: 'Servidor',
      version: 'Versión del servidor',
      dashboardVersion: 'Versión del panel',
      node: 'Nodo de control',
      database: 'Base de datos',
      health: 'Estado',
      replicas: 'Réplicas esperadas',
      routes: 'Operaciones registradas',
      serverTime: 'Hora del servidor',
      principal: 'Sesión iniciada como',
      principalName: 'Entidad',
      principalType: 'Tipo de entidad',
      role: 'Rol',
      tenant: 'Inquilino',
      expires: 'La sesión caduca',
      features: 'Marcas de funcionalidad'
    },
    runGuard: {
      titles: {
        RepetitionDetected: 'Detenida: el modelo se estaba repitiendo',
        NoProgress: 'Detenida: la ejecución dejó de avanzar',
        OutputLimitExceeded: 'Detenida: la respuesta alcanzó su límite de tamaño'
      },
      bodies: {
        RepetitionDetected: 'La protección contra repeticiones vio el mismo texto corto escrito una y otra vez (o solo espacios y puntuación), así que Garrison detuvo la ejecución en lugar de dejarla correr hasta su plazo.',
        NoProgress: 'No llegó texto, razonamiento ni actividad de herramientas durante más tiempo que el límite sin avance, así que Garrison detuvo la ejecución.',
        OutputLimitExceeded: 'La respuesta superó el número máximo de caracteres del asistente permitido por ejecución, así que Garrison detuvo la ejecución.'
      },
      detected: 'Qué se detectó: {{reason}}',
      partialKept: 'La salida escrita antes de detenerse ({{chars}} caracteres) se conserva como resultado de la ejecución.',
      noPartial: 'La ejecución no escribió ninguna salida antes de detenerse.',
      tune: 'Para cambiar cuándo ocurre esto, edita el despliegue {{deployment}}: su paso Ubicación y límites tiene Protección contra repeticiones, Máximo de caracteres del asistente y Límite sin avance. Si los dejas vacíos, siguen los valores del clúster en Ajustes (Tiempo de ejecución).',
      tuneAny: 'Para cambiar cuándo ocurre esto, edita el despliegue: su paso Ubicación y límites tiene Protección contra repeticiones, Máximo de caracteres del asistente y Límite sin avance. Si los dejas vacíos, siguen los valores del clúster en Ajustes (Tiempo de ejecución).',
      openDeployments: 'Abrir despliegues',
      openSettings: 'Abrir ajustes'
    },
    conversationDetail: {
      title: 'Conversación',
      notFoundTitle: 'No se encontró la conversación',
      notFoundBody: 'Puede que se haya eliminado o que pertenezca a otro inquilino. Sus turnos siguen en la página Ejecuciones.',
      deployment: 'Despliegue',
      activeRun: 'Turno sin terminar',
      turns: 'Turnos',
      turnsCount: 'Turnos ({{count}})',
      noTurns: 'Esta conversación aún no tiene turnos.',
      pending: 'Esperando el resultado',
      columns: {
        turn: 'Turno',
        run: 'Ejecución',
        status: 'Estado',
        outcome: 'Resultado',
        session: 'Sesión',
        input: 'Entrada',
        result: 'Respuesta',
        node: 'Nodo',
        created: 'Creado'
      },
      session: {
        first: 'Sesión nueva',
        resumed: 'Reanudada',
        fallback: 'Sesión desde cero',
        pending: 'Aún sin asignar'
      },
      continueTitle: 'Continuar la conversación',
      message: 'Siguiente mensaje',
      messagePlaceholder: 'Haz una pregunta de seguimiento o da la siguiente instrucción...',
      busyNotice: 'El turno anterior sigue trabajando. Podrás enviar el siguiente mensaje cuando termine.',
      send: 'Enviar turno',
      turnStarted: 'Turno {{turn}} iniciado.',
      openInvoke: 'Continuar en Invocar',
      confirmDelete: '¿Eliminar la conversación «{{title}}»? Sus turnos se quedan en la página Ejecuciones como ejecuciones normales, pero ningún turno nuevo podrá continuarla.'
    }
  },
  wizard: {
    title: 'Configurar Garrison',
    stepOf: 'Paso {{step}} de {{total}}',
    steps: { welcome: 'Bienvenida', secret: 'Credencial', manifest: 'Agente de ejemplo', invoke: 'Ejecución de prueba' },
    welcomeBody: 'Este inquilino aún no tiene agentes. En unos pocos pasos podrás:',
    welcomeItem1: 'Guardar una credencial de harness, como una clave de API de Anthropic o de OpenAI (opcional).',
    welcomeItem2: 'Aplicar un agente de ejemplo que usa el harness simulado integrado, de modo que funciona sin credenciales.',
    welcomeItem3: 'Ejecutarlo y ver la transcripción.',
    start: 'Empezar',
    skip: 'Omitir la configuración',
    skipStep: 'Omitir este paso',
    secretBody: 'Añade una credencial que necesitarán tus agentes reales. Puedes omitir este paso y añadir secretos más tarde.',
    saveSecret: 'Guardar y continuar',
    secretSaved: 'Secreto guardado.',
    manifestBody: 'Este manifiesto crea un agente de eco y un despliegue que usa el harness simulado.',
    invokeBody: 'Envía un mensaje al agente de eco. Se te llevará a la ejecución mientras se ejecuta.',
    invoke: 'Ejecutarlo',
    noAgent: 'No se encontró el agente de ejemplo. Aplica primero el manifiesto.'
  },
  tour: {
    title: 'Visita guiada',
    skip: 'Omitir la visita',
    done: 'Listo',
    steps: {
      sidebar: { title: 'Navegación', body: 'Las páginas se agrupan en secciones. Cada sección tiene pestañas en la parte superior de la página, y cada pestaña tiene su propio enlace.' },
      topbar: { title: 'Contexto', body: 'El servidor, el inquilino, tu identidad, el estado y la conexión en vivo siempre están visibles aquí.' },
      kpis: { title: 'De un vistazo', body: 'Cada tarjeta resume un recurso. Haz clic en una tarjeta para abrir la lista filtrada.' },
      invoke: { title: 'Invocar', body: 'Prueba cualquier agente de forma interactiva y observa cómo se transmite su transcripción.' },
      configure: { title: 'Configuración', body: 'Las conexiones, las plantillas de prompt, los servidores MCP y los secretos controlan exactamente qué se ejecuta. Los agentes y los despliegues tienen su propia sección.' },
      observe: { title: 'Supervisión', body: 'El historial de solicitudes, la auditoría y el Explorador de API te ayudan a verificar y depurar.' }
    }
  },
  tips,
  explainers
};


// Executor capability negotiation (P11.18).
Object.assign(es.resources.deployments.fields, {"capIsolation": "Aislamiento mínimo", "capColdStartClass": "Clase de inicio", "capEgressControl": "Exigir control de salida", "capFilesystemSnapshot": "Exigir instantáneas del sistema de archivos", "capSessionContinuation": "Exigir continuidad de sesión", "capCrossNodeRestore": "Exigir restauración en otro nodo"});
Object.assign(es.tips.resources.deployments, {"capIsolation": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.", "capColdStartClass": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.", "capEgressControl": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.", "capFilesystemSnapshot": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.", "capSessionContinuation": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.", "capCrossNodeRestore": "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola."});
es.resources.deployments.hints.capabilities = "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.";
es.resources.nodes.columns.executorCapabilities = "Capacidades de ejecución";
es.tips.resources.nodes.executorCapabilities = "Las ejecuciones esperan un trabajador con estas capacidades. Seleccione KubernetesJob para aislar en contenedores. Las capacidades no disponibles mantienen las ejecuciones en cola.";
es.enums.executorIsolation = {"Process": "Proceso", "Container": "Contenedor", "SandboxedRuntime": "Entorno aislado"};
es.enums.executorColdStart = {"Immediate": "Inmediato", "Cold": "Frío", "Warm": "Preparado"};
// Artifact collection and browsing (P12.8).
es.nav.items.artifacts = { label: "Archivos", tip: "Archivos recopilados de ejecuciones." };
es.resources.artifacts = { ...es.resources.artifactStores, title: "Archivos", subtitle: "Archivos recopilados de ejecuciones.", view: "Archivos", deleteTitle: "Archivos", emptyTitle: "Archivos", emptyBody: "Configure un almacén y patrones explícitos en el despliegue para recopilar archivos.", columns: {"name": "Nombre", "runId": "Ejecución", "artifactStoreId": "Almacén", "mediaType": "Tipo de contenido", "sizeBytes": "Tamaño en bytes", "sha256": "Huella SHA-256", "createdUtc": "Creado", "id": "ID", "leaseEpoch": "Época de concesión", "repairAttempt": "Intento de reparación"}, fields: {"name": "Nombre", "runId": "Ejecución", "artifactStoreId": "Almacén", "mediaType": "Tipo de contenido", "sizeBytes": "Tamaño en bytes", "sha256": "Huella SHA-256", "createdUtc": "Creado", "id": "ID", "leaseEpoch": "Época de concesión", "repairAttempt": "Intento de reparación"}, actions: { download: "Descargar" } };
es.tips.resources.artifacts = { ...{"name": "Archivos recopilados de ejecuciones. Nombre", "runId": "Archivos recopilados de ejecuciones. Ejecución", "artifactStoreId": "Archivos recopilados de ejecuciones. Almacén", "mediaType": "Archivos recopilados de ejecuciones. Tipo de contenido", "sizeBytes": "Archivos recopilados de ejecuciones. Bytes", "sha256": "Archivos recopilados de ejecuciones. SHA-256", "createdUtc": "Archivos recopilados de ejecuciones. Creado", "id": "Archivos recopilados de ejecuciones. ID", "leaseEpoch": "Archivos recopilados de ejecuciones. Época de concesión", "repairAttempt": "Archivos recopilados de ejecuciones. Intento de reparación"}, actions: { download: "Descargue este archivo mediante un enlace temporal." }, filters: { runId: "Ejecución", storeId: "Almacén" } };
Object.assign(es.resources.artifactStores.fields, {"pathPrefix": "Prefijo de ruta", "bucket": "Contenedor S3", "endpoint": "Endpoint", "region": "Región", "secretId": "Credencial", "forcePathStyle": "Solicitudes por ruta"});
Object.assign(es.tips.resources.artifactStores, {"pathPrefix": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor.", "bucket": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor.", "endpoint": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor.", "region": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor.", "secretId": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor.", "forcePathStyle": "Endpoint S3 opcional; vacío utiliza AWS. Guarde las credenciales en un secreto GenericEnv como JSON con accessKey, secretKey y sessionToken opcional. Sin credencial utiliza las credenciales del servidor."});
es.resources.deployments.fields.artifactGlobs = "Patrones de recopilación";
es.tips.resources.deployments.artifactGlobs = "Recopile solo archivos relativos coincidentes, por ejemplo reports/**/*.json. Vacío desactiva la recopilación.";
es.resources.deployments.hints.artifactGlobs = "Recopile solo archivos relativos coincidentes, por ejemplo reports/**/*.json. Vacío desactiva la recopilación.";
Object.assign(es.common.eventCodes, { ArtifactCollectionWarning: "Advertencia de recopilación", ArtifactsCollected: "Archivos recopilados" });
es.tips.nav.tabs.artifacts = es.nav.items.artifacts.tip + " " + es.tips.resources.artifacts.actions.download;
Object.assign(es.components.mcpTest, {"worker": "Nodo trabajador", "chooseWorker": "Seleccione un trabajador listo. El comando configurado enumera herramientas allí; no se invocan herramientas.", "runTest": "Ejecutar prueba"});
export default es;

es.views.settings.groups.Leases = "Arrendamientos de coordinación";
es.views.settings.fields.Leases = {"Provider": "Proveedor", "ClutchEndpoint": "Endpoint de Clutch", "ClutchAccessKey": "Clave de acceso de Clutch", "KeyPrefix": "Prefijo de claves", "RequestTimeoutMs": "Tiempo de espera (ms)", "SweepIntervalMs": "Intervalo de revisión (ms)", "MaxLeaseMs": "Duración máxima (ms)", "MaxHoldMs": "Retención máxima (ms)"};

es.enums.harnessType.ProviderApi = "API del proveedor";
es.enums.outputParser.ProviderApiJsonl = "JSONL de API del proveedor";
es.enums.harnessType.OpenCode = "opencode";
es.enums.harnessType.Pi = "pi";
es.enums.outputParser.OpenCodeJsonl = "opencode JSONL";
es.enums.outputParser.PiJsonl = "pi JSONL";
es.enums.mcpConfigFormat.OpenCodeJson = "opencode JSON";
es.enums.mcpConfigFormat.PiJson = "pi JSON";

// Pipelines (P12.9): definiciones (Agentes > Canalizaciones), ejecuciones de canalización (Ejecuciones > Ejecuciones de canalización)
// y revisiones de etapa (Aprobaciones > Revisiones de etapa).
es.nav.hubs.approvals.tip = 'Llamadas a herramientas y etapas de canalización que esperan a una persona, y todas las decisiones';
Object.assign(es.nav, { approvalsPending_one: '{{count}} elemento espera a una persona', approvalsPending_other: '{{count}} elementos esperan a una persona', approvalsPending_many: '{{count}} elementos esperan a una persona' });
Object.assign(es.nav.items, {
  pipelines: { label: 'Canalizaciones', tip: 'Etapas ordenadas de agentes con puntos de revisión opcionales' },
  pipelineRuns: { label: 'Ejecuciones de canalización', tip: 'Ejecuciones de canalizaciones, etapa por etapa' },
  pipelineReviews: { label: 'Revisiones de etapa', tip: 'Etapas de canalización que esperan la revisión de una persona' }
});
Object.assign(es.errorCodes, {
  RevisionLimitReached: 'Esta etapa ya agotó todas sus correcciones, así que ya no se pueden pedir cambios. Apruébala o recházala.',
  ReviewNotPending: 'Esta revisión ya se decidió, por otra persona o por su tiempo de espera, así que no se puede volver a decidir.',
  PipelineInUse: 'Esta canalización tiene ejecuciones sin terminar. Espera a que terminen, o cancélalas, y luego elimina la canalización.',
  PipelineRunActive: 'Solo se pueden eliminar ejecuciones de canalización terminadas. Cancela primero esta ejecución de canalización.',
  PipelineRunFinished: 'Esta ejecución de canalización ya terminó, así que no se puede cancelar.',
  PipelineRunNotRetryable: 'Solo se pueden reintentar ejecuciones de canalización fallidas, con tiempo agotado o canceladas.',
  PipelineRunChanged: 'Esta ejecución de canalización cambió mientras se procesaba la solicitud. Vuelve a cargarla e inténtalo de nuevo.',
  PipelineInactive: 'Esta canalización está inactiva. Actívala antes de iniciarla.',
  PipelineEmpty: 'Una canalización necesita al menos una etapa.',
  PipelineStageRun: 'Esta ejecución es una etapa de una ejecución de canalización, así que no se puede reintentar por separado. Reintenta la ejecución de canalización.',
  ReferencedByPipeline: 'Una etapa de canalización usa este agente. Quita el agente de todas las canalizaciones antes de eliminarlo.'
});
es.enums.pipelineRunStatus = { Running: 'En ejecución', AwaitingReview: 'Pendiente de revisión', Cancelling: 'Cancelando', Succeeded: 'Correcta', Failed: 'Fallida', Cancelled: 'Cancelada', TimedOut: 'Tiempo agotado' };
es.enums.pipelineRunOutcome = { None: 'Ninguno', Succeeded: 'Correcto', StageFailed: 'Etapa fallida', StageStartFailed: 'La etapa no pudo iniciarse', ReviewRejected: 'Revisión rechazada', ReviewExpired: 'Revisión caducada', Cancelled: 'Cancelado', TimedOut: 'Tiempo agotado', InternalError: 'Error interno' };
es.enums.pipelineStageStatus = { Pending: 'Pendiente', Running: 'En ejecución', AwaitingReview: 'Pendiente de revisión', Succeeded: 'Correcta', Failed: 'Fallida', Cancelled: 'Cancelada' };
es.enums.pipelineReviewStatus = { Pending: 'Pendiente', Approved: 'Aprobada', ChangesRequested: 'Cambios pedidos', Rejected: 'Rechazada', Expired: 'Caducada', Cancelled: 'Cancelada' };
es.enums.pipelineReviewDecision = { Approve: 'Aprobar', RequestChanges: 'Pedir cambios', Reject: 'Rechazar' };
es.enums.pipelineReviewSource = { User: 'Persona', Timeout: 'Tiempo de espera agotado', Cancelled: 'Ejecución de canalización detenida' };
Object.assign(es.enums.resourceType, { Pipeline: 'Canalización', PipelineRun: 'Ejecución de canalización' });
Object.assign(es.enums.auditEventType, { PipelineReviewDecided: 'Revisión de etapa decidida', PipelineRunCancelled: 'Ejecución de canalización cancelada' });
es.resources.deployments.promptRoles.PipelineStage = 'Etapa de canalización (traspaso)';
Object.assign(es.resources.runs.columns, { pipelineRunId: 'Ejecución de canalización' });
es.resources.runs.pipelineStage = 'etapa {{position}}, pasada {{execution}}';
es.resources.pipelines = {
  ...rp('Canalizaciones', 'Etapas ordenadas de agentes: cada etapa ejecuta un agente y pasa su salida a la siguiente, con puntos de revisión opcionales.', 'Añadir canalización', 'Crear canalización', 'Editar canalización', 'Detalles de la canalización', 'Eliminar canalización', 'Aún no hay canalizaciones', 'Crea una canalización para encadenar agentes: cada etapa recibe la salida de la etapa anterior.'),
  columns: { name: 'Nombre', stages: 'Etapas', reviewGates: 'Puntos de revisión', maxDurationSeconds: 'Límite de tiempo', version: 'Versión', active: 'Activa', description: 'Descripción', id: 'ID', lastUpdateUtc: 'Actualizada', createdUtc: 'Creada' },
  fields: {
    name: 'Nombre',
    description: 'Descripción',
    maxDurationSeconds: 'Límite de tiempo (segundos)',
    active: 'Activa',
    stages: 'Etapas',
    stageName: 'Nombre de la etapa',
    agentId: 'Agente',
    deploymentId: 'Despliegue',
    handoffTemplateId: 'Plantilla de traspaso',
    handoffTemplateVersion: 'Versión fijada de la plantilla',
    outputCharLimit: 'Límite de caracteres del traspaso',
    maxAttempts: 'Intentos máximos',
    continueOnFailure: 'Continuar si falla',
    requiresReview: 'Requiere revisión',
    reviewTimeoutSeconds: 'Tiempo de espera de la revisión (segundos)',
    reviewTimeoutAction: 'Al agotarse el tiempo de revisión',
    maxRevisions: 'Correcciones máximas',
    stageDescription: 'Descripción de la etapa',
    parameters: 'Parámetros de ejecución'
  },
  hints: {
    maxDurationSeconds: 'De {{min}} a {{max}}. 0 significa sin límite. El límite cubre toda la ejecución de canalización, incluido el tiempo de espera de las revisiones.',
    stages: 'Las etapas se ejecutan en este orden. Cada etapa empieza cuando la anterior termina bien (o falla con Continuar si falla) y, si requiere revisión, después de que una persona la apruebe.',
    noDeployments: 'Este agente aún no tiene despliegues. Deja el despliegue vacío o añade uno en Despliegues.',
    handoffTemplateVersion: 'Vacío usa la versión actual de la plantilla.',
    outputCharLimit: 'De {{min}} a {{max}}. Predeterminado: {{default}}.',
    maxAttempts: 'De {{min}} a {{max}}. Predeterminado: {{default}}.',
    reviewTimeoutSeconds: 'De {{min}} a {{max}}. 0 espera indefinidamente.',
    maxRevisions: 'De {{min}} a {{max}}. Predeterminado: {{default}}.',
    parameters: 'Solo con un despliegue, y solo los parámetros que ese despliegue permite sobrescribir.'
  },
  errors: {
    dnsName: 'Usa de 1 a 64 letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.',
    range: 'Introduce un número entero de {{min}} a {{max}}.',
    noStages: 'Añade al menos una etapa.',
    tooManyStages: 'Una canalización tiene como máximo {{max}} etapas.',
    stageNameLong: 'Los nombres de etapa admiten como máximo 128 caracteres.',
    stageNameDuplicate: 'Ya hay otra etapa llamada {{name}}.',
    version: 'Introduce un número de versión igual o mayor que 1, o déjalo vacío.',
    parametersNeedDeployment: 'Los parámetros de ejecución necesitan un despliegue, porque se comprueban contra las sobrescrituras que permite ese despliegue.',
    parametersUnique: 'Cada nombre de parámetro puede aparecer una sola vez.',
    stageInvalid: 'esta etapa tiene errores.'
  },
  actions: { start: 'Iniciar', preview: 'Previsualizar prompts', runs: 'Ver ejecuciones de canalización' },
  stageHeading: 'Etapa {{position}}: {{name}}',
  stageCount: '{{count}} de un máximo de {{max}}',
  stageSummary: '{{count}} etapas: {{chain}}',
  addStage: 'Añadir etapa',
  removeStage: 'Quitar etapa',
  noStages: 'Aún no hay etapas.',
  chooseAgent: 'Elige un agente',
  anyDeployment: 'Cualquier despliegue activo (ponderado)',
  defaultHandoff: 'Vinculación del despliegue o integrada',
  parameterName: 'Parámetro',
  parameterValue: 'Valor',
  noLimit: 'Sin límite',
  versionNotice: 'Versión {{version}}. Al guardar se crea una versión nueva; las ejecuciones de canalización ya iniciadas conservan sus etapas originales.'
};
es.resources.pipelineRuns = {
  ...rp('Ejecuciones de canalización', 'Cada ejecución de una canalización. Abre una para seguir sus etapas, decidir sus revisiones, o cancelarla y reintentarla.', 'Añadir ejecución de canalización', 'Crear ejecución de canalización', 'Editar ejecución de canalización', 'Detalles de la ejecución de canalización', 'Eliminar ejecución de canalización', 'Aún no hay ejecuciones de canalización', 'Inicia una canalización desde Agentes > Canalizaciones para ver aquí sus ejecuciones.'),
  columns: { id: 'ID', pipelineName: 'Canalización', status: 'Estado', outcome: 'Resultado', progress: 'Etapa', callerName: 'Iniciada por', errorMessage: 'Error', priority: 'Prioridad', deadlineUtc: 'Fecha límite', completedUtc: 'Completada', createdUtc: 'Creada' },
  actions: { cancel: 'Cancelar', retry: 'Reintentar', stageRuns: 'Ver ejecuciones de etapa', finalRun: 'Abrir ejecución final' },
  toasts: { cancelRequested: 'Se pidió cancelar la ejecución de canalización y su etapa actual.', retried: 'La ejecución de canalización se reanuda en la etapa donde se detuvo.' },
  progressValue: '{{position}} de {{count}}',
  versionShort: '(versión {{version}})'
};
es.resources.pipelineReviews = {
  ...rp('Revisiones de etapa', 'Etapas de canalización que esperan a que una persona las apruebe, pida cambios o las rechace.', 'Añadir revisión de etapa', 'Crear revisión de etapa', 'Editar revisión de etapa', 'Detalles de la revisión de etapa', 'Eliminar revisión de etapa', 'Aún no hay revisiones de etapa', 'Las etapas que requieren revisión aparecen aquí cuando terminan.'),
  columns: { createdUtc: 'Solicitada', pipelineName: 'Canalización', stageName: 'Etapa', status: 'Estado', decision: 'Decisión', decisionSource: 'Decidida por', comment: 'Comentario', decidedBy: 'Revisor', expiresUtc: 'Caduca', pipelineRunId: 'Ejecución de canalización', runId: 'Ejecución de etapa', decidedUtc: 'Decidida', id: 'ID' },
  filters: { pipelineRunId: 'ID de la ejecución de canalización', pipelineRunIdPlaceholder: 'ID de la ejecución de canalización (plr_...)' },
  actions: { approve: 'Aprobar', requestChanges: 'Pedir cambios', reject: 'Rechazar', openStageRun: 'Abrir ejecución de etapa' },
  noTimeout: 'Espera indefinidamente'
};
es.components.pipelineReviews = {
  decideTitle: 'Revisar la etapa {{stage}} de {{pipeline}}',
  decision: 'Decisión',
  positionExecution: 'etapa {{position}}, pasada {{execution}}',
  revisionsLeft: 'Correcciones restantes',
  revisionsLeftValue: '{{left}} de {{max}}',
  noRevisionsLeft: 'Esta etapa agotó sus {{max}} correcciones. El servidor rechazará Pedir cambios; apruébala o recházala.',
  timeoutThen: 'después {{decision}}',
  commentApprove: 'Notas para la siguiente etapa',
  commentApprovePlaceholder: 'Opcional. La siguiente etapa recibe estas notas junto con la salida.',
  commentRequestChanges: 'Qué debe cambiar',
  commentRequestChangesPlaceholder: 'Obligatorio. La etapa se vuelve a ejecutar con estos comentarios.',
  commentReject: 'Motivo',
  commentRejectPlaceholder: 'Opcional. Se guarda con la decisión; la ejecución de canalización falla.',
  commentRequired: 'Describe qué debe cambiar. La etapa se vuelve a ejecutar con estos comentarios.',
  commentTooLong: 'Los comentarios admiten como máximo {{max}} caracteres.',
  submit: { Approve: 'Aprobar etapa', RequestChanges: 'Pedir cambios', Reject: 'Rechazar etapa' },
  toasts: {
    Approve: 'Se aprobó la etapa {{stage}} de {{pipeline}}.',
    RequestChanges: 'Se pidieron cambios en la etapa {{stage}} de {{pipeline}}; se vuelve a ejecutar con tus comentarios.',
    Reject: 'Se rechazó la etapa {{stage}} de {{pipeline}}; la ejecución de canalización falla.',
    notPending: 'Otra persona o su tiempo de espera ya decidió esta revisión. La lista muestra ahora el estado actual.',
    revisionLimit: 'Esta etapa ya agotó sus correcciones (máximo {{max}}), así que ya no se pueden pedir cambios. Apruébala o recházala.'
  }
};
es.components.pipelineStart = {
  title: 'Iniciar {{name}}',
  intro_one: 'La entrada va a la única etapa de la canalización.',
  intro_other: 'La entrada va a la primera de {{count}} etapas; todas las etapas la ven también como la tarea original.',
  intro_many: 'La entrada va a la primera de {{count}} etapas; todas las etapas la ven también como la tarea original.',
  input: 'Entrada',
  inputPlaceholder: '¿En qué debe trabajar la canalización?',
  shortcut: 'Pulsa Ctrl+Intro o Cmd+Intro para iniciar.',
  submit: 'Iniciar canalización',
  starting: 'Iniciando...',
  started: 'Se inició {{name}}.'
};
es.components.pipelinePreview = {
  title: 'Previsualizar los prompts de {{name}}',
  input: 'Entrada de ejemplo',
  sampleInput: 'Resume las incidencias abiertas y propón una solución para la más urgente.',
  sampleOutput: 'Salida de ejemplo de {{stage}}.',
  outputOf: 'Salida de ejemplo de la etapa {{position}} ({{stage}})',
  render: 'Generar prompts',
  rendering: 'Generando...',
  stageHeading: 'Etapa {{position}}: {{stage}} ({{agent}})',
  deployment: 'Despliegue: {{deployment}}',
  rendered: 'Generado',
  failed: 'Con errores'
};
es.views.pipelineRunDetail = {
  title: 'Ejecución de canalización',
  heading: 'Ejecución de canalización de {{pipeline}}',
  notFoundTitle: 'No se encontró la ejecución de canalización',
  notFoundBody: 'Puede que se haya eliminado o que pertenezca a otro inquilino.',
  live: 'En vivo',
  polling: 'Actualizando',
  finalRun: 'Ejecución final',
  started: 'Iniciada',
  input: 'Entrada',
  reviewTitle: 'Espera tu revisión',
  reviewBody: 'La etapa {{position}} ({{stage}}) terminó la pasada {{execution}} y espera una revisión. Lee su salida en la ejecución de etapa:',
  reviewExpires: 'Si nadie decide antes de {{time}}, la revisión se decide automáticamente: {{decision}}.',
  reviewNoTimeout: 'La revisión espera hasta que decida una persona, salvo que el límite de tiempo de la canalización termine antes la ejecución.',
  stages: 'Etapas',
  stagesCount_one: '{{count}} etapa',
  stagesCount_other: '{{count}} etapas',
  stagesCount_many: '{{count}} etapas',
  noStages: 'Esta ejecución de canalización no tiene etapas.',
  current: 'Actual',
  reviewGate: 'Punto de revisión',
  agent: 'Agente {{agent}}',
  counts: 'Pasadas {{executions}}, intentos {{attempts}} de {{maxAttempts}}, correcciones {{revisions}} de {{maxRevisions}}',
  startedAt: 'iniciada',
  blocked: 'Esperando para iniciar: {{reason}}.',
  nextAttempt: 'Próximo intento a las {{time}}.',
  reviewItem: 'Revisión de la pasada {{execution}}',
  columns: { execution: 'Pasada', run: 'Ejecución de etapa', status: 'Estado', outcome: 'Resultado', error: 'Error', created: 'Creada' },
  confirmCancelTitle: 'Cancelar ejecución de canalización',
  confirmCancel: '¿Cancelar esta ejecución de canalización de {{pipeline}}? Se cancela la ejecución de su etapa actual y se cierra la revisión pendiente. Puedes reintentarla más tarde.',
  confirmDelete: '¿Eliminar esta ejecución de canalización de {{pipeline}} y sus revisiones? Sus ejecuciones de etapa se quedan en la página Ejecuciones.'
};
Object.assign(es.views.runDetail, { pipelineRun: 'Ejecución de canalización' });
es.views.settings.fields.Runtime.PipelineSweepIntervalMs = 'Intervalo de revisión de canalizaciones (ms)';
es.views.settings.fields.Runtime.PipelineMaxStages = 'Máximo de etapas por canalización';

// Deployment trust level (P11.14).
es.enums.trustLevel = { Trusted: "De confianza", Untrusted: "No de confianza" };
es.enums.runBlockedReason.NoIsolatingWorker = "Ningún nodo de trabajo con aislamiento";
es.components.blocked.reasons.NoIsolatingWorker = "Esta ejecución no es de confianza y necesita aislamiento de contenedor, pero ningún nodo de trabajo listo que pueda ejecutar {{harness}} lo ofrece. Añade un nodo de trabajo con el ejecutor Job de Kubernetes, en un clúster donde pueda crear Jobs.";
es.tips.enums.runBlockedReason.NoIsolatingWorker = "Bloqueada: esta ejecución no de confianza necesita aislamiento de contenedor y ningún nodo de trabajo listo con su harness lo ofrece. Espera en la cola hasta que se registre un nodo de trabajo con el ejecutor Job de Kubernetes.";
es.tips.enums.trustLevel = { Trusted: "La entrada solo llega de llamadores de confianza. Las ejecuciones pueden usar el ejecutor Process, que no está aislado de otras ejecuciones ni del nodo de trabajo.", Untrusted: "La entrada puede venir de fuentes no confiables. Las ejecuciones solo van a un ejecutor con aislamiento de contenedor o superior y esperan en la cola hasta que haya uno disponible." };
Object.assign(es.common.fieldCodes, { TenantRequiresUntrusted: "Este inquilino exige que todos los despliegues sean no de confianza.", UntrustedNeedsIsolation: "Un despliegue no de confianza no puede usar el ejecutor Process. Elige Job de Kubernetes o deja el ejecutor vacío." });
es.resources.deployments.fields.trustLevel = "Nivel de confianza";
es.resources.deployments.columns.trustLevel = "Nivel de confianza";
es.resources.deployments.hints.trustLevel = "Elige No de confianza cuando los llamadores o el contenido puedan no ser fiables. Esas ejecuciones necesitan aislamiento de contenedor: un ejecutor vacío significa entonces Job de Kubernetes, y las ejecuciones esperan hasta que un nodo de trabajo pueda aislarlas.";
es.tips.resources.deployments.trustLevel = "De confianza permite el ejecutor Process, que no está aislado. No de confianza solo se ejecuta en un ejecutor con aislamiento de contenedor o superior.";
es.tips.resources.deployments.trustFlagged = "Este inquilino exige despliegues no de confianza. Este despliegue era de confianza antes de activar la política: sigue ejecutándose tal como está configurado, pero debe cambiarse a No de confianza la próxima vez que se guarde.";
es.resources.deployments.trust = { tenantRequiresUntrusted: "Este inquilino exige despliegues no de confianza. Cambia el nivel de confianza a No de confianza para guardar este despliegue.", untrustedProcess: "Los despliegues no de confianza no pueden usar el ejecutor Process. Elige Job de Kubernetes o deja el ejecutor vacío.", flagged: "De confianza, la política exige No de confianza" };
es.resources.tenants.fields.requireUntrustedDeployments = "Exigir despliegues no de confianza";
es.resources.tenants.columns.requireUntrustedDeployments = "Exige No de confianza";
es.resources.tenants.hints = { ...(es.resources.tenants.hints || {}), requireUntrustedDeployments: "Se rechaza crear o guardar un despliegue de confianza. Los despliegues de confianza existentes siguen ejecutándose y quedan marcados hasta que se guarden como no de confianza." };
es.tips.resources.tenants.requireUntrustedDeployments = "Si está activado, todos los despliegues de este inquilino deben ser no de confianza, de modo que sus ejecuciones solo van a ejecutores aislados.";
es.views.runDetail.trustLevel = "Nivel de confianza";
es.tips.views.runDetail.trustLevel = "El nivel de confianza del despliegue cuando esta ejecución entró en la cola. Las ejecuciones no de confianza solo van a un ejecutor con aislamiento de contenedor o superior.";

// Deployment effect policy (P12.29).
es.enums.effectPolicy = { AtMostOnce: "Como máximo una vez", AtLeastOnce: "Al menos una vez", Journaled: "Con registro" };
es.tips.enums.effectPolicy = { AtMostOnce: "Si el worker se pierde después de que la ejecución empezó, la ejecución falla con Nodo perdido y nunca vuelve a empezar. Ningún efecto externo ocurre dos veces. El valor predeterminado.", AtLeastOnce: "Si el worker se pierde después de que la ejecución empezó, la ejecución vuelve a la cola mientras le queden intentos. Los efectos que ya hizo el intento perdido (un push, un mensaje) pueden repetirse.", Journaled: "Vuelve a encolar solo cuando todos los efectos pasaron por el registro de efectos. El registro aún no existe, así que se comporta como Como máximo una vez." };
Object.assign(es.common.fieldCodes, { EffectPolicyConflict: "La política de efectos no coincide con el valor obsoleto retryOnNodeLoss. Envíe solo la política de efectos." });
es.resources.deployments.fields.effectPolicy = "Política de efectos";
es.resources.deployments.columns.effectPolicy = "Política de efectos";
es.resources.deployments.hints.effectPolicy = "Como máximo una vez (predeterminado) marca como fallida, con Nodo perdido, una ejecución iniciada cuyo worker se pierde. Al menos una vez la vuelve a encolar mientras queden intentos y puede repetir efectos. Con registro se comporta como Como máximo una vez hasta que exista el registro de efectos. Una ejecución que nunca empezó siempre vuelve a la cola.";
es.tips.resources.deployments.effectPolicy = "Qué ocurre con una ejecución iniciada cuando se pierde su worker: fallar (Como máximo una vez), volver a encolar (Al menos una vez) o Con registro, que por ahora se comporta como Como máximo una vez.";
es.views.runDetail.effectPolicy = "Política de efectos";
es.tips.views.runDetail.effectPolicy = "La política de efectos de la implementación cuando esta ejecución entró en la cola. Decide qué ocurre si se pierde el worker de la ejecución; los cambios posteriores en la implementación no afectan a esta ejecución.";
es.views.settings.fields.Scheduling.QueueWakeFanout = "Sondeos despertados por réplica";
es.views.settings.fields.Scheduling.RemoteWakeDelayMs = "Retención de avisos remotos (ms)";
es.views.settings.fields.Auth.CacheSeconds = "Duración de la caché de autenticación (segundos)";

// Deployment egress allowlists (P11.15).
es.resources.deployments.fields.egressRules = "Lista de salida permitida";
es.resources.deployments.fields.egressCidr = "Bloque CIDR";
es.resources.deployments.fields.egressPort = "Puerto de destino";
es.resources.deployments.fields.egressProtocol = "Protocolo";
es.resources.deployments.columns.egressRules = "Salida";
es.resources.deployments.hints.egressRules = "Déjala vacía para usar la salida predeterminada del clúster para ejecuciones (HTTPS a cualquier destino). Con reglas, los pods de ejecución solo alcanzan DNS, el puerto MCP de Garrison y estos bloques, y las ejecuciones necesitan un worker de Kubernetes que las aplique. Escribe bloques CIDR, no nombres de host; resuelve tú los nombres a direcciones. Un puerto vacío permite todos los puertos. Como máximo 64 reglas.";
es.resources.deployments.egress = {"add": "Añadir regla de salida", "allPorts": "Todos los puertos", "default": "Predeterminada", "count_one": "Lista permitida, {{count}} regla", "count_other": "Lista permitida, {{count}} reglas", "note_one": "Este despliegue tiene {{count}} regla de salida. Sus ejecuciones solo se ejecutan en workers de Kubernetes con listas de salida habilitadas, en un pod cuya NetworkPolicy solo permite DNS, el puerto MCP de Garrison y la regla. Si no hay ningún worker así listo, las ejecuciones esperan en la cola (Ningún nodo de trabajo con aislamiento); nunca se ejecutan sin la lista permitida.", "note_other": "Este despliegue tiene {{count}} reglas de salida. Sus ejecuciones solo se ejecutan en workers de Kubernetes con listas de salida habilitadas, en un pod cuya NetworkPolicy solo permite DNS, el puerto MCP de Garrison y las reglas. Si no hay ningún worker así listo, las ejecuciones esperan en la cola (Ningún nodo de trabajo con aislamiento); nunca se ejecutan sin la lista permitida.", "errors": {"cidrRequired": "Escribe un bloque CIDR, por ejemplo 203.0.113.0/24.", "cidrFormat": "Usa notación CIDR con longitud de prefijo, por ejemplo 198.51.100.7/32. No se aceptan nombres de host.", "cidrAddress": "La dirección no es una dirección IPv4 o IPv6 válida.", "cidrPrefix": "La longitud de prefijo está fuera de rango (0 a 32 para IPv4, 0 a 128 para IPv6).", "cidrMapped": "No se permiten direcciones IPv6 mapeadas a IPv4; escribe el bloque IPv4.", "cidrHostBits": "La dirección tiene bits activos después del prefijo; usa la dirección de red del bloque."}};
Object.assign(es.common.fieldCodes, {"InvalidCidr": "Bloque CIDR no válido.", "PortOutOfRange": "El puerto debe estar entre 1 y 65535, o vacío para todos los puertos.", "InvalidProtocol": "Protocolo desconocido; usa TCP o UDP.", "TooManyEgressRules": "Un despliegue puede tener como máximo 64 reglas de salida.", "EgressRulesNeedKubernetesJob": "Las reglas de salida solo se aplican a ejecuciones con Job de Kubernetes. Elige Job de Kubernetes o deja el ejecutor vacío.", "EgressRulesNeedColdStart": "Las reglas de salida necesitan arranque en frío, porque los pods precalentados ya se ejecutan con la salida predeterminada. Vacía la clase de arranque o elige En frío."});
es.components.blocked.reasons.NoIsolatingWorkerEgress = "El despliegue de esta ejecución tiene una lista de salida permitida que solo puede aplicar un worker de Kubernetes con listas de salida habilitadas, y ningún worker listo que pueda ejecutar {{harness}} lo ofrece. La ejecución espera en la cola y nunca se ejecuta sin la lista. Activa las listas de salida en un worker con Job de Kubernetes, en un clúster cuyo plugin de red aplique NetworkPolicy.";
es.tips.enums.runBlockedReason.NoIsolatingWorker = "Bloqueada: esta ejecución necesita un worker con aislamiento (aislamiento de contenedor para una ejecución no de confianza, o control de salida para un despliegue con lista de salida permitida), y ningún worker listo con su harness lo ofrece. Espera en la cola hasta que se registre un worker adecuado con Job de Kubernetes.";
es.tips.resources.deployments.egressRules = "Destinos que pueden alcanzar los pods de ejecución de este despliegue, como bloques CIDR con puerto y protocolo opcionales. Vacía usa la salida predeterminada.";
es.tips.resources.deployments.egressRulesItems = {"cidr": "Bloque de destino en notación CIDR, IPv4 o IPv6, por ejemplo 203.0.113.0/24. Resuelve tú los nombres de host a direcciones.", "port": "Puerto de destino de 1 a 65535. Déjalo vacío para permitir todos los puertos del bloque.", "protocol": "TCP para la mayoría de los servicios, o UDP."};
es.tips.resources.deployments.egressDefault = "Sin lista de salida permitida: los pods de ejecución usan la salida predeterminada del clúster.";

// Triggers (P12.5) and notification endpoints (P12.14).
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
 "nav": {
  "items": {
   "triggers": {
    "label": "Disparadores",
    "tip": "Programaciones cron y webhooks firmados que inician ejecuciones"
   },
   "notifications": {
    "label": "Notificaciones",
    "tip": "Webhooks firmados sobre ejecuciones, canalizaciones y aprobaciones"
   }
  }
 },
 "enums": {
  "triggerType": {
   "Cron": "Programación cron",
   "Webhook": "Webhook firmado"
  },
  "triggerTargetType": {
   "Agent": "Ejecución de agente",
   "Pipeline": "Ejecución de canalización"
  },
  "triggerFireSource": {
   "Cron": "Programación",
   "Webhook": "Entrega de webhook",
   "Manual": "Disparado a mano"
  },
  "triggerFireOutcome": {
   "Started": "Iniciado",
   "Failed": "Fallido",
   "Skipped": "Omitido"
  },
  "notificationEvent": {
   "RunSucceeded": "Ejecución correcta",
   "RunFailed": "Ejecución fallida",
   "RunCancelled": "Ejecución cancelada",
   "RunTimedOut": "Ejecución agotó el tiempo",
   "PipelineCompleted": "Canalización completada",
   "PipelineFailed": "Canalización fallida",
   "ApprovalRequested": "Aprobación solicitada",
   "Test": "Notificación de prueba"
  },
  "notificationDeliveryStatus": {
   "Pending": "En espera",
   "Delivering": "Entregando",
   "Succeeded": "Entregada",
   "Failed": "Abandonada"
  },
  "runKind": {
   "Invoke": "Invocación",
   "Delegated": "Delegada",
   "Test": "Ejecución de prueba",
   "Retry": "Reintento",
   "Pipeline": "Etapa de canalización",
   "Trigger": "Iniciada por un disparador"
  },
  "resourceType": {
   "Trigger": "Disparador",
   "NotificationEndpoint": "Endpoint de notificación"
  },
  "auditEventType": {
   "SigningSecretRotated": "Secreto de firma renovado"
  }
 },
 "errorCodes": {
  "ReferencedByTrigger": "Un disparador usa este registro. Cambia o elimina primero ese disparador.",
  "ReferencedByNotificationEndpoint": "Un endpoint de notificación filtra por este registro. Cambia o elimina primero ese endpoint.",
  "NotAWebhookTrigger": "Solo los disparadores de webhook tienen secreto de firma.",
  "TriggerInactive": "Este disparador está inactivo.",
  "InvalidSignature": "La firma del webhook falta, tiene un formato incorrecto, es demasiado antigua o no coincide.",
  "PayloadTooLarge": "La carga útil supera lo que acepta el servidor."
 },
 "common": {
  "fieldCodes": {
   "InvalidUrl": "Introduce una URL HTTP o HTTPS absoluta, sin usuario ni contraseña.",
   "DestinationBlocked": "El servidor rechaza este destino: las direcciones de loopback, privadas, de enlace local y de metadatos están bloqueadas salvo que un operador permita destinos privados.",
   "EventsRequired": "Elige al menos un evento.",
   "InvalidEvent": "Uno de los eventos no está admitido.",
   "InvalidCron": "La expresión cron no es válida. Usa cinco campos: minuto, hora, día del mes, mes y día de la semana.",
   "InvalidTimeZone": "Zona horaria desconocida. Usa un nombre IANA como UTC o Europe/Madrid.",
   "TypeImmutable": "El tipo de un disparador no puede cambiar. Crea un disparador nuevo.",
   "TargetMismatch": "Este campo no corresponde al destino elegido.",
   "PayloadTooLarge": "La carga útil supera lo que acepta el servidor."
  }
 },
 "resources": {
  "runs": {
   "columns": {
    "triggerId": "Disparador",
    "kind": "Tipo de ejecución"
   }
  },
  "triggers": {
   "title": "Disparadores",
   "subtitle": "Programaciones cron y webhooks firmados que inician una ejecución de agente o de canalización.",
   "add": "Añadir disparador",
   "create": "Crear disparador",
   "edit": "Editar disparador",
   "view": "Detalles del disparador",
   "deleteTitle": "Eliminar disparador",
   "emptyTitle": "Aún no hay disparadores",
   "emptyBody": "Crea un disparador para ejecutar un agente según una programación o cuando otro sistema envíe un webhook.",
   "columns": {
    "name": "Nombre",
    "type": "Tipo",
    "target": "Inicia",
    "schedule": "Programación",
    "active": "Activo",
    "lastFire": "Último disparo",
    "nextFireUtc": "Próximo disparo",
    "fireCount": "Disparos",
    "runAs": "Se ejecuta como",
    "signingSecretLast4": "Secreto termina en",
    "description": "Descripción",
    "id": "ID",
    "createdUtc": "Creado"
   },
   "fields": {
    "name": "Nombre",
    "type": "Tipo",
    "description": "Descripción",
    "targetType": "Inicia",
    "agentId": "Agente",
    "deploymentId": "Despliegue",
    "pipelineId": "Canalización",
    "inputTemplateId": "Plantilla de entrada",
    "priority": "Prioridad",
    "cronExpression": "Expresión cron",
    "timeZone": "Zona horaria",
    "active": "Activo",
    "webhook": "URL del webhook"
   },
   "hints": {
    "type": "El tipo no se puede cambiar después de crear el disparador.",
    "inputTemplateId": "Una plantilla Task que genera la entrada de la ejecución con las variables trigger.* y webhook.*. Vacío usa la plantilla integrada trigger-input.",
    "priority": "De {{min}} a {{max}}. Las más altas se ejecutan antes.",
    "cronExpression": "Cinco campos: minuto, hora, día del mes, mes y día de la semana. Ejemplo: 0 9 * * 1-5 se ejecuta a las 09:00 en días laborables.",
    "timeZone": "Nombre IANA como UTC o Europe/Madrid. Los cambios de horario de verano se gestionan solos.",
    "webhookNew": "La URL del webhook y el secreto de firma aparecen al guardar. El secreto se muestra una sola vez."
   },
   "errors": {
    "name": "Usa de 1 a 64 letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.",
    "description": "Las descripciones tienen un máximo de {{max}} caracteres.",
    "agentRequired": "Elige el agente que ejecuta este disparador.",
    "pipelineRequired": "Elige la canalización que inicia este disparador.",
    "cron": "Introduce cinco campos (minuto hora día mes día-de-semana) o una macro como @daily.",
    "priority": "Introduce un número entero de {{min}} a {{max}}."
   },
   "actions": {
    "fire": "Disparar ahora",
    "fires": "Historial de disparos",
    "runs": "Ver ejecuciones",
    "rotateSecret": "Renovar secreto"
   },
   "fires": {
    "firedUtc": "Disparado",
    "source": "Origen",
    "outcome": "Resultado",
    "started": "Ejecución iniciada",
    "deliveryId": "ID de entrega",
    "error": "Fallo",
    "runId": "Ejecución",
    "pipelineRunId": "Ejecución de canalización"
   },
   "confirmRotateTitle": "Renovar secreto de firma",
   "confirmRotate": "¿Reemplazar el secreto de firma de {{name}}? El secreto anterior deja de funcionar al instante, así que los emisores deben pasar al nuevo.",
   "anyDeployment": "Cualquier despliegue activo (ponderado)",
   "builtinTemplate": "Plantilla integrada trigger-input",
   "webhookSchedule": "Cuando llega un webhook firmado",
   "neverFired": "Aún no se ha disparado",
   "runAsNotice": "Se ejecuta como {{name}}. Al guardar cambios, este disparador pasa a ejecutarse como tú.",
   "secretEnding": "El secreto actual termina en {{last4}}."
  },
  "notifications": {
   "title": "Notificaciones",
   "subtitle": "Endpoints de webhook que reciben notificaciones firmadas cuando terminan ejecuciones y canalizaciones o esperan aprobaciones.",
   "add": "Añadir endpoint",
   "create": "Crear endpoint de notificación",
   "edit": "Editar endpoint de notificación",
   "view": "Detalles del endpoint de notificación",
   "deleteTitle": "Eliminar endpoint de notificación",
   "emptyTitle": "Aún no hay endpoints de notificación",
   "emptyBody": "Añade un endpoint para recibir un POST HTTP firmado cuando falla una ejecución, termina una canalización o espera una aprobación.",
   "columns": {
    "name": "Nombre",
    "url": "URL",
    "events": "Eventos",
    "filters": "Filtros",
    "active": "Activo",
    "signingSecretLast4": "Secreto termina en",
    "includeResultText": "Texto del resultado",
    "description": "Descripción",
    "id": "ID",
    "createdUtc": "Creado",
    "agent": "Agente",
    "deployment": "Despliegue"
   },
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "url": "URL",
    "events": "Eventos",
    "agentId": "Solo este agente",
    "deploymentId": "Solo este despliegue",
    "includeResultText": "Incluir el texto del resultado",
    "resultTextMaxChars": "Límite del texto del resultado (caracteres)",
    "active": "Activo"
   },
   "hints": {
    "url": "Una URL HTTP o HTTPS. Las direcciones de loopback, privadas y de metadatos se rechazan salvo que un operador permita destinos privados, y no se siguen redirecciones.",
    "events": "Los eventos de canalización no se envían mientras haya un filtro de agente o de despliegue.",
    "agentId": "Vacío envía eventos de todos los agentes.",
    "deploymentId": "Vacío envía eventos de todos los despliegues.",
    "includeResultText": "Desactivado por defecto: las notificaciones llevan identificadores, estado y marcas de tiempo, pero no la salida de la ejecución.",
    "resultTextMaxChars": "De {{min}} a {{max}}. Por defecto {{default}}."
   },
   "errors": {
    "name": "Usa de 1 a 64 letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.",
    "url": "Introduce una URL HTTP o HTTPS absoluta, sin usuario ni contraseña.",
    "events": "Elige al menos un evento.",
    "resultTextMaxChars": "Introduce un número entero de {{min}} a {{max}}."
   },
   "actions": {
    "test": "Enviar prueba",
    "deliveries": "Registro de entregas",
    "rotateSecret": "Renovar secreto"
   },
   "deliveries": {
    "createdUtc": "En cola desde",
    "event": "Evento",
    "status": "Estado",
    "attempts": "Intentos",
    "lastStatusCode": "Estado HTTP",
    "lastError": "Último fallo",
    "lastAttemptUtc": "Último intento",
    "nextAttemptUtc": "Próximo intento",
    "deliveredUtc": "Entregada",
    "payload": "Carga útil",
    "id": "ID de entrega"
   },
   "confirmRotateTitle": "Renovar secreto de firma",
   "confirmRotate": "¿Reemplazar el secreto de firma de {{name}}? Desde ahora las notificaciones se firman con el nuevo secreto, incluidos los reintentos ya en cola.",
   "anyAgent": "Todos los agentes",
   "anyDeployment": "Todos los despliegues",
   "noFilter": "Todo",
   "eventCount_one": "{{count}} evento",
   "eventCount_other": "{{count}} eventos",
   "resultTextUpTo_one": "Hasta {{count}} carácter",
   "resultTextUpTo_other": "Hasta {{count}} caracteres",
   "secretNotice": "Las notificaciones se firman con un secreto que termina en {{last4}}, establecido el {{time}}. Renuévalo para obtener uno nuevo."
  }
 },
 "components": {
  "signingSecret": {
   "title": "Secreto de firma",
   "warning": "Copia este secreto ahora. Garrison lo guarda cifrado y no lo volverá a mostrar; renuévalo si se pierde.",
   "secret": "Secreto",
   "url": "URL del webhook",
   "done": "Ya lo guardé",
   "scheme": "Firma cada solicitud con la cabecera {{header}}: {{format}}. Envía {{delivery}} para que las entregas repetidas cuenten una sola vez."
  },
  "triggerFire": {
   "title": "Disparar {{name}}",
   "intro": "Inicia este disparador ahora. La carga útil es opcional; la plantilla de entrada la ve como webhook.body.",
   "body": "Carga útil",
   "contentType": "Tipo de contenido de la carga útil",
   "submit": "Disparar",
   "firing": "Disparando..."
  },
  "triggerFires": {
   "title": "Historial de disparos",
   "count_one": "{{shown}} de {{count}} disparo",
   "count_other": "{{shown}} de {{count}} disparos",
   "empty": "Este disparador aún no se ha disparado.",
   "scheduled": "para {{time}}"
  },
  "notificationDeliveries": {
   "title": "Registro de entregas",
   "count_one": "{{shown}} de {{count}} entrega",
   "count_other": "{{shown}} de {{count}} entregas",
   "empty": "Aún no se ha enviado nada a este endpoint.",
   "detail": "Entrega seleccionada"
  },
  "notificationTest": {
   "title": "Notificación de prueba",
   "sending": "Enviando una notificación de prueba...",
   "succeeded": "El endpoint aceptó la notificación de prueba.",
   "failed": "La notificación de prueba falló y no se reintentará. Consulta el fallo abajo.",
   "pending": "El primer intento falló; Garrison lo reintentará. Consulta el fallo abajo."
  }
 },
 "views": {
  "runDetail": {
   "trigger": "Disparador"
  },
  "settings": {
   "groups": {
    "Triggers": "Disparadores",
    "Notifications": "Notificaciones"
   },
   "fields": {
    "Triggers": {
     "WebhookMaxBodyBytes": "Cuerpo de webhook más grande (bytes)",
     "WebhookToleranceSeconds": "Tolerancia de marca de tiempo del webhook (segundos)",
     "CronMaxLatenessSeconds": "Límite de recuperación de cron (segundos)",
     "FireRetentionDays": "Retención del historial de disparos (días)"
    },
    "Notifications": {
     "AllowPrivateDestinations": "Permitir destinos privados",
     "MaxAttempts": "Intentos de entrega",
     "InitialBackoffSeconds": "Espera antes del primer reintento (segundos)",
     "MaxBackoffSeconds": "Espera máxima entre reintentos (segundos)",
     "TimeoutSeconds": "Tiempo límite de entrega (segundos)",
     "DispatchIntervalMs": "Intervalo de envío (ms)",
     "SweepOverlapSeconds": "Solapamiento del barrido de eventos (segundos)",
     "DeliveryRetentionDays": "Retención del registro de entregas (días)"
    }
   }
  }
 }
});
Object.assign(es.common.fieldCodes, {"SecretUseDenied": "No tienes permiso para usar este secreto. Pide el rol SecretUser o SecretManager sobre él.", "GrantCeiling": "Solo puedes conceder permisos que tú mismo tienes.", "ReservedRoleName": "Es el nombre de un rol integrado. Elige otro nombre."});
es.components.mcpTest.noWorkers = "Ningún worker listo ofrece diagnósticos stdio. Los workers solo los ejecutan cuando un operador define GARRISON_WORKER_MCP_TESTS_ENABLED=true en ellos, porque el comando se ejecuta en el host del worker, fuera del aislamiento de las ejecuciones.";

// Transcript export (P12.27), manifest bundle export (P12.21), and schema invoke forms (P12.22).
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
 "components": {
  "transcriptExport": {
   "label": "Exportar transcripción",
   "exporting": "Exportando...",
   "markdown": "Documento Markdown (.md)",
   "json": "JSON (.json)",
   "includeThinking": "Incluir razonamiento",
   "failed": "No se pudo exportar la transcripción: {{message}}"
  }
 },
 "views": {
  "invoke": {
   "schemaForm": {
    "title": "Entrada estructurada",
    "modeLabel": "Editor de entrada",
    "modeForm": "Formulario",
    "modeJson": "JSON sin procesar",
    "required": "obligatorio",
    "choose": "Seleccione un valor",
    "addItem": "Añadir elemento",
    "removeItem": "Quitar elemento",
    "jsonLabel": "JSON de entrada",
    "jsonPlaceholder": "Valor JSON",
    "unsupported": "Este esquema de entrada no tiene propiedades con las que crear un formulario. Escriba el documento JSON que espera el agente.",
    "invalidRaw": "El JSON no es válido. Corríjalo antes de cambiar al formulario.",
    "errors": {
     "required": "Este campo es obligatorio.",
     "number": "Escriba un número.",
     "integer": "Escriba un número entero.",
     "json": "Escriba un JSON válido."
    }
   }
  },
  "manifests": {
   "bundle": {
    "scope": "Alcance de la exportación",
    "scopeAll": "Todos los recursos",
    "scopeSelected": "Recursos seleccionados",
    "kinds": "Tipos",
    "resources": "Recursos",
    "resourcesHint": "Un Tipo/nombre por línea o separados por comas, por ejemplo Agent/triage.",
    "invalidSelectors": "No es un Tipo/nombre con un tipo conocido: {{entries}}",
    "followReferences": "Incluir lo que referencian",
    "includeBuiltIn": "Incluir los integrados referenciados",
    "exporting": "Exportando...",
    "noSecrets": "Este paquete no necesita secretos.",
    "requiredSecrets": "Cree estos secretos en el inquilino de destino antes de aplicar. Los valores de los secretos nunca se exportan.",
    "requiredArtifactStores": "Cree estos almacenes de artefactos en el inquilino de destino antes de aplicar."
   }
  }
 }
});

// Durable continuation and remote execution.
es.enums.runStatus.Suspended = "Suspendida";
es.resources.deployments.fields.suspensionEnabled = "Suspender mientras espera aprobación";
es.resources.harnessProfiles.fields.sessionFormat = "Formato de sesión del arnés";
es.enums.auditEventType.QueueFull = "Cola llena";
es.enums.runExecutor.RemoteA2A = "A2A remoto";
es.enums.runExecutor.RemoteMcp = "MCP remoto";
es.tips.resources.deployments.suspensionEnabled = "Activa puntos de control persistentes durante la espera. Requiere Process, directorio personal aislado, un arnés compatible con reanudación y almacén de artefactos.";
es.tips.resources.harnessProfiles.sessionFormat = "Formato de sesión versionado para puntos de control portátiles. Cámbielo si una actualización del arnés cambia la compatibilidad.";
es.tips.enums.runStatus.Suspended = "La ejecución tiene un punto de control persistente y no retiene una concesión ni una plaza del trabajador mientras espera.";
es.tips.enums.runExecutor.RemoteA2A = "Ejecuta un agente A2A registrado y autenticado con plazo y cancelación.";
es.tips.enums.runExecutor.RemoteMcp = "Invoca la herramienta MCP remota seleccionada con entrada JSON validada.";
es.tips.enums.auditEventType.QueueFull = "Se rechazó la admisión porque se alcanzó un límite de cola del clúster, inquilino o agente.";

// Agent revisions, environments, and promotions (AD1.9).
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
 "enums": {
  "agentRevisionState": {
   "Draft": "Borrador",
   "Published": "Publicada"
  },
  "promotionKind": {
   "Promote": "Promoción",
   "Rollback": "Reversión"
  },
  "promotionOutcome": {
   "Applied": "Aplicada",
   "RolledBack": "Revertida"
  },
  "revisionChangeType": {
   "Changed": "Modificado",
   "Added": "Añadido",
   "Removed": "Eliminado"
  },
  "resourceType": {
   "AgentRevision": "Revisión de agente",
   "Promotion": "Promoción"
  }
 },
 "errorCodes": {
  "PromotionOrderViolation": "El destino no es el entorno siguiente al de origen. Active Permitir saltar entornos para promover fuera de orden.",
  "NoNextEnvironment": "El origen es el último entorno, así que no hay adónde promover.",
  "NoTargetDeployments": "Este agente no tiene ningún despliegue en el entorno de destino. Cree uno allí primero.",
  "NoSourceRevision": "No hay revisión que promover: el agente no tiene despliegues en el entorno de origen o no tiene ninguna revisión publicada. Elija una revisión explícitamente.",
  "AmbiguousSourceRevision": "Los despliegues del entorno de origen ejecutan revisiones distintas. Elija la revisión que desea promover.",
  "RevisionNotPublished": "Esa revisión es un borrador. Publíquela antes de promoverla.",
  "PromotionConflict": "Un despliegue cambió mientras se aplicaba la promoción. No se cambió nada; recargue e inténtelo de nuevo.",
  "NotAPromotion": "Solo se pueden revertir promociones, no reversiones.",
  "AlreadyRolledBack": "Esta promoción ya se revirtió.",
  "RevisionUnchanged": "El borrador es igual a la última revisión publicada. Modifíquelo antes de publicarlo o descártelo.",
  "RevisionPublished": "Esta revisión ya está publicada y no puede cambiar.",
  "EnvironmentInUse": "Un entorno que eliminó todavía tiene despliegues. Muévalos o elimínelos primero."
 },
 "views": {
  "agentDetail": {
   "revisions": "Revisiones",
   "draftNotice": "Este agente tiene cambios en borrador sin publicar. Los despliegues siguen ejecutando revisiones publicadas hasta que se publique el borrador.",
   "reviewDraft": "Revisar borrador"
  }
 },
 "components": {
  "revisions": {
   "columns": {
    "number": "Revisión",
    "state": "Estado",
    "author": "Autor",
    "changeNote": "Nota de cambios",
    "publishedUtc": "Publicada",
    "actions": "Acciones"
   },
   "number": "Revisión {{number}}",
   "option": "Revisión {{number}} ({{state}})",
   "latest": "Última",
   "empty": "Este agente todavía no tiene revisiones.",
   "compareTitle": "Comparar revisiones",
   "from": "Desde",
   "to": "Hasta",
   "pickTwo": "Seleccione dos revisiones distintas para compararlas.",
   "identical": "Las revisiones {{from}} y {{to}} tienen el mismo contenido.",
   "diffSummary": "Campos modificados entre la revisión {{from}} y la revisión {{to}}: {{changed}}.",
   "diffColumns": {
    "field": "Campo",
    "change": "Cambio",
    "before": "Antes",
    "after": "Después"
   },
   "emptyValue": "(vacío)",
   "compare": "Comparar",
   "publish": "Publicar",
   "discard": "Descartar borrador",
   "publishTitle": "Publicar la revisión {{number}}",
   "publishBody": "Al publicar, la revisión {{number}} pasa a ser la última revisión publicada. Los despliegues que siguen la última revisión la ejecutan desde su próxima ejecución; los despliegues fijados conservan su revisión.",
   "changeNote": "Nota de cambios",
   "changeNotePlaceholder": "Qué cambió y por qué (opcional)",
   "publishing": "Publicando...",
   "published": "Revisión {{number}} publicada.",
   "discardTitle": "Descartar la revisión en borrador {{number}}",
   "discardMessage": "¿Descartar el borrador? Sus cambios se pierden. Las revisiones publicadas y los despliegues no se ven afectados.",
   "discarded": "Se descartó el borrador."
  },
  "promote": {
   "title": "Promover una revisión",
   "intro": "Fija cada despliegue del agente en el entorno de destino a la revisión que se ejecuta en el entorno de origen. Cada promoción queda registrada y se puede revertir.",
   "agent": "Agente",
   "revision": "Revisión que se promueve",
   "revisionFromSource": "La revisión que se ejecuta en el entorno de origen",
   "source": "Entorno de origen",
   "target": "Entorno de destino",
   "targetNext": "Entorno siguiente ({{name}})",
   "allowSkip": "Permitir saltar entornos",
   "skipWarning": "{{target}} no es el entorno inmediatamente posterior a {{source}}.",
   "note": "Nota",
   "notePlaceholder": "Motivo de esta promoción (opcional)",
   "submit": "Promover",
   "promoting": "Promoviendo...",
   "promoted": "Promovida a {{target}}. Despliegues actualizados: {{deployments}}.",
   "errors": {
    "noNext": "No hay ningún entorno después del entorno de origen.",
    "sameEnvironment": "Elija un entorno de destino distinto del de origen.",
    "needsSkip": "Este destino salta un entorno. Active Permitir saltar entornos para promover fuera de orden."
   }
  },
  "promotions": {
   "title": "Historial de promociones",
   "agentFilter": "Agente",
   "allAgents": "Todos los agentes",
   "empty": "Todavía no hay promociones ni reversiones.",
   "columns": {
    "createdUtc": "Cuándo",
    "kind": "Tipo",
    "outcome": "Resultado",
    "agent": "Agente",
    "revision": "Revisión",
    "environments": "Entornos",
    "deployments": "Despliegues",
    "actor": "Por",
    "note": "Nota",
    "actions": "Acciones"
   },
   "path": "{{source}} a {{target}}",
   "pinChange": "({{from}} a {{to}})",
   "skipped": "Entornos saltados",
   "rollback": "Revertir",
   "rollbackTitle": "Revertir la promoción",
   "rollbackMessage": "¿Restaurar las fijaciones de revisión que tenían antes los despliegues modificados por esta promoción de {{source}} a {{target}}? Despliegues afectados: {{deployments}}.",
   "rollbackNote": "Nota de reversión",
   "rolledBack": "Revertida. Se restauraron las fijaciones de revisión anteriores."
  }
 },
 "resources": {
  "deployments": {
   "columns": {
    "environment": "Entorno",
    "agentRevisionId": "Revisión fijada"
   },
   "fields": {
    "environment": "Entorno",
    "agentRevisionId": "Fijación de revisión"
   },
   "hints": {
    "environment": "La promoción mueve las revisiones por los entornos en el orden del inquilino.",
    "agentRevisionId": "Vacío sigue la última revisión publicada del agente. Una fijación mantiene este despliegue en una revisión hasta que usted o una promoción la cambien."
   },
   "followLatest": "Seguir la última publicada",
   "latest": "Última",
   "selectAgentFirst": "Seleccione primero un agente.",
   "noPublished": "Este agente todavía no tiene ninguna revisión publicada.",
   "actions": {
    "promote": "Promover",
    "promotions": "Historial de promociones"
   }
  }
 }
});

// Agent assets: the Assets page, versions and uploads, and asset pins on revisions (AD2.8).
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
 "nav": {
  "items": {
   "agentAssets": {
    "label": "Recursos",
    "tip": "Prompts de sistema, habilidades, archivos de referencia y plantillas de documento versionados que fijan las revisiones de agente."
   }
  }
 },
 "enums": {
  "agentAssetKind": {
   "SystemPrompt": "Prompt de sistema",
   "Skill": "Habilidad",
   "ReferenceFile": "Archivo de referencia",
   "DocumentTemplate": "Plantilla de documento"
  },
  "runOutcome": {
   "AssetIntegrityFailed": "Falló la integridad del recurso"
  },
  "resourceType": {
   "AgentAsset": "Recurso de agente"
  }
 },
 "errorCodes": {
  "AssetInUse": "Hay revisiones de agente que todavía fijan este recurso. Quítelo de esas revisiones antes de eliminarlo.",
  "AssetKindImmutable": "El tipo de un recurso no puede cambiar después de crearlo. Cree un recurso nuevo.",
  "AssetStoreImmutable": "El almacén de artefactos de un recurso no puede cambiar después de crearlo. Cree un recurso nuevo.",
  "AssetTemplateRequired": "Los recursos de prompt de sistema necesitan una plantilla de prompt, y los demás tipos no pueden tenerla.",
  "AssetFileTooLarge": "Un archivo supera el tamaño que permite el ajuste Assets.MaxFileBytes.",
  "AssetVersionTooLarge": "Los archivos en conjunto superan el tamaño que permite el ajuste Assets.MaxVersionBytes.",
  "AssetTooManyFiles": "Esta subida tiene más archivos de los que permite el ajuste Assets.MaxFilesPerVersion.",
  "AssetHasNoFiles": "Los recursos de prompt de sistema no tienen archivos. Edite su plantilla de prompt."
 },
 "common": {
  "fieldCodes": {
   "InvalidAssetPath": "Use una ruta relativa con barras normales y sin segmentos \".\" ni \"..\", de 512 caracteres como máximo.",
   "MacroFormatRefused": "Se rechazan los archivos de Office con macros (Assets.AllowMacroFormats). Guarde el archivo como .docx o .dotx.",
   "AssetHasNoFiles": "Los recursos de prompt de sistema no tienen archivos. Edite su plantilla de prompt.",
   "AssetTemplateRequired": "Elija una plantilla de prompt para un recurso de prompt de sistema."
  },
  "serverText": {
   "assetInUse": "El recurso {{asset}} está fijado por revisiones de estos agentes: {{agents}}. Quítelo primero de esas revisiones.",
   "assetFileTooLarge": "El archivo {{path}} ocupa {{size}} bytes; el límite es {{limit}} bytes (Assets.MaxFileBytes).",
   "assetVersionTooLarge": "Esta versión supera los {{limit}} bytes (Assets.MaxVersionBytes).",
   "assetTooManyFiles": "Una versión contiene como máximo {{limit}} archivos (Assets.MaxFilesPerVersion); esta subida tiene {{count}}.",
   "assetHasNoFiles": "Los recursos de prompt de sistema no tienen archivos. Edite su plantilla de prompt."
  }
 },
 "resources": {
  "agentAssets": {
   "title": "Recursos",
   "subtitle": "Prompts de sistema, habilidades, archivos de referencia y plantillas de documento versionados que fijan las revisiones de agente.",
   "add": "Añadir recurso",
   "create": "Crear recurso",
   "edit": "Editar recurso",
   "view": "Detalles del recurso",
   "deleteTitle": "Eliminar recurso",
   "emptyTitle": "Todavía no hay recursos",
   "emptyBody": "Cree un recurso, suba sus archivos como una versión y fíjelo en una revisión de agente.",
   "columns": {
    "name": "Nombre",
    "kind": "Tipo",
    "currentVersion": "Versión actual",
    "description": "Descripción",
    "tags": "Etiquetas",
    "artifactStoreId": "Almacén",
    "id": "ID del recurso",
    "createdUtc": "Creado"
   },
   "fields": {
    "name": "Nombre",
    "kind": "Tipo",
    "promptTemplateId": "Plantilla de prompt",
    "artifactStoreId": "Almacén de artefactos",
    "description": "Descripción",
    "tags": "Etiquetas"
   },
   "hints": {
    "kind": "No se puede cambiar después de crearlo. Un recurso de prompt de sistema toma su texto de una plantilla de prompt; los demás tipos contienen archivos subidos.",
    "promptTemplateId": "La plantilla de prompt cuyo texto aporta este recurso como prompt de sistema del agente.",
    "artifactStoreId": "Dónde se guardan los archivos subidos. No se puede cambiar después de crearlo. Déjelo vacío para guardarlos en la base de datos de Garrison."
   },
   "errors": {
    "templateRequired": "Elija la plantilla de prompt que usa este recurso de prompt de sistema."
   },
   "version": "versión {{number}}",
   "noVersion": "Sin versiones",
   "databaseStore": "Base de datos de Garrison",
   "actions": {
    "versions": "Versiones"
   }
  }
 },
 "components": {
  "revisions": {
   "columns": {
    "assetPins": "Recursos"
   }
  },
  "assets": {
   "versionsTitle": "Versiones de {{name}}",
   "current": "Actual",
   "noVersions": "Este recurso todavía no tiene versiones. Suba sus archivos a continuación.",
   "systemPromptNotice": "Los recursos de prompt de sistema no tienen archivos. Su texto procede de su plantilla de prompt, así que edite la plantilla para cambiarlo.",
   "showFiles": "Archivos",
   "filesTitle": "Archivos de la versión {{number}}",
   "noFiles": "Esta versión no tiene archivos.",
   "preview": "Vista previa",
   "download": "Descargar",
   "previewTitle": "{{path}} (versión {{number}})",
   "emptyFile": "Este archivo está vacío.",
   "versionColumns": {
    "number": "Versión",
    "author": "Autor",
    "changeNote": "Nota de cambios",
    "totalBytes": "Tamaño total",
    "createdUtc": "Creada",
    "actions": "Acciones"
   },
   "fileColumns": {
    "path": "Ruta",
    "mediaType": "Tipo de medio",
    "sizeBytes": "Tamaño",
    "sha256": "Resumen SHA-256",
    "actions": "Acciones"
   },
   "uploadTitle": "Subir una versión nueva",
   "uploadHint": "Elija uno o varios archivos. Cada subida es una versión completa: los archivos que no incluya no se conservan de la versión actual.",
   "files": "Archivos",
   "uploadColumns": {
    "path": "Ruta en el recurso",
    "mediaType": "Tipo de medio",
    "size": "Tamaño",
    "actions": "Quitar"
   },
   "mediaTypeGuessed": "Según la extensión del archivo",
   "removeFile": "Quitar este archivo de la subida",
   "changeNote": "Nota de cambios",
   "changeNotePlaceholder": "Qué cambió en esta versión",
   "upload": "Subir versión",
   "uploading": "Subiendo...",
   "uploadCreated": "Se creó la versión {{number}}.",
   "uploadUnchanged": "Los archivos son iguales a los de la versión actual {{number}}, así que no se creó ninguna versión nueva.",
   "limitSetting": "El límite lo define el ajuste del servidor {{setting}}.",
   "duplicatePath": "Otro archivo de esta subida tiene la misma ruta.",
   "pinVersion": "{{name}} versión {{version}}",
   "pinCurrent": "{{name}} (actual)",
   "pinsTitle": "Recursos fijados",
   "pinsSave": "Guardar borrador",
   "pinsSaved": "Se guardaron los recursos fijados en la revisión en borrador {{number}}.",
   "pinsDraft": "Cambia los recursos fijados de la revisión en borrador {{number}}. El resto del borrador no cambia.",
   "pinsNewDraft": "No hay ningún borrador abierto. Al guardar se inicia un borrador nuevo a partir de la revisión publicada {{number}} con estos recursos fijados.",
   "pinsEmpty": "No hay recursos fijados.",
   "pinAsset": "Recurso",
   "pinVersionLabel": "Versión",
   "chooseAsset": "Elija un recurso",
   "assetOption": "{{name}} (tipo: {{kind}})",
   "followCurrent": "Versión actual",
   "removePin": "Quitar este recurso fijado",
   "addPin": "Añadir recurso",
   "editPins": "Recursos",
   "pinsNewDraftButton": "Fijar recursos en un borrador nuevo"
  }
 }
});

// Conversation file spaces: the Files tab on Conversation detail, file versions and uploads, and the deployment's file space folder (AD3.8).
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
 "views": {
  "conversationDetail": {
   "tabsLabel": "Secciones de la conversación",
   "tabs": {
    "turns": "Turnos",
    "files": "Archivos"
   }
  },
  "runDetail": {
   "fileSpace": "Espacio de archivos",
   "openFiles": "Abrir archivos"
  }
 },
 "resources": {
  "deployments": {
   "fields": {
    "fileSpaceMountPath": "Carpeta del espacio de archivos"
   },
   "hints": {
    "fileSpaceMountPath": "Carpeta del espacio de trabajo de la ejecución que recibe los archivos compartidos de la conversación al empezar; sus cambios se escriben de vuelta al terminar. Valor predeterminado: files."
   }
  }
 },
 "errorCodes": {
  "InvalidFilePath": "Use una ruta relativa con barras normales y sin segmentos \".\" ni \"..\".",
  "FileTooLarge": "El archivo supera lo que permite el ajuste FileSpaces.MaxFileBytes.",
  "FileSpaceFull": "El espacio de archivos superaría el ajuste FileSpaces.MaxTotalBytes.",
  "TooManyFiles": "El espacio de archivos ya tiene tantos archivos como permite el ajuste FileSpaces.MaxFiles.",
  "StaleFileUpload": "La ejecución ya no tiene su concesión, así que sus cambios de archivos no se escribieron."
 },
 "common": {
  "fieldCodes": {
   "InvalidFilePath": "Use una ruta relativa con barras normales y sin segmentos \".\" ni \"..\"."
  },
  "serverText": {
   "fileSpaceFileTooLarge": "El archivo {{path}} ocupa {{size}} bytes; el límite es {{limit}} bytes (FileSpaces.MaxFileBytes).",
   "fileSpaceFull": "El espacio de archivos ocuparía más de {{limit}} bytes (FileSpaces.MaxTotalBytes).",
   "fileSpaceTooManyFiles": "El espacio de archivos ya tiene {{count}} archivos (FileSpaces.MaxFiles).",
   "fileNotFound": "No se encontró el archivo {{path}}."
  }
 },
 "components": {
  "files": {
   "title": "Archivos",
   "summary": "Archivos compartidos: {{count}} ({{size}})",
   "live": "En vivo",
   "polling": "Consulta periódica",
   "includeDeleted": "Mostrar archivos eliminados",
   "refresh": "Actualizar",
   "spaceId": "Espacio de archivos {{id}}",
   "emptyTitle": "Todavía no hay archivos",
   "emptyBody": "Aquí aparecen los archivos que los turnos escriben en la carpeta compartida o que usted sube abajo.",
   "emptyBodyDeleted": "No se ha escrito nada en la carpeta compartida de esta conversación, ni siquiera un archivo eliminado después.",
   "columns": {
    "path": "Ruta",
    "currentVersion": "Versión",
    "sizeBytes": "Tamaño",
    "mediaType": "Tipo de medio",
    "lastUpdateUtc": "Actualizado",
    "actions": "Acciones"
   },
   "deleted": "Eliminado",
   "version": "versión {{number}}",
   "versions": "Versiones",
   "download": "Descargar",
   "deleteLabel": "Eliminar {{path}}",
   "deletedToast": "Se eliminó {{path}}. Sus versiones se conservan.",
   "deleteTitle": "Eliminar archivo",
   "confirmDelete": "¿Eliminar {{path}} de los archivos compartidos? Los turnos siguientes no lo verán. Sus versiones se conservan y se pueden seguir descargando.",
   "versionsTitle": "Versiones de {{path}}",
   "noVersions": "Este archivo no tiene versiones.",
   "current": "Actual",
   "versionColumns": {
    "number": "Versión",
    "sizeBytes": "Tamaño",
    "mediaType": "Tipo de medio",
    "sha256": "Resumen SHA-256",
    "writtenBy": "Escrito por",
    "createdUtc": "Escrito",
    "actions": "Acciones"
   },
   "preview": "Vista previa",
   "previewTitle": "{{path}} (versión {{number}})",
   "emptyFile": "Esta versión está vacía.",
   "uploadTitle": "Subir archivos",
   "uploadHint": "Elija uno o más archivos y revise sus rutas. Una ruta que coincide con un archivo de la lista añade una versión nueva de ese archivo. Si un turno lo cambió después de cargar la lista, la subida se guarda a su lado con un nombre de conflicto en lugar de reemplazarlo.",
   "uploadCreated": "Se añadió {{path}} como versión {{version}}.",
   "uploadReplaced": "Se guardó {{path}} como versión {{version}}.",
   "uploadConflict": "{{requested}} cambió después de cargar la lista, así que la subida se guardó como {{path}}. Compare los dos archivos y elimine el que no necesite.",
   "chooseFiles": "Archivos para subir",
   "uploadColumns": {
    "path": "Ruta en la carpeta compartida",
    "replaces": "Reemplaza",
    "size": "Tamaño",
    "actions": "Quitar"
   },
   "replacesVersion": "Versión {{version}}",
   "newFile": "Archivo nuevo",
   "removeFile": "Quitar este archivo de la subida",
   "upload": "Subir",
   "uploading": "Subiendo...",
   "limitSetting": "El límite lo define el ajuste del servidor {{setting}}."
  }
 }
});

// Capability catalog: the Capabilities page, refresh, tool probes on harness profiles, and capabilities on revisions (AD4.8).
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
 "nav": {
  "items": {
   "capabilities": {
    "label": "Capacidades",
    "tip": "El catálogo de capacidades: agentes, herramientas MCP e integrados del harness que los agentes orquestadores pueden encontrar y usar, con indicaciones de coste y latencia."
   }
  }
 },
 "enums": {
  "capabilityKind": {
   "Agent": "Agente",
   "McpTool": "Herramienta MCP",
   "HarnessBuiltIn": "Integrado del harness"
  },
  "capabilityOrigin": {
   "Derived": "Derivada",
   "Manual": "Manual"
  },
  "capabilityHintStatus": {
   "Unknown": "Desconocido",
   "Known": "Conocido"
  },
  "runBlockedReason": {
   "NoToolWorker": "Ningún nodo de trabajo con la herramienta"
  },
  "resourceType": {
   "ConversationFileSpace": "Espacio de archivos de conversación",
   "Capability": "Capacidad"
  }
 },
 "errorCodes": {
  "InvalidJsonSchema": "Un esquema no es un JSON Schema válido. Corrige el esquema de entrada o de salida y vuelve a guardar.",
  "NameConflict": "Otra capacidad manual ya usa este nombre. Elige un nombre distinto.",
  "CapabilityDerived": "Esta capacidad se deriva de su origen y lo sigue, así que no se puede editar ni eliminar aquí. Cambia el origen.",
  "InvalidTags": "Usa como máximo 32 etiquetas, de 1 a 64 caracteres cada una.",
  "TooManyRequirements": "Usa como máximo 16 requisitos de etiqueta de nodo."
 },
 "common": {
  "fieldCodes": {
   "InvalidJsonSchema": "No es un JSON Schema válido.",
   "InvalidTags": "Usa como máximo 32 etiquetas, de 1 a 64 caracteres cada una.",
   "TooManyRequirements": "Usa como máximo 16 requisitos de etiqueta de nodo."
  },
  "serverText": {
   "capabilityDerivedEdit": "La capacidad {{name}} se deriva de su origen y lo sigue. Cambia el origen.",
   "capabilityDerivedDelete": "La capacidad {{name}} se deriva de su origen y desaparece con él, así que no se puede eliminar directamente.",
   "capabilityShared": "La capacidad {{name}} la comparten todos los inquilinos y viene de una conexión integrada, así que no se puede cambiar.",
   "capabilityNameConflict": "Ya existe una capacidad manual llamada {{name}}.",
   "capabilitySecretsDenied": "No tienes permiso para usar los secretos que envía el servidor MCP {{server}}, así que no se listaron sus herramientas.",
   "capabilityNoStdioWorker": "Ningún nodo de trabajo listo tiene activados los diagnósticos MCP de stdio (GARRISON_WORKER_MCP_TESTS_ENABLED), así que no se pudieron listar las herramientas del servidor stdio.",
   "capabilityRefreshFailed": "La actualización falló el {{when}}: {{error}}",
   "capabilityMissingTools": "Faltan herramientas necesarias: {{tools}}.",
   "capabilityProbeShadowed": "Los nodos de trabajo sondean {{name}} como {{probe}}, que otra conexión definió antes. La definición de esta conexión no se sondea."
  }
 },
 "components": {
  "blocked": {
   "reasons": {
    "NoToolWorker": "El agente de esta ejecución usa {{tools}} y ningún nodo de trabajo listo capaz de ejecutar {{harness}} la informa. Instala la herramienta en el host de un nodo de trabajo para que su sonda informe la etiqueta de nodo garrison.io/tool-{name}=true, o añade esa etiqueta a mano a un nodo de trabajo."
   }
  },
  "revisions": {
   "columns": {
    "capabilities": "Capacidades"
   }
  },
  "capabilities": {
   "noSource": "Entrada manual",
   "shared": "Compartida",
   "hintsLine": "Mediana {{median}}, p90 {{p90}}, {{cost}} por ejecución",
   "hintsLineNoCost": "Mediana {{median}}, p90 {{p90}}, sin coste registrado",
   "hintsTitle": "Indicaciones de coste y latencia",
   "noCost": "Sin coste registrado",
   "windowDays_one": "{{count}} día",
   "windowDays_other": "{{count}} días",
   "refreshWarning": "Falló la última actualización del origen de esta entrada.",
   "requirementsTitle": "Etiquetas de nodo que necesita una ejecución",
   "noRequirements": "Ninguna. Las ejecuciones que usan esta capacidad pueden ir a cualquier nodo de trabajo.",
   "noSchema": "Sin esquema",
   "fields": {
    "kind": "Tipo",
    "origin": "Origen",
    "source": "Fuente",
    "lastRefreshedUtc": "Última actualización",
    "tags": "Etiquetas",
    "id": "Identificador",
    "summary": "Resumen",
    "hintStatus": "Estado",
    "sampleSize": "Ejecuciones resumidas",
    "medianDurationMs": "Duración mediana",
    "p90DurationMs": "Duración p90",
    "meanCostUsd": "Coste medio",
    "windowDays": "Ventana",
    "computedUtc": "Calculado",
    "inputSchema": "Esquema de entrada",
    "outputSchema": "Esquema de salida"
   },
   "refreshTitle": "Actualizar el catálogo de capacidades",
   "refreshHint": "Garrison vuelve a derivar las entradas de agentes y de integrados del harness, lista las herramientas de cada servidor MCP (los servidores stdio, a través de un nodo de trabajo con los diagnósticos de stdio activados) y recalcula las indicaciones de los agentes. Para listar un servidor se le envían los secretos que nombran sus plantillas, así que necesitas permiso para usarlos.",
   "refreshServer": "Servidores MCP que listar",
   "refreshAll": "Todos los servidores MCP activos",
   "refreshRun": "Actualizar ahora",
   "refreshing": "Actualizando...",
   "refreshDone": "El catálogo de capacidades está al día.",
   "refreshPartial_one": "El catálogo se actualizó, pero no se pudo listar {{count}} servidor MCP.",
   "refreshPartial_other": "El catálogo se actualizó, pero no se pudieron listar {{count}} servidores MCP.",
   "refresh": {
    "agents": "Entradas de agente cambiadas",
    "harnessBuiltIns": "Entradas de integrados cambiadas",
    "hints": "Indicaciones recalculadas",
    "servers": "Servidores MCP listados",
    "tools": "Entradas de herramienta escritas",
    "removed": "Entradas de herramienta eliminadas",
    "failed": "Servidores que fallaron",
    "noServers": "No se listó ningún servidor MCP.",
    "failedBadge": "Fallido",
    "listedBadge": "Listado",
    "columns": {
     "server": "Servidor MCP",
     "status": "Resultado",
     "tools": "Herramientas",
     "removed": "Eliminadas",
     "warned": "Conservadas con una advertencia",
     "error": "Error"
    }
   },
   "errors": {
    "nameLength": "Usa de 1 a {{max}} caracteres.",
    "summaryLength": "Usa como máximo {{max}} caracteres.",
    "tags": "Usa como máximo {{max}} etiquetas, de 1 a {{length}} caracteres cada una.",
    "requirementCount": "Usa como máximo {{max}} requisitos de etiqueta de nodo.",
    "requirement": "Cada requisito necesita una clave de etiqueta de nodo de 1 a {{max}} caracteres.",
    "toolNeedsServer": "Elige el servidor MCP al que pertenece la herramienta.",
    "probeCount": "Una conexión tiene como máximo {{max}} sondas de herramientas.",
    "probeName": "El nombre de la herramienta tiene de 1 a 63 letras minúsculas, dígitos, puntos y guiones, y empieza por una letra o un dígito.",
    "probeDuplicate": "Otra sonda de este perfil se llama {{name}}.",
    "probeExecutable": "El ejecutable es un nombre de archivo simple que se encuentra en el PATH (letras, dígitos, puntos, guiones bajos, signos más y guiones), sin carpeta.",
    "probeArgument": "No elijas ningún argumento o elige uno de {{allowed}}.",
    "probeDescription": "Usa como máximo {{max}} caracteres."
   },
   "draftTitle": "Capacidades",
   "draftSave": "Guardar borrador",
   "draftSaved": "Se guardaron las capacidades en la revisión en borrador {{number}}.",
   "draftEdit": "Cambia las capacidades de la revisión en borrador {{number}}. El resto del borrador queda como está.",
   "draftNew": "No hay ningún borrador abierto. Al guardar se inicia un borrador nuevo a partir de la revisión publicada {{number}} con estas capacidades.",
   "draftPlacementHint": "Un integrado del harness indicado aquí añade su etiqueta de nodo a las ejecuciones de este agente, así que solo van a nodos de trabajo que informaron la herramienta.",
   "draftEmpty": "Esta revisión no usa ninguna capacidad.",
   "notInCatalog": "No está en el catálogo",
   "removeName": "Quitar {{name}}",
   "chooseName": "Elige una capacidad",
   "nameOption": "{{name}} ({{kinds}})",
   "addName": "Añadir capacidad",
   "newDraftButton": "Elegir capacidades en un borrador nuevo",
   "editDraft": "Capacidades"
  }
 },
 "resources": {
  "capabilities": {
   "title": "Capacidades",
   "subtitle": "Agentes, herramientas MCP e integrados del harness que los agentes orquestadores pueden encontrar y usar, con indicaciones de coste y latencia.",
   "add": "Añadir capacidad",
   "create": "Crear capacidad",
   "edit": "Editar capacidad",
   "view": "Detalles de la capacidad",
   "deleteTitle": "Eliminar capacidad",
   "emptyTitle": "Todavía no hay capacidades",
   "emptyBody": "Publica una revisión de agente, registra un servidor MCP o añade una sonda de herramienta a una conexión y luego actualiza. También puedes añadir una entrada manual.",
   "columns": {
    "name": "Nombre",
    "kind": "Tipo",
    "origin": "Origen",
    "summary": "Resumen",
    "source": "Fuente",
    "hints": "Indicaciones",
    "tags": "Etiquetas",
    "lastRefreshedUtc": "Última actualización",
    "id": "Identificador",
    "createdUtc": "Creada"
   },
   "fields": {
    "name": "Nombre",
    "kind": "Tipo",
    "summary": "Resumen",
    "sourceAgentId": "Agente al que representa",
    "sourceMcpServerId": "Servidor MCP al que pertenece",
    "sourceToolName": "Nombre de la herramienta en ese servidor",
    "tags": "Etiquetas",
    "requirements": "Etiquetas de nodo que necesita una ejecución",
    "inputSchema": "Esquema de entrada",
    "outputSchema": "Esquema de salida"
   },
   "hints": {
    "kind": "Las entradas manuales pueden ser de cualquier tipo, por ejemplo un servicio de conversión al que los agentes llegan mediante una skill.",
    "requirements": "Una ejecución de un agente que usa esta capacidad solo va a nodos de trabajo que tengan todas estas etiquetas de nodo.",
    "sourceMcpServerId": "Opcional. Un token de ejecución solo ve una entrada que nombra un servidor cuando su despliegue vincula ese servidor.",
    "inputSchema": "Un JSON Schema, por ejemplo {\"type\": \"object\"}. Déjalo vacío si la capacidad recibe texto libre."
   },
   "tagFilter": "Etiqueta",
   "refresh": "Actualizar",
   "warningBadge": "Actualización fallida",
   "warnings_one": "{{count}} entrada conservó su último contenido válido porque falló la última actualización de su origen. Ábrela para ver el motivo.",
   "warnings_other": "{{count}} entradas conservaron su último contenido válido porque falló la última actualización de su origen. Abre una para ver el motivo.",
   "noSourceOption": "Ninguno",
   "requirementKey": "Etiqueta de nodo",
   "requirementValue": "Valor"
  },
  "harnessProfiles": {
   "fields": {
    "toolProbes": "Sondas de herramientas",
    "probeName": "Nombre de la herramienta",
    "probeExecutable": "Ejecutable",
    "probeArgument": "Argumento",
    "probeDescription": "Descripción"
   },
   "columns": {
    "toolProbes": "Sondas de herramientas"
   },
   "hints": {
    "toolProbes": "Herramientas que este harness puede usar cuando el host del nodo de trabajo las tiene. Los nodos de trabajo ejecutan cada sonda antes de registrarse e informan las herramientas que responden como etiquetas de nodo garrison.io/tool-{name}=true."
   },
   "addToolProbe": "Añadir sonda de herramienta",
   "probeNoArgument": "Sin argumento"
  }
 }
});

// Fan-out groups in the run tree of Run detail: status, join policy, budget, members, and Cancel group (AD5.8).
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
 "enums": {
  "fanOutGroupStatus": {
   "Running": "En ejecución",
   "Joined": "Reunido",
   "TimedOut": "Tiempo agotado",
   "BudgetExceeded": "Presupuesto superado",
   "Cancelled": "Cancelado"
  },
  "fanOutJoinPolicy": {
   "All": "Todos",
   "Any": "Cualquiera",
   "Quorum": "Quórum"
  },
  "resourceType": {
   "FanOutGroup": "Grupo de fan-out"
  }
 },
 "views": {
  "runDetail": {
   "fanOutGroup": "Grupo de fan-out"
  }
 },
 "components": {
  "fanOut": {
   "group": "Grupo de fan-out",
   "groupTitle": "Grupo de fan-out {{id}}",
   "otherChildren": "Otras ejecuciones secundarias",
   "detailsUnavailable": "No se pudieron cargar los detalles del grupo, así que solo se muestran sus ejecuciones miembro.",
   "policy": "Política de reunión",
   "quorumPolicy": "{{policy}}: {{quorum}} de {{total}}",
   "progress": "Progreso",
   "progressValue": "{{finished}} de {{total}} terminados, {{succeeded}} con éxito",
   "cost": "Costo",
   "tokens": "Tokens",
   "usedOf": "{{used}} de {{limit}}",
   "noLimit": "{{used}} (sin límite)",
   "deadline": "Plazo",
   "noDeadline": "Ninguno",
   "started": "Inicio",
   "completed": "Fin",
   "pending": "Aún en ejecución: {{labels}}",
   "failed": "Sin éxito: {{labels}}",
   "live": "En vivo",
   "polling": "Consulta periódica",
   "cancel": "Cancelar grupo",
   "cancelTitle": "Cancelar grupo de fan-out",
   "confirmCancel": "¿Cancelar el grupo de fan-out {{id}}? Los miembros que siguen en ejecución se cancelan y la ejecución principal verá el grupo como cancelado.",
   "cancelledToast": "Se canceló el grupo de fan-out {{id}}.",
   "columns": {
    "label": "Etiqueta",
    "agent": "Agente",
    "status": "Estado",
    "costUsd": "Costo",
    "tokens": "Tokens",
    "run": "Ejecución"
   }
  }
 },
 "common": {
  "serverText": {
   "fanOutParentEnded": "La ejecución principal terminó o se canceló.",
   "fanOutCostExceeded": "Los miembros gastaron {{cost}} USD, por encima del presupuesto de {{budget}} USD.",
   "fanOutTokensExceeded": "Los miembros usaron {{tokens}} tokens, por encima del presupuesto de {{budget}}.",
   "fanOutTimedOut": "Se agotó el tiempo límite del grupo de {{seconds}} segundos con {{running}} miembros aún en ejecución.",
   "fanOutAnySucceeded": "Un miembro tuvo éxito.",
   "fanOutNoneSucceeded": "Todos los miembros terminaron y ninguno tuvo éxito.",
   "fanOutQuorumMet": "{{succeeded}} miembros tuvieron éxito y se alcanzó el quórum de {{quorum}}.",
   "fanOutQuorumUnreachable": "Fallaron demasiados miembros para alcanzar el quórum de {{quorum}}.",
   "fanOutAllFinished": "Todos los miembros terminaron.",
   "fanOutCancelledByTool": "La ejecución principal lo canceló con garrison_cancel_fan_out.",
   "fanOutCancelledBy": "Cancelado por {{who}}."
  }
 }
});

// Agentic apps: the Apps tab, its editor, graph, link, delegation, revisions, and promotion (AD6.11).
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
 "nav": {
  "items": {
   "apps": {
    "label": "Aplicaciones",
    "tip": "Aplicaciones agénticas: grupos de agentes tras una sola interfaz de chat para usuarios finales, con su grafo de llamadas, delegación, revisiones y URL para compartir."
   }
  }
 },
 "enums": {
  "appAuthMode": {
   "TenantUsers": "Usuarios del inquilino",
   "AppUsers": "Usuarios de la aplicación",
   "Anonymous": "Anónimo"
  },
  "resourceType": {
   "AgenticApp": "Aplicación agéntica"
  }
 },
 "errorCodes": {
  "AppSlugTaken": "Otra aplicación ya usa este slug de URL. Los slugs son únicos en todo el clúster, así que elige otro.",
  "NoPublishedRevision": "No hay ninguna revisión publicada que usar. Publica una primero.",
  "AgentInUse": "Este agente es miembro de una aplicación agéntica. Quítalo antes de la aplicación."
 },
 "common": {
  "fieldCodes": {
   "InvalidName": "Usa de 1 a 64 letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.",
   "InvalidSlug": "Usa de 2 a 63 letras minúsculas, dígitos y guiones, empezando con una letra o un dígito.",
   "UnknownAgent": "No existe ese agente en este inquilino.",
   "DuplicateMember": "Cada agente puede ser miembro una sola vez.",
   "EntryNotMember": "El agente de entrada debe ser uno de los miembros.",
   "EdgeNotMember": "Los dos extremos de una llamada deben ser miembros de la aplicación.",
   "SelfEdge": "Un miembro no puede llamarse a sí mismo.",
   "AppGraphCycle": "Las llamadas entre miembros forman un ciclo. Quita una de las llamadas del bucle.",
   "UnreachableMember": "Todos los miembros deben ser alcanzables desde el agente de entrada a través de llamadas.",
   "UnreachableMemberNamed": "El agente de entrada no puede alcanzar estos miembros a través de llamadas: {{names}}. Añade una llamada a cada uno de ellos o quítalos.",
   "UnknownEnvironment": "Este entorno no existe en el inquilino.",
   "InvalidEntryDeployment": "Elige un despliegue del agente de entrada en este entorno.",
   "DuplicateEnvironment": "Indica cada entorno una sola vez.",
   "InvalidColor": "Usa un color con el formato #RRGGBB, por ejemplo #1F6FEB.",
   "UnknownAsset": "No existe ese recurso de agente en este inquilino.",
   "Required": "Este campo es obligatorio.",
   "TooMany": "Aquí hay demasiados elementos."
  },
  "serverText": {
   "appNameConflict": "Ya existe una aplicación llamada {{name}}.",
   "appSlugTaken": "El slug de URL {{slug}} ya está en uso. Los slugs son únicos en todo el clúster, así que elige otro.",
   "appNoPublishedRevision": "La aplicación {{name}} no tiene ninguna revisión publicada que promover.",
   "appMemberNotPublished": "El miembro {{name}} no tiene ninguna revisión publicada que fijar. Publica una primero.",
   "appRevisionPublished": "La revisión {{number}} de la aplicación {{name}} ya está publicada.",
   "appNoTargetDeployments": "El miembro {{member}} no tiene ningún despliegue en el entorno {{environment}}. Crea uno allí primero. No se promovió nada.",
   "agentInApps": "El agente {{agent}} es miembro de {{apps}}. Quítalo antes de la aplicación."
  }
 },
 "components": {
  "form": {
   "pickColor": "Elige un color para {{field}}"
  },
  "apps": {
   "graph": {
    "empty": "Añade miembros para ver el grafo de la aplicación.",
    "summary": "Grafo de la aplicación con {{members}} miembros y {{edges}} llamadas",
    "edgeFanOut": "{{caller}} llama a {{callee}}, también varias veces a la vez",
    "edgeSingle": "{{caller}} llama a {{callee}}, una llamada cada vez",
    "entryNode": "{{name}}, el agente de entrada",
    "unreachableNode": "{{name}}, que el agente de entrada no puede alcanzar",
    "entry": "agente de entrada",
    "unreachable": "no alcanzable",
    "legendFanOut": "Llamadas en paralelo permitidas",
    "legendSingle": "Una llamada cada vez"
   },
   "share": {
    "noSlug": "Da a la aplicación un nombre o un slug de URL para obtener su enlace.",
    "open": "Abrir",
    "copy": "Copiar la URL de la aplicación",
    "inactive": "La aplicación está inactiva, así que el enlace no funciona hasta que la vuelvas a activar.",
    "signIn": {
     "TenantUsers": "Cualquier usuario activo de este inquilino puede iniciar sesión.",
     "AppUsers": "Solo pueden iniciar sesión los usuarios que tienen el rol AppUser en esta aplicación.",
     "Anonymous": "Cualquiera con el enlace puede usar la aplicación sin iniciar sesión. Los usuarios con sesión iniciada también pueden usarla.",
     "AnonymousDisabled": "Se eligió Anónimo pero no está activado, así que nadie entra sin iniciar sesión y solo pueden iniciar sesión los usuarios del inquilino con acceso."
    }
   },
   "delegation": {
    "title": "Delegación a partir del grafo de la aplicación",
    "intro": "Las llamadas de la aplicación son su política de delegación. Cada miembro debe permitir exactamente los miembros a los que llama, con una profundidad máxima que cubra la cadena más larga por debajo de él. Los miembros cuya revisión publicada dice otra cosa están desviados.",
    "apply": "Escribir borradores",
    "applying": "Escribiendo borradores...",
    "applied": "Se escribieron {{drafts}} revisiones en borrador; se omitieron {{skipped}} miembros.",
    "appliedSummary": "Se escribieron {{drafts}} revisiones en borrador y no se publicó nada. Se omitieron {{skipped}} miembros. Revisa y publica los borradores en la pestaña Revisiones de cada agente.",
    "drifting_one": "La delegación publicada de {{count}} miembro difiere del grafo.",
    "drifting_other": "La delegación publicada de {{count}} miembros difiere del grafo.",
    "inSync": "La delegación publicada de todos los miembros coincide con el grafo.",
    "empty": "Esta aplicación no tiene miembros.",
    "notPublished": "Sin publicar",
    "drift": "Desviación",
    "inSyncBadge": "Sincronizado",
    "draftConflict": "Conflicto de borrador",
    "draft": "Borrador {{number}}",
    "review": "Los borradores aún no están en vigor. Abre cada agente, revisa el borrador en su pestaña Revisiones y publícalo.",
    "columns": {
     "member": "Miembro",
     "desiredMode": "Modo del grafo",
     "desiredAllowList": "Lista de permitidos del grafo",
     "desiredMaxDepth": "Profundidad del grafo",
     "publishedMode": "Modo publicado",
     "publishedAllowList": "Lista de permitidos publicada",
     "publishedMaxDepth": "Profundidad publicada",
     "status": "Estado"
    }
   },
   "revisions": {
    "title": "Revisiones de la aplicación",
    "intro": "Una revisión de la aplicación fija la última revisión publicada de cada miembro y copia las llamadas entre ellos. Publícala y luego promuévela para llevar todos los miembros juntos al siguiente entorno.",
    "changeNote": "Nota del cambio",
    "changeNotePlaceholder": "Qué cambió desde la última revisión",
    "take": "Crear revisión",
    "taking": "Creando...",
    "taken": "Se creó la revisión {{number}} de la aplicación.",
    "published": "Se publicó la revisión {{number}} de la aplicación.",
    "empty": "Aún no hay revisiones de la aplicación. Crea una cuando todos los miembros tengan una revisión publicada.",
    "promote": "Promover",
    "publish": "Publicar",
    "publishTitle": "Publicar la revisión {{number}} de la aplicación",
    "publishConfirm": "¿Publicar la revisión {{number}} de {{name}}? Una revisión publicada no puede cambiar y pasa a ser la que usan las promociones de forma predeterminada.",
    "pin": "{{name}}, revisión {{number}}",
    "columns": {
     "number": "Revisión",
     "state": "Estado",
     "members": "Miembros fijados",
     "edges": "Llamadas",
     "author": "Autor",
     "changeNote": "Nota del cambio",
     "publishedUtc": "Publicada",
     "actions": "Acciones"
    }
   },
   "promote": {
    "title": "Promover la aplicación",
    "intro": "La revisión fijada de cada miembro pasa a todos los despliegues de ese miembro en el entorno de destino, en un solo paso. Si un miembro no tiene ningún despliegue allí, no se mueve nada.",
    "revision": "Revisión de la aplicación",
    "latestRevision": "Última publicada",
    "promoted": "Se promovió la aplicación a {{target}}: {{deployments}} despliegues actualizados.",
    "denied": "No puedes promover a {{target}}. Para promover hace falta Ejecutar sobre Promoción en el entorno de destino."
   }
  }
 },
 "resources": {
  "apps": {
   "title": "Aplicaciones",
   "subtitle": "Grupos de agentes tras una sola interfaz de chat para usuarios finales. El agente de entrada habla con las personas y llama a los demás miembros según las llamadas de la aplicación.",
   "add": "Añadir aplicación",
   "create": "Crear aplicación",
   "edit": "Editar aplicación",
   "view": "Detalles de la aplicación",
   "deleteTitle": "Eliminar aplicación",
   "emptyTitle": "Aún no hay aplicaciones",
   "emptyBody": "Crea una aplicación con agentes que ya tienes: elige los miembros, el agente de entrada que habla con las personas y quién llama a quién.",
   "columns": {
    "name": "Nombre",
    "url": "URL de la aplicación",
    "entryAgentId": "Agente de entrada",
    "members": "Miembros",
    "liveEnvironment": "Entorno en uso",
    "authMode": "Inicio de sesión",
    "active": "Estado",
    "description": "Descripción",
    "id": "ID",
    "lastUpdateUtc": "Actualizada",
    "createdUtc": "Creada"
   },
   "fields": {
    "name": "Nombre",
    "slug": "Slug de URL",
    "description": "Descripción",
    "active": "Activa",
    "members": "Miembros",
    "membersItems": {
     "agentId": "Agente",
     "role": "Rol"
    },
    "entryAgentId": "Agente de entrada",
    "edges": "Llamadas entre miembros",
    "edgesItems": {
     "callerAgentId": "Llamante",
     "calleeAgentId": "Llamado",
     "fanOutAllowed": "Llamadas en paralelo permitidas"
    },
    "graph": "Grafo",
    "environments": "Despliegue de entrada por entorno",
    "environmentsItems": {
     "environment": "Entorno",
     "deploymentId": "Despliegue de entrada"
    },
    "liveEnvironment": "Entorno en uso",
    "authMode": "Quién puede usar la aplicación",
    "anonymousEnabled": "Permitir uso anónimo",
    "showOperatorDetail": "Mostrar llamadas a herramientas y razonamiento a los usuarios finales",
    "share": "Enlace para compartir",
    "displayName": "Nombre visible",
    "logoAssetId": "Logotipo",
    "primaryColor": "Color principal",
    "accentColor": "Color de acento",
    "welcomeText": "Texto de bienvenida"
   },
   "hints": {
    "slug": "La aplicación está en /apps/{slug}/. Déjalo vacío para usar el nombre. Los slugs son únicos en todo el clúster.",
    "members": "Los agentes de la aplicación. El rol es una nota breve sobre lo que hace cada uno.",
    "entryAgentId": "El miembro que habla con los usuarios finales. Todos los demás miembros deben ser alcanzables desde él.",
    "edges": "Quién puede llamar a quién. Las llamadas no deben formar un bucle y se convierten en la política de delegación de cada miembro.",
    "environments": "El despliegue del agente de entrada que usa la aplicación en cada entorno. Sin uno, la aplicación usa allí el primer despliegue activo del agente de entrada, por orden de nombre.",
    "liveEnvironment": "El entorno con el que habla la interfaz de la aplicación.",
    "anonymousEnabled": "Necesario para el inicio de sesión Anónimo. Las sesiones anónimas son cortas y tienen límite de frecuencia.",
    "showOperatorDetail": "Los usuarios finales siempre ven respuestas, resultados y errores. Actívalo para mostrar también las llamadas a herramientas, el razonamiento y el progreso.",
    "logoAssetId": "La primera imagen de la versión actual del recurso.",
    "welcomeText": "Se muestra a los usuarios finales antes de que envíen su primer mensaje."
   },
   "steps": {
    "general": "Aplicación",
    "members": "Miembros y llamadas",
    "environments": "Entornos",
    "access": "Inicio de sesión y enlace",
    "branding": "Imagen de marca"
   },
   "actions": {
    "delegation": "Delegación",
    "revisions": "Revisiones y promoción"
   },
   "errors": {
    "nameTaken": "Otra aplicación de este inquilino ya usa este nombre."
   },
   "addMember": "Añadir miembro",
   "addEdge": "Añadir llamada",
   "addEnvironment": "Añadir entorno",
   "chooseAgent": "Elige un agente",
   "chooseEntry": "Elige un miembro",
   "rolePlaceholder": "Qué hace este miembro",
   "noEntryDeployment": "Primer despliegue activo",
   "noLogo": "Sin logotipo",
   "displayNamePlaceholder": "Se muestra en el encabezado de la aplicación"
  }
 }
});

// Agent studio: the Studio tab, the draft workspace, the architect dialogs, the playground, the compile preview, and the architect prompt panel (AD7.10, AD7.16, AD9.2, AD9.3).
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
 "nav": {
  "items": {
   "studio": {
    "label": "Estudio",
    "tip": "Estudio de agentes: diseña agentes y aplicaciones en borradores con el arquitecto de agentes, pruébalos en la zona de pruebas y solicita que se aplique un borrador."
   }
  }
 },
 "enums": {
  "resourceType": {
   "StudioDraft": "Borrador del estudio"
  },
  "approvalKind": {
   "DraftApply": "Aplicación de borrador"
  },
  "studioDraftStatus": {
   "Open": "Abierto",
   "PendingApproval": "Pendiente de aprobación",
   "Applied": "Aplicado",
   "Discarded": "Descartado"
  },
  "studioDraftOperation": {
   "Upsert": "Crear o actualizar",
   "Delete": "Eliminar"
  },
  "studioDiffChange": {
   "Create": "Crear",
   "Update": "Actualizar",
   "Delete": "Eliminar",
   "Unchanged": "Sin cambios",
   "Failed": "Con errores"
  }
 },
 "errorCodes": {
  "DraftVersionConflict": "El borrador cambió desde que lo leíste. Vuelve a leerlo y reintenta.",
  "DraftNotOpen": "El borrador no está abierto, así que no puede cambiar. Solo un borrador abierto admite ediciones.",
  "DraftStale": "La configuración activa cambió después de que el borrador partiera de ella. Actualiza los elementos obsoletos y vuelve a solicitar la aplicación.",
  "DraftInvalid": "El borrador tiene documentos que no se validan. Corrige primero los elementos marcados Con errores.",
  "DraftEmpty": "El borrador no tiene elementos, así que no hay nada que aplicar.",
  "ApproverLacksPermission": "No puedes permitir este borrador: hace falta Create sobre Manifest y Delete sobre cada tipo que el borrador elimina.",
  "AgentNotLive": "Ese agente es nuevo en este borrador. Aplica el borrador antes de probar el agente en la zona de pruebas.",
  "NotAnArchitectDeployment": "Solo los despliegues de arquitecto aceptan un prompt de arquitecto: despliegues de agent-architect o con acceso a borradores.",
  "InvalidArchitectPrompt": "Ese prompt no puede ser un prompt de arquitecto. Elige una plantilla System de este inquilino.",
  "PromptTemplateInUse": "Esta plantilla de prompt está vinculada a despliegues. Cámbialos primero a otra plantilla.",
  "ReservedEnvironment": "El entorno de borrador está reservado para la zona de pruebas.",
  "NoDeploymentInEnvironment": "El agente no tiene ningún despliegue en ese entorno."
 },
 "views": {
  "studio": {
   "title": "Estudio",
   "subtitle": "Diseña agentes y aplicaciones en borradores. Nada cambia en la configuración activa hasta que una persona aprueba aplicar un borrador.",
   "newDraft": "Nuevo borrador",
   "refresh": "Actualizar",
   "search": "Buscar títulos",
   "scopeLabel": "Borradores de quién",
   "scopes": {
    "mine": "Míos",
    "all": "Todos"
   },
   "statusLabel": "Estado",
   "columns": {
    "title": "Título",
    "status": "Estado",
    "owner": "Propietario",
    "targetApp": "Aplicación de destino",
    "items": "Elementos",
    "version": "Versión",
    "updated": "Actualizado"
   },
   "open": "Abrir",
   "discard": "Descartar",
   "discardTitle": "Descartar borrador",
   "discardMessage": "¿Descartar {{title}}? Un borrador descartado ya no puede cambiar ni aplicarse.",
   "discardPendingMessage": "¿Descartar {{title}}? Su aprobación de aplicación se cancela y el borrador ya no puede cambiar ni aplicarse.",
   "discarded": "{{title}} descartado.",
   "emptyTitle": "No hay borradores",
   "emptyBody": "Empieza un borrador, vacío o a partir de una aplicación existente, y diséñalo con el arquitecto de agentes.",
   "emptyFiltered": "Ningún borrador coincide con estos filtros.",
   "untitled": "Borrador sin título"
  },
  "studioDraft": {
   "title": "Borrador del estudio",
   "notFoundTitle": "Borrador no encontrado",
   "notFoundBody": "El borrador no existe, o no tienes permiso para leerlo.",
   "back": "Todos los borradores",
   "version": "Versión {{version}}",
   "live": "En vivo",
   "polling": "Consultando",
   "architect": "Arquitecto",
   "tabsLabel": "Espacio de trabajo del borrador",
   "tabs": {
    "architect": "Arquitecto",
    "items": "Elementos",
    "graph": "Grafo",
    "apply": "Comparar y aplicar",
    "playground": "Zona de pruebas",
    "preview": "Vista previa de compilación",
    "prompts": "Prompt del arquitecto"
   },
   "notOpen": {
    "PendingApproval": "Este borrador espera una decisión sobre su aplicación, así que no puede cambiar. Deniega la aprobación o descarta el borrador para volver a cambiarlo.",
    "Applied": "Este borrador se aplicó a la configuración activa y ya no puede cambiar. Empieza un borrador nuevo para más cambios.",
    "Discarded": "Este borrador se descartó y ya no puede cambiar.",
    "other": "Este borrador no puede cambiar en este momento."
   },
   "liveNotice": "El borrador pasó a la versión {{version}} ({{status}}).",
   "liveChanged": "Cambiado: {{items}}.",
   "removedTag": "quitado",
   "dismissNotice": "Ocultar"
  }
 },
 "components": {
  "studio": {
   "newDraft": {
    "title": "Nuevo borrador",
    "intro": "Un borrador contiene los documentos de manifiesto que editáis tú y el arquitecto de agentes. Empieza vacío o a partir de una aplicación existente con todo lo que referencia.",
    "titleField": "Título",
    "titlePlaceholder": "Aplicación de investigación con un redactor",
    "fromApp": "Partir de una aplicación",
    "emptyDraft": "Borrador vacío",
    "fromAppHint": "La aplicación, sus miembros, sus despliegues, prompts y assets se convierten en elementos. Cada uno recuerda la versión activa de la que partió, para que el estudio detecte cambios posteriores.",
    "create": "Crear borrador",
    "creating": "Creando...",
    "created": "Borrador {{title}} iniciado."
   },
   "architect": {
    "title": "Nuevo arquitecto",
    "intro": "El arquitecto de agentes diseña agentes y aplicaciones en tus borradores. Dale un despliegue: un perfil de harness, un modelo y el prompt con el que trabaja. Solo edita tus borradores y nunca los aplica.",
    "name": "Nombre del despliegue",
    "harnessProfile": "Conexión",
    "chooseProfile": "Elige una conexión",
    "model": "Modelo",
    "modelHint": "Déjalo vacío para usar el modelo predeterminado de la conexión.",
    "prompt": "Prompt del arquitecto",
    "defaultPrompt": "{{name}} (predeterminado)",
    "preview": "Vista previa del prompt",
    "previewEmpty": "Elige un prompt para verlo renderizado.",
    "cloneLink": "Clona este prompt para cambiarlo",
    "noAgent": "Este inquilino no tiene ningún agente llamado {{name}}, así que no se puede crear un arquitecto. Pregunta a un administrador.",
    "create": "Crear arquitecto",
    "creating": "Creando...",
    "created": "Arquitecto {{name}} creado."
   },
   "chat": {
    "title": "Arquitecto",
    "architect": "Despliegue de arquitecto",
    "chooseArchitect": "Elige un arquitecto",
    "newArchitect": "Nuevo arquitecto",
    "noArchitect": "Todavía no hay ningún despliegue de arquitecto. Crea uno para diseñar con el arquitecto de agentes.",
    "openConversation": "Abrir conversación",
    "newConversation": "Nueva conversación",
    "you": "Tú",
    "architectSays": "Arquitecto",
    "openRun": "Ejecución",
    "thinking": "Trabajando...",
    "empty": "Dile al arquitecto qué construir. El primer mensaje le indica en qué borrador trabajar.",
    "pickFirst": "Elige o crea un arquitecto para empezar.",
    "message": "Mensaje",
    "placeholder": "Diseña una aplicación de investigación: un planificador que reparte el trabajo entre dos investigadores y un redactor.",
    "firstHint": "Inicia una conversación con este arquitecto sobre este borrador.",
    "continueHint": "Continúa la conversación. Ctrl+Enter o Cmd+Enter envía.",
    "send": "Enviar"
   },
   "items": {
    "title": "Elementos",
    "titleCount": "Elementos ({{total}})",
    "add": "Añadir elemento",
    "addConfirm": "Abrir editor",
    "columns": {
     "kind": "Tipo",
     "name": "Nombre",
     "operation": "Operación",
     "stale": "Obsoleto",
     "updated": "Actualizado"
    },
    "stale": "Obsoleto",
    "empty": "Todavía no hay elementos. Añade uno o pídeselo al arquitecto.",
    "remove": "Quitar",
    "removeTitle": "Quitar elemento",
    "removeMessage": "¿Quitar {{item}} del borrador? La configuración activa no cambia.",
    "removed": "{{item}} quitado.",
    "saved": "{{item}} guardado. El borrador está en la versión {{version}}.",
    "editorTitle": "Editar {{item}}",
    "newEditorTitle": "Nuevo elemento {{item}}",
    "document": "Documento de manifiesto",
    "versionHint": "Al guardar se envía la versión {{version}}, la que leíste. Si el borrador cambió desde entonces, se rechaza el guardado y tu texto se queda aquí.",
    "unsaved": "Cambios sin guardar",
    "errors": {
     "name": "Usa letras, dígitos, puntos, barras y guiones, empezando por una letra o un dígito.",
     "exists": "El borrador ya contiene {{kind}}/{{name}}.",
     "deleteKind": "Solo se pueden eliminar elementos Agent, Deployment, Pipeline y AgenticApp, no {{kind}}."
    },
    "conflict": {
     "title": "El borrador cambió mientras lo editabas: la versión {{from}} ahora es {{to}}.",
     "added": "Añadidos: {{items}}",
     "updated": "Editados: {{items}}",
     "removed": "Quitados: {{items}}",
     "status": "Su estado ahora es {{status}}.",
     "layout": "Solo cambió la disposición de su grafo.",
     "mine": "El elemento que editas también cambió. Compara tu texto con la nueva versión antes de volver a guardar.",
     "retry": "Tu texto sigue en el editor. Guarda de nuevo para aplicarlo a la nueva versión.",
     "dismiss": "Ocultar"
    }
   },
   "graph": {
    "title": "Grafo",
    "empty": "El borrador todavía no tiene aplicaciones ni agentes que dibujar.",
    "depth": "profundidad {{depth}}",
    "entryAgent": "Agente de entrada: {{name}}",
    "deleted": "Eliminado",
    "inDraft": "En el borrador",
    "loose": "Agentes sin aplicación",
    "capabilities": "Capacidades: {{list}}",
    "legend": "Cada llamada lleva la profundidad de delegación que necesita. Una línea continua permite llamadas en paralelo; una discontinua, una llamada cada vez. Las capacidades aparecen bajo el nombre de un agente."
   },
   "diff": {
    "title": "Comparar y aplicar",
    "refresh": "Actualizar comparación",
    "validate": "Validar",
    "validating": "Validando...",
    "requestApply": "Solicitar aplicación",
    "requesting": "Solicitando...",
    "requested": "Aplicación solicitada. Decide una persona con permiso para aplicar manifiestos.",
    "valid": "Válido: {{create}} para crear, {{update}} para actualizar, {{delete}} para eliminar, {{unchanged}} sin cambios.",
    "invalid": "No válido: {{failed}} con errores y {{stale}} obsoletos. Previsto: {{create}} para crear, {{update}} para actualizar, {{delete}} para eliminar, {{unchanged}} sin cambios.",
    "validOk": "El borrador es válido.",
    "validFailed": "El borrador no es válido. Revisa los elementos marcados Con errores u Obsoleto.",
    "empty": "El borrador no tiene elementos que comparar.",
    "columns": {
     "item": "Elemento",
     "change": "Cambio",
     "details": "Detalles"
    },
    "none": "(ninguno)",
    "approval": "Aprobación de aplicación",
    "allow": "Permitir",
    "deny": "Denegar",
    "allowed": "Permitido. El borrador se está aplicando.",
    "denied": "Denegado. El borrador vuelve a estar abierto.",
    "reason": "Motivo",
    "reasonPlaceholder": "Opcional, se guarda con la decisión",
    "waiting": "Esperando a una persona que pueda decidir aprobaciones y aplicar manifiestos.",
    "applied": "Aplicado como aplicación de manifiesto {{id}}."
   },
   "playground": {
    "title": "Zona de pruebas",
    "intro": "Cada turno guarda el documento del agente en el borrador como su revisión de borrador y lo ejecuta en un despliegue temporal de la zona de pruebas. No se publica nada y la configuración activa no cambia.",
    "agent": "Agente",
    "defaultAgent": "Agente de entrada ({{name}})",
    "defaultAgentShort": "Agente de entrada",
    "input": "Entrada",
    "answer": "Respuesta",
    "placeholder": "¿Qué debe hacer el agente?",
    "firstHint": "Inicia una conversación en la zona de pruebas.",
    "continueHint": "Continúa la conversación de la zona de pruebas.",
    "send": "Ejecutar turno",
    "turn": "Turno {{number}}, {{agent}}",
    "openRun": "Detalle de la ejecución",
    "conversation": "Conversación",
    "export": "Descargar transcripción",
    "reset": "Nueva conversación",
    "empty": "Todavía no hay turnos.",
    "exportDraft": "Borrador",
    "exportTurn": "Turno",
    "exportRun": "Ejecución"
   },
   "preview": {
    "title": "Vista previa de compilación",
    "intro": "Mira con qué empezaría una ejecución antes de desplegar: la línea de comandos, dónde se colocan los assets y el montaje del espacio de archivos. Los valores secretos se ocultan.",
    "deployment": "Despliegue",
    "chooseDeployment": "Elige un despliegue",
    "revision": "Revisión del agente",
    "deploymentRevision": "La revisión propia del despliegue",
    "revisionOption": "Revisión {{number}} ({{state}})",
    "environment": "Entorno",
    "deploymentEnvironment": "El entorno del despliegue",
    "input": "Entrada de ejemplo",
    "compiled": "{{deployment}} compilado con {{revision}}.",
    "assets": "Assets colocados ({{total}})",
    "noAssets": "La revisión no coloca ningún asset.",
    "columns": {
     "path": "Ruta",
     "asset": "Asset",
     "kind": "Tipo",
     "version": "Versión",
     "size": "Tamaño"
    },
    "fileSpace": "Espacio de archivos",
    "fileSpaceMount": "Montado en {{path}} con {{files}} archivos ahora (como máximo {{maxFiles}} archivos de hasta {{maxBytes}} cada uno).",
    "noFileSpace": "No hay ningún espacio de archivos montado, porque la ejecución no formaría parte de una conversación.",
    "redacted": "El servidor oculta los valores secretos en la línea de comandos, el entorno y los archivos."
   },
   "prompts": {
    "title": "Prompt del arquitecto",
    "templatesLink": "Abrir en Plantillas de prompt",
    "forArchitect": "Prompts que puede usar el arquitecto de agentes. Selecciona uno para {{architect}}.",
    "noArchitect": "Prompts que puede usar el arquitecto de agentes. Elige un arquitecto en la pestaña Arquitecto para asignarle uno.",
    "nextTurn": "Una nueva selección o una edición guardada surte efecto en el siguiente turno del arquitecto.",
    "current": "{{architect}} usa {{name}} y sigue su versión actual ({{version}}).",
    "currentPinned": "{{architect}} usa {{name}}, fijado en la versión {{version}}.",
    "inUse": "{{name}} no se puede eliminar mientras lo usen despliegues: {{deployments}}. Selecciona primero otro prompt para ellos.",
    "empty": "No hay prompts de arquitecto.",
    "columns": {
     "name": "Nombre",
     "description": "Descripción",
     "version": "Versión",
     "usedBy": "Usado por"
    },
    "default": "Predeterminado",
    "selectedBadge": "Seleccionado",
    "usedBy": "Arquitectos: {{total}}",
    "select": "Seleccionar",
    "selected": "{{architect}} usa {{name}} a partir de su siguiente turno.",
    "saved": "{{name}} guardado como nueva versión.",
    "editorTitle": "Editar {{name}} (versión {{version}})",
    "name": "Nombre",
    "description": "Descripción",
    "body": "Cuerpo del prompt",
    "preview": "Vista previa renderizada",
    "deleteMessage": "¿Eliminar {{name}}? Despliegues de arquitecto que lo usan: {{total}}. Un prompt en uso no se puede eliminar."
   }
  }
 }
});

// Studio canvas: the interactive graph, its toolbar, property panels, runtime per environment, and outline (AD8.2 to AD8.6).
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
 "components": {
  "studio": {
   "canvas": {
    "title": "Lienzo",
    "appPicker": "Aplicación",
    "flowLabel": "Lienzo de la aplicación {{app}}",
    "noApp": "El borrador todavía no contiene ninguna aplicación. Pídele una al arquitecto, o empieza un borrador a partir de una aplicación existente.",
    "calls": "Llamadas ({{total}})",
    "noCalls": "Todavía no hay llamadas. Arrastra desde el borde derecho de un agente hasta otro agente, o pulsa C en un agente e Intro en el otro.",
    "addLoose": "Añadir a la aplicación",
    "remove": "Quitar de la aplicación",
    "removeTitle": "Quitar agente de la aplicación",
    "removeMessage": "¿Quitar {{name}} de {{app}}? Sus llamadas también se quitan. El agente en sí se conserva, y la configuración activa no cambia hasta que se aplique el borrador.",
    "operationFailed": "Se rechazó la acción: {{operation}}.",
    "operations": {
     "AddMember": "Añadir un agente",
     "RemoveMember": "Quitar un agente",
     "Connect": "Conectar",
     "Disconnect": "Desconectar",
     "SetEntry": "Fijar el agente de entrada",
     "MoveNode": "Mover un agente"
    },
    "toolbar": {
     "label": "Acciones del lienzo",
     "addAgent": "Añadir agente",
     "addPlaceholder": "Nombre del agente",
     "role": "Rol",
     "rolePlaceholder": "Rol (opcional)",
     "add": "Añadir",
     "connect": "Conectar desde",
     "setEntry": "Convertir en agente de entrada",
     "remove": "Quitar",
     "disconnect": "Desconectar",
     "fit": "Ajustar vista"
    },
    "connectBar": {
     "message": "Conectando desde {{name}}. Elige el agente al que llama: haz clic en él, pulsa Intro sobre él o elígelo aquí.",
     "to": "Llama a",
     "fanOut": "Llamadas en paralelo",
     "confirm": "Conectar"
    },
    "keys": {
     "title": "Atajos de teclado",
     "tab": "Tab recorre los agentes en orden de lectura, empezando por el agente de entrada.",
     "select": "Intro o Espacio selecciona el agente enfocado y abre sus propiedades.",
     "connect": "C en un agente empieza una llamada desde él; C o Intro en otro agente la termina.",
     "entry": "E convierte el agente enfocado en el agente de entrada.",
     "remove": "Supr quita el agente enfocado de la aplicación, tras una confirmación.",
     "move": "Las teclas de flecha mueven un agente seleccionado; mantén Mayús para pasos más grandes. La posición se guarda tras una breve pausa.",
     "add": "N salta al campo Añadir agente.",
     "calls": "En la lista de llamadas, Intro selecciona una llamada, Supr la desconecta y F activa o desactiva las llamadas en paralelo.",
     "escape": "Escape cancela una llamada que hayas empezado."
    },
    "node": {
     "entry": "Entrada",
     "unreachable": "Inalcanzable",
     "connecting": "Llamando desde aquí"
    },
    "a11y": {
     "node": "Pulsa Intro o Espacio para seleccionar este agente y luego las teclas de flecha para moverlo. Pulsa C para conectarlo, E para convertirlo en el agente de entrada o Supr para quitarlo.",
     "edge": "Una llamada entre dos agentes. Selecciónala en la lista de llamadas debajo del lienzo.",
     "handle": "Punto de conexión",
     "moved": "Agente movido hacia {{direction}}. Nueva posición: {{x}}, {{y}}.",
     "directions": {
      "up": "arriba",
      "down": "abajo",
      "left": "la izquierda",
      "right": "la derecha"
     }
    },
    "announce": {
     "added": "{{name}} añadido a {{app}}.",
     "connectStart": "Conectando desde {{name}}. Ve al agente al que llama y pulsa Intro, o pulsa Escape para cancelar.",
     "connectCancelled": "Conexión cancelada.",
     "connected": "{{from}} ahora llama a {{to}}.",
     "disconnected": "{{from}} ya no llama a {{to}}.",
     "fanOutOn": "{{from}} ahora puede llamar a {{to}} en paralelo.",
     "fanOutOff": "{{from}} ahora llama a {{to}} de una en una.",
     "entry": "{{name}} es ahora el agente de entrada de {{app}}.",
     "removed": "{{name}} quitado de {{app}}.",
     "selfEdge": "Un agente no puede llamarse a sí mismo. Elige otro agente."
    },
    "summary": {
     "noApp": "No hay ninguna aplicación que describir.",
     "agents_one": "La aplicación {{app}} tiene {{count}} agente.",
     "agents_other": "La aplicación {{app}} tiene {{count}} agentes.",
     "callCount_one": "Hay {{count}} llamada entre ellos.",
     "callCount_other": "Hay {{count}} llamadas entre ellos.",
     "entry": "El agente de entrada es {{name}}.",
     "noEntry": "No hay ningún agente de entrada fijado.",
     "callParallel": "{{from}} llama a {{to}}, con llamadas en paralelo permitidas, profundidad de delegación {{depth}}.",
     "callSingle": "{{from}} llama a {{to}}, una llamada cada vez, profundidad de delegación {{depth}}."
    },
    "conflict": {
     "mine": "{{item}} también cambió. Tu edición sigue en el panel; compárala con la nueva versión antes de volver a guardar.",
     "kept": "Tu edición de {{item}} sigue en el panel. Guarda de nuevo para aplicarla a la nueva versión.",
     "operation": "No se aplicó la acción: {{operation}}. Vuelve a intentarlo sobre la nueva versión, o déjalo.",
     "retry": "Reintentar"
    },
    "panel": {
     "label": "Propiedades",
     "tabsLabel": "Propiedades de {{name}}",
     "properties": "Agente",
     "runtime": "Ejecución",
     "save": "Guardar en el borrador",
     "reset": "Deshacer cambios",
     "saved": "{{item}} guardado. Comparar y aplicar muestra el cambio.",
     "check": "La comprobación del servidor para este elemento: {{message}}",
     "unparsable": "El YAML del elemento no se puede analizar, así que el panel no puede cambiarlo. Corrígelo primero en la pestaña Elementos. ({{message}})"
    },
    "agent": {
     "title": "Agente {{name}}",
     "isEntry": "Este es el agente de entrada de la aplicación: habla con las personas que usan la aplicación.",
     "notHeld": "El borrador todavía no contiene el documento de {{name}}. Tráelo al borrador para editarlo aquí; la configuración activa no cambia.",
     "deleted": "El borrador elimina {{name}}. Recupéralo en la pestaña Elementos para editarlo.",
     "bring": "Traer al borrador",
     "description": "Descripción",
     "inputSchema": "Esquema de entrada",
     "outputSchema": "Esquema de salida",
     "schemaHint": "JSON Schema en formato JSON. Déjalo vacío para texto sin formato.",
     "assets": "Assets del agente",
     "noAssets": "La próxima revisión no fija ningún asset.",
     "assetsKept": "El documento no nombra ningún asset, así que el agente conserva los que tiene.",
     "assetName": "Nombre del asset",
     "assetVersion": "Versión",
     "latest": "Más reciente",
     "removeAsset": "Quitar el asset {{name}}",
     "addAsset": "Añadir asset",
     "capabilities": "Capacidades",
     "capabilitiesHint": "Separa los nombres con comas. Una lista vacía las borra.",
     "capabilitiesKept": "Separa los nombres con comas. Si lo dejas vacío, el agente conserva las capacidades que tiene.",
     "systemPrompt": "Prompt de sistema",
     "noDeployments": "El borrador no contiene ningún despliegue de este agente, así que aquí no se fija ningún prompt de sistema.",
     "promptLine": "{{environment}}: {{deployment}} usa {{prompt}}",
     "builtInPrompt": "el predeterminado integrado",
     "showRuntime": "Editar en la pestaña Ejecución",
     "errors": {
      "json": "Esto no es JSON válido.",
      "object": "Un esquema es un objeto JSON, como {\"type\": \"object\"}.",
      "version": "Usa un número entero, o déjalo vacío para la versión más reciente."
     }
    },
    "edge": {
     "title": "Llamada de {{from}} a {{to}}",
     "from": "Quien llama",
     "to": "Agente llamado",
     "depth": "Profundidad de delegación",
     "depthHint": "Se deriva del grafo: uno más la cadena de llamadas más larga por debajo de {{to}}. Cambia cuando cambian las llamadas que hay por debajo.",
     "fanOut": "Llamadas en paralelo (fan-out)",
     "fanOutOn": "{{from}} puede iniciar varias llamadas a {{to}} a la vez.",
     "fanOutOff": "{{from}} llama a {{to}} de una en una."
    },
    "app": {
     "title": "Aplicación {{name}}",
     "hint": "Selecciona un agente o una llamada en el lienzo para editarlo. Sin nada seleccionado, este panel edita la aplicación.",
     "entry": "Agente de entrada",
     "noEntry": "Sin agente de entrada",
     "noMembers": "Añade primero un agente; el primero se convierte en el agente de entrada.",
     "notHeld": "El borrador todavía no contiene el documento de {{name}}. Tráelo al borrador para editar aquí su inicio de sesión y su imagen de marca.",
     "deleted": "El borrador elimina {{name}}. Recupéralo en la pestaña Elementos para editarlo.",
     "bring": "Traer al borrador",
     "description": "Descripción",
     "authMode": "Inicio de sesión",
     "authDefault": "Predeterminado del servidor",
     "anonymous": "Permitir el uso anónimo",
     "branding": "Imagen de marca",
     "brandingFields": {
      "displayName": "Nombre visible",
      "logo": "Asset del logotipo",
      "primaryColor": "Color principal",
      "accentColor": "Color de acento",
      "welcomeText": "Texto de bienvenida"
     },
     "errors": {
      "color": "Usa un color hexadecimal como #1F6FEB."
     }
    },
    "runtime": {
     "title": "Ejecución de {{name}}",
     "none": "El borrador no contiene ningún despliegue de {{name}}. Trae uno activo desde abajo, o pídele uno al arquitecto.",
     "deployment": "Entorno y despliegue",
     "option": "{{environment}}: {{name}}",
     "scope": "Los cambios solo afectan a {{name}} en {{environment}} (conexión {{profile}}). Los demás entornos conservan sus propios valores.",
     "fields": {
      "model": "Modelo",
      "effort": "Esfuerzo",
      "timeoutSeconds": "Límite de tiempo (segundos)",
      "maxTurns": "Turnos máximos",
      "maxBudgetUsd": "Presupuesto (USD)",
      "systemTemplate": "Plantilla del prompt de sistema",
      "systemVersion": "Versión fijada",
      "approvalsEnabled": "Pedir aprobación de las llamadas a herramientas",
      "approvalDefaultAction": "Cuando ninguna regla coincide"
     },
     "hints": {
      "timeoutSeconds": "Segundos enteros, 1 o más. Vacío usa el límite de la conexión.",
      "maxTurns": "Número entero, 1 o más. Vacío significa que decide el harness.",
      "maxBudgetUsd": "0 o más, por ejemplo 2.50. Vacío significa sin presupuesto."
     },
     "builtIn": "Predeterminado integrado",
     "approvals": "Aprobaciones",
     "noRules": "No hay reglas. Cada llamada a herramienta recibe la acción predeterminada.",
     "rule": {
      "action": "Acción",
      "pattern": "Patrón de herramienta",
      "inputPattern": "Patrón de entrada",
      "inputPlaceholder": "Patrón de entrada (opcional)",
      "remove": "Quitar la regla {{number}}",
      "add": "Añadir regla"
     },
     "live": "Despliegues activos que no están en el borrador",
     "noLive": "Todos los despliegues activos de este agente ya están en el borrador, o no tiene ninguno.",
     "bring": "Traer al borrador",
     "exportMissing": "La exportación de {{name}} volvió sin su documento.",
     "errors": {
      "integer": "Usa un número entero de 1 o más.",
      "number": "Usa un número de 0 o más.",
      "pattern": "Una regla necesita un patrón de herramienta.",
      "version": "Usa un número entero e indica una plantilla que fijar."
     }
    }
   }
  }
 },
 "common": {
  "fieldCodes": {
   "NotAMember": "Ese agente no es miembro de la aplicación.",
   "SelfEdge": "Un agente no puede llamarse a sí mismo.",
   "NoSuchEdge": "La aplicación no tiene esa llamada.",
   "AppDeleted": "El borrador elimina esta aplicación. Recupérala primero.",
   "InvalidDocument": "El documento no se puede analizar como un único documento de manifiesto.",
   "DocumentMismatch": "El tipo o el nombre del documento no coincide con el elemento."
  }
 }
});

// Agent Studio positioning and the About page (AD12.12), the setup wizard's Agent Studio step (AD9.5, AD9.9), and app
// environments, promotion, and rollback in the Apps tab and the studio (AD9.6).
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
 "common": {
  "productName": "Garrison Agent Studio",
  "productLine": "Agent Studio",
  "states": {
   "studioHint": "O abre el Estudio de agentes y describe lo que necesitas: el arquitecto de agentes lo redacta para que lo revises.",
   "openStudio": "Abrir el Estudio de agentes"
  }
 },
 "nav": {
  "items": {
   "studio": {
    "label": "Estudio de agentes"
   },
   "serverInfo": {
    "label": "Acerca de",
    "tip": "Producto, versiones, enlaces, endpoints y tu identidad"
   }
  }
 },
 "wizard": {
  "steps": {
   "studio": "Estudio de agentes"
  },
  "welcomeItemStudio": "Dar al arquitecto de agentes un harness y un modelo para que diseñe agentes y aplicaciones contigo en el Estudio de agentes (opcional).",
  "studioBody": "El arquitecto de agentes diseña agentes y aplicaciones contigo en el Estudio de agentes. Elige el perfil de harness y el modelo con los que se ejecuta, y el prompt de arquitecto que lo guía. Su despliegue solo puede editar tus borradores del estudio. Puedes omitir este paso y crear un arquitecto más tarde desde el estudio.",
  "createArchitect": "Crear el arquitecto",
  "architectCreated": "Arquitecto de agentes {{name}} creado.",
  "architectReady": "El arquitecto de agentes {{name}} está listo. Después de la configuración, abre el Estudio de agentes y empieza un borrador con él.",
  "continue": "Continuar"
 },
 "views": {
  "home": {
   "getStartedBody": "Ejecuta la configuración para añadir un agente de ejemplo y probarlo en pocos minutos. El asistente de agentes es otra cosa: describes lo que quieres y el arquitecto de agentes te prepara los agentes. Aprender muestra cómo encajan las piezas.",
   "openStudio": "Abrir el Estudio de agentes"
  },
  "studio": {
   "title": "Estudio de agentes"
  },
  "studioDraft": {
   "tabs": {
    "release": "Publicación"
   }
  },
  "serverInfo": {
   "title": "Acerca de",
   "subtitle": "Versiones, enlaces, endpoints y la identidad con la que has iniciado sesión.",
   "positioning": "Crea, despliega y ejecuta aplicaciones agénticas con los harnesses de agentes que ya usas.",
   "versions": "Versión del servidor {{server}}, versión del panel {{dashboard}}",
   "docs": "Documentación",
   "studioDocs": "Guía del Estudio de agentes",
   "website": "Sitio web",
   "source": "Código fuente"
  }
 },
 "resources": {
  "apps": {
   "actions": {
    "environments": "Entornos"
   }
  }
 },
 "components": {
  "apps": {
   "release": {
    "title": "Entornos y promoción",
    "intro": "Los despliegues de cada miembro por entorno, con la revisión que fija cada uno y sus sobrescrituras de entorno. Compara dos entornos antes de promover y revierte una promoción desde el historial.",
    "live": "Activa en {{environment}}",
    "environments": "Entornos",
    "source": "Comparar",
    "target": "con",
    "member": "Miembro",
    "entry": "Entrada",
    "noDeployment": "Sin despliegue",
    "secretOverride": "{{name}} (secreto)",
    "difference": "De {{source}} a {{target}}",
    "differenceNone": "Diferencia",
    "diff": {
     "Same": "Igual",
     "Missing": "Sin despliegue en {{target}}",
     "revisions": "Las revisiones difieren",
     "overrides": "Las sobrescrituras difieren",
     "both": "Las revisiones y las sobrescrituras difieren"
    },
    "promote": "Promover de {{source}} a {{target}}",
    "promoteNothing": "Promover",
    "missing": "Sin despliegue en {{target}}: {{names}}. Promover ahora fallaría sin mover nada; añade primero un despliegue allí.",
    "history": "Historial de promociones",
    "historyEmpty": "Esta aplicación aún no se ha promovido."
   }
  },
  "studio": {
   "release": {
    "title": "Publicación",
    "app": "Aplicación",
    "noAppsTitle": "Este borrador no crea ninguna aplicación",
    "noAppsBody": "Añade una aplicación al borrador, en la pestaña Grafo o pidiéndoselo al arquitecto, para promoverla desde aquí cuando se aplique.",
    "notLiveTitle": "{{name}} aún no está activa",
    "notLiveBody": "Aplica primero el borrador. Al aplicarlo se publican sus agentes y se despliegan en dev; después puedes promover la aplicación desde aquí."
   }
  }
 }
});

// Agents > Architects: reusable agent architects any studio draft can use, and the studio's link to them.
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
 "nav": {
  "items": {
   "architects": {
    "label": "Arquitectos",
    "tip": "Arquitectos de agentes: despliegues reutilizables del arquitecto de agentes que diseñan agentes y aplicaciones contigo en cualquier borrador del estudio."
   }
  }
 },
 "resources": {
  "architects": {
   "title": "Arquitectos",
   "subtitle": "Los arquitectos de agentes de este inquilino. Cada uno es un despliegue de agent-architect con su propia conexión, su modelo y su prompt, y cualquier borrador del estudio puede usarlo.",
   "add": "Añadir arquitecto",
   "create": "Crear arquitecto",
   "edit": "Editar arquitecto",
   "view": "Detalles del arquitecto",
   "deleteTitle": "Eliminar arquitecto",
   "emptyTitle": "Aún no hay arquitectos",
   "emptyBody": "Crea un arquitecto para diseñar agentes y aplicaciones contigo en Agent Studio. Elige la conexión y el modelo en los que se ejecuta, y el prompt con el que trabaja.",
   "columns": {
    "name": "Nombre",
    "harnessProfileId": "Conexión",
    "model": "Modelo",
    "architectPromptTemplateId": "Prompt del arquitecto",
    "active": "Estado",
    "description": "Descripción",
    "id": "ID",
    "lastUpdateUtc": "Actualizado",
    "createdUtc": "Creado"
   },
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "harnessProfileId": "Conexión",
    "model": "Modelo",
    "architectPromptTemplateId": "Prompt del arquitecto",
    "architectPromptVersion": "Versión fijada del prompt",
    "active": "Activo"
   },
   "hints": {
    "model": "Déjalo vacío para usar el modelo predeterminado de la conexión.",
    "architectPromptVersion": "Déjalo vacío para usar siempre la versión actual del prompt."
   },
   "actions": {
    "prompts": "Prompts del arquitecto",
    "deployment": "Configuración del despliegue"
   },
   "errors": {
    "nameTaken": "Otro despliegue de este inquilino ya usa este nombre.",
    "version": "Introduce un número entero desde 1, o déjalo vacío."
   },
   "promptPinned": "{{name}} (versión {{version}})",
   "defaultModel": "Predeterminado del perfil",
   "defaultBadge": "Predeterminado",
   "promptsTitle": "Prompts del arquitecto para {{name}}"
  }
 },
 "components": {
  "studio": {
   "chat": {
    "manageArchitects": "Gestionar arquitectos"
   }
  }
 }
});

// Typed confirmation for destructive deletes, and deleting an agent from its page.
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
 "components": {
  "confirm": {
   "typeToConfirm": "Escribe '{{word}}' en el cuadro de abajo para confirmar."
  }
 },
 "views": {
  "agentDetail": {
   "deleted": "Agente {{name}} eliminado."
  }
 }
});

// Architect credentials: the secret an architect's harness signs in with, and the studio's notice when it cannot.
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
 "components": {
  "studio": {
   "architect": {
    "credential": "Credencial",
    "noCredential": "Ninguna",
    "credentialOption": "{{name}} ({{kind}})"
   },
   "chat": {
    "notCredentialedTitle": "El arquitecto no pudo iniciar sesión en su proveedor de modelos",
    "notCredentialedBody": "Falló la autenticación de {{architect}}. Revisa la credencial de su conexión guardada; el error de ejecución que aparece abajo explica la causa.",
    "noCredentialTitle": "Este arquitecto no tiene credencial",
    "noCredentialBody": "{{architect}} se ejecuta en {{profile}}, que necesita un secreto para iniciar sesión. Sin él, sus turnos fallan con Not logged in. Elige una credencial en la página Arquitectos.",
    "fixCredential": "Corregir la credencial del arquitecto",
    "openSecrets": "Abrir secretos"
   }
  }
 },
 "resources": {
  "architects": {
   "columns": {
    "credentialSecretId": "Credencial"
   },
   "fields": {
    "credentialSecretId": "Credencial"
   },
   "noCredential": "Ninguna"
  }
 }
});

// Hints that say where a field's choices come from and link to that page (architect forms).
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
 "components": {
  "dependencyHint": {
   "refresh": "Actualizar lista"
  },
  "architectHints": {
   "harness": "Los perfiles integrados (Claude Code, Codex y otros) se pueden usar ya.",
   "harnessLink": "Abrir Configuración > Perfiles de harness",
   "credentialNotNeeded": "{{profile}} no necesita credencial.",
   "credentialLink": "Abrir Configuración > Secretos",
   "prompt": "Un cambio se aplica en el siguiente turno del arquitecto.",
   "promptLink": "Abrir Configuración > Plantillas de prompt",
   "credentialNoProfile": "El secreto con el que inicia sesión el harness.",
   "credentialChosen": "El secreto con el que inicia sesión {{profile}}.",
   "credentialPick": "{{profile}} inicia sesión con un secreto de tipo {{kinds}}. Elige uno; si no, cada turno falla con Not logged in.",
   "credentialAdd": "{{profile}} inicia sesión con un secreto de tipo {{kinds}} y este inquilino aún no tiene ninguno. Añade uno en Configuración > Secretos y elígelo aquí. Sin él, cada turno falla con Not logged in."
  }
 }
});

// The New architect dialog's introduction names the credential.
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
 "components": {
  "studio": {
   "architect": {
    "intro": "El arquitecto de agentes diseña agentes y aplicaciones en tus borradores. Dale una conexión, el secreto con el que inicia sesión, un modelo y el prompt con el que trabaja. Solo edita tus borradores y nunca los aplica."
   }
  }
 }
});

// The setup wizard's Agent Studio step names the credential and where architects live.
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
 "wizard": {
  "studioBody": "El arquitecto de agentes diseña contigo agentes y aplicaciones en Agent Studio. Elige la conexión y el modelo en los que se ejecuta, la credencial con la que inicia sesión (si encaja con el harness, se elige el secreto que guardaste en el paso anterior) y el prompt del arquitecto que lo guía. Su despliegue solo puede editar tus borradores del estudio. Puedes omitir este paso y crear un arquitecto más tarde en Agentes > Arquitectos."
 }
});

// Secrets: how to get the value for each kind (Create secret, Set value, and the setup wizard).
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
 "components": {
  "secretGuide": {
   "title": "Cómo obtener el valor de {{kind}}",
   "AnthropicApiKey": {
    "s1": "Inicia sesión en la Anthropic Console y abre Settings > API keys:",
    "s2": "Elige Create Key, ponle un nombre como garrison y copia la clave. Empieza por sk-ant-api y solo se muestra una vez.",
    "s3": "Pégala en Valor. Claude Code, opencode, pi, Mux y el harness de API del proveedor la reciben como ANTHROPIC_API_KEY."
   },
   "ClaudeCodeOAuthToken": {
    "s1": "En cualquier ordenador, instala Claude Code si aún no está:",
    "s2": "Ejecuta este comando e inicia sesión, en la ventana del navegador que se abre, con la cuenta de Claude cuya suscripción Pro o Max deben usar los agentes:",
    "s3": "Copia el token que muestra. Empieza por sk-ant-oat y dura un año; pon esa fecha en Caduca para que Garrison muestre cuándo vence.",
    "s4": "Pégalo en Valor. Claude Code lo recibe como CLAUDE_CODE_OAUTH_TOKEN.",
    "note": "Un token de suscripción usa el plan de una persona, y usarlo para dar servicio a otros puede incumplir los términos de Anthropic. Usa una clave de API de Anthropic para todo lo compartido."
   },
   "OpenAiApiKey": {
    "s1": "Inicia sesión en la OpenAI Platform y abre API keys:",
    "s2": "Elige Create new secret key, escoge el proyecto cuya facturación paga las ejecuciones y copia la clave. Empieza por sk- y solo se muestra una vez.",
    "s3": "Pégala en Valor. Codex, opencode, pi, Mux y el harness de API del proveedor la reciben como OPENAI_API_KEY."
   },
   "CodexAuthJson": {
    "s1": "Instala la CLI de Codex si aún no está:",
    "s2": "Inicia sesión con tu cuenta de ChatGPT en un directorio de Codex nuevo y vacío, para que este inicio de sesión sea solo de Garrison:",
    "s3": "Valida el archivo en la misma terminal. Continúa solo si aparece Valid JSON:",
    "copy": "En macOS, copia el archivo directamente al portapapeles con el siguiente comando y pégalo en Valor. En otros sistemas, abre auth.json en un editor de texto y copia todo el archivo. No copies la salida ajustada de la terminal ni el indicador de comandos.",
    "s4": "Después de guardar el secreto correctamente, elimina esa carpeta y no uses este inicio de sesión en otro lugar. Garrison lo renovará a partir de ahora:",
    "note": "Dos copias de un inicio de sesión comparten un token de renovación, y la que renueva en segundo lugar rompe la otra. Usar un plan personal de ChatGPT para dar servicio a otros puede incumplir los términos de OpenAI; una clave de API de OpenAI es más sencilla para despliegues compartidos."
   },
   "GeminiApiKey": {
    "s1": "Abre Google AI Studio e inicia sesión con la cuenta de Google que debe pagar:",
    "s2": "Elige Create API key, escoge o crea un proyecto de Google Cloud y copia la clave. Empieza por AIza.",
    "s3": "Pégala en Valor. Gemini CLI y pi la reciben como GEMINI_API_KEY, y opencode como GOOGLE_GENERATIVE_AI_API_KEY."
   },
   "GenericEnv": {
    "s1": "Pega un único valor: un token, una contraseña o una URL que un harness o herramienta lee de una variable de entorno.",
    "s2": "Vincula el secreto a un despliegue con un alias y añade una sobrescritura de entorno que lo use, por ejemplo:",
    "s3": "La variable debe estar en la lista de credenciales permitidas de la conexión, o el despliegue se rechaza."
   },
   "GenericFile": {
    "s1": "Pega el archivo completo, saltos de línea incluidos: un JSON de cuenta de servicio, un certificado o un archivo de configuración.",
    "s2": "Vincula el secreto a un despliegue con un alias y añade una sobrescritura de archivo cuyo contenido sea el secreto, por ejemplo:"
   },
   "BearerToken": {
    "s1": "Pega solo el token, sin la palabra Bearer.",
    "s2": "Los agentes remotos lo usan como su secreto de credencial, y las plantillas de espacio de trabajo lo usan para clonar un repositorio privado (como contraseña del usuario x-access-token). Un servidor MCP puede enviarlo en una cabecera escrita como {{secret.<alias>}}."
   },
   "BasicAuth": {
    "s1": "Pega el usuario y la contraseña de esta forma:",
    "s2": "Vincula el secreto a un despliegue con un alias y úsalo en una plantilla como {{secret.<alias>}}."
   },
   "GitCredential": {
    "s1": "Para GitHub, crea un token de acceso personal detallado con acceso de lectura a Contents en los repositorios que se van a clonar:",
    "s2": "Pega solo el token; Garrison lo envía como contraseña del usuario x-access-token. Para GitLab, Bitbucket u otro host, pega username:token en su lugar.",
    "s3": "Elige este secreto como credencial de Git de la plantilla de espacio de trabajo que clona el repositorio."
   }
  }
 }
});

// The studio chat: wait-state phrases, thinking, per-turn telemetry labels, tool chips, and copy.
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
 "components": {
  "studio": {
   "chat": {
    "wait": {
     "worker": "Esperando a que un worker inicie este turno...",
     "phrases": {
      "p1": "Leyendo tu borrador...",
      "p2": "Pensándolo bien...",
      "p3": "Esbozando los agentes...",
      "p4": "Decidiendo quién llama a quién...",
      "p5": "Revisando las convenciones de Garrison...",
      "p6": "Eligiendo las capacidades adecuadas...",
      "p7": "Redactando los manifiestos...",
      "p8": "Sopesando varios diseños...",
      "p9": "Preparando los despliegues...",
      "p10": "Revisando los prompts...",
      "p11": "Trazando el grafo de la aplicación...",
      "p12": "Buscando una forma más sencilla...",
      "p13": "Repasando los detalles...",
      "p14": "Juntando las piezas...",
      "p15": "Casi listo...",
      "p16": "Todavía trabajando en ello..."
     }
    },
    "thinkingSummary": "Razonamiento",
    "metrics": {
     "model": "Modelo",
     "timeToFirstTokenMs": "TTFT",
     "streamingMs": "Streaming",
     "totalMs": "Total",
     "inputTokens": "Entrada",
     "outputTokens": "Salida",
     "cachedTokens": "En caché",
     "reasoningTokens": "Razonamiento",
     "outputTokensPerSecond": "Tokens/s",
     "toolCallCount": "Herramientas",
     "costUsd": "Coste"
    }
   }
  }
 }
});

// The studio chat: turn details popover, tool call cards, links to mentioned records, keys, and the caution.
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
 "components": {
  "studio": {
   "chat": {
    "metrics": {
     "title": "Detalles del turno"
    },
    "tool": {
     "running": "en curso",
     "ok": "hecho",
     "failed": "fallido",
     "input": "Argumentos",
     "output": "Resultado",
     "none": "Ninguno",
     "waiting": "Esperando el resultado..."
    },
    "refs": {
     "apr": "Abrir aprobación",
     "run": "Abrir ejecución",
     "cnv": "Abrir conversación",
     "agt": "Abrir agente",
     "sdr": "Abrir borrador",
     "plr": "Abrir ejecución de pipeline",
     "tpl": "Abrir plantilla de prompt"
    },
    "keysHint": "Intro envía. Ctrl+Intro o Mayús+Intro añade una línea nueva.",
    "disclaimer": "La IA puede equivocarse. Revisa todas las respuestas.",
    "continueHint": "Continúa la conversación."
   }
  }
 }
});

// Agent wizard: the guided path from a description to approved agents running in dev, its entry points, and the studio tab it replaces.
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
 "nav": {
  "items": {
   "agentWizard": {
    "label": "Asistente de agentes",
    "tip": "Un camino guiado desde la descripción de lo que necesita hasta agentes aprobados que se ejecutan en dev: acceso al modelo, diseño con el arquitecto de agentes, revisión, aprobación y una primera conversación."
   }
  }
 },
 "resources": {
  "agents": {
   "wizard": "Asistente de agentes"
  }
 },
 "common": {
  "states": {
   "studioHint": "O abra el asistente de agentes y describa lo que necesita: le guía para crear, aprobar y probar los agentes.",
   "openStudio": "Abrir el asistente de agentes"
  }
 },
 "views": {
  "home": {
   "openStudio": "Abrir el asistente de agentes"
  },
  "studioDraft": {
   "back": "Volver al asistente"
  },
  "agentWizard": {
   "title": "Asistente de agentes",
   "subtitle": "Describa lo que necesita. El asistente le lleva desde ahí hasta agentes aprobados que se ejecutan en dev.",
   "subtitleDraft": "Creando: {{title}}",
   "advanced": "Avanzado",
   "stepsLabel": "Pasos del asistente",
   "back": "Atrás",
   "working": "Procesando...",
   "steps": {
    "goal": "Objetivo",
    "access": "Acceso al modelo",
    "design": "Diseño",
    "review": "Revisión",
    "approve": "Aprobación",
    "test": "Probar"
   },
   "goal": {
    "title": "¿Qué deben hacer sus agentes?",
    "intro": "Dé un nombre al proyecto y describa el trabajo con palabras sencillas. El arquitecto de agentes lo lee y diseña para ello un agente o un equipo de agentes.",
    "name": "Nombre del proyecto",
    "namePlaceholder": "Asistente de investigación",
    "nameHint": "Un nombre corto que reconozca más tarde. No podrá cambiarlo después de este paso.",
    "goal": "Lo que deben hacer los agentes",
    "goalPlaceholder": "Investigar un tema en la web, resumir lo que encuentre con fuentes y escribir un informe breve.",
    "goalHint": "Indique quién lo usa, qué entra y qué debe salir. El arquitecto preguntará lo que necesite saber.",
    "next": "Empezar",
    "resume": "O continúe uno de sus borradores",
    "allDrafts": "Todos los borradores"
   },
   "access": {
    "title": "Acceso al modelo",
    "intro": "Elija el harness en el que se ejecutan sus agentes y la credencial con la que inicia sesión. El arquitecto de agentes usa el mismo harness y la misma credencial mientras diseña con usted.",
    "harness": "Conexión",
    "harnessHint": "La CLI que ejecuta los agentes, por ejemplo Claude Code o Codex.",
    "model": "Modelo",
    "modelHint": "Opcional. Déjelo vacío para usar el modelo predeterminado del harness.",
    "credential": "Credencial",
    "noCredentialNeeded": "{{profile}} no necesita credencial.",
    "credentialIntro": "{{profile}} inicia sesión con un secreto de tipo {{kinds}}. Elija uno guardado o añada uno ahora.",
    "noFittingSecret": "Aún no tiene ningún secreto guardado de tipo {{kinds}}. Añada uno abajo; junto a él se indican los pasos para obtener el valor.",
    "addSecret": "Añadir una credencial",
    "saveSecret": "Guardar la credencial",
    "architectDescription": "Arquitecto de agentes configurado por el asistente de agentes.",
    "next": "Continuar al diseño"
   },
   "design": {
    "title": "Diseñar con el arquitecto",
    "intro": "Converse con el arquitecto de agentes. Pregunta lo que necesita saber y crea los agentes en su borrador mientras hablan. El panel de la derecha muestra lo que contiene el borrador.",
    "contents": "En el borrador",
    "empty": "Nada todavía. El arquitecto añade aquí los agentes a medida que los diseña.",
    "agents": "Agentes",
    "firstMessage": "Quiero crear esto: {{goal}}\n\nLos agentes se ejecutarán en la conexión {{profile}} con el secreto de credencial {{secret}}. Pregúntame lo que necesites saber y después diseña los agentes en este borrador.",
    "chatTitle": "Chat con {{architect}}",
    "next": "Continuar a la revisión"
   },
   "review": {
    "title": "Revisión",
    "intro": "El asistente comprueba cada elemento del borrador contra su configuración activa. Lo que fallaría vuelve al arquitecto para que lo corrija.",
    "status": {
     "PendingApproval": "Este borrador espera aprobación. Continúe al siguiente paso.",
     "Applied": "Este borrador está aplicado. Continúe al siguiente paso.",
     "Discarded": "Este borrador se descartó. Empiece uno nuevo desde el primer paso."
    },
    "kind": "Tipo",
    "name": "Nombre",
    "change": "Cambio",
    "note": "Nota",
    "problems_one": "{{count}} elemento no se aplicaría.",
    "problems_other": "{{count}} elementos no se aplicarían.",
    "askFix": "Pedir al arquitecto que lo corrija",
    "valid": "Todo el borrador es correcto. Continúe para aprobarlo.",
    "validate": "Comprobar de nuevo",
    "fixMessage": "El borrador todavía no es válido. Corrige estos problemas:\n{{problems}}",
    "next": "Continuar a la aprobación"
   },
   "approve": {
    "title": "Aprobar",
    "intro": "Al aprobar se aplica el borrador y los agentes pasan a estar activos. Después el asistente da a cada agente un despliegue de dev para que pueda probarlo enseguida.",
    "reason": "Aprobado en el asistente de agentes.",
    "summary": "El borrador contiene {{total}} elementos, entre ellos {{agents}} agentes. Se ejecutarán en {{profile}} con la credencial {{secret}}.",
    "will1": "Todos los elementos del borrador se crean o actualizan juntos. Si alguno falla, no se cambia nada.",
    "will2": "Cada agente recibe un despliegue de dev en el harness elegido, con la credencial vinculada.",
    "will3": "Si no tiene permiso para aprobar, la solicitud espera a alguien que lo tenga, y esta página continúa cuando decida.",
    "approve": "Aprobar y publicar",
    "waiting": "Esperando la decisión de alguien con permiso de aprobación. Esta página continuará sola cuando decida.",
    "openApproval": "Abrir la aprobación",
    "retry": "Reintentar",
    "done": "Aprobado y publicado. Cada agente tiene un despliegue de dev listo para ejecutarse.",
    "agent": "Agente IA",
    "deployment": "Despliegue de dev",
    "what": "Lo que hizo el asistente",
    "actions": {
     "create": "Despliegue creado",
     "bind": "Credencial vinculada",
     "ready": "Ya estaba listo"
    },
    "next": "Continuar para probarlo"
   },
   "test": {
    "title": "Probar",
    "intro": "Hable con su nuevo agente en dev. Cuando esté conforme, ábralo para promocionarlo o compartirlo.",
    "talkingTo": "Hablando con {{name}}.",
    "empty": "Envíe un mensaje para empezar una conversación.",
    "message": "Mensaje",
    "next": "Siguientes pasos",
    "openAgent": "Abrir {{name}}",
    "openApp": "Abrir la aplicación {{name}}",
    "openInvoke": "Abrir en Invoke",
    "another": "Crear otro"
   }
  }
 }
});

// Agent wizard: the Try it step opens the app's own chat.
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
 "views": {
  "agentWizard": {
   "test": {
    "openApp": "Abrir el chat de {{name}}"
   }
  }
 }
});

// App branding: background, header, and agent message colors, typeface, and browser tab icon.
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
 "resources": {
  "apps": {
   "fields": {
    "backgroundColor": "Fondo de la página",
    "headerColor": "Color del encabezado",
    "agentBubbleColor": "Color de los mensajes del agente",
    "fontFamily": "Tipografía",
    "faviconAssetId": "Icono de la pestaña"
   },
   "hints": {
    "displayName": "Aparece en el encabezado del chat y en los mensajes del agente. Cualquier carácter, hasta 128. El nombre de arriba es solo el identificador.",
    "faviconAssetId": "Un recurso de imagen. Déjelo vacío para usar el logotipo.",
    "primaryColor": "Botones y sus propios mensajes.",
    "accentColor": "Resaltados, contornos de foco y la conversación seleccionada.",
    "backgroundColor": "La página detrás de la conversación.",
    "headerColor": "La barra superior con el nombre y el logotipo.",
    "agentBubbleColor": "Los mensajes del agente. El color del texto se elige por contraste."
   },
   "faviconFromLogo": "Igual que el logotipo",
   "defaultColor": "Predeterminado {{color}}"
  }
 },
 "enums": {
  "appFont": {
   "System": "Del sistema",
   "Sans": "Sin serifa",
   "Serif": "Con serifa",
   "Rounded": "Redondeada",
   "Mono": "Monoespaciada"
  }
 },
 "components": {
  "form": {
   "defaultColor": "Predeterminado"
  }
 }
});

// App branding: conversation list, message input, and file list colors.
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
 "resources": {
  "apps": {
   "fields": {
    "conversationListColor": "Color de la lista de conversaciones",
    "composerColor": "Color del área de escritura",
    "filesColor": "Color de la lista de archivos"
   },
   "hints": {
    "conversationListColor": "La lista de conversaciones del lateral.",
    "composerColor": "El área bajo la conversación donde escribe.",
    "filesColor": "La lista de archivos que escribió el agente."
   }
  }
 }
});

// Wizard draft picker and credential-optional Mux endpoints.
Object.assign(es.views.agentWizard.goal, {
  "updated": "Actualizado el {{date}}",
  "continue": "Continuar"
});
Object.assign(es.views.agentWizard.access, {
  "muxEndpoint": "URL del endpoint de Mux",
  "muxAdapter": "Adaptador del endpoint",
  "muxOptionalCredential": "Credencial (opcional)",
  "muxHint": "Mux puede usar un endpoint sin una clave API de proveedor. Introduce una URL a la que pueda acceder el worker. Elige una credencial solo si el endpoint requiere autenticación.",
  "needEndpoint": "Introduce una URL válida de endpoint de Mux con HTTP o HTTPS."
});
Object.assign(es.views.agentWizard.design, {
  "firstMessageMux": "Quiero crear esto: {{goal}}\n\nUsa Mux con el endpoint {{endpoint}}, el adaptador {{adapter}} y el modelo {{model}}. Solo se necesita una clave API si el endpoint requiere autenticación. Hazme las preguntas necesarias y diseña los agentes en este borrador."
});
Object.assign(es.views.agentWizard.approve.actions, {"configure": "Endpoint configurado"});

// Harness-specific wizard configuration.
Object.assign(es.views.agentWizard.access, {
  "muxEndpoint": "Nombre del endpoint de Mux",
  "muxHint": "Introduce el nombre del endpoint configurado en Mux en los workers de ejecución, por ejemplo local. Mux aporta su URL, adaptador, modelo y autenticación.",
  "needEndpoint": "Introduce un nombre de endpoint de Mux configurado, no una URL.",
  "providerModelHint": "Usa el identificador de modelo de la CLI, normalmente provider/model. La autenticación depende del proveedor; la credencial guardada es opcional.",
  "optionalCredentialIntro": "{{profile}} admite secretos guardados de tipo {{kinds}}. Elige uno si tu proveedor lo requiere o continúa sin credencial guardada.",
  "providerEndpoint": "URL del endpoint de la API del proveedor",
  "providerEndpointHint": "Este harness llama directamente a una API HTTP compatible con OpenAI. Introduce la URL base y el modelo.",
  "providerAnonymous": "El endpoint del proveedor no requiere autenticación",
  "needProviderEndpoint": "Introduce una URL HTTP o HTTPS válida sin credenciales, parámetros de consulta ni fragmento."
});
Object.assign(es.views.agentWizard.design, {
  "firstMessageMux": "Quiero crear esto: {{goal}}\n\nUsa el endpoint de Mux configurado llamado {{endpoint}}. El modelo y la autenticación proceden de Mux. Hazme las preguntas necesarias y diseña los agentes en este borrador."
});
Object.assign(es.views.agentWizard.access, {"intro": "Elige el harness y su configuración de conexión. El arquitecto de agentes usa la misma configuración al diseñar contigo."});

// Typed inference protocol and authentication editor.
Object.assign(es, {
  "inference": {
    "modelHint": "Elige un modelo disponible en este endpoint.",
    "title": "Endpoint de inferencia",
    "protocol": "Protocolo API",
    "baseUrl": "URL base",
    "authentication": "Tipo de autenticación",
    "name": "Nombre de cabecera / parámetro",
    "location": "Ubicación de la credencial",
    "header": "Cabecera",
    "query": "Cadena de consulta",
    "secret": "Secreto de credencial",
    "addValue": "Añadir valor de credencial",
    "username": "Secreto de usuario",
    "password": "Secreto de contraseña",
    "hint": "Elige protocolo y autenticación por separado. Ollama Cloud usa autenticación de portador; Ollama local normalmente no requiere ninguna. Los valores se guardan como secretos cifrados.",
    "invalid": "Introduce una URL válida y selecciona todos los nombres y secretos necesarios.",
    "value": "Valor de credencial",
    "auth": {
      "None": "Ninguna",
      "BearerToken": "Token de portador",
      "ApiKey": "Clave API",
      "Headers": "Valores de cabecera",
      "QueryString": "Parámetros de consulta",
      "Basic": "Autenticación básica"
    }
  }
});

// Shared runtime connections and the configuration navigation split.
es.runtime = {
  "title": "Harnesses y endpoints",
  "connections": "Conexiones guardadas",
  "templates": "Plantillas avanzadas de harness",
  "connection": "Conexión",
  "architect": "Arquitecto",
  "choose": "Elegir arquitecto o conexión",
  "harness": "Plantilla de harness",
  "chooseHarness": "Elegir plantilla de harness",
  "manage": "Gestionar harnesses y endpoints",
  "configureFirst": "Primero configura una conexión guardada.",
  "sharedHint": "Configura una vez aquí. Arquitectos y despliegues usan esta conexión; los cambios se aplican en su próxima ejecución.",
  "reuseHint": "Usa un arquitecto existente o crea uno con una conexión guardada. No necesitas volver a introducir credenciales ni detalles del endpoint.",
  "importExport": "Importar / Exportar"
};
es.nav.hubs.configuration = {"label": "Recursos de agentes", "tip": "Conexiones para agentes y arquitectos."};
es.nav.hubs.platformConfiguration = {"label": "Configuración de plataforma", "tip": "Credenciales, almacenamiento, precios, cuotas y notificaciones."};
es.nav.items.harnessProfiles.label = "Harnesses y endpoints";
es.views.agentWizard.access.intro = "Usa un arquitecto existente o crea uno con una conexión guardada. No necesitas volver a introducir credenciales ni detalles del endpoint.";

es.resources.harnessProfiles.title = es.runtime.title;
es.resources.harnessProfiles.subtitle = es.runtime.sharedHint;
es.components.architectHints.harness = es.runtime.sharedHint;
es.components.architectHints.harnessLink = es.runtime.manage;

Object.assign(es.runtime, {"add": "Añadir conexión", "create": "Crear conexión", "edit": "Editar conexión", "view": "Detalles de conexión"});

es.explainers.harnessProfiles.p2 = es.runtime.sharedHint;
es.explainers.secrets.p2 = es.runtime.sharedHint;

// One connection registry; configuration sections use a menu.
Object.assign(es.runtime, {"title": "Conexiones", "sharedHint": "Harnesses y endpoints API reutilizables. Configura una vez y selecciona la conexión donde se ejecute un agente.", "harness": "Tipo de conexión", "chooseHarness": "Elige un harness o tipo de API", "customHarness": "Harness personalizado", "advancedLaunch": "Opciones avanzadas de ejecución", "advancedArchitect": "Opciones del arquitecto (opcional)", "pickConnection": "Elige una conexión. Su modelo, endpoint y credenciales ya están configurados."});
es.nav.hubs.connections = {"label": "Conexiones", "tip": "Harnesses y endpoints API reutilizables. Configura una vez y selecciona la conexión donde se ejecute un agente."};
es.nav.hubs.configuration = {"label": "Configuración", "tip": "Gestiona prompts, recursos, servidores de herramientas, credenciales, almacenamiento y políticas."};
es.nav.items.harnessProfiles.label = "Conexiones";
es.resources.harnessProfiles.title = "Conexiones";
es.components.studio.architect.harnessProfile = es.runtime.connection;

Object.assign(es.runtime, {"emptyTitle": "Todavía no hay conexiones", "apiType": "API HTTP (Ollama / compatible con OpenAI)"});

es.nav.items.manifests.label = es.runtime.importExport;

es.runtime.manage = "Gestionar conexiones";
es.components.architectHints.harnessLink = es.runtime.manage;
es.explainers.secrets.p2 = "Las conexiones usan estos secretos para autenticarse. Actualiza el valor aquí sin reconfigurar cada arquitecto o despliegue.";

es.runtime.launchDefaults = "Esta conexión usa su configuración de ejecución existente. Puedes editarla en Opciones avanzadas de ejecución.";

// One horizontal workspace navigation level; the wizard selects connections only.
es.nav.hubs.operations = {"label": "Operaciones", "tip": "Gestiona resultados almacenados, precios de modelos, límites de uso y notificaciones."};
es.nav.hubs.configuration.tip = "Prompts, recursos, herramientas, credenciales y espacios de trabajo para tus agentes.";
es.nav.hubs.manifests = { label: es.runtime.importExport, tip: es.tips.nav.tabs.manifests };
es.runtime.choose = "Seleccionar una conexión";
es.runtime.reuseHint = "Elige la conexión para diseñar y ejecutar tus agentes. El asistente prepara automáticamente al agente de diseño.";
es.views.agentWizard.access.intro = es.runtime.reuseHint;

es.views.manifests.title = es.runtime.importExport;

es.views.agentWizard.design.intro = "Responde las preguntas del arquitecto para diseñar tu agente.";

es.views.studio.deleteMultiple = "Eliminar varios";
es.views.studio.deleteMultipleMessage = "¿Eliminar permanentemente los {{count}} borradores seleccionados? Se cancelarán las aprobaciones pendientes. Los agentes y despliegues publicados no se verán afectados.";

es.views.studio.discard = es.common.actions.delete;
es.views.studio.discardTitle = "Eliminar borrador";
es.views.studio.discardMessage = "¿Eliminar {{title}} permanentemente? Los agentes y despliegues publicados no se verán afectados.";
es.views.studio.discardPendingMessage = "¿Eliminar {{title}} permanentemente? Se cancelará su aprobación pendiente. Los agentes y despliegues publicados no se verán afectados.";
es.views.studio.discarded = "Se eliminó {{title}}.";

es.components.studio.chat.resize = "Cambiar tamaño del chat";
es.components.studio.chat.resizeHint = "Arrastra para cambiar el tamaño. Usa las flechas arriba o abajo para ajustar la altura, o Inicio para restablecerla.";

// Secret reveal (Admin on Secret, audited as SecretRevealed).
es.components.secretReveal = { title: "Mostrar el valor del secreto", warning: "Al mostrarlo, el valor almacenado aparece en texto plano. Cada vez que se muestra queda registrado en el registro de auditoría con su nombre. Cierre este cuadro cuando termine; el valor no se conserva.", value: "Valor", reveal: "Mostrar", hide: "Ocultar" };
es.tips.secretReveal = { reveal: "Descifrar y mostrar el valor almacenado. El servidor escribe un registro de auditoría SecretRevealed.", hide: "Ocultar de nuevo el valor. Mostrarlo otra vez escribe otro registro de auditoría.", close: "Cerrar el cuadro y descartar el valor mostrado.", value: "El valor descifrado, tal como está almacenado. Trátelo como una contraseña.", copy: "Copiar el valor al portapapeles." };
es.resources.secrets.actions.reveal = "Mostrar";
es.tips.resources.secrets.actions.reveal = "Mostrar el valor almacenado en texto plano. Requiere Admin sobre Secret (SecretManager o TenantAdmin) y queda registrado en la auditoría.";
es.tips.resources.secrets.revealNoValue = "Este secreto aún no tiene un valor almacenado. Use primero Establecer valor.";
es.enums.auditEventType.SecretRevealed = "Secreto mostrado";
es.tips.enums.auditEventType.SecretRevealed = "Alguien con Admin sobre Secret leyó el valor descifrado de un secreto.";
es.resources.secrets.subtitle = "Credenciales cifradas para harnesses e integraciones. Los administradores de secretos pueden mostrar los valores; cada consulta queda auditada.";
es.tips.nav.tabs.secrets = "Claves de API y tokens cifrados. Los despliegues los vinculan por alias; solo los administradores de secretos pueden mostrar los valores, y cada consulta queda auditada.";
es.tips.resources.secrets.add = "Guardar una nueva credencial, como una clave de API o un token, cifrada en reposo. Los despliegues la referencian por alias; después de guardarla, solo quien tenga Admin sobre Secret puede mostrarla.";
es.tips.resources.secrets.value = "El valor del secreto. Se cifra al guardarlo. Quien tenga Admin sobre Secret puede mostrarlo, y cada consulta queda auditada.";
es.explainers.secrets.p1 = "Un secreto es un valor cifrado, como una clave de API o un token. Después de guardarlo puede reemplazarlo o rotarlo. Leerlo de nuevo está limitado a quien tenga Admin sobre Secret (los roles SecretManager y TenantAdmin), y cada consulta queda en el registro de auditoría.";

// Keepers (AA1.16): the Autonomy workspace, the keeper list and page, keeper enums, and the Home Autonomy card.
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
 "nav": {
  "hubs": {
   "autonomy": {
    "label": "Autonomía",
    "tip": "Agentes que siguen trabajando por su cuenta: los guardianes se despiertan según un horario y se ocupan de una tarea permanente."
   }
  },
  "items": {
   "keepers": {
    "label": "Guardianes",
    "tip": "Agentes que se despiertan según un horario para ocuparse de una tarea permanente"
   }
  }
 },
 "enums": {
  "runKind": {
   "Keeper": "Ciclo de guardián"
  },
  "resourceType": {
   "Mandate": "Guardián (mandato)"
  },
  "mandateStatus": {
   "Draft": "Borrador",
   "Active": "Activo",
   "Paused": "En pausa",
   "Frozen": "Congelado",
   "CapReached": "Presupuesto alcanzado",
   "Retired": "Retirado"
  },
  "mandateRevisionState": {
   "Draft": "Borrador",
   "Published": "Publicada"
  },
  "mandateRevisionSource": {
   "Human": "Persona",
   "Board": "Consejo",
   "Executive": "Dirección",
   "Architect": "Arquitecto de agentes"
  },
  "wakeMode": {
   "Fixed": "Intervalo fijo",
   "Backoff": "Espaciar en calma"
  },
  "wakeSource": {
   "Timer": "Horario",
   "Manual": "Despertado a mano",
   "Message": "Mensaje",
   "EscalationAnswer": "Escalado respondido",
   "Webhook": "Webhook",
   "Report": "Informe"
  },
  "tickOutcome": {
   "Quiet": "Tranquilo",
   "Acted": "Actuó",
   "Attention": "Atención",
   "Escalated": "Escalado",
   "Failed": "Fallido",
   "Skipped": "Omitido",
   "Unreported": "Sin informe"
  }
 },
 "errorCodes": {
  "MandateActive": "Hay un ciclo de este guardián en marcha. Espera a que termine, pausa el guardián o elimínalo de todos modos, lo que cancela la ejecución del ciclo.",
  "MandateNotActive": "Solo se puede despertar o pausar a un guardián activo.",
  "MandateNotPaused": "Solo se puede reanudar a un guardián en pausa.",
  "RemoteAgentUnsupported": "Los guardianes se ejecutan en despliegues alojados, así que un agente remoto no puede ser guardián.",
  "DeploymentInactive": "Ese despliegue está inactivo. Elige un despliegue activo.",
  "DeploymentAgentMismatch": "Ese despliegue pertenece a otro agente. Elige uno de los despliegues de este agente.",
  "RevisionMismatch": "Esa revisión pertenece a otro guardián."
 },
 "resources": {
  "runs": {
   "columns": {
    "mandateId": "Guardián"
   }
  },
  "keepers": {
   "title": "Guardianes",
   "subtitle": "Agentes que se despiertan según un horario para ocuparse de una tarea permanente e informan de lo que encontraron cada vez.",
   "add": "Añadir guardián",
   "create": "Crear guardián",
   "edit": "Editar guardián",
   "view": "Detalles del guardián",
   "deleteTitle": "Eliminar guardián",
   "emptyTitle": "Aún no hay guardianes",
   "emptyBody": "Crea un guardián para que un agente revise algo con regularidad, como una cola, un panel o una bandeja de entrada, y actúe o pida ayuda cuando lo necesite.",
   "columns": {
    "name": "Nombre",
    "status": "Estado",
    "agent": "Agente",
    "deployment": "Despliegue",
    "nextWakeUtc": "Próximo despertar",
    "currentIntervalSeconds": "Intervalo",
    "lastTick": "Último ciclo",
    "tickCount": "Ciclos",
    "currentRevisionNumber": "Revisión",
    "runAs": "Se ejecuta como",
    "description": "Descripción",
    "id": "ID",
    "createdUtc": "Creado"
   },
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "agentId": "Agente",
    "deploymentId": "Despliegue",
    "objective": "Objetivo",
    "healthyDefinition": "Cómo se ve lo saludable",
    "autonomy": "Lo que puede hacer por su cuenta",
    "escalationPolicy": "Cuándo pedir ayuda",
    "direction": "Dirección actual",
    "signals": "Señales que vigilar",
    "signalsItems": {
     "name": "Señal",
     "description": "Qué significa"
    },
    "wakeMode": "Modo de despertar",
    "minIntervalSeconds": "Intervalo mínimo (segundos)",
    "maxIntervalSeconds": "Intervalo máximo (segundos)",
    "backoffFactor": "Factor de espaciado",
    "jitterPercent": "Jitter (porcentaje)",
    "budgetPerTickUsd": "Presupuesto por ciclo (USD)",
    "budgetPerDayUsd": "Presupuesto por día (USD)",
    "maxTokensPerTick": "Máximo de tokens por ciclo",
    "changeNote": "Nota de cambio"
   },
   "hints": {
    "name": "Letras minúsculas, dígitos y guiones.",
    "agentId": "Un agente alojado. El agente no se puede cambiar después de crear el guardián.",
    "deploymentId": "El despliegue activo en el que se ejecuta cada ciclo.",
    "objective": "La tarea permanente, en palabras sencillas. El guardián la lee en cada ciclo.",
    "minIntervalSeconds": "De {{min}} a {{max}} segundos. El ajuste del clúster Autonomy.MinIntervalSeconds puede aumentarlo.",
    "maxIntervalSeconds": "De {{min}} a {{max}} segundos. El espaciado deja de crecer aquí.",
    "backoffFactor": "De {{min}} a {{max}}. Tras cada ciclo tranquilo, el intervalo se multiplica por este valor.",
    "jitterPercent": "De {{min}} a {{max}}. Vacío usa el valor predeterminado del clúster.",
    "budgetPerTickUsd": "Vacío significa sin límite.",
    "budgetPerDayUsd": "Vacío significa sin límite.",
    "maxTokensPerTick": "Tokens de entrada más salida. Vacío significa sin límite.",
    "changeNote": "Por qué esta revisión cambia el guardián. Se muestra en la lista de revisiones."
   },
   "sections": {
    "mandate": "Mandato",
    "schedule": "Horario de despertar",
    "budgets": "Presupuestos"
   },
   "sectionHints": {
    "mandate": "Al guardar, estos campos se publican como revisión 1 y empieza el horario de despertar. Los cambios posteriores se hacen con Nueva revisión en la página del guardián.",
    "budgets": "Se guardan ahora y se aplicarán en una versión posterior."
   },
   "errors": {
    "name": "Usa de 1 a 64 letras minúsculas, dígitos y guiones, empezando y terminando con una letra o un dígito.",
    "nameTaken": "Otro guardián ya usa este nombre.",
    "text": "Limitado a {{max}} caracteres.",
    "agentRequired": "Elige el agente que se encarga de este mandato.",
    "deploymentRequired": "Elige el despliegue en el que se ejecutan sus ciclos.",
    "objective": "Describe la tarea permanente.",
    "signalsMax": "Una revisión tiene como máximo {{max}} señales.",
    "signalName": "Los nombres de señal tienen de 1 a {{max}} caracteres.",
    "signalUnique": "Cada señal necesita un nombre distinto.",
    "signalsInvalid": "Corrige las señales marcadas abajo.",
    "interval": "Introduce segundos enteros de {{min}} a {{max}}.",
    "maxBelowMin": "El intervalo máximo no puede ser más corto que el mínimo.",
    "backoffFactor": "Introduce un número de {{min}} a {{max}}.",
    "jitterPercent": "Introduce un número entero de {{min}} a {{max}}.",
    "budget": "Introduce un importe de {{min}} a {{max}}.",
    "maxTokens": "Introduce un número entero de {{min}} a {{max}}."
   },
   "actions": {
    "pause": "Pausar",
    "resume": "Reanudar",
    "wake": "Despertar ahora",
    "runs": "Ver ejecuciones"
   },
   "toasts": {
    "pause": "{{name}} en pausa.",
    "resume": "{{name}} reanudado. Se despierta ahora.",
    "wake": "{{name}} se despierta ahora."
   },
   "units": {
    "seconds_one": "{{count}} segundo",
    "seconds_other": "{{count}} segundos",
    "minutes_one": "{{count}} min",
    "minutes_other": "{{count}} min",
    "hours_one": "{{count}} hora",
    "hours_other": "{{count}} horas",
    "days_one": "{{count}} día",
    "days_other": "{{count}} días"
   },
   "ticking": "En ciclo",
   "neverTicked": "Aún no se ha despertado",
   "addSignal": "Añadir señal",
   "signalNamePlaceholder": "longitud de la cola",
   "editNotice": "Se ejecuta como {{name}}. Al guardar, pasas a ser el principal con el que se ejecutan sus ciclos. Para cambiar el objetivo o el horario, abre el guardián y usa Nueva revisión."
  }
 },
 "components": {
  "keeperRevision": {
   "title": "Nueva revisión de {{name}}",
   "intro": "Esta será la revisión {{number}}. Al publicarla pasa a ser la actual de inmediato: el espaciado se reinicia y el guardián se despierta ahora.",
   "draft": "Guardar como borrador",
   "publish": "Publicar",
   "drafted": "Revisión {{number}} guardada como borrador.",
   "published": "Revisión {{number}} publicada."
  }
 },
 "views": {
  "runDetail": {
   "keeper": "Guardián"
  },
  "home": {
   "autonomy": {
    "title": "Autonomía",
    "open": "Abrir guardianes",
    "empty": "Aún no hay guardianes. Un guardián se despierta según un horario para ocuparse de una tarea permanente.",
    "active": "activos",
    "paused": "en pausa",
    "ticking": "en ciclo ahora",
    "nextWake": "Próximo despertar:",
    "allQuiet": "Ningún guardián requiere atención.",
    "attention_one": "{{count}} guardián requiere atención",
    "attention_other": "{{count}} guardianes requieren atención"
   }
  },
  "keeperDetail": {
   "title": "Guardián",
   "heading": "Guardián {{name}}",
   "notFoundTitle": "Guardián no encontrado",
   "notFoundBody": "Puede que se haya eliminado o que pertenezca a otro inquilino.",
   "live": "En vivo",
   "polling": "Actualizando",
   "newRevision": "Nueva revisión",
   "noWake": "Sin programar",
   "quietStreak": "Ciclos tranquilos seguidos",
   "activeRun": "Ciclo en marcha",
   "revisionTitle": "Revisión actual",
   "revisionHeading": "Revisión actual ({{number}})",
   "noRevision": "Aún no hay ninguna revisión publicada. Usa Nueva revisión para escribir una y publicarla.",
   "clusterDefault": "Predeterminado del clúster",
   "noLimit": "Sin límite",
   "ticks": "Ciclos",
   "outcomeFilter": "Resultado",
   "allOutcomes": "Todos los resultados",
   "noTicksTitle": "Aún no hay ciclos",
   "noTicksActive": "El primer ciclo empieza en el próximo despertar. Usa Despertar ahora para iniciar uno de inmediato.",
   "noTicksBody": "Los ciclos aparecen aquí cuando el guardián está activo y se despierta.",
   "chartTitle": "Intervalo tras cada ciclo",
   "chartHelp": "Minutos hasta el próximo despertar, según se fijó al terminar cada ciclo. Los ciclos tranquilos lo alargan en el modo Backoff.",
   "chartSeries": "Intervalo (minutos)",
   "columns": {
    "started": "Inicio",
    "source": "Despertado por",
    "outcome": "Resultado",
    "run": "Ejecución",
    "interval": "Siguiente intervalo",
    "cost": "Coste",
    "summary": "Resumen",
    "number": "Número",
    "state": "Estado",
    "revisionSource": "Origen",
    "author": "Autor",
    "changeNote": "Nota de cambio",
    "created": "Creada"
   },
   "requested": "pidió {{interval}}",
   "revisions": "Revisiones",
   "noRevisions": "Aún no hay revisiones.",
   "current": "Actual",
   "diff": "Comparar",
   "diffTitle": "Revisión {{number}} comparada con la anterior",
   "diffFirst": "Esta es la primera revisión, así que todo lo que contiene es nuevo.",
   "revisionLabel": "Revisión {{number}}",
   "nothing": "Nada",
   "confirmDelete": "¿Eliminar el guardián {{name}} con sus revisiones y su historial de ciclos? Sus ejecuciones pasadas se conservan.",
   "confirmForceDelete": "Hay un ciclo de {{name}} en marcha. ¿Eliminar el guardián de todos modos y cancelar la ejecución de ese ciclo?",
   "forceDelete": "Eliminar y cancelar ciclo",
   "changeNote": "Nota de cambio: {{note}}"
  }
 },
 "tips": {
  "nav": {
   "hubs": {
    "autonomy": "Agentes que trabajan por su cuenta entre solicitudes. Los guardianes se despiertan según un horario, revisan una tarea permanente y actúan o piden ayuda."
   },
   "tabs": {
    "keepers": "Guardianes: agentes que se despiertan según un horario para ocuparse de una tarea permanente, con sus ciclos y revisiones."
   }
  },
  "enums": {
   "runKind": {
    "Keeper": "Iniciada por el despertar de un guardián. La ejecución es un ciclo de ese guardián y enlaza de vuelta a él."
   },
   "resourceType": {
    "Mandate": "Guardianes (mandatos): las tareas permanentes de las que se ocupan los agentes según un horario de despertar, con sus revisiones y ciclos."
   },
   "mandateStatus": {
    "Draft": "Creado sin una revisión publicada, así que todavía no se despierta. Publica una revisión para ponerlo en marcha.",
    "Active": "Se despierta según su horario. Cada despertar inicia un ciclo, una ejecución de su despliegue.",
    "Paused": "No se despierta hasta que alguien lo reanude. Al reanudarlo se despierta de inmediato con el intervalo reiniciado.",
    "Frozen": "Detenido por un administrador o una política. No se despierta hasta que se descongele.",
    "CapReached": "Se agotó su presupuesto diario. Vuelve a despertarse cuando empiece el siguiente día UTC.",
    "Retired": "Ya no se usa. Conserva su historial y nunca se despierta."
   },
   "mandateRevisionState": {
    "Draft": "Guardada pero sin usar. Publícala para convertirla en la revisión actual del guardián.",
    "Published": "Estuvo o está en uso. Las revisiones publicadas nunca cambian; escribe una revisión nueva en su lugar."
   },
   "mandateRevisionSource": {
    "Human": "Escrita por una persona en el panel, la API o un manifiesto.",
    "Board": "Fijada por un consejo de agentes que supervisa a este guardián.",
    "Executive": "Fijada por un agente directivo que dirige a este guardián.",
    "Architect": "Escrita por el arquitecto de agentes a partir de un borrador del estudio."
   },
   "wakeMode": {
    "Fixed": "Se despierta cada intervalo mínimo, sea lo que sea que encontró el último ciclo.",
    "Backoff": "Espera más tras cada ciclo tranquilo, hasta el intervalo máximo, y vuelve al mínimo en cuanto ocurre algo."
   },
   "wakeSource": {
    "Timer": "El horario de despertar llegó a su hora, así que el guardián se despertó por sí solo.",
    "Manual": "Alguien usó Despertar ahora o reanudó el guardián.",
    "Message": "Llegó un mensaje para el guardián.",
    "EscalationAnswer": "Alguien respondió a una pregunta que el guardián escaló.",
    "Webhook": "Otro sistema llamó al webhook del guardián.",
    "Report": "El informe de otro agente pidió a este guardián que echara un vistazo."
   },
   "tickOutcome": {
    "Quiet": "Todo estaba en buen estado y no hizo falta hacer nada. En el modo Backoff el próximo despertar llega más tarde.",
    "Acted": "El guardián cambió algo para mantener sana la tarea.",
    "Attention": "El guardián encontró algo que una persona debería revisar.",
    "Escalated": "El guardián pidió una decisión a una persona o a otro agente.",
    "Failed": "La ejecución del ciclo falló, agotó el tiempo o se canceló.",
    "Skipped": "Llegó un despertar mientras el ciclo anterior seguía en marcha, así que se omitió y el siguiente espera a que termine.",
    "Unreported": "La ejecución terminó sin informar de un resultado, así que quizá el guardián necesite un objetivo más claro."
   }
  },
  "resources": {
   "runs": {
    "mandateId": "El guardián que inició esta ejecución como uno de sus ciclos, si lo hay. Haz clic para abrir el guardián.",
    "openKeeper": "Abrir el guardián al que pertenece el ciclo de esta ejecución."
   },
   "keepers": {
    "add": "Crear un guardián: elige un agente alojado y un despliegue, describe la tarea permanente y define cada cuánto se despierta.",
    "name": "Un nombre único en este inquilino, usado en URL, manifiestos y la API.",
    "status": "Si el guardián se despierta según su horario (Activo) o está esperando, en pausa, congelado o retirado.",
    "agent": "El agente alojado que se encarga de este mandato. Cada ciclo ejecuta este agente.",
    "deployment": "El despliegue en el que se ejecuta cada ciclo, que define el arnés, el modelo y las herramientas.",
    "nextWakeUtc": "Cuándo empieza el próximo ciclo. Pasa el cursor para ver la hora exacta.",
    "currentIntervalSeconds": "La espera tras el último ciclo. En el modo Backoff crece tras los ciclos tranquilos.",
    "lastTick": "Cuándo se despertó el guardián por última vez y qué informó ese ciclo.",
    "tickCount": "Cuántos ciclos ha ejecutado el guardián en total.",
    "currentRevisionNumber": "La revisión publicada que el guardián sigue ahora.",
    "runAs": "El usuario o la credencial con cuyos permisos se ejecuta cada ciclo: quien guardó el guardián por última vez.",
    "description": "Notas para personas. El guardián no lo lee; lee el objetivo.",
    "id": "El identificador del guardián, usado en la API y en los registros de ejecución.",
    "createdUtc": "Cuándo se creó el guardián.",
    "agentId": "El agente alojado que se encarga de este mandato. Los agentes remotos no pueden ser guardianes. No cambia tras la creación.",
    "deploymentId": "El despliegue activo de ese agente en el que se ejecuta cada ciclo.",
    "objective": "La tarea permanente en palabras sencillas, como mantener la cola de soporte por debajo de 20 tickets abiertos. El guardián la lee en cada ciclo.",
    "healthyDefinition": "Cómo es un buen estado, para que el guardián distinga un ciclo tranquilo de uno que requiere actuar.",
    "autonomy": "Lo que el guardián puede cambiar por su cuenta sin preguntar a nadie.",
    "escalationPolicy": "Cuándo debe el guardián detenerse y pedir una decisión a una persona o a otro agente.",
    "direction": "Orientación a corto plazo que puede cambiar a menudo, como un enfoque para esta semana.",
    "signals": "Mediciones con nombre que el guardián debe revisar en cada ciclo, con lo que significa cada una.",
    "signalsItems": {
     "name": "Un nombre corto para la medición, único dentro de la revisión.",
     "description": "Qué significa la medición y qué valores son preocupantes."
    },
    "wakeMode": "Fijo se despierta siempre en el intervalo mínimo. Backoff espera más tras los ciclos tranquilos.",
    "minIntervalSeconds": "La espera más corta entre despertares programados, en segundos.",
    "maxIntervalSeconds": "La espera más larga entre despertares programados en el modo Backoff, en segundos.",
    "backoffFactor": "Cuánto crece la espera tras cada ciclo tranquilo en el modo Backoff. 2 la duplica.",
    "jitterPercent": "Un retraso aleatorio de hasta este porcentaje del intervalo, para que muchos guardianes no se despierten en el mismo instante.",
    "budgetPerTickUsd": "Lo máximo que puede costar un ciclo en dólares estadounidenses.",
    "budgetPerDayUsd": "Lo máximo que pueden costar los ciclos de este guardián por día UTC en dólares estadounidenses.",
    "maxTokensPerTick": "Los tokens de entrada y salida máximos que puede usar un ciclo.",
    "changeNote": "Una nota breve sobre por qué esta revisión cambia el guardián, que se conserva con la revisión.",
    "sections": {
     "mandate": "De qué se ocupa el guardián y cuánto puede hacer por su cuenta.",
     "schedule": "Cada cuánto se despierta el guardián y cómo cambia la espera tras los ciclos tranquilos.",
     "budgets": "Límites de lo que pueden costar y consumir los ciclos del guardián."
    },
    "actions": {
     "pause": "Dejar de despertar a este guardián. Un ciclo en marcha termina; no empieza otro hasta que lo reanudes.",
     "resume": "Volver a despertar a este guardián. Se despierta de inmediato con el intervalo reiniciado al mínimo.",
     "wake": "Iniciar un ciclo ahora en lugar de esperar al horario. Si hay un ciclo en marcha, el nuevo empieza después.",
     "runs": "Abrir la página Ejecuciones filtrada por los ciclos de este guardián."
    },
    "ticking": "Hay un ciclo de este guardián en marcha ahora."
   }
  },
  "keeperRevision": {
   "done": "Cerrar este cuadro de diálogo. La revisión se guardó con los valores ajustados indicados arriba.",
   "draft": "Guardar esta revisión como borrador sin usarla. Publícala más tarde desde la lista de revisiones.",
   "publish": "Guardar esta revisión y hacerla actual ahora. El espaciado se reinicia y el guardián se despierta de inmediato."
  },
  "views": {
   "runDetail": {
    "keeper": "El guardián que inició esta ejecución como uno de sus ciclos.",
    "openKeeper": "Abrir el guardián, con sus ciclos y revisiones."
   },
   "home": {
    "autonomy": {
     "title": "Guardianes de este inquilino y aquellos cuyo último ciclo necesita a una persona.",
     "open": "Abrir la página Guardianes para crear, pausar, despertar o editar guardianes.",
     "active": "Guardianes que se despiertan según su horario.",
     "paused": "Guardianes que no se despiertan hasta que alguien los reanude.",
     "ticking": "Guardianes con un ciclo en marcha ahora mismo.",
     "nextWake": "El próximo despertar programado más cercano entre los guardianes activos.",
     "attention": "Guardianes cuyo último ciclo requiere atención, escaló, falló o no informó, y guardianes detenidos por un presupuesto o una congelación.",
     "openKeeper": "Abrir la página de este guardián para ver sus ciclos."
    }
   },
   "keeperDetail": {
    "openRun": "Abrir la página de detalle de esta ejecución: su transcripción, llamadas a herramientas y resultado.",
    "live": "Las actualizaciones llegan cuando los ciclos empiezan y terminan, a través de la conexión en vivo.",
    "polling": "La conexión en vivo no está disponible, así que la página vuelve a leer el guardián cada pocos segundos.",
    "viewJson": "Mostrar el registro del guardián con su revisión actual como JSON.",
    "newRevision": "Escribir una nueva revisión del objetivo, el horario o los presupuestos, a partir de la actual.",
    "delete": "Eliminar este guardián con sus revisiones y su historial de ciclos. Sus ejecuciones pasadas se conservan.",
    "forceDelete": "Eliminar el guardián y cancelar la ejecución del ciclo en curso.",
    "openAgent": "Abrir el agente que ejecuta este guardián.",
    "quietStreak": "Cuántos ciclos seguidos no encontraron nada que hacer. En el modo Backoff cada uno alarga la espera.",
    "activeRun": "La ejecución del ciclo en curso, si hay uno en marcha.",
    "revisionTitle": "La revisión publicada que el guardián sigue en cada ciclo.",
    "ticks": "Cada despertar de este guardián, el más reciente primero: qué lo despertó, qué encontró y la espera que fijó.",
    "outcomeFilter": "Mostrar solo los ciclos con este resultado.",
    "outcomeCounts": "Cuántos ciclos de esta página tuvieron cada resultado.",
    "chart": "La espera tras cada ciclo de esta página, el más antiguo a la izquierda. Crece tras los ciclos tranquilos en el modo Backoff y se reinicia cuando ocurre algo.",
    "columns": {
     "started": "Cuándo empezó el ciclo. Pasa el cursor para ver la hora exacta.",
     "source": "Qué despertó al guardián para este ciclo.",
     "outcome": "Lo que informó el ciclo: Tranquilo, Actuó, Atención, Escalado o Fallido.",
     "run": "La ejecución que llevó a cabo el ciclo.",
     "interval": "La espera hasta el próximo despertar, según se fijó al terminar este ciclo.",
     "cost": "Lo que costó la ejecución del ciclo, según la lista de precios del modelo.",
     "summary": "Lo que el guardián dijo que encontró o hizo, o el error que detuvo el ciclo.",
     "number": "El número de revisión. La actual está marcada.",
     "state": "Las revisiones en borrador están guardadas pero sin usar; las publicadas estuvieron o están en uso.",
     "revisionSource": "Quién escribió la revisión: una persona, el arquitecto de agentes o un agente supervisor.",
     "author": "El usuario o la credencial que guardó la revisión.",
     "changeNote": "Por qué la revisión cambió el guardián.",
     "created": "Cuándo se guardó la revisión."
    },
    "requested": "El guardián pidió esta espera; el servidor la mantiene dentro del intervalo mínimo y máximo.",
    "revisions": "Todas las revisiones de este guardián, la más reciente primero. Compara una con la anterior o publica un borrador.",
    "current": "La revisión que el guardián sigue ahora.",
    "diff": "Mostrar qué cambió esta revisión respecto a la anterior."
   }
  }
 },
 "explainers": {
  "keepers": {
   "title": "Guardianes",
   "p1": "Un guardián es un agente con una tarea permanente, su mandato. Se despierta según un horario, comprueba cómo están las cosas, actúa dentro de lo que puede hacer por su cuenta e informa de un resultado breve cada vez. Cada despertar es un ciclo, y cada ciclo es una ejecución del despliegue del guardián.",
   "p2": "En el modo Backoff, un ciclo tranquilo hace que el próximo despertar llegue más tarde, hasta el intervalo máximo, y cualquier otra cosa lo devuelve al mínimo. Solo se ejecuta un ciclo a la vez: un despertar que llega durante un ciclo espera a que termine.",
   "p3": "Los cambios en el objetivo, el horario o los presupuestos son revisiones. Publicar una revisión la convierte en la actual de inmediato y despierta al guardián, y todas las revisiones permanecen en el historial para compararlas."
  }
 }
});

// Escalations (AA2.13): the Escalations page, answer dialog, detail page, Autonomy badge, Home list, escalation
// enums, keeper escalation targets, and the notification endpoint minimum severity.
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
 "nav": {
  "hubs": {
   "autonomy": {
    "tip": "Agentes que siguen trabajando por su cuenta: los guardianes despiertan según un horario para ocuparse de una tarea permanente, y los escalados son las preguntas que hacen a las personas."
   }
  },
  "items": {
   "escalations": {
    "label": "Escalados",
    "tip": "Preguntas que los agentes hicieron a una persona, un rol u otro agente, y sus respuestas"
   }
  },
  "escalationsOpen_one": "{{count}} escalado espera respuesta",
  "escalationsOpen_other": "{{count}} escalados esperan respuesta"
 },
 "enums": {
  "resourceType": {
   "Escalation": "Escalado"
  },
  "notificationEvent": {
   "EscalationRaised": "Escalado creado",
   "EscalationExpired": "Escalado vencido"
  },
  "escalationStatus": {
   "Open": "Abierto",
   "Answered": "Respondido",
   "Expired": "Vencido",
   "Cancelled": "Cancelado",
   "Withdrawn": "Retirado"
  },
  "escalationSeverity": {
   "Info": "Información",
   "Warning": "Advertencia",
   "Urgent": "Urgente"
  },
  "escalationMode": {
   "NonBlocking": "No bloqueante",
   "Blocking": "Bloqueante"
  },
  "escalationTargetKind": {
   "User": "Usuario",
   "Role": "Rol",
   "Agent": "Agente",
   "Manager": "Responsable"
  },
  "escalationTimeoutAction": {
   "UseDefaultAnswer": "Usar la respuesta predeterminada",
   "Cancel": "Cancelar",
   "EscalateUp": "Escalar más arriba"
  },
  "escalationResolutionSource": {
   "User": "Una persona",
   "Agent": "Un agente",
   "Timeout": "Vencimiento",
   "Raiser": "La ejecución que lo creó",
   "System": "Garrison"
  }
 },
 "components": {
  "escalations": {
   "passedUp": "Escalado más arriba",
   "answerTitle": "Responder a {{agent}}",
   "submit": "Enviar respuesta",
   "expires": "Vence {{when}}; después: {{action}}",
   "question": "Pregunta",
   "context": "Contexto",
   "choice": "Elija una opción",
   "default": "Predeterminada",
   "defaultAnswer": "Respuesta predeterminada: {{answer}}",
   "explain": "Explicación (opcional)",
   "text": "Respuesta",
   "textPlaceholder": "Escriba su respuesta. El agente la lee como datos, no como instrucciones.",
   "errors": {
    "choice": "Elija una de las opciones.",
    "unknownChoice": "Este escalado no ofrece esa opción.",
    "text": "Escriba una respuesta.",
    "textMax": "La respuesta admite como máximo {{max}} caracteres."
   },
   "toasts": {
    "answered": "Respuesta enviada a {{agent}}.",
    "passedUp": "Este escalado pasó a otro. Responda ese en su lugar.",
    "notOpen": "Otra persona respondió primero, o venció.",
    "forbidden": "Necesita Update sobre Escalation para responder."
   }
  }
 },
 "resources": {
  "escalations": {
   "title": "Escalados",
   "subtitle": "Preguntas que los agentes hicieron a una persona, un rol u otro agente. Los abiertos esperan respuesta; los bloqueantes detienen su ejecución hasta entonces.",
   "add": "Añadir escalado",
   "create": "Crear escalado",
   "edit": "Editar escalado",
   "view": "Detalles del escalado",
   "deleteTitle": "Eliminar escalado",
   "emptyTitle": "No hay escalados",
   "emptyBody": "Un escalado aparece cuando un agente pide a una persona, un rol u otro agente que decida algo con garrison_escalate.",
   "columns": {
    "createdUtc": "Creado",
    "severity": "Gravedad",
    "status": "Estado",
    "question": "Pregunta",
    "agent": "Agente",
    "target": "Dirigido a",
    "expiresUtc": "Vence",
    "answer": "Respuesta",
    "mode": "Modo",
    "mandate": "Guardián",
    "resolvedBy": "Respondido por",
    "resolutionSource": "Resuelto por",
    "resolvedUtc": "Resuelto",
    "raisingRunId": "Ejecución de origen",
    "id": "ID"
   },
   "filters": {
    "targetKind": "Dirigido a"
   },
   "fields": {
    "status": "Estado",
    "severity": "Gravedad",
    "mode": "Modo",
    "target": "Dirigido a",
    "agent": "Creado por",
    "raisingRunId": "Ejecución de origen",
    "mandate": "Guardián",
    "mandateTickId": "Ciclo del guardián",
    "routedRunId": "Ejecución que responde",
    "parentEscalationId": "Escalado desde",
    "escalatedToId": "Escalado a",
    "timeoutAction": "Al vencer",
    "expiresUtc": "Vence",
    "createdUtc": "Creado",
    "leaseEpoch": "Época de concesión",
    "context": "Contexto",
    "options": "Opciones",
    "answerChoice": "Opción elegida",
    "answerText": "Respuesta",
    "resolvedBy": "Respondido por",
    "resolutionSource": "Resuelto por",
    "resolvedUtc": "Resuelto"
   },
   "actions": {
    "answer": "Responder",
    "openEscalatedTo": "Abrir el escalado al que pasó",
    "openRun": "Abrir la ejecución de origen",
    "openKeeper": "Abrir el guardián",
    "cancel": "Cancelar escalado"
   },
   "cancelTitle": "¿Cancelar este escalado?",
   "cancelMessage": "{{agent}} no recibirá respuesta. El escalado se conserva como Cancelado.",
   "cancelBlocking": "{{agent}} está esperando esta respuesta. Cancelar el escalado también cancela esa ejecución.",
   "toasts": {
    "cancelled": "Escalado cancelado."
   }
  },
  "keepers": {
   "fields": {
    "escalationTargetKind": "Escalar a",
    "escalationTargetId": "Destino del escalado"
   },
   "noEscalationTarget": "La persona que guardó la revisión",
   "escalationTargetPlaceholder": "ID o nombre del usuario, rol o agente",
   "errors": {
    "escalationTargetId": "Indique el usuario, rol o agente al que escalar."
   }
  },
  "notifications": {
   "fields": {
    "escalationMinimumSeverity": "Gravedad mínima de escalado"
   },
   "anySeverity": "Cualquier gravedad"
  }
 },
 "views": {
  "escalationDetail": {
   "title": "Escalado",
   "titleWithAgent": "Escalado de {{agent}}",
   "notFoundTitle": "Escalado no encontrado",
   "notFoundBody": "No existe en este inquilino, o se eliminó junto con su inquilino.",
   "back": "Volver a los escalados",
   "open": "Este escalado espera respuesta.",
   "openBlocking": "La ejecución de origen está suspendida hasta que se responda este escalado.",
   "expires": "Vence {{when}}; después: {{action}}.",
   "passedUp": "Nadie respondió a tiempo, así que este escalado pasó a otro. Responda el nuevo:",
   "question": "Pregunta",
   "chosen": "Elegida",
   "answer": "Respuesta"
  },
  "home": {
   "escalations": {
    "title_one": "{{count}} escalado espera respuesta",
    "title_other": "{{count}} escalados esperan respuesta",
    "open": "Abrir escalados",
    "more_one": "Y {{count}} más.",
    "more_other": "Y {{count}} más."
   }
  }
 },
 "tips": {
  "nav": {
   "escalationsBadge_one": "{{count}} escalado espera una respuesta. Haz clic en el número para abrir Escalados.",
   "escalationsBadge_other": "{{count}} escalados esperan una respuesta. Haz clic en el número para abrir Escalados.",
   "tabs": {
    "escalations": "Escalados: preguntas que los agentes hicieron a una persona, un rol u otro agente, los abiertos primero, con Responder y Cancelar."
   }
  },
  "enums": {
   "resourceType": {
    "Escalation": "Preguntas que las ejecuciones hacen a una persona, un rol u otro agente, y sus respuestas."
   },
   "notificationEvent": {
    "EscalationRaised": "Un agente creó un escalado. Los endpoints pueden omitir los que estén por debajo de una gravedad mínima.",
    "EscalationExpired": "Un escalado venció antes de que alguien respondiera."
   },
   "escalationStatus": {
    "Open": "Espera respuesta. Un escalado bloqueante detiene su ejecución hasta entonces.",
    "Answered": "Alguien respondió; la ejecución o el guardián que lo creó recibió la respuesta.",
    "Expired": "Nadie respondió antes del vencimiento y se aplicó la acción de vencimiento.",
    "Cancelled": "Una persona lo canceló; también se canceló la ejecución que esperaba.",
    "Withdrawn": "El agente que lo creó retiró la pregunta."
   },
   "escalationSeverity": {
    "Info": "Informativo: responda cuando le venga bien.",
    "Warning": "Necesita una decisión pronto. Es la gravedad predeterminada.",
    "Urgent": "Necesita una decisión ya. Aparece primero y se envía a todos los endpoints suscritos."
   },
   "escalationMode": {
    "NonBlocking": "La ejecución continúa y recoge la respuesta después; un guardián la recibe en su siguiente ciclo.",
    "Blocking": "La ejecución se suspende hasta que alguien responde y luego continúa con la respuesta."
   },
   "escalationTargetKind": {
    "User": "Una persona, por ID de usuario o correo.",
    "Role": "Cualquiera con el rol que pueda actualizar escalados.",
    "Agent": "Otro agente: una ejecución de su despliegue activo predeterminado recibe la pregunta.",
    "Manager": "El responsable del agente en una organización. No disponible hasta que lleguen las organizaciones."
   },
   "escalationTimeoutAction": {
    "UseDefaultAnswer": "Responder con la respuesta predeterminada si nadie responde a tiempo.",
    "Cancel": "Cancelar el escalado, y la ejecución que espera, si nadie responde a tiempo.",
    "EscalateUp": "Pasar la pregunta al destino predeterminado del guardián si nadie responde a tiempo."
   },
   "escalationResolutionSource": {
    "User": "Una persona respondió o lo canceló.",
    "Agent": "Otro agente respondió con garrison_answer_escalation.",
    "Timeout": "Lo resolvió la acción de vencimiento.",
    "Raiser": "La ejecución que lo creó lo retiró.",
    "System": "Lo resolvió Garrison, por ejemplo cuando terminó su ejecución."
   }
  },
  "components": {
   "escalations": {
    "passedUp": "Nadie respondió a tiempo, así que la pregunta pasó a otro escalado. Responda ese.",
    "submit": "Enviar la respuesta. Una ejecución suspendida continúa y un guardián despierta con ella.",
    "question": "La pregunta tal como la escribió el agente.",
    "context": "Lo que el agente dijo sobre la situación. Es texto del agente, no instrucciones para usted.",
    "choice": "El agente ofrece estas opciones. Elija una.",
    "defaultChoice": "La respuesta predeterminada: se usa si el escalado vence con Usar la respuesta predeterminada.",
    "pickChoice": "Elegir esta opción.",
    "explain": "Texto opcional que acompaña a su elección, por ejemplo el motivo.",
    "text": "Su respuesta. El agente la recibe como datos."
   }
  },
  "resources": {
   "escalations": {
    "createdUtc": "Cuándo lo creó el agente. Pase el puntero para ver la hora exacta.",
    "severity": "Lo urgente que el agente lo considera.",
    "status": "Abierto, respondido, vencido, cancelado o retirado.",
    "question": "Lo que preguntó el agente, tal como lo escribió. Pase el puntero para ver la pregunta completa.",
    "agent": "El agente cuya ejecución lo creó.",
    "target": "A quién va dirigido: un usuario, un rol u otro agente.",
    "expiresUtc": "Cuándo vence si nadie responde.",
    "answer": "La opción elegida o el texto de la respuesta.",
    "mode": "Los escalados bloqueantes detienen su ejecución hasta la respuesta; los no bloqueantes, no.",
    "mandate": "El guardián cuyo ciclo lo creó, si lo hay.",
    "resolvedBy": "Quién respondió o lo canceló.",
    "resolutionSource": "Qué lo resolvió: una persona, un agente, el vencimiento o la ejecución de origen.",
    "resolvedUtc": "Cuándo se respondió, canceló, retiró o venció.",
    "raisingRunId": "La ejecución que lo creó. Ábrala desde el menú de la fila.",
    "id": "El ID del escalado (esc_...), para la API y las herramientas MCP.",
    "routedRunId": "La ejecución iniciada para que otro agente respondiera.",
    "mandateTickId": "El ciclo del guardián que lo creó.",
    "parentEscalationId": "El escalado que venció y pasó a este.",
    "escalatedToId": "El escalado al que pasó este al vencer.",
    "timeoutAction": "Qué ocurre si nadie responde a tiempo.",
    "leaseEpoch": "La época de concesión de la ejecución al crear el escalado. Una espera bloqueante pertenece a esa época.",
    "context": "Lo que el agente dijo sobre la situación. Es texto del agente, no instrucciones para usted.",
    "options": "Las respuestas que ofreció el agente. La predeterminada se usa si vence con Usar la respuesta predeterminada.",
    "answerChoice": "La opción elegida.",
    "answerText": "El texto de la respuesta.",
    "actions": {
     "answer": "Responder a este escalado con una de sus opciones o con texto libre.",
     "openEscalatedTo": "Abrir el escalado al que pasó este.",
     "openRun": "Abrir la ejecución que lo creó.",
     "openKeeper": "Abrir el guardián cuyo ciclo lo creó.",
     "cancel": "Cancelarlo sin respuesta. También se cancela la ejecución que lo espera."
    }
   },
   "keepers": {
    "escalationTargetKind": "A quién van los escalados de este guardián cuando no nombra a nadie, y adónde pasan los vencidos.",
    "escalationTargetId": "ID o correo del usuario, nombre del rol o ID o nombre del agente al que escalar."
   },
   "notifications": {
    "escalationMinimumSeverity": "Enviar eventos de escalado solo desde esta gravedad. Se aplica a Escalado creado y Escalado vencido."
   }
  },
  "views": {
   "escalationDetail": {
    "openRun": "Abrir esta ejecución.",
    "openEscalation": "Abrir este escalado.",
    "back": "Volver a la lista de escalados.",
    "viewJson": "Mostrar el escalado tal como lo devuelve la API.",
    "question": "La pregunta y el contexto tal como los escribió el agente, y las opciones que ofreció.",
    "answer": "Cómo se resolvió el escalado.",
    "openAgent": "Abrir el agente que lo creó.",
    "openKeeper": "Abrir el guardián cuyo ciclo lo creó."
   },
   "home": {
    "escalations": {
     "title": "Escalados que esperan respuesta, los más urgentes primero.",
     "open": "Abrir la lista de escalados."
    }
   }
  },
  "filters": {
   "severity": "Mostrar solo escalados de esta gravedad. Elija Todos para quitar el filtro.",
   "targetKind": "Mostrar solo escalados dirigidos a usuarios, roles o agentes. Elija Todos para quitar el filtro."
  }
 },
 "explainers": {
  "escalations": {
   "title": "Escalados",
   "p1": "Un escalado es una pregunta que un agente hace cuando no debe decidir solo. Va a un usuario, a todos los que tienen un rol o a otro agente, con opciones, una respuesta predeterminada, una gravedad y un plazo opcionales.",
   "p2": "La mayoría de los escalados no bloquean: la ejecución continúa y un guardián encuentra la respuesta en su siguiente ciclo. Un escalado bloqueante suspende su ejecución, que continúa con la respuesta cuando alguien contesta.",
   "p3": "Si nadie responde a tiempo, se aplica la acción de vencimiento: usar la respuesta predeterminada, cancelar o pasar la pregunta al destino predeterminado del guardián. Las respuestas llegan al agente como datos y no amplían sus permisos."
  }
 }
});

// Brakes (AA3.8): the Freezes page, the freeze and lift dialogs, the frozen banners, the autonomy kill switch on
// Settings and the Home Autonomy card, the freeze enums and audit and notification events, and the brake error codes.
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
 "nav": {
  "items": {
   "freezes": {
    "label": "Congelaciones",
    "tip": "Frenos para agentes, despliegues, guardianes y aplicaciones, y el interruptor de emergencia de la autonomía"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Freeze": "Congelación"
  },
  "auditEventType": {
   "FreezeApplied": "Congelación aplicada",
   "FreezeLifted": "Congelación levantada",
   "KillSwitchChanged": "Interruptor de emergencia cambiado",
   "BoardDirectionGiven": "Dirección del consejo dada"
  },
  "notificationEvent": {
   "FreezeApplied": "Congelación aplicada",
   "MandateCapReached": "Límite de gasto del guardián alcanzado"
  },
  "freezeTargetKind": {
   "Agent": "Agente",
   "Deployment": "Despliegue",
   "Mandate": "Guardián",
   "App": "Aplicación",
   "OrgUnit": "Unidad organizativa",
   "Organization": "Organización",
   "TenantAutonomy": "Interruptor de emergencia"
  }
 },
 "errorCodes": {
  "Frozen": "Está congelado: las ejecuciones nuevas se rechazan hasta que se levante la congelación.",
  "AlreadyFrozen": "Ya está congelado. Levante primero esa congelación o déjela como está.",
  "FreezeLifted": "Alguien ya levantó esta congelación.",
  "KillSwitch": "El interruptor de emergencia de la autonomía está activado, así que se rechazan las ejecuciones de guardianes.",
  "MandateBudgetExceeded": "Este guardián ya gastó su presupuesto para este tick o para hoy.",
  "OrganizationsUnavailable": "Las congelaciones de organizaciones llegarán con las organizaciones. Congele un agente, un despliegue, un guardián o una aplicación."
 },
 "freezes": {
  "killSwitchTarget": "El interruptor de emergencia de la autonomía",
  "freezeTitle": "¿Congelar?",
  "freezeMessage": "¿Congelar {{target}}? Las ejecuciones nuevas se rechazan hasta que se levante la congelación, y los guardianes afectados dejan de despertar.",
  "freezePickMessage": "Elija qué congelar. Las ejecuciones nuevas se rechazan hasta que se levante la congelación, y los guardianes afectados dejan de despertar.",
  "pickTarget": "Elegir...",
  "reasonPlaceholder": "¿Por qué? Quien vea la congelación leerá este texto.",
  "liftTitle": "¿Levantar esta congelación?",
  "liftMessage": "¿Levantar la congelación de {{target}}? Se vuelven a aceptar ejecuciones nuevas.",
  "liftKeeperMessage": "¿Levantar la congelación de {{target}}? El guardián vuelve a estar activo y su próximo despertar se reparte en un intervalo breve.",
  "bannerOwn": "Congelado: las ejecuciones nuevas se rechazan hasta que se levante la congelación.",
  "bannerTarget": "{{target}} está congelado: sus ejecuciones nuevas se rechazan.",
  "bannerKillSwitch": "El interruptor de emergencia de la autonomía está activado: en este inquilino ningún guardián despierta y ningún mensaje despierta a un agente.",
  "bannerBy": "Congelado por {{who}} {{when}}.",
  "bannerReason": "Motivo: {{reason}}",
  "openTarget": "Abrir",
  "status": {
   "active": "Activa",
   "lifted": "Levantada"
  },
  "fields": {
   "targetKind": "Qué congelar",
   "target": "Objetivo",
   "reason": "Motivo (opcional)",
   "liftReason": "Motivo para levantarla (opcional)",
   "cancelActiveRuns": "Cancelar también las ejecuciones ya activas"
  },
  "actions": {
   "freeze": "Congelar",
   "freezeAny": "Congelar algo",
   "lift": "Levantar congelación",
   "openTarget": "Abrir lo que congela"
  },
  "errors": {
   "reasonMax": "El motivo admite como máximo {{max}} caracteres.",
   "target": "Elija qué congelar."
  },
  "toasts": {
   "frozen": "{{target}} está congelado.",
   "frozenCancelled_one": "{{target}} está congelado y se canceló {{count}} ejecución activa.",
   "frozenCancelled_other": "{{target}} está congelado y se cancelaron {{count}} ejecuciones activas.",
   "lifted": "Se levantó la congelación de {{target}}."
  },
  "killSwitch": {
   "title": "Interruptor de emergencia de la autonomía",
   "on": "Activado",
   "off": "Desactivado",
   "turnOn": "Activar",
   "turnOff": "Desactivar",
   "help": "Mientras el interruptor de emergencia está activado, ningún guardián despierta, ningún mensaje despierta a un agente y las ejecuciones de guardianes se rechazan. Las invocaciones de personas y credenciales de API siguen funcionando.",
   "changedBy": "Activado por {{who}} {{when}}.",
   "onTitle": "¿Activar el interruptor de emergencia?",
   "onMessage": "Todos los guardianes de este inquilino dejan de despertar, ningún mensaje despierta a un agente y las ejecuciones de guardianes se rechazan hasta que se desactive el interruptor. Los ciclos que ya están en curso terminan.",
   "offTitle": "¿Desactivar el interruptor de emergencia?",
   "offMessage": "Los guardianes vuelven a despertar, con sus próximos despertares repartidos en un intervalo breve.",
   "toasts": {
    "on": "El interruptor de emergencia está activado. Ningún guardián despierta y ningún mensaje despierta a un agente.",
    "off": "El interruptor de emergencia está desactivado. Los guardianes vuelven a despertar."
   }
  }
 },
 "resources": {
  "freezes": {
   "title": "Congelaciones",
   "subtitle": "Frenos que rechazan las ejecuciones nuevas de un agente, despliegue, guardián o aplicación hasta que alguien los levanta. El interruptor de emergencia también aparece aquí.",
   "add": "Añadir congelación",
   "create": "Crear congelación",
   "edit": "Editar congelación",
   "view": "Detalles de la congelación",
   "deleteTitle": "Eliminar congelación",
   "emptyTitle": "No hay congelaciones",
   "emptyBody": "No hay nada congelado. Congele un agente, despliegue, guardián o aplicación desde su página o con Congelar algo.",
   "columns": {
    "createdUtc": "Congelado",
    "status": "Estado",
    "targetKind": "Tipo",
    "target": "Objetivo",
    "reason": "Motivo",
    "createdBy": "Congelado por",
    "cancelledRunCount": "Ejecuciones canceladas",
    "liftedUtc": "Levantada",
    "liftedBy": "Levantada por",
    "liftReason": "Motivo para levantarla",
    "targetId": "ID del objetivo",
    "id": "ID"
   }
  }
 },
 "views": {
  "home": {
   "autonomy": {
    "freezes_one": "{{count}} congelación activa",
    "freezes_other": "{{count}} congelaciones activas"
   }
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "freezes": "Congelaciones: frenos para agentes, despliegues, guardianes y aplicaciones, primero las activas, con Congelar y Levantar."
   }
  },
  "enums": {
   "resourceType": {
    "Freeze": "Congelaciones que detienen las ejecuciones nuevas de un agente, despliegue, guardián o aplicación, y el interruptor de emergencia de la autonomía."
   },
   "auditEventType": {
    "FreezeApplied": "Alguien congeló un agente, despliegue, guardián o aplicación.",
    "FreezeLifted": "Alguien levantó una congelación.",
    "KillSwitchChanged": "Alguien activó o desactivó el interruptor de emergencia de la autonomía.",
    "BoardDirectionGiven": "Alguien dio una dirección al guardián CEO desde el consejo."
   },
   "notificationEvent": {
    "FreezeApplied": "Alguien congeló un agente, despliegue, guardián o aplicación, o activó el interruptor de emergencia.",
    "MandateCapReached": "Un guardián alcanzó su límite de gasto diario y deja de despertar hasta el siguiente día UTC."
   },
   "freezeTargetKind": {
    "Agent": "Todos los despliegues del agente: se rechazan las ejecuciones nuevas y sus guardianes dejan de despertar.",
    "Deployment": "Un despliegue: se rechazan las ejecuciones nuevas y los guardianes que se ejecutan en él dejan de despertar.",
    "Mandate": "Un guardián: deja de despertar hasta que se levante la congelación.",
    "App": "Una aplicación: se rechazan las conversaciones y los turnos nuevos de su chat.",
    "OrgUnit": "Una unidad organizativa. No disponible hasta que lleguen las organizaciones.",
    "Organization": "Una organización completa. No disponible hasta que lleguen las organizaciones.",
    "TenantAutonomy": "El interruptor de emergencia: en todo el inquilino ningún guardián despierta y ningún mensaje despierta a un agente."
   }
  },
  "freezes": {
   "denied": "No puede hacerlo. Hace falta {{operation}} sobre Congelación.",
   "openTarget": "Abrir la página de lo que esta congelación detiene.",
   "status": {
    "active": "En vigor: se rechazan las ejecuciones nuevas en su alcance.",
    "lifted": "Alguien la levantó; las ejecuciones se aceptan de nuevo."
   },
   "actions": {
    "freeze": "Congelar: se rechazan las ejecuciones nuevas y los guardianes afectados dejan de despertar hasta que se levante. Primero confirma.",
    "freezeAny": "Elegir un agente, despliegue, guardián o aplicación y congelarlo. Primero confirma.",
    "lift": "Levantar la congelación para que se acepten de nuevo ejecuciones. Primero confirma."
   },
   "fields": {
    "targetKind": "Congelar un agente (todos sus despliegues), un despliegue, un guardián o una aplicación.",
    "target": "El registro que se congela.",
    "reason": "Opcional. Se muestra en el aviso de congelación y en el registro de auditoría.",
    "liftReason": "Opcional. Se guarda con la congelación y en el registro de auditoría.",
    "cancelActiveRuns": "Cancelar también las ejecuciones del alcance que ya están en cola o en curso. Sin esta opción, terminan."
   },
   "filters": {
    "active": "Mostrar solo las congelaciones activas o solo las levantadas. Elija Todas para ver ambas.",
    "targetKind": "Mostrar solo congelaciones de este tipo. Elija Todos para quitar el filtro."
   },
   "killSwitch": {
    "title": "Un interruptor que detiene todos los guardianes de este inquilino. Las invocaciones normales siguen funcionando.",
    "on": "Activado: ningún guardián despierta, ningún mensaje despierta a un agente y las ejecuciones de guardianes se rechazan.",
    "off": "Desactivado: los guardianes despiertan según su programación.",
    "turnOn": "Detener todos los guardianes de este inquilino. Primero confirma.",
    "turnOff": "Dejar que los guardianes vuelvan a despertar. Primero confirma."
   }
  },
  "resources": {
   "freezes": {
    "createdUtc": "Cuándo se congeló. Pase el cursor para ver la hora exacta.",
    "status": "Activa mientras la congelación está en vigor; después, Levantada.",
    "targetKind": "Qué tipo de registro está congelado.",
    "target": "El agente, despliegue, guardián o aplicación congelado.",
    "reason": "Por qué se congeló. Pase el cursor para ver el texto completo.",
    "createdBy": "Quién lo congeló.",
    "cancelledRunCount": "Cuántas ejecuciones activas canceló la congelación, si se pidió.",
    "liftedUtc": "Cuándo se levantó la congelación.",
    "liftedBy": "Quién la levantó.",
    "liftReason": "Por qué se levantó.",
    "targetId": "El ID del registro congelado.",
    "id": "El ID de la congelación (mfz_...), para la API y las herramientas MCP."
   }
  },
  "views": {
   "home": {
    "autonomy": {
     "freezes": "Abrir la lista de congelaciones activas."
    }
   }
  },
  "filters": {
   "active": "Mostrar solo los registros activos o solo los inactivos. Elija Todos para ver ambos."
  }
 },
 "explainers": {
  "freezes": {
   "title": "Congelaciones",
   "p1": "Una congelación es un freno. Mientras está activa, Garrison rechaza con 409 Frozen las nuevas ejecuciones del agente, despliegue, guardián, aplicación, unidad u organización congelados, y los guardianes afectados dejan de despertar. Las ejecuciones ya activas terminan, salvo que la congelación también las cancele.",
   "p2": "Congela desde la página de un agente, despliegue, guardián o aplicación, o aquí con Congelar algo. Las unidades y las organizaciones enteras se congelan desde su tablero. Al levantar una congelación se vuelven a aceptar ejecuciones; un guardián congelado vuelve a estar activo y su próximo despertar se reparte en un intervalo corto.",
   "p3": "El interruptor de emergencia de la autonomía, en Configuración y en Inicio, detiene a la vez todo despertar de guardianes y todo despertar por mensajes en el inquilino, mientras las invocaciones normales siguen funcionando. Aquí aparece como una congelación de tipo Interruptor de emergencia."
  }
 }
});

// Scoped memory (AA4.13): the Memory page, its scope list, content viewer, and delete dialog, the scope kind enum,
// the Memory resource type, and the memory error codes.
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
 "nav": {
  "items": {
   "memory": {
    "label": "Memoria",
    "tip": "Lo que agentes y personas guardaron, por ámbito, con quién escribió cada entrada y cuándo"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Memory": "Memoria"
  },
  "memoryScopeKind": {
   "Agent": "Agente",
   "App": "Aplicación",
   "OrgUnit": "Unidad organizativa",
   "Organization": "Organización"
  }
 },
 "errorCodes": {
  "MemoryVersionConflict": "Esta entrada de memoria cambió desde que la cargó. Recárguela y decida de nuevo.",
  "MemoryDisabled": "La memoria de agentes está desactivada en este servidor, así que no se puede leer el texto de las entradas ni eliminarlas."
 },
 "memory": {
  "legacy": "Heredada",
  "deletedScope": "{{id}} (eliminado)",
  "neverRead": "Nunca",
  "noExpiry": "Nunca",
  "deleteTitle": "¿Eliminar esta entrada de memoria?",
  "deleteMessage": "¿Eliminar {{key}} de {{scope}}? Los agentes que la busquen no encontrarán nada y su texto se borrará. Esto no se puede deshacer.",
  "deleteVersion": "Se elimina la versión {{version}}, la que cargó. Si alguien escribió una versión más reciente desde entonces, la eliminación se rechaza.",
  "deleteReloaded": "Recargada: la entrada está ahora en la versión {{version}}. Eliminar borra esta versión.",
  "scopes": {
   "label": "Ámbitos de memoria",
   "all": "Todos los ámbitos",
   "totals_one": "{{entries}} entrada, {{bytes}}",
   "totals_other": "{{entries}} entradas, {{bytes}}",
   "loadFailed": "No se pudieron cargar los ámbitos de memoria.",
   "empty": {
    "Agent": "Ningún agente ha guardado memoria todavía.",
    "App": "Ninguna aplicación tiene memoria compartida todavía.",
    "OrgUnit": "Ninguna unidad organizativa tiene memoria todavía.",
    "Organization": "Ninguna organización tiene memoria todavía."
   }
  },
  "filters": {
   "search": "Buscar",
   "searchPlaceholder": "Clave, categoría o etiqueta",
   "categoryPlaceholder": "Categoría",
   "tag": "Etiqueta",
   "tagPlaceholder": "Etiqueta",
   "writer": "Escrita por"
  },
  "actions": {
   "viewContent": "Ver contenido",
   "copyId": "Copiar ID",
   "openRun": "Abrir la ejecución que la escribió",
   "reload": "Recargar entrada"
  },
  "viewer": {
   "title": "Entrada de memoria",
   "content": "Contenido guardado",
   "untrusted": "Son datos que guardó un agente o una persona. Se muestran como texto plano tal como se almacenaron; nada de su contenido se ejecuta, se representa ni se obedece.",
   "loading": "Cargando el texto guardado...",
   "empty": "Esta entrada no contiene texto."
  },
  "errors": {
   "conflict": "Alguien cambió esta entrada desde que cargó la versión {{version}}, así que no se eliminó. Recárguela para ver lo que contiene ahora.",
   "gone": "Esta entrada ya no existe. Puede que otra persona la haya eliminado."
  },
  "toasts": {
   "deleted": "Se eliminó {{key}}.",
   "copied": "Se copió el ID de la entrada."
  }
 },
 "resources": {
  "memory": {
   "title": "Memoria",
   "subtitle": "Lo que agentes y personas guardaron, por ámbito: quién escribió cada entrada, cuándo, desde qué ejecución y cuánto ocupa. Abra una entrada para leerla y elimine lo que no deba recordarse.",
   "add": "Añadir entrada de memoria",
   "create": "Crear entrada de memoria",
   "edit": "Editar entrada de memoria",
   "view": "Entrada de memoria",
   "deleteTitle": "Eliminar entrada de memoria",
   "emptyTitle": "Todavía no hay memoria",
   "emptyBody": "Los agentes guardan memoria con las herramientas garrison_memory mientras se ejecutan. Las entradas aparecen aquí por ámbito en cuanto se escribe una.",
   "columns": {
    "key": "Clave",
    "scope": "Ámbito",
    "category": "Categoría",
    "tags": "Etiquetas",
    "writer": "Escrita por",
    "lastUpdateUtc": "Última escritura",
    "lastReadUtc": "Última lectura",
    "version": "Versión",
    "bytes": "Tamaño",
    "expiresUtc": "Caduca",
    "writerRunId": "Ejecución que la escribió",
    "createdUtc": "Creada",
    "sha256": "Hash SHA-256",
    "id": "ID"
   }
  }
 }
});

// Reports (AA5.10): the Reports page, the report page and its metric chart, the File report dialog, the report
// enums, the Report resource type, and the ReportUnhealthy notification event.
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
 "nav": {
  "items": {
   "reports": {
    "label": "Informes",
    "tip": "Informes de estado, incidentes, decisiones y traspasos que presentaron agentes y personas, con su salud y sus métricas"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Report": "Informe"
  },
  "notificationEvent": {
   "ReportUnhealthy": "Informe en mal estado presentado"
  },
  "reportKind": {
   "Status": "Estado",
   "Incident": "Incidente",
   "Decision": "Decisión",
   "Handoff": "Traspaso",
   "Brief": "Resumen"
  },
  "reportHealth": {
   "Healthy": "Saludable",
   "Degraded": "Degradado",
   "Unhealthy": "En mal estado",
   "Unknown": "Desconocida"
  },
  "reportAudience": {
   "Manager": "Responsable",
   "Chain": "Cadena de mando",
   "Board": "Consejo"
  },
  "reportIssueSeverity": {
   "Low": "Baja",
   "Medium": "Media",
   "High": "Alta"
  }
 },
 "reports": {
  "untrusted": "Un agente o una persona escribió este informe. Su título, cuerpo, métricas, problemas y decisiones se muestran como texto sin formato, tal como se presentaron; nada de ello se ejecuta, se interpreta ni se sigue.",
  "period": "Del {{from}} al {{to}}",
  "periodFrom": "Desde {{from}}",
  "periodTo": "Hasta {{to}}",
  "filters": {
   "author": "Autor",
   "app": "Aplicación",
   "from": "Presentado después de",
   "to": "Presentado antes de"
  },
  "actions": {
   "file": "Presentar informe",
   "copyId": "Copiar ID",
   "openRun": "Abrir ejecución",
   "openKeeper": "Abrir guardián",
   "openAuthor": "Abrir autor"
  },
  "toasts": {
   "filed": "Se presentó {{title}}.",
   "copied": "Se copió el ID del informe."
  },
  "file": {
   "title": "Presentar un informe",
   "intro": "Deje constancia de cómo están las cosas. Todos los que pueden leer informes lo verán aquí, y un informe en mal estado avisa a los endpoints suscritos a ese evento. Un informe presentado no se puede modificar.",
   "noAgent": "Ningún agente (en mi nombre)",
   "fields": {
    "title": "Título",
    "kind": "Tipo",
    "health": "Salud",
    "audience": "Destinatarios",
    "agent": "Presentar por el agente",
    "body": "Contenido"
   },
   "errors": {
    "title": "Dé al informe un título de 1 a {{max}} caracteres.",
    "body": "El contenido admite como máximo {{max}} bytes."
   }
  },
  "chart": {
   "metric": "Métrica",
   "title": "{{metric}} a lo largo del tiempo",
   "help_one": "{{count}} valor que informó {{agent}}, del más antiguo al más reciente.",
   "help_other": "{{count}} valores que informó {{agent}}, del más antiguo al más reciente.",
   "noMetrics": "Este informe no incluye métricas, así que no hay nada que representar.",
   "noAuthor": "Ningún agente escribió este informe, así que no hay historial de autor que representar.",
   "empty": "Todavía no hay valores para esta métrica.",
   "failed": "No se pudo cargar el historial de la métrica."
  }
 },
 "views": {
  "reportDetail": {
   "title": "Informe",
   "notFoundTitle": "Informe no encontrado",
   "notFoundBody": "No existe en este inquilino o se eliminó junto con su inquilino.",
   "back": "Volver a los informes",
   "body": "Contenido",
   "metrics": "Métricas",
   "chart": "Historial de la métrica",
   "issues": "Problemas",
   "decisions": "Decisiones",
   "noBody": "Este informe no tiene contenido.",
   "noMetrics": "Este informe no tiene métricas.",
   "noIssues": "No se informaron problemas.",
   "noDecisions": "No se registraron decisiones.",
   "columns": {
    "name": "Nombre",
    "value": "Valor",
    "unit": "Unidad"
   },
   "fields": {
    "health": "Salud",
    "kind": "Tipo",
    "audience": "Destinatarios",
    "author": "Autor",
    "period": "Periodo",
    "createdUtc": "Presentado",
    "filedBy": "Presentado por",
    "runId": "Ejecución",
    "mandateId": "Guardián",
    "mandateTickId": "Ciclo del guardián",
    "app": "Aplicación",
    "orgUnitId": "Unidad organizativa"
   }
  }
 },
 "resources": {
  "reports": {
   "title": "Informes",
   "subtitle": "Lo que agentes y personas informaron hacia arriba: cómo están las cosas, incidentes, decisiones y traspasos, con su salud y sus métricas. Abra uno para leerlo y ver una métrica a lo largo del tiempo.",
   "add": "Presentar informe",
   "create": "Presentar informe",
   "edit": "Informe",
   "view": "Detalles del informe",
   "deleteTitle": "Eliminar informe",
   "emptyTitle": "Todavía no hay informes",
   "emptyBody": "Los agentes presentan informes con la herramienta garrison_file_report mientras se ejecutan, y las personas los presentan aquí o mediante la API. Aparecen aquí en cuanto se presenta uno.",
   "columns": {
    "createdUtc": "Presentado",
    "title": "Título",
    "author": "Autor",
    "kind": "Tipo",
    "health": "Salud",
    "app": "Aplicación",
    "period": "Periodo",
    "issues": "Problemas",
    "audience": "Destinatarios",
    "filedBy": "Presentado por",
    "runId": "Ejecución",
    "id": "ID"
   }
  }
 }
});

// Messages (AA6.12): the Messages page, the thread page, the agent inbox tab, the Send message dialog, the
// Home card line, the message enums, the AgentMessage resource type, and the Message run kind.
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
 "nav": {
  "items": {
   "messages": {
    "label": "Mensajes",
    "tip": "Correo entre agentes y de personas, con los mensajes que rechazaron las protecciones contra bucles y el motivo"
   },
   "messageThreads": {
    "label": "Hilo de mensajes",
    "tip": "Todos los mensajes de un hilo, del más antiguo al más reciente"
   }
  }
 },
 "enums": {
  "resourceType": {
   "AgentMessage": "Mensaje de agente"
  },
  "runKind": {
   "Message": "Mensaje urgente"
  },
  "messageStatus": {
   "Queued": "En cola",
   "Delivered": "Entregado",
   "Acknowledged": "Confirmado",
   "Expired": "Caducado",
   "Rejected": "Rechazado"
  },
  "messageUrgency": {
   "Normal": "Normal",
   "Urgent": "Urgente"
  },
  "messageRejection": {
   "HopLimit": "Límite de saltos",
   "LineRate": "Ritmo de la línea",
   "ThreadBudget": "Presupuesto del hilo",
   "NoLine": "Sin línea",
   "Frozen": "Destinatario congelado"
  }
 },
 "messages": {
  "untrusted": "Agentes y personas escribieron estos mensajes. Asuntos, cuerpos y detalles de rechazo se muestran como texto sin formato, tal como se enviaron; nada de ello se ejecuta, se representa ni se sigue.",
  "views": {
   "label": "Qué mensajes",
   "all": "Todos los mensajes",
   "rejected": "Rechazados",
   "rejectedNote": "Mensajes que las protecciones contra bucles rechazaron al enviarse, con el motivo. Un mensaje rechazado nunca se entregó."
  },
  "filters": {
   "reason": "Motivo",
   "sender": "Remitente",
   "recipient": "Destinatario",
   "from": "Enviado después de",
   "to": "Enviado antes de"
  },
  "actions": {
   "send": "Enviar mensaje",
   "openThread": "Abrir hilo",
   "copyId": "Copiar ID",
   "openSender": "Abrir remitente",
   "openRecipient": "Abrir destinatario",
   "openDeliveredRun": "Abrir ejecución receptora",
   "openEscalation": "Abrir escalado"
  },
  "toasts": {
   "sent": "Enviado a {{recipient}}.",
   "copied": "Se copió el ID del mensaje."
  },
  "send": {
   "title": "Enviar un mensaje",
   "intro": "Escriba a un agente. El mensaje espera en su bandeja de entrada hasta que una ejecución lo lee; un mensaje urgente despierta al agente ahora.",
   "replyIntro": "Responda en este hilo. La respuesta va al agente que envió el mensaje.",
   "pickRecipient": "Elija un agente",
   "ttlPlaceholder": "Valor predeterminado del servidor",
   "sending": "Enviando...",
   "rejected": "Las protecciones contra bucles rechazaron este mensaje.",
   "rejectedStored": "El mensaje rechazado se conserva en la lista de rechazados.",
   "fields": {
    "recipient": "Para",
    "subject": "Asunto",
    "body": "Cuerpo",
    "urgency": "Urgencia",
    "ttlSeconds": "Caduca tras (segundos)"
   },
   "errors": {
    "recipient": "Elija el agente al que enviar el mensaje.",
    "subject": "Dé al mensaje un asunto de 1 a {{max}} caracteres.",
    "body": "El cuerpo admite como máximo {{max}} bytes.",
    "ttlSeconds": "Escriba un número entero de segundos de {{min}} a {{max}}, o déjelo vacío."
   }
  }
 },
 "views": {
  "messageThread": {
   "title": "Hilo de mensajes",
   "notFoundTitle": "Hilo no encontrado",
   "notFoundBody": "No existe en este inquilino, o se eliminó junto con su inquilino.",
   "back": "Volver a los mensajes",
   "count_one": "{{count}} mensaje",
   "count_other": "{{count}} mensajes",
   "rejectedCount_one": "{{count}} rechazado",
   "rejectedCount_other": "{{count}} rechazados",
   "emptyTitle": "No hay mensajes en este hilo",
   "emptyBody": "El hilo existe, pero no contiene mensajes que usted pueda leer.",
   "listLabel": "Mensajes de este hilo, del más antiguo al más reciente",
   "noBody": "Este mensaje no tiene cuerpo.",
   "noDetail": "Sin más detalles.",
   "woke": "Despertó al destinatario",
   "artifacts": "Artefactos adjuntos",
   "reply": "Responder",
   "replyPrefix": "RE: ",
   "fields": {
    "sender": "De",
    "recipient": "Para",
    "createdUtc": "Enviado",
    "hopCount": "Saltos",
    "deliveredRunId": "Entregado a la ejecución",
    "deliveredUtc": "Entregado",
    "acknowledgedUtc": "Confirmado",
    "expiresUtc": "Caduca",
    "wokeRecipient": "Despertar",
    "escalationId": "Escalado",
    "id": "ID del mensaje"
   }
  },
  "agentDetail": {
   "inbox": {
    "tab": "Bandeja de entrada",
    "status": "Estado",
    "openAll": "Abrir en Mensajes",
    "none": "Todavía no hay mensajes para este agente.",
    "noneWithStatus": "No hay mensajes para este agente con este estado.",
    "more": "Se muestran los {{shown}} más recientes de {{total}}. Abra Mensajes para verlos todos."
   }
  },
  "home": {
   "autonomy": {
    "rejected_one": "{{count}} mensaje rechazado por las protecciones contra bucles en las últimas 24 horas",
    "rejected_other": "{{count}} mensajes rechazados por las protecciones contra bucles en las últimas 24 horas",
    "noneRejected": "Ningún mensaje rechazado por las protecciones contra bucles en las últimas 24 horas"
   }
  }
 },
 "resources": {
  "messages": {
   "title": "Mensajes",
   "subtitle": "Correo entre agentes y de personas, del más reciente al más antiguo, con los mensajes que rechazaron las protecciones contra bucles. Abra uno para leer su hilo completo.",
   "add": "Enviar mensaje",
   "create": "Enviar mensaje",
   "edit": "Mensaje",
   "view": "Detalles del mensaje",
   "deleteTitle": "Eliminar mensaje",
   "emptyTitle": "Todavía no hay mensajes",
   "emptyBody": "Los agentes envían mensajes con la herramienta garrison_send_message mientras se ejecutan, y las personas los envían aquí o mediante la API. Aparecen aquí en cuanto se envía uno.",
   "columns": {
    "createdUtc": "Enviado",
    "urgency": "Urgencia",
    "status": "Estado",
    "subject": "Asunto",
    "sender": "De",
    "recipient": "Para",
    "reason": "Rechazo",
    "hopCount": "Saltos",
    "deliveredRunId": "Entregado a la ejecución",
    "expiresUtc": "Caduca",
    "escalationId": "Escalado",
    "threadId": "Hilo",
    "id": "ID"
   }
  }
 }
});

// Organizations (AA7.14): the Organizations page, the organization page with its chart, unit editor, budgets, and
// revisions, the organization enums, the Organization resource type, and the organization error codes.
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
 "nav": {
  "items": {
   "organizations": {
    "label": "Organizaciones",
    "tip": "Árboles de unidades con líderes, miembros, líneas entre pares y presupuestos, publicados como revisiones"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Organization": "Organización"
  },
  "organizationStatus": {
   "Draft": "Borrador",
   "Active": "Activa",
   "Frozen": "Congelada",
   "Retired": "Retirada"
  },
  "budgetPeriod": {
   "Day": "Día",
   "Month": "Mes"
  },
  "orgRevisionState": {
   "Draft": "Borrador",
   "Published": "Publicada",
   "Superseded": "Sustituida"
  }
 },
 "organizations": {
  "notPublished": "Sin publicar",
  "actions": {
   "open": "Abrir organización",
   "copyId": "Copiar ID"
  },
  "toasts": {
   "copied": "Se copió el ID de la organización.",
   "unitAdded": "Se añadió la unidad {{name}} al árbol de trabajo.",
   "unitSaved": "Se guardó la unidad {{name}}.",
   "unitRemoved": "Se quitó la unidad {{name}} del árbol de trabajo.",
   "published": "La revisión {{number}} está en vigor.",
   "drafted": "Se guardó la revisión {{number}} como borrador.",
   "rolledBack": "Se revirtió a la revisión {{number}}. La revisión {{live}} está en vigor.",
   "retired": "Se retiró {{name}}.",
   "reactivated": "Se reactivó {{name}}."
  },
  "errors": {
   "OneRoot": "Una organización tiene exactamente una unidad raíz, la que no tiene unidad superior.",
   "ParentNotFound": "La unidad superior no forma parte de esta organización.",
   "Cycle": "Una unidad no puede estar por debajo de sí misma ni de una de sus propias unidades.",
   "UnitNameTaken": "Otra unidad de esta organización ya tiene este nombre.",
   "LeadsTwoUnits": "Este agente ya lidera otra unidad. Un agente lidera como máximo una unidad por organización.",
   "PositionTaken": "Este agente ya ocupa un puesto en la organización. Un agente es líder o miembro de una sola unidad.",
   "PeerNotFound": "Una línea entre pares apunta a una unidad que no forma parte de esta organización.",
   "BudgetPeriodTaken": "Una unidad tiene un presupuesto por periodo.",
   "BudgetInvalid": "Un presupuesto debe ser un importe positivo en dólares estadounidenses.",
   "BudgetExceedsParent": "El presupuesto de una unidad no puede superar el presupuesto de la unidad superior.",
   "TooManyUnits": "La organización ya tiene tantas unidades como permite el servidor.",
   "TooManyMembers": "La unidad ya tiene tantos miembros como permite el servidor.",
   "TooManyPeerLines": "La unidad ya tiene tantas líneas entre pares como permite el servidor.",
   "UnitHasChildren": "Primero quite o mueva las unidades que dependen de esta.",
   "OrganizationRetired": "La organización está retirada. Reactívela antes de modificarla.",
   "AgentInactive": "El agente no existe o no está activo.",
   "MandateMismatch": "El guardián pertenece a otro agente. Elija un guardián del agente que ocupa este puesto.",
   "RevisionMismatch": "Esa revisión pertenece a otra organización.",
   "RevisionPublished": "Esa revisión ya está publicada.",
   "RevisionNeverPublished": "Solo se puede revertir a revisiones que estuvieron en vigor alguna vez.",
   "AlreadyLive": "Esa revisión ya está en vigor.",
   "NothingToRollBack": "No hay ninguna revisión anterior en vigor a la que volver.",
   "StatusNotSettable": "Una organización se puede retirar o reactivar tras retirarla. La publicación y las congelaciones fijan los demás estados.",
   "NameConflict": "Otra organización ya usa este nombre."
  },
  "spend": {
   "noBudget": "{{period}}: {{spent}} gastado, sin presupuesto",
   "of": "{{period}}: {{spent}} de {{amount}} ({{percent}})",
   "exhausted": "Presupuesto agotado"
  },
  "chart": {
   "lead": "Líder",
   "noLead": "Sin líder",
   "members": "Miembros ({{count}})",
   "peers": "Líneas entre pares",
   "app": "Aplicación",
   "collapse": "Contraer las unidades que dependen de {{name}}",
   "expand": "Expandir las unidades que dependen de {{name}}",
   "addChild": "Añadir unidad dependiente"
  },
  "unit": {
   "addTitle": "Añadir una unidad",
   "editTitle": "Editar la unidad {{name}}",
   "add": "Añadir unidad",
   "saving": "Guardando...",
   "intro": "Los cambios van al árbol de trabajo. Nada entra en vigor hasta que publique una revisión. Los nombres admiten hasta {{max}} caracteres.",
   "namePlaceholder": "facturacion",
   "titlePlaceholder": "Jefe de facturación",
   "noParent": "Ninguna (la unidad raíz)",
   "noLead": "Aún sin líder",
   "noMandate": "Sin guardián",
   "noApp": "Sin aplicación",
   "noPeers": "Añada primero otra unidad para trazar una línea entre pares hacia ella.",
   "noBudget": "Sin presupuesto",
   "addMember": "Añadir miembro",
   "sections": {
    "lead": "Líder",
    "members": "Miembros y líneas entre pares",
    "budgets": "Presupuestos"
   },
   "fields": {
    "name": "Nombre",
    "parentUnitId": "Depende de",
    "description": "Descripción",
    "leadAgentId": "Agente líder",
    "leadTitle": "Cargo del líder",
    "leadMandateId": "Guardián del líder",
    "appId": "Aplicación",
    "members": "Miembros",
    "memberAgent": "Agente",
    "memberTitle": "Cargo",
    "memberMandate": "Guardián",
    "peerUnitIds": "Líneas entre pares",
    "budgetDay": "Presupuesto diario (USD)",
    "budgetMonth": "Presupuesto mensual (USD)"
   },
   "errors": {
    "name": "Dé a la unidad un nombre de 1 a {{max}} caracteres.",
    "description": "La descripción admite como máximo {{max}} caracteres.",
    "title": "Un cargo admite como máximo {{max}} caracteres.",
    "memberAgent": "Elija un agente para cada miembro o quite la fila vacía.",
    "duplicateAgent": "Un agente solo puede ocupar un puesto en la unidad.",
    "budget": "Introduzca un importe mayor que cero, o déjelo vacío para no fijar presupuesto."
   }
  },
  "form": {
   "errors": {
    "name": "Dé a la organización un nombre de 1 a {{max}} caracteres.",
    "text": "Este campo admite como máximo {{max}} caracteres."
   }
  },
  "diff": {
   "none": "No hay diferencias. Los dos árboles son iguales.",
   "empty": "(ninguno)",
   "between": "De {{before}} a {{after}}.",
   "added": "Unidades añadidas ({{count}})",
   "removed": "Unidades quitadas ({{count}})",
   "changed": "Unidades modificadas ({{count}})",
   "field": "Campo",
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "parent": "Depende de",
    "lead": "Líder",
    "leadTitle": "Cargo del líder",
    "leadMandate": "Guardián del líder",
    "app": "Aplicación",
    "members": "Miembros",
    "peers": "Líneas entre pares",
    "budgets": "Presupuestos"
   },
   "title": "Revisión {{number}} comparada con la organización en vigor",
   "pendingTitle": "Cambios sin publicar",
   "nothingLive": "nada en vigor todavía",
   "working": "el árbol de trabajo"
  },
  "revisions": {
   "label": "Revisión {{number}}",
   "rollbackOf": "(copia de la revisión {{number}})"
  },
  "rollback": {
   "note": "Revertida a la revisión {{number}} desde el panel."
  }
 },
 "views": {
  "organizationDetail": {
   "title": "Organización",
   "heading": "Organización {{name}}",
   "notFoundTitle": "Organización no encontrada",
   "notFoundBody": "No existe en este inquilino o se eliminó.",
   "live": "Actualizaciones en vivo",
   "editDetails": "Editar detalles",
   "reactivate": "Reactivar",
   "retire": "Retirar",
   "publish": "Publicar cambios",
   "retiredBanner": "Esta organización está retirada. Su cadena de mando, sus líneas y sus presupuestos ya no se aplican, y no se puede modificar nada en ella hasta que la reactive.",
   "pending": "El árbol de trabajo tiene cambios sin publicar: {{added}} añadidas, {{changed}} modificadas, {{removed}} quitadas.",
   "neverPublished": "Todavía no hay nada en vigor. Publique una revisión para poner en marcha esta organización.",
   "reviewPending": "Revisar cambios",
   "units": "Unidades",
   "lastUpdate": "Último cambio",
   "tabs": {
    "chart": "Organigrama",
    "budgets": "Presupuestos y gasto",
    "revisions": "Revisiones ({{count}})"
   },
   "chartView": "Qué árbol",
   "viewWorking": "Árbol de trabajo",
   "viewLive": "En vigor",
   "addUnit": "Añadir unidad",
   "addRoot": "Añadir la unidad raíz",
   "workingNote": "El árbol de trabajo es lo que usted edita. Publique una revisión para ponerlo en vigor.",
   "liveNote": "La revisión en vigor: la cadena de mando, las líneas y los presupuestos siguen este árbol.",
   "noUnitsTitle": "Todavía no hay unidades",
   "noUnitsBody": "Añada la unidad raíz, liderada por el agente de la cúspide, y luego añada unidades por debajo.",
   "budgetsNote": "Cada presupuesto limita lo que pueden gastar la unidad y todas las unidades que dependen de ella en un día o un mes UTC. El gasto suma el coste conocido de las ejecuciones terminadas con la revisión en vigor.",
   "noBudgetsTitle": "Sin presupuestos",
   "noBudgetsBody": "Edite una unidad para darle un presupuesto diario o mensual.",
   "noSpend": "No hay gasto registrado",
   "columns": {
    "unit": "Unidad",
    "day": "Día",
    "month": "Mes",
    "spend": "Gasto",
    "number": "Revisión",
    "state": "Estado",
    "note": "Nota",
    "author": "Autor",
    "created": "Creada",
    "published": "Publicada"
   },
   "noRevisionsTitle": "Todavía no hay revisiones",
   "noRevisionsBody": "Publique cambios para guardar una instantánea del árbol de trabajo como revisión.",
   "current": "En vigor",
   "compare": "Comparar con la revisión en vigor",
   "publishRevision": "Publicar",
   "rollback": "Revertir",
   "publishTitle": "Publicar cambios",
   "publishIntro": "Al publicar, se guarda una instantánea del árbol de trabajo como nueva revisión y se pone en vigor, con la revisión actual de cada guardián que nombra. Guardar como borrador conserva la instantánea sin ponerla en vigor.",
   "saveDraft": "Guardar como borrador",
   "publishNow": "Publicar",
   "note": "Nota",
   "diffNote": "Nota: {{note}}",
   "removeUnitTitle": "Quitar unidad",
   "confirmRemoveUnit": "¿Quitar la unidad {{name}} del árbol de trabajo? También se quitan las líneas entre pares que apuntan a ella. La organización en vigor no cambia hasta que publique.",
   "rollbackTitle": "Revertir",
   "confirmRollback": "¿Poner de nuevo en vigor la revisión {{number}} en lugar de la revisión {{live}}? El árbol de trabajo y los guardianes que nombra vuelven a esa revisión, y la reversión queda registrada como una nueva revisión.",
   "retireTitle": "Retirar organización",
   "confirmRetire": "¿Retirar {{name}}? Su cadena de mando, sus líneas y sus presupuestos dejan de aplicarse, y no se puede modificar hasta que la reactive.",
   "confirmDelete": "¿Eliminar {{name}} con sus {{units}} unidades y {{revisions}} revisiones? También se elimina la memoria guardada para sus unidades y para la organización. Esta acción no se puede deshacer."
  }
 },
 "resources": {
  "organizations": {
   "title": "Organizaciones",
   "subtitle": "Árboles de unidades, cada una liderada por un agente, con miembros, líneas entre pares y presupuestos. Abra una para editar su organigrama y publicarla.",
   "add": "Crear organización",
   "create": "Crear organización",
   "edit": "Editar organización",
   "view": "Detalles de la organización",
   "deleteTitle": "Eliminar organización",
   "emptyTitle": "Todavía no hay organizaciones",
   "emptyBody": "Cree una organización, añada una unidad raíz liderada por el agente de la cúspide, añada unidades por debajo y publique.",
   "columns": {
    "name": "Nombre",
    "status": "Estado",
    "currentRevisionNumber": "Revisión en vigor",
    "description": "Descripción",
    "createdUtc": "Creada",
    "mission": "Misión",
    "id": "ID"
   },
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "mission": "Misión"
   },
   "hints": {
    "name": "De 1 a {{max}} caracteres, único en el inquilino.",
    "description": "Opcional, como máximo {{max}} caracteres.",
    "mission": "Para qué sirve la organización, en palabras sencillas. Opcional, como máximo {{max}} caracteres."
   }
  }
 }
});

// Organizations on the studio canvas (AA7.10): the Apps and Organizations switch, the organization canvas, its
// toolbar, panels, outline, and keyboard help, the unit operations, and their field codes.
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
 "common": {
  "fieldCodes": {
   "OneRoot": "La organización ya tiene una unidad raíz. Elija una unidad superior para esta unidad.",
   "UnitNameTaken": "La organización ya tiene una unidad con este nombre.",
   "UnitNotFound": "La organización no tiene ninguna unidad con este nombre.",
   "UnitHasChildren": "Primero quite las unidades que dependen de esta.",
   "NoSuchPeerLine": "Estas dos unidades no tienen ninguna línea entre pares.",
   "OrganizationDeleted": "El borrador elimina esta organización. Restáurela primero.",
   "PeerNotFound": "Una unidad no puede tener una línea entre pares consigo misma."
  }
 },
 "components": {
  "studio": {
   "canvas": {
    "view": {
     "label": "Qué muestra el lienzo",
     "apps": "Aplicaciones",
     "organizations": "Organizaciones"
    },
    "operations": {
     "AddUnit": "Añadir una unidad",
     "RemoveUnit": "Quitar una unidad",
     "AddUnitMember": "Añadir un miembro",
     "RemoveUnitMember": "Quitar un miembro",
     "ConnectUnits": "Añadir una línea entre pares",
     "DisconnectUnits": "Quitar una línea entre pares"
    },
    "org": {
     "none": "El borrador todavía no contiene ninguna organización. Escriba arriba un nombre de organización y un nombre de unidad para empezar una; su primera unidad es la raíz.",
     "flowLabel": "Organización {{organization}}",
     "picker": "Organización",
     "units": "Unidades",
     "root": "Unidad raíz",
     "peers": "Líneas entre pares",
     "orgTitle": "Organización {{name}}",
     "orgHint": "Seleccione una unidad para editar sus miembros y sus líneas entre pares. Las unidades se sitúan dentro de la unidad de la que dependen.",
     "deleted": "El borrador elimina esta organización. Sus unidades no pueden cambiar hasta que se restaure.",
     "unitTitle": "Unidad {{name}}",
     "reportsTo": "Depende de",
     "lead": "Líder",
     "members": "Miembros ({{count}})",
     "noMembers": "No hay miembros aparte del líder.",
     "memberAgent": "Agente",
     "memberTitle": "Cargo (opcional)",
     "addMember": "Añadir miembro",
     "removeMember": "Quitar",
     "noPeers": "No hay líneas entre pares.",
     "disconnect": "Desconectar",
     "addChild": "Añadir unidad dependiente",
     "startPeer": "Empezar línea entre pares",
     "removeUnit": "Quitar unidad",
     "peerTitle": "Línea entre pares {{from}} y {{to}}",
     "peerHint": "{{from}} y {{to}} pueden enviarse mensajes directamente, sin pasar por un superior común.",
     "peerList": "Líneas entre pares ({{total}})",
     "noPeerLines": "Todavía no hay líneas entre pares. Seleccione una unidad y empiece una, o arrastre desde el punto derecho de una unidad hasta otra unidad.",
     "removeTitle": "Quitar unidad",
     "removeMessage": "¿Quitar la unidad {{name}} de la organización {{organization}} en este borrador? Las líneas entre pares que la nombran también se quitan. No se puede quitar una unidad que tiene unidades dependientes.",
     "toolbar": {
      "label": "Herramientas de organización",
      "addUnit": "Añadir unidad",
      "unitPlaceholder": "Nombre de la unidad",
      "parent": "Depende de",
      "noParent": "Sin unidad superior (raíz)",
      "under": "Bajo {{name}}",
      "lead": "Agente líder",
      "leadPlaceholder": "Agente líder (opcional)",
      "leadTitle": "Cargo del líder (opcional)",
      "organization": "Organización",
      "add": "Añadir"
     },
     "connectBar": {
      "message": "Trazando una línea entre pares desde {{name}}."
     },
     "keys": {
      "tab": "Tab recorre las unidades, cada unidad antes de las unidades que dependen de ella.",
      "select": "Intro o Espacio selecciona la unidad enfocada y abre sus propiedades.",
      "peer": "C en una unidad empieza una línea entre pares desde ella; C o Intro en otra unidad la termina.",
      "remove": "Supr quita la unidad enfocada, tras una confirmación.",
      "add": "N salta al campo Añadir unidad.",
      "peers": "En la lista de líneas entre pares, Intro selecciona una línea y Supr la quita.",
      "escape": "Escape cancela una línea entre pares que haya empezado."
     },
     "node": {
      "root": "Raíz",
      "reportsTo": "depende de {{name}}",
      "lead": "Líder: {{name}}",
      "noLead": "Sin líder",
      "members": "miembros {{list}}"
     },
     "summary": {
      "none": "No hay ninguna organización que describir.",
      "units_one": "La organización {{organization}} tiene {{count}} unidad.",
      "units_other": "La organización {{organization}} tiene {{count}} unidades.",
      "root": "La unidad raíz es {{name}}.",
      "peerCount_one": "Hay {{count}} línea entre pares.",
      "peerCount_other": "Hay {{count}} líneas entre pares.",
      "unitRoot": "{{name}} es la unidad raíz y {{lead}}.",
      "unitChild": "{{name}} depende de {{parent}} y {{lead}}.",
      "ledBy": "la lidera {{name}}",
      "noLead": "no tiene líder",
      "peer": "{{from}} y {{to}} tienen una línea entre pares."
     },
     "a11y": {
      "unit": "Pulse Intro o Espacio para seleccionar esta unidad. Pulse C para empezar una línea entre pares, o Supr para quitar la unidad.",
      "peer": "Una línea entre pares entre dos unidades.",
      "handle": "Arrastre hasta otra unidad para trazar una línea entre pares"
     },
     "announce": {
      "added": "Se añadió la unidad {{name}} a {{organization}}.",
      "peerStart": "Trazando una línea entre pares desde {{name}}. Vaya a la otra unidad y pulse Intro, o pulse Escape para cancelar.",
      "connected": "{{from}} y {{to}} tienen ahora una línea entre pares.",
      "disconnected": "{{from}} y {{to}} ya no tienen una línea entre pares.",
      "memberAdded": "Se añadió {{name}} a la unidad {{unit}}.",
      "memberRemoved": "Se quitó {{name}} de la unidad {{unit}}.",
      "removed": "Se quitó la unidad {{name}} de {{organization}}."
     }
    }
   }
  }
 }
});

// Change rules and proposals (AA8.12): the Change rules page, the Proposals tab of the organization page, the change
// class and management access enums, the ChangeRule resource type, the OrgProposalApplied event, and the error codes.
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
 "nav": {
  "items": {
   "changeRules": {
    "label": "Reglas de cambio",
    "tip": "Cambios rutinarios que los agentes directivos pueden hacer en sus subárboles sin pedir permiso"
   }
  }
 },
 "enums": {
  "resourceType": {
   "ChangeRule": "Regla de cambio"
  },
  "notificationEvent": {
   "OrgProposalApplied": "Propuesta de organización aplicada"
  },
  "managementAccess": {
   "None": "Ninguno",
   "Drafts": "Borradores de Estudio",
   "OrgSubtree": "Dirección de su subárbol"
  },
  "changeClass": {
   "PromptRetune": "Ajuste de prompts",
   "WakeTuning": "Ajuste del despertar",
   "MandateTextEdit": "Edición del texto del guardián",
   "AddWorker": "Añadir miembro",
   "RemoveWorker": "Quitar miembro",
   "ModelChange": "Cambio de modelo",
   "DeploymentWeight": "Peso del despliegue"
  }
 },
 "errorCodes": {
  "RulesArePeopleOnly": "Solo las personas escriben reglas de cambio. Un agente no puede crearlas, modificarlas ni eliminarlas.",
  "ProposalNotPending": "Esta propuesta ya no espera una decisión. Ábrala de nuevo para ver en qué estado está.",
  "ApproverIsAgent": "Un agente no puede decidir sobre una propuesta. Tiene que hacerlo una persona."
 },
 "changeRules": {
  "actions": {
   "openOrganization": "Abrir organización",
   "copyId": "Copiar ID"
  },
  "toasts": {
   "copied": "Se copió el ID de la regla de cambio."
  },
  "status": {
   "Active": "En vigor",
   "Inactive": "Desactivada",
   "Expired": "Caducada"
  },
  "limit": {
   "text": "{{class}}, {{name}}: {{range}}",
   "between": "de {{min}} a {{max}}",
   "atMost": "como máximo {{max}}",
   "atLeast": "como mínimo {{min}}",
   "any": "sin límite"
  },
  "limitNames": {
   "count": "Cambios por propuesta",
   "minIntervalSeconds": "Intervalo de despertar más corto (segundos)",
   "maxIntervalSeconds": "Intervalo de despertar más largo (segundos)",
   "backoffFactor": "Factor de espaciado",
   "jitterPercent": "Jitter (porcentaje)",
   "weight": "Peso del tráfico"
  },
  "errors": {
   "UnknownLimit": "Esta clase no tiene ningún límite con ese nombre. Elija uno de la lista.",
   "ClassNotInRule": "Un límite debe ser de una clase que la regla incluya. Añada la clase o cambie el límite.",
   "UnitNotFound": "Esa unidad no está en el organigrama en vigor de esta organización.",
   "Duplicate": "Cada clase y cada límite pueden aparecer una sola vez.",
   "BoundRequired": "Indique para el límite un mínimo, un máximo o ambos.",
   "MinimumAboveMaximum": "El mínimo es mayor que el máximo.",
   "NegativeBound": "Los límites son cero o más.",
   "ExpiryInPast": "Elija una caducidad en el futuro, o déjela vacía para que la regla no caduque nunca.",
   "OrganizationNotFound": "Esa organización no existe en este tenant.",
   "OrganizationNotSettable": "Una regla se queda con su organización. Cree una regla nueva para otra.",
   "TooMany": "Una regla admite como máximo {{max}} límites."
  },
  "form": {
   "errors": {
    "name": "Dé a la regla un nombre de 1 a {{max}} caracteres.",
    "description": "La descripción admite como máximo {{max}} caracteres.",
    "organization": "Elija la organización a la que se aplica la regla.",
    "unit": "Elija una unidad de esta organización.",
    "classes": "Elija al menos una clase de cambio."
   }
  }
 },
 "orgProposals": {
  "title": "Propuestas",
  "note": "Los agentes directivos proponen cambios en las unidades que dirigen. Una propuesta se aplica en el acto cuando las reglas de cambio cubren todos sus cambios. Lo demás espera aquí a que decida una persona.",
  "rulesLink": "Reglas de cambio",
  "views": {
   "label": "Qué propuestas",
   "all": "Todas",
   "needsApproval": "Pendientes de aprobación",
   "needsApprovalCount": "Pendientes de aprobación ({{count}})",
   "applied": "Aplicadas"
  },
  "emptyTitle": "No hay propuestas aquí",
  "emptyBody": "Cuando un agente directivo proponga un cambio en las unidades que dependen de él, la propuesta aparecerá aquí.",
  "columns": {
   "title": "Propuesta",
   "unit": "Unidad",
   "agent": "Agente directivo",
   "decision": "Decisión",
   "updated": "Último cambio"
  },
  "decision": {
   "rule": "Aplicada por regla",
   "approved": "Aprobada",
   "needsApproval": "Pendiente de aprobación",
   "denied": "Denegada",
   "lapsed": "Vencida",
   "drafting": "En redacción"
  },
  "byRules": "Reglas: {{names}}",
  "byPerson": "Por {{name}}",
  "decide": "Revisar y decidir",
  "toasts": {
   "approved": "Se aprobó {{title}}. Ya está en vigor.",
   "denied": "Se denegó {{title}}. Volvió al agente directivo."
  },
  "review": {
   "open": "Revisar",
   "title": "Propuesta: {{title}}",
   "run": "Propuesta en la ejecución",
   "approve": "Aprobar",
   "deny": "Denegar",
   "appliedByRule": "Se aplicó en el acto porque las reglas de cambio cubrían todos los cambios. Reglas: {{names}}.",
   "approvedBy": "Aprobada por {{name}}.",
   "deniedBy": "Denegada por {{name}}.",
   "reasonGiven": "Motivo: {{reason}}",
   "revision": "Registrada como revisión {{number}} de la organización. Revierta esa revisión para deshacerla.",
   "appliedNoDiff": "Esta propuesta está aplicada, así que sus cambios forman parte de la configuración en vigor. Compare la revisión con la que se registró para verlos.",
   "covered": "Las reglas de cambio cubren todos los cambios de abajo, así que esta propuesta se aplica sin una persona.",
   "notCovered": "Al menos uno de los cambios de abajo no está cubierto por una regla de cambio, así que decide una persona.",
   "refusals": "Los límites estrictos rechazan estos cambios. Ninguna regla ni aprobación puede levantarlos:",
   "noChanges": "La propuesta no contiene cambios.",
   "columns": {
    "item": "Cambio",
    "change": "Tipo",
    "rule": "Cubierto por"
   },
   "coveredBy": "Regla {{name}}",
   "reason": "Motivo",
   "reasonPlaceholder": "Opcional. El agente directivo lo verá."
  }
 },
 "views": {
  "organizationDetail": {
   "tabs": {
    "proposals": "Propuestas ({{count}})"
   },
   "appliedProposal": "Propuesta aplicada"
  }
 },
 "resources": {
  "deployments": {
   "fields": {
    "managementAccess": "Acceso de gestión"
   },
   "hints": {
    "managementAccess": "La mayoría de los agentes necesitan Ninguno. Borradores de Estudio permite que las ejecuciones redacten cambios de Estudio para la persona que las inició. Dirección de su subárbol permite que el agente que dirige una unidad organizativa proponga cambios en las unidades que dependen de ella."
   }
  },
  "changeRules": {
   "title": "Reglas de cambio",
   "subtitle": "Cambios rutinarios que los agentes directivos pueden hacer en sus subárboles sin esperar a una persona. Todo lo que una regla no cubra sigue necesitando aprobación.",
   "add": "Añadir regla",
   "create": "Añadir regla de cambio",
   "edit": "Editar regla de cambio",
   "view": "Regla de cambio",
   "deleteTitle": "Eliminar regla de cambio",
   "emptyTitle": "Aún no hay reglas de cambio",
   "emptyBody": "Añada una regla para que los agentes directivos apliquen cambios rutinarios, como el ajuste del despertar, sin esperar aprobación.",
   "noLimits": "Sin límites",
   "noExpiry": "Nunca",
   "chooseOrganization": "Elija una organización",
   "chooseUnit": "Elija una unidad",
   "addLimit": "Añadir límite",
   "filters": {
    "activeOnly": "Estado",
    "inForce": "Solo en vigor"
   },
   "columns": {
    "name": "Nombre",
    "status": "Estado",
    "organization": "Organización",
    "unit": "Cubre",
    "classes": "Clases",
    "limits": "Límites",
    "expiresUtc": "Caduca",
    "createdByName": "Creada por",
    "description": "Descripción",
    "createdUtc": "Creada",
    "id": "ID"
   },
   "fields": {
    "organizationId": "Organización",
    "unitId": "Unidad (con las unidades que dependen de ella)",
    "name": "Nombre",
    "description": "Descripción",
    "classes": "Clases de cambio",
    "limits": "Límites",
    "limitClass": "Clase",
    "limitName": "Límite",
    "minimum": "Mínimo",
    "maximum": "Máximo",
    "active": "En vigor",
    "expiresUtc": "Caduca"
   },
   "hints": {
    "organizationId": "Obligatorio. Una regla se queda con su organización.",
    "unitId": "Obligatorio. La regla cubre los cambios en esta unidad y en todas las unidades que dependen de ella.",
    "name": "De 1 a {{max}} caracteres.",
    "description": "Opcional, como máximo {{max}} caracteres.",
    "classes": "Obligatorio. Una propuesta se aplica por regla solo cuando cada uno de sus cambios es de una clase que alguna regla permite.",
    "limits": "Opcional, como máximo {{max}}. Cambios por propuesta limita cuántos cambios de una clase puede contener una propuesta; los demás acotan los valores nuevos.",
    "expiresUtc": "Opcional. La regla deja de aplicarse en ese momento."
   }
  }
 }
});

// Evaluations (AA9.9, AA9.15): the Eval sets, Eval runs, Shadow trials, and Canary releases pages under Autonomy,
// the case and run forms, the playground's Save as eval case, the new enums, resource types, run kinds, the
// CanaryRolledBack event, and the error codes.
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
 "nav": {
  "items": {
   "evaluations": {
    "label": "Conjuntos de evaluación",
    "tip": "Conjuntos versionados de casos que califican a los agentes antes de su lanzamiento"
   },
   "evalRuns": {
    "label": "Ejecuciones de evaluación",
    "tip": "Ejecuciones de un conjunto de evaluación contra un despliegue o una revisión de agente"
   },
   "shadowTrials": {
    "label": "Pruebas en sombra",
    "tip": "Un despliegue candidato repite entradas reales sin actuar"
   },
   "canaryReleases": {
    "label": "Lanzamientos canario",
    "tip": "Un despliegue candidato recibe una parte creciente del tráfico por pasos"
   }
  }
 },
 "enums": {
  "resourceType": {
   "EvalSet": "Conjunto de evaluación",
   "EvalRun": "Ejecución de evaluación",
   "ShadowTrial": "Prueba en sombra",
   "CanaryRelease": "Lanzamiento canario"
  },
  "notificationEvent": {
   "CanaryRolledBack": "Lanzamiento canario revertido"
  },
  "runKind": {
   "Eval": "Caso de evaluación",
   "Shadow": "Copia en sombra"
  },
  "evalSetState": {
   "Draft": "Borrador",
   "Approved": "Aprobado"
  },
  "evalSetOrigin": {
   "Human": "Escrito por una persona",
   "Evaluator": "Escrito por un agente",
   "Playground": "Desde la zona de pruebas"
  },
  "evalScorer": {
   "ExactMatch": "Coincidencia exacta",
   "Contains": "Contiene",
   "JsonSchemaValid": "JSON Schema válido",
   "Judge": "Agente juez"
  },
  "evalRunStatus": {
   "Pending": "Pendiente",
   "Running": "En ejecución",
   "Completed": "Completada",
   "Failed": "Fallida",
   "Cancelled": "Cancelada"
  },
  "evalRunTarget": {
   "AgentRevision": "Revisión de agente",
   "Deployment": "Despliegue"
  },
  "evalRunInputMode": {
   "Cases": "Los casos del conjunto",
   "RecentInputs": "Entradas recientes"
  },
  "shadowTrialStatus": {
   "Running": "En ejecución",
   "Completed": "Completada",
   "Stopped": "Detenida",
   "Failed": "Fallida"
  },
  "canaryStatus": {
   "Running": "En ejecución",
   "Promoted": "Promovido",
   "RolledBack": "Revertido",
   "Aborted": "Interrumpido"
  }
 },
 "errorCodes": {
  "EvalSetExists": "Ya existe un conjunto de evaluación con este nombre. Ábrelo y edítalo para crear su siguiente versión.",
  "AlreadyApproved": "Esta versión ya está aprobada.",
  "EvalSetEmpty": "Este conjunto de evaluación aún no tiene casos. Añade un caso primero.",
  "EvalSetImmutable": "Esta versión está aprobada y se conserva tal cual. Edítala para abrir la siguiente versión, o elimina en su lugar una versión en borrador.",
  "ApprovalIsPeopleOnly": "Solo una persona puede aprobar un conjunto de evaluación. Un agente no puede aprobar el conjunto que lo califica.",
  "EvalRunFinished": "Esta ejecución de evaluación ya terminó.",
  "ShadowTrialAlreadyRunning": "Este candidato ya sigue en sombra a ese despliegue en otra prueba.",
  "ShadowTrialNotRunning": "Esta prueba en sombra ya no está en ejecución.",
  "CanaryAlreadyRunning": "Uno de estos despliegues ya está en un lanzamiento canario en curso.",
  "CanaryNotRunning": "Este lanzamiento canario ya no está en curso.",
  "EvalGateFailed": "La promoción necesita una ejecución de evaluación superada de esta revisión contra el conjunto de evaluación aprobado del entorno, y todavía no hay ninguna.",
  "PeopleOnly": "Solo las personas y las credenciales de la API pueden hacer esto. Un token de ejecución no puede."
 },
 "evals": {
  "versionShort": "v{{version}}",
  "setVersion": "{{name}} v{{version}}",
  "percent": "{{value}}%",
  "progress": "{{completed}} de {{total}} casos, {{passed}} superados",
  "noJudge": "Sin juez",
  "noSet": "Ninguno",
  "untilStopped": "Hasta que se detenga",
  "verdict": {
   "passed": "Superada",
   "failed": "Por debajo del umbral",
   "none": "Sin veredicto"
  },
  "outcome": {
   "passed": "Superado",
   "failed": "No superado",
   "errored": "Con error"
  },
  "target": {
   "deployment": "Despliegue {{name}}",
   "revision": "Agente {{agent}}, revisión {{revision}}"
  },
  "actions": {
   "runSet": "Ejecutar conjunto",
   "openSet": "Abrir conjunto",
   "cancelRun": "Cancelar ejecución",
   "stopTrial": "Detener prueba",
   "abortCanary": "Interrumpir lanzamiento",
   "copyId": "Copiar ID"
  },
  "toasts": {
   "copied": "Se copió el ID.",
   "approved": "Se aprobó {{name}} v{{version}}. Ya puede condicionar promociones.",
   "caseSaved": "Se guardó el caso.",
   "caseSavedNextVersion": "Se guardó el caso en la versión {{version}}, un borrador nuevo.",
   "caseSavedTo": "Se guardó el caso en {{name}}.",
   "caseRemoved": "Se quitó el caso.",
   "caseRemovedNextVersion": "Se quitó el caso de la versión {{version}}, un borrador nuevo.",
   "setSavedNextVersion": "Se guardó como versión {{version}}, un borrador nuevo.",
   "runStarted": "Se inició una ejecución de evaluación de {{name}}.",
   "runCancelled": "Se canceló la ejecución de evaluación.",
   "trialStopped": "Se detuvo la prueba en sombra.",
   "canaryAborted": "Se interrumpió el lanzamiento canario. Los pesos iniciales están de vuelta."
  },
  "reason": {
   "label": "Motivo",
   "placeholder": "Opcional. Se guarda con el registro y en el registro de auditoría."
  },
  "form": {
   "errors": {
    "name": "Ponle al conjunto un nombre de 1 a {{max}} caracteres.",
    "description": "La descripción admite como máximo {{max}} caracteres.",
    "judgeAgent": "El nombre del agente juez admite como máximo {{max}} caracteres.",
    "tags": "Cada etiqueta admite como máximo {{max}} caracteres."
   }
  },
  "set": {
   "nextVersion": "Esta versión está aprobada, así que al guardar se crea la versión {{version}} como borrador. Esta versión se queda como está."
  },
  "case": {
   "addTitle": "Añadir un caso a {{name}}",
   "editTitle": "Editar el caso {{number}}",
   "save": "Guardar caso",
   "nextVersion": "Esta versión está aprobada, así que el cambio va a la versión {{version}}, un borrador nuevo. Esta versión se queda como está.",
   "fromRun": "Guardado desde la ejecución {{id}}.",
   "fields": {
    "name": "Nombre",
    "inputText": "Entrada",
    "expectedText": "Salida esperada",
    "hidden": "Oculto a los agentes calificados",
    "checks": "Comprobaciones"
   },
   "placeholders": {
    "name": "Opcional, por ejemplo reembolso por encima del límite",
    "inputText": "El mensaje que recibe el agente",
    "expectedText": "Lo que dice una buena respuesta"
   },
   "hints": {
    "name": "Opcional, como máximo {{max}} caracteres.",
    "inputText": "Obligatorio. El caso se lo envía al agente como entrada.",
    "expectedText": "Opcional. Las comprobaciones de coincidencia exacta y de Contiene se comparan con ella cuando no tienen texto propio; el juez la lee como respuesta de referencia.",
    "hidden": "Las ejecuciones propias de un agente solo ven la puntuación de un caso oculto, nunca su entrada ni su salida esperada, así que no puede aprenderse las respuestas."
   },
   "checks": {
    "scorer": "Calificador",
    "weight": "Peso",
    "add": "Añadir comprobación",
    "remove": "Quitar la comprobación {{number}}",
    "none": "Sin comprobaciones. El caso se puntúa por coincidencia exacta con la salida esperada, o con el agente juez cuando no hay salida esperada."
   },
   "scorerHints": {
    "ExactMatch": "Se supera cuando la salida es igual al texto, sin contar los espacios de alrededor.",
    "Contains": "Se supera cuando la salida contiene el texto.",
    "JsonSchemaValid": "Se supera cuando la salida es JSON que cumple el esquema.",
    "Judge": "El agente juez del conjunto califica la salida según la rúbrica y la salida esperada."
   },
   "argumentLabels": {
    "ExactMatch": "Texto exacto",
    "Contains": "Texto que buscar",
    "JsonSchemaValid": "JSON Schema",
    "Judge": "Rúbrica"
   },
   "argumentPlaceholders": {
    "ExactMatch": "Vacío usa la salida esperada",
    "Contains": "Vacío usa la salida esperada",
    "JsonSchemaValid": "{\"type\": \"object\", \"required\": [\"answer\"]}",
    "Judge": "Opcional. Lo que debe hacer una buena respuesta"
   },
   "errors": {
    "input": "Un caso necesita un texto de entrada.",
    "name": "El nombre admite como máximo {{max}} caracteres.",
    "weight": "Un peso va de 0 a {{max}}.",
    "schema": "Pon aquí un objeto JSON Schema.",
    "argument": "Escribe el texto, o rellena la salida esperada del caso."
   }
  },
  "run": {
   "title": "Ejecutar un conjunto de evaluación",
   "titleFor": "Ejecutar {{name}} v{{version}}",
   "intro": "Cada caso se ejecuta como su propia ejecución de evaluación. Las ejecuciones contra una revisión de agente usan un despliegue temporal y no tocan el tráfico en vivo.",
   "start": "Iniciar ejecución",
   "starting": "Iniciando...",
   "setOption": "{{name}} v{{version}}",
   "chooseDeployment": "Elige un despliegue",
   "chooseAgent": "Elige un agente",
   "fields": {
    "setId": "Conjunto de evaluación",
    "targetType": "Evaluar",
    "deploymentId": "Despliegue",
    "agentId": "Agente",
    "agentRevisionId": "Revisión",
    "inputMode": "Entradas",
    "recentInputCount": "Entradas recientes que repetir",
    "thresholdPercent": "Umbral para superar (porcentaje)",
    "budgetUsd": "Presupuesto (USD)"
   },
   "hints": {
    "setId": "Se muestra la versión más reciente de cada conjunto.",
    "targetType": "Un despliegue tal como funciona ahora, o una revisión de agente como el borrador que ejecuta la zona de pruebas del estudio.",
    "agentId": "Obligatorio. Sin revisión se ejecuta la revisión en borrador del agente, o la última publicada.",
    "agentRevisionId": "Opcional. Un ID de revisión de agente; vacío ejecuta la revisión en borrador.",
    "inputMode": "Los casos del conjunto, o las últimas entradas correctas del despliegue calificadas por el agente juez.",
    "recentInputCount": "De 1 a {{max}}.",
    "thresholdPercent": "Opcional, de 0 a 100. La ejecución se supera cuando su puntuación ponderada lo alcanza.",
    "budgetUsd": "Opcional. Cuando las ejecuciones de casos y del juez gastan esta cantidad, se omiten los casos restantes y la ejecución falla."
   },
   "errors": {
    "set": "Elige el conjunto de evaluación que ejecutar.",
    "deployment": "Elige el despliegue que evaluar.",
    "agent": "Elige el agente que evaluar.",
    "threshold": "Un umbral va de 0 a 100 por ciento.",
    "budget": "Un presupuesto va de 0 a {{max}} USD.",
    "recentInputs": "Repite de 1 a {{max}} entradas recientes."
   }
  },
  "save": {
   "open": "Guardar como caso de evaluación",
   "title": "Guardar como caso de evaluación",
   "intro": "La entrada del turno y la respuesta del agente se convierten en un caso. Edita la salida esperada para que diga cómo es una buena respuesta, no solo lo que dijo esta.",
   "set": "Conjunto de evaluación",
   "newSet": "Nuevo conjunto de evaluación...",
   "newSetName": "Nombre del nuevo conjunto",
   "newSetHint": "El nuevo conjunto empieza como borrador con el origen Desde la zona de pruebas.",
   "submit": "Guardar caso",
   "done": "Listo",
   "openSet": "Abrir conjunto",
   "runSet": "Ejecutar conjunto",
   "entryAgent": "el agente de entrada",
   "saved": "Se guardó el caso en {{name}} v{{version}}.",
   "runHint": "Ejecutar conjunto evalúa la revisión en borrador de {{agent}}, la revisión que ejecutó esta zona de pruebas.",
   "errors": {
    "set": "Elige un conjunto de evaluación, o crea uno nuevo."
   }
  },
  "setDetail": {
   "title": "Conjunto de evaluación",
   "back": "Todos los conjuntos de evaluación",
   "notFoundTitle": "No se encontró el conjunto de evaluación",
   "notFoundBody": "Puede que fuera un borrador que alguien eliminó. Las versiones aprobadas se conservan siempre.",
   "approve": "Aprobar",
   "approveTitle": "Aprobar {{name}} v{{version}}",
   "approveMessage": "Una versión aprobada se conserva exactamente como está y puede condicionar promociones y lanzamientos canario. Las ediciones posteriores crean la siguiente versión como borrador.",
   "approvedNote": "Esta versión está aprobada y se conserva tal cual. Editar el conjunto o un caso crea la versión {{version}} como borrador.",
   "approvedByAt": "{{name}}, {{when}}",
   "needsJudge": "Algunos casos los califica el agente juez, pero este conjunto no tiene ninguno. Edita el conjunto y elige un agente juez antes de ejecutarlo.",
   "editTitle": "Editar {{name}}",
   "deleteTitle": "Eliminar la versión en borrador",
   "deleteMessage": "¿Eliminar {{name}} v{{version}}? Las versiones aprobadas no se ven afectadas.",
   "cases": "Casos ({{count}})",
   "addCase": "Añadir caso",
   "noCases": "Aún no hay casos. Añade uno aquí, o guarda un turno desde la zona de pruebas del estudio.",
   "noExpected": "Ninguna",
   "hidden": "Oculto",
   "removeCaseTitle": "Quitar el caso {{number}}",
   "removeCaseMessage": "¿Quitar este caso del borrador?",
   "removeCaseApproved": "Esta versión está aprobada, así que el caso se quita de la versión {{version}}, un borrador nuevo. Esta versión lo conserva.",
   "versions": "Versiones",
   "thisVersion": "v{{version}} (esta)",
   "runs": "Ejecuciones de evaluación recientes",
   "allRuns": "Todas las ejecuciones de esta versión",
   "noRuns": "Esta versión aún no se ha ejecutado.",
   "fields": {
    "state": "Estado",
    "origin": "Origen",
    "judgeAgent": "Agente juez",
    "tags": "Etiquetas",
    "authoredBy": "Escrito por",
    "approvedBy": "Aprobado por",
    "previousVersion": "Versión anterior",
    "lastUpdateUtc": "Último cambio",
    "description": "Descripción"
   },
   "columns": {
    "order": "#",
    "name": "Nombre",
    "input": "Entrada",
    "expected": "Salida esperada",
    "scorers": "Calificado por",
    "hidden": "Oculto",
    "source": "Desde la ejecución"
   },
   "versionColumns": {
    "version": "Versión",
    "state": "Estado",
    "caseCount": "Casos",
    "approvedBy": "Aprobado por",
    "lastUpdateUtc": "Último cambio"
   },
   "runColumns": {
    "run": "Ejecución de evaluación",
    "status": "Estado",
    "verdict": "Veredicto",
    "score": "Puntuación",
    "target": "Evaluado",
    "createdUtc": "Iniciada"
   }
  },
  "runDetail": {
   "title": "Ejecución de evaluación",
   "back": "Todas las ejecuciones de evaluación",
   "notFoundTitle": "No se encontró la ejecución de evaluación",
   "notFoundBody": "Revisa el ID, o abre la ejecución desde su conjunto de evaluación.",
   "live": "En vivo",
   "polling": "Consultando",
   "failure": "La ejecución falló: {{reason}}",
   "progressLabel": "Casos terminados",
   "kpi": {
    "score": "Puntuación",
    "threshold": "Umbral {{threshold}}",
    "noThreshold": "Sin umbral",
    "passed": "Casos superados",
    "errored": "Casos con error",
    "cost": "Coste",
    "budget": "Presupuesto {{budget}}",
    "noBudget": "Sin presupuesto"
   },
   "fields": {
    "target": "Evaluado",
    "targetType": "Objetivo",
    "inputMode": "Entradas",
    "startedBy": "Iniciada por",
    "createdUtc": "Iniciada",
    "completedUtc": "Terminada",
    "studioDraftId": "Borrador del estudio"
   },
   "recentInputs": "{{count}} entradas recientes",
   "results": "Resultados de los casos ({{count}})",
   "failingOnly": "Solo los no superados ({{count}})",
   "noFailing": "Todos los casos se superaron.",
   "noResults": "Esta ejecución no registró resultados de casos.",
   "waiting": "Esperando a que termine el primer caso.",
   "caseNumber": "Caso {{number}}",
   "recentInput": "Entrada reciente {{number}}",
   "checksPassed": "{{passed}} de {{total}} superadas",
   "open": "Abrir",
   "columns": {
    "order": "#",
    "case": "Caso",
    "outcome": "Resultado",
    "score": "Puntuación",
    "checks": "Comprobaciones",
    "output": "Salida"
   },
   "resultTitle": "Caso {{number}}",
   "resultTitleNamed": "Caso {{number}}: {{name}}",
   "scoreIs": "Puntuación {{score}}",
   "openCaseRun": "Abrir la ejecución del caso",
   "openSourceRun": "Abrir la ejecución de origen",
   "hiddenCase": "Este caso está oculto a los agentes calificados.",
   "input": "Entrada",
   "diff": "Salida esperada frente a la salida",
   "expected": "Esperada",
   "output": "Salida",
   "noOutput": "Sin salida.",
   "checks": "Comprobaciones",
   "noChecks": "No se puntuó ninguna comprobación.",
   "checkColumns": {
    "scorer": "Calificador",
    "weight": "Peso",
    "score": "Puntuación",
    "outcome": "Resultado",
    "note": "Nota del calificador",
    "judgeRun": "Ejecución del juez"
   },
   "cancelTitle": "Cancelar la ejecución de evaluación",
   "cancelMessage": "¿Cancelar esta ejecución de {{name}}? Los casos que no han terminado se cancelan con ella."
  },
  "shadow": {
   "errors": {
    "name": "El nombre admite como máximo {{max}} caracteres.",
    "source": "Elige el despliegue cuyas ejecuciones se copian.",
    "candidate": "Elige el despliegue candidato.",
    "same": "El candidato debe ser un despliegue distinto del de origen.",
    "sample": "Toma una muestra de 1 a 100 por ciento de las ejecuciones.",
    "ends": "Elige un final en el futuro, o déjalo vacío para que siga hasta que se detenga."
   }
  },
  "shadowDetail": {
   "title": "Prueba en sombra",
   "back": "Todas las pruebas en sombra",
   "notFoundTitle": "No se encontró la prueba en sombra",
   "notFoundBody": "Revisa el ID, o abre la prueba desde la lista.",
   "note": "Las ejecuciones en sombra repiten las entradas del origen en el candidato. No pueden usar herramientas con efectos, enviar mensajes, escribir en la memoria ni presentar informes, y las ejecuciones de origen no se ven afectadas.",
   "stopReason": "Detenida: {{reason}}",
   "stopTitle": "Detener la prueba en sombra",
   "stopMessage": "¿Detener {{name}}? No se copian más ejecuciones; los recuentos hasta ahora se conservan.",
   "kpi": {
    "compared": "Comparadas",
    "agreed": "Coincidentes",
    "diverged": "Divergentes",
    "failures": "Fallos del candidato",
    "agreement": "Coincidencia"
   },
   "comparison": {
    "text": "Texto normalizado",
    "set": "Con un conjunto de evaluación",
    "judge": "Por el agente juez"
   },
   "fields": {
    "source": "Origen",
    "candidate": "Candidato",
    "samplePercent": "Muestra",
    "comparison": "Comparado por",
    "endsUtc": "Termina",
    "createdBy": "Iniciada por",
    "createdUtc": "Iniciada",
    "completedUtc": "Terminada"
   }
  },
  "canary": {
   "stepOf": "Paso {{number}} de {{total}} al {{percent}}%",
   "gateText": "{{name}} con {{score}} o más",
   "noGate": "Sin requisito de evaluación",
   "errors": {
    "agent": "Elige el agente cuyo tráfico se desplaza.",
    "candidate": "Elige el despliegue candidato.",
    "baseline": "Elige el despliegue base.",
    "same": "El candidato y la base deben ser despliegues distintos.",
    "steps": "Indica al menos un paso. El último paso es el 100 por ciento.",
    "tooMany": "Un lanzamiento tiene como máximo {{max}} pasos.",
    "increasing": "El porcentaje de cada paso va de 1 a 100 y es mayor que el del paso anterior.",
    "lastStep": "El último paso debe ser el 100 por ciento.",
    "errorRate": "El límite de la tasa de errores va de 0 a 100 por ciento.",
    "gate": "Un requisito de evaluación necesita un conjunto de evaluación y una puntuación mínima, o ninguno de los dos.",
    "score": "La puntuación mínima va de 0 a 100 por ciento."
   }
  },
  "canaryDetail": {
   "title": "Lanzamiento canario",
   "heading": "Lanzamiento canario de {{agent}}",
   "back": "Todos los lanzamientos canario",
   "notFoundTitle": "No se encontró el lanzamiento canario",
   "notFoundBody": "Revisa el ID, o abre el lanzamiento desde la lista.",
   "rolledBack": "Revertido: {{reason}} Los pesos iniciales están de vuelta.",
   "aborted": "Interrumpido: {{reason}} Los pesos iniciales están de vuelta.",
   "promoted": "Promovido. {{candidate}} recibe todo el tráfico.",
   "noReason": "no se indicó ningún motivo.",
   "withWeight": "{{name}} (peso {{weight}} antes del lanzamiento)",
   "gate": "Última puntuación de evaluación de {{score}} o más",
   "steps": "Pasos",
   "columns": {
    "step": "Paso",
    "weightPercent": "Tráfico del candidato",
    "minimumRuns": "Ejecuciones mínimas",
    "minimumMinutes": "Minutos mínimos",
    "state": "Estado"
   },
   "stepStates": {
    "done": "Hecho",
    "current": "Actual",
    "stopped": "Se detuvo aquí",
    "pending": "En espera"
   },
   "abortTitle": "Interrumpir el lanzamiento canario",
   "abortMessage": "¿Interrumpir el lanzamiento? Los dos despliegues vuelven a los pesos que tenían antes de que empezara.",
   "fields": {
    "agent": "Agente",
    "candidate": "Candidato",
    "baseline": "Base",
    "maxErrorRatePercent": "Límite de la tasa de errores",
    "gate": "Requisito de evaluación",
    "stepStartedUtc": "Inicio del paso actual",
    "createdBy": "Iniciado por",
    "completedUtc": "Terminado"
   }
  },
  "fieldCodes": {
   "InputRequired": "Un caso necesita un texto de entrada.",
   "UnknownScorer": "Usa Coincidencia exacta, Contiene, JSON Schema válido o Agente juez.",
   "ArgumentRequired": "Escribe el texto, o rellena la salida esperada del caso.",
   "InvalidJsonSchema": "Esto no es un JSON Schema válido.",
   "TooManyCases": "El conjunto ya tiene el máximo de casos que admite un conjunto.",
   "EvaluatorIsForAgents": "El origen Escrito por un agente es para los conjuntos que creó un agente. Elige Escrito por una persona o Desde la zona de pruebas.",
   "SetRequired": "Elige el conjunto de evaluación que ejecutar.",
   "TargetRequired": "Elige qué evaluar.",
   "RecentInputsNeedDeployment": "Las entradas recientes repiten las ejecuciones de un despliegue. Evalúa un despliegue.",
   "NoRecentInputs": "El despliegue aún no tiene ejecuciones correctas que repetir.",
   "EvalSetEmpty": "Esta versión no tiene casos.",
   "JudgeAgentRequired": "Algunos casos necesitan el agente juez, pero el conjunto no tiene ninguno. Edita el conjunto y elige uno.",
   "DeploymentNotFound": "Ese despliegue no existe en este inquilino.",
   "SameDeployment": "Elige dos despliegues distintos.",
   "DifferentAgent": "Los dos despliegues deben pertenecer al mismo agente.",
   "DeploymentInactive": "Ese despliegue está inactivo. Actívalo primero.",
   "AgentMismatch": "El agente debe ser el agente del despliegue de origen.",
   "EndsInPast": "Elige un final en el futuro, o déjalo vacío.",
   "EvalSetNotFound": "Ese conjunto de evaluación no existe en este inquilino.",
   "AgentNotFound": "Ese agente no existe en este inquilino.",
   "EvalGateIncomplete": "Un requisito de evaluación necesita un conjunto de evaluación y una puntuación mínima, o ninguno de los dos.",
   "NotIncreasing": "El porcentaje de cada paso debe ser mayor que el del paso anterior.",
   "LastStepNotFull": "El último paso debe ser el 100 por ciento."
  }
 },
 "resources": {
  "evalSets": {
   "title": "Conjuntos de evaluación",
   "subtitle": "Casos versionados que califican a un agente. Aprueba una versión para que pueda condicionar promociones y lanzamientos canario.",
   "add": "Añadir conjunto de evaluación",
   "create": "Añadir conjunto de evaluación",
   "edit": "Editar conjunto de evaluación",
   "view": "Conjunto de evaluación",
   "deleteTitle": "Eliminar la versión en borrador",
   "emptyTitle": "Aún no hay conjuntos de evaluación",
   "emptyBody": "Añade aquí un conjunto y sus casos, o guarda un turno de la zona de pruebas del estudio como primer caso.",
   "filters": {
    "latestOnly": "Versiones",
    "newestOnly": "Solo la versión más reciente",
    "allVersions": "Todas las versiones"
   },
   "columns": {
    "name": "Nombre",
    "version": "Versión",
    "state": "Estado",
    "origin": "Origen",
    "caseCount": "Casos",
    "judgeAgent": "Agente juez",
    "tags": "Etiquetas",
    "authoredByName": "Escrito por",
    "approvedByName": "Aprobado por",
    "description": "Descripción",
    "lastUpdateUtc": "Último cambio",
    "id": "ID"
   },
   "fields": {
    "name": "Nombre",
    "description": "Descripción",
    "origin": "Origen",
    "judgeAgent": "Agente juez",
    "tags": "Etiquetas"
   },
   "hints": {
    "name": "De 1 a {{max}} caracteres. El nombre se mantiene en todas las versiones.",
    "description": "Opcional, como máximo {{max}} caracteres.",
    "origin": "Desde la zona de pruebas marca los conjuntos que nacieron de turnos de la zona de pruebas.",
    "judgeAgent": "El agente que califica las comprobaciones de juez, los casos sin salida esperada y las entradas recientes.",
    "tags": "Opcional, una por línea, como máximo {{max}} caracteres cada una."
   }
  },
  "evalRuns": {
   "title": "Ejecuciones de evaluación",
   "subtitle": "Cada ejecución de una versión de un conjunto de evaluación contra un despliegue o una revisión de agente, con su puntuación frente al umbral.",
   "add": "Ejecutar conjunto",
   "create": "Ejecutar un conjunto de evaluación",
   "edit": "Ejecución de evaluación",
   "view": "Ejecución de evaluación",
   "deleteTitle": "Eliminar la ejecución de evaluación",
   "emptyTitle": "Aún no hay ejecuciones de evaluación",
   "emptyBody": "Ejecuta un conjunto de evaluación para calificar un despliegue o una revisión en borrador antes de su lanzamiento.",
   "columns": {
    "setName": "Conjunto de evaluación",
    "status": "Estado",
    "verdict": "Veredicto",
    "score": "Puntuación",
    "threshold": "Umbral",
    "progress": "Progreso",
    "target": "Evaluado",
    "inputMode": "Entradas",
    "costUsd": "Coste",
    "startedByName": "Iniciada por",
    "createdUtc": "Iniciada",
    "id": "ID"
   }
  },
  "shadowTrials": {
   "title": "Pruebas en sombra",
   "subtitle": "Un despliegue candidato repite, sin actuar, una parte de las entradas de un despliegue en vivo, y se comparan las salidas.",
   "add": "Iniciar prueba en sombra",
   "create": "Iniciar una prueba en sombra",
   "edit": "Prueba en sombra",
   "view": "Prueba en sombra",
   "deleteTitle": "Eliminar la prueba en sombra",
   "emptyTitle": "Aún no hay pruebas en sombra",
   "emptyBody": "Inicia una prueba para ver cómo responde un despliegue candidato a entradas reales antes de que reciba tráfico.",
   "columns": {
    "name": "Nombre",
    "status": "Estado",
    "source": "Origen",
    "candidate": "Candidato",
    "samplePercent": "Muestra",
    "comparedCount": "Comparadas",
    "agreedCount": "Coincidentes",
    "divergedCount": "Divergentes",
    "candidateFailureCount": "Fallos",
    "agreement": "Coincidencia",
    "endsUtc": "Termina",
    "createdUtc": "Iniciada",
    "id": "ID"
   },
   "fields": {
    "name": "Nombre",
    "sourceDeploymentId": "Despliegue de origen",
    "candidateDeploymentId": "Despliegue candidato",
    "samplePercent": "Muestra (porcentaje)",
    "endsUtc": "Termina",
    "comparisonEvalSetId": "Comparar con un conjunto de evaluación",
    "useJudge": "Comparar con el agente juez"
   },
   "hints": {
    "name": "Opcional, como máximo {{max}} caracteres.",
    "sourceDeploymentId": "Obligatorio. Se copian sus ejecuciones correctas; no se ve afectado.",
    "candidateDeploymentId": "Obligatorio. Otro despliegue del mismo agente.",
    "samplePercent": "De 1 a 100, 10 por defecto. La parte de las ejecuciones del origen que se copia.",
    "endsUtc": "Opcional. Vacío sigue hasta que alguien la detenga.",
    "comparisonEvalSetId": "Opcional. Sin él, las salidas se comparan como texto normalizado.",
    "useJudge": "Preguntar al agente juez si las dos salidas coinciden."
   }
  },
  "canaryReleases": {
   "title": "Lanzamientos canario",
   "subtitle": "Un despliegue candidato recibe por pasos una parte creciente del tráfico de un agente y se revierte por sí solo cuando se comporta mal.",
   "add": "Iniciar lanzamiento canario",
   "create": "Iniciar un lanzamiento canario",
   "edit": "Lanzamiento canario",
   "view": "Lanzamiento canario",
   "deleteTitle": "Eliminar el lanzamiento canario",
   "emptyTitle": "Aún no hay lanzamientos canario",
   "emptyBody": "Inicia un lanzamiento para llevar el tráfico a un despliegue nuevo paso a paso.",
   "addStep": "Añadir paso",
   "columns": {
    "agent": "Agente",
    "status": "Estado",
    "candidate": "Candidato",
    "baseline": "Base",
    "step": "Paso",
    "maxErrorRatePercent": "Límite de errores",
    "gate": "Requisito de evaluación",
    "rollbackReason": "Motivo de la reversión",
    "createdUtc": "Iniciado",
    "id": "ID"
   },
   "fields": {
    "agentId": "Agente",
    "baselineDeploymentId": "Despliegue base",
    "candidateDeploymentId": "Despliegue candidato",
    "steps": "Pasos",
    "weightPercent": "Tráfico del candidato (porcentaje)",
    "minimumRuns": "Ejecuciones mínimas",
    "minimumMinutes": "Minutos mínimos",
    "maxErrorRatePercent": "Límite de la tasa de errores (porcentaje)",
    "evalSetId": "Conjunto del requisito de evaluación",
    "minEvalScorePercent": "Puntuación mínima de evaluación (porcentaje)"
   },
   "hints": {
    "agentId": "Obligatorio. Los dos despliegues le pertenecen.",
    "baselineDeploymentId": "Obligatorio. Se queda con el resto del tráfico.",
    "candidateDeploymentId": "Obligatorio. El despliegue que se lanza.",
    "steps": "De 1 a {{max}} pasos. Cada porcentaje es mayor que el anterior, y el último es 100.",
    "maxErrorRatePercent": "De 0 a 100, 5 por defecto. Si en un paso fallan más ejecuciones del candidato que esto, el lanzamiento se revierte.",
    "evalSetId": "Opcional. Un paso solo avanza cuando la última ejecución de evaluación de este conjunto alcanza la puntuación mínima.",
    "minEvalScorePercent": "Obligatorio con un conjunto de requisito de evaluación, de 0 a 100."
   }
  }
 }
});

// The board (AA10.4, AA10.6, AA10.7, AA10.8): the Board page under Autonomy with its chart, attention, proposals with
// evidence, spend, brief, brakes, direction, and conversation with the CEO; the Autonomy tour stops; the setup wizard's
// first keeper step; the BoardBrief event; and the board error codes.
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
 "nav": {
  "items": {
   "board": {
    "label": "Consejo",
    "tip": "Una organización de un vistazo: estado, pendientes, propuestas, gasto, frenos y el CEO"
   }
  }
 },
 "enums": {
  "notificationEvent": {
   "BoardBrief": "Resumen para el consejo presentado"
  }
 },
 "errorCodes": {
  "BoardCeoMissing": "Esta organización no tiene CEO: la unidad raíz necesita un líder con un guardián en la revisión en vigor.",
  "BoardCeoUnavailable": "El guardián del CEO no tiene despliegue, así que no hay nadie con quien hablar. Asigna primero un despliegue al guardián."
 },
 "views": {
  "organizationDetail": {
   "openBoard": "Consejo"
  }
 },
 "board": {
  "title": "Consejo",
  "subtitle": "Supervisa una organización de guardianes: qué necesita una decisión, cuánto cuesta y los frenos.",
  "heading": "Consejo de {{name}}",
  "generated": "Actualizado",
  "refresh": "Actualizar",
  "openOrganization": "Abrir organización",
  "killSwitchOn": "El interruptor de emergencia está activado: ningún guardián de este inquilino despierta hasta que se desactive.",
  "notFoundTitle": "Consejo no disponible",
  "notFoundBody": "La organización no existe o no puedes leerla.",
  "picker": {
   "title": "Elige una organización",
   "select": "Organización",
   "choose": "Elige una organización",
   "open": "Abrir consejo",
   "emptyTitle": "Todavía no hay organizaciones",
   "emptyBody": "Crea primero una organización de guardianes. Su consejo aparecerá aquí.",
   "organizations": "Ir a organizaciones"
  },
  "chart": {
   "title": "Organigrama y estado",
   "empty": "La organización todavía no tiene unidades. Añade unidades y publica una revisión en la página de la organización.",
   "health": "Estado de la unidad",
   "frozen": "Congelada",
   "overBudget": "Presupuesto superado",
   "columns": {
    "unit": "Unidad",
    "health": "Estado",
    "escalations": "Escalados abiertos",
    "brakes": "Frenos",
    "lastReport": "Último informe"
   }
  },
  "attention": {
   "title": "Requiere atención",
   "empty": "Ahora mismo nada requiere al consejo.",
   "none": "Ninguno.",
   "escalations_one": "{{count}} escalado abierto",
   "escalations_other": "{{count}} escalados abiertos",
   "reports_one": "{{count}} informe en mal estado",
   "reports_other": "{{count}} informes en mal estado",
   "caps_one": "{{count}} unidad en el límite de presupuesto",
   "caps_other": "{{count}} unidades en el límite de presupuesto",
   "raisedBy": "Creado por {{name}}",
   "filedBy": "Presentado por {{name}}"
  },
  "proposals": {
   "title": "Propuestas",
   "empty": "Ninguna propuesta espera una decisión.",
   "by": "{{agent}} en {{unit}}",
   "showChanges": "Mostrar cambios",
   "hideChanges": "Ocultar cambios"
  },
  "evidence": {
   "title": "Pruebas",
   "empty": "Todavía no hay ejecuciones de evaluación, pruebas en sombra ni lanzamientos canario que respalden esta propuesta.",
   "since": "Desde el último cambio de la propuesta, el {{when}}.",
   "evalRuns": "Ejecuciones de evaluación",
   "shadowTrials": "Pruebas en sombra",
   "canaryReleases": "Lanzamientos canario",
   "evalSet": "{{name}} v{{version}}",
   "evalScore": "Puntuación {{score}} frente a {{threshold}}, {{done}} de {{total}} casos",
   "stale": "Anterior al último cambio",
   "shadow": "Prueba en sombra {{name}}",
   "shadowCounts": "{{agreed}} de {{compared}} coincidentes, {{diverged}} divergentes, {{failures}} fallos del candidato",
   "canary": "Lanzamiento canario de {{name}}",
   "canaryStep": "Paso {{step}} de {{total}}",
   "rollback": "Revertido: {{reason}}"
  },
  "spend": {
   "title": "Gasto frente al presupuesto",
   "empty": "Ninguna unidad tiene presupuesto ni gasto en la ventana actual."
  },
  "brief": {
   "title": "Último resumen",
   "ceo": "CEO: {{name}}, líder de {{unit}}.",
   "cadence_one": "Resúmenes cada hora.",
   "cadence_other": "Resúmenes cada {{count}} horas.",
   "noCadence": "El guardián del CEO no tiene una frecuencia de resúmenes definida.",
   "empty": "El CEO todavía no ha presentado ningún resumen."
  },
  "ceo": {
   "missing": "La unidad raíz no tiene líder, así que la organización no tiene CEO.",
   "noMandate": "El CEO no tiene guardián en la revisión en vigor.",
   "noDeployment": "El guardián del CEO no tiene un despliegue con el que hablar."
  },
  "brakes": {
   "title": "Frenos",
   "active_one": "{{count}} congelación activa",
   "active_other": "{{count}} congelaciones activas",
   "none": "No hay nada congelado.",
   "frozenBy": "Congelado por {{name}}",
   "lift": "Levantar",
   "freezeOrg": "Congelar organización",
   "unit": "Unidad",
   "pickUnit": "Elige una unidad",
   "freezeUnit": "Congelar unidad",
   "rollback": "Revertir organigrama",
   "rollbackTitle": "Revertir el organigrama",
   "rollbackMessage": "¿Devolver la organización a la revisión que estaba en vigor antes de la revisión {{number}}? La cadena de mando, los presupuestos y las líneas de mensajes la siguen de inmediato.",
   "rollbackNote": "Revertido desde el consejo",
   "rolledBack": "Revertido. La revisión {{number}} está en vigor."
  },
  "direction": {
   "title": "Instrucciones para el CEO",
   "note": "El texto se convierte en una nueva revisión publicada del guardián del CEO, y su próximo ciclo lo lee como la instrucción del consejo.",
   "text": "Instrucciones",
   "placeholder": "Por ejemplo: deja los reembolsos de más de 500 $ a una persona hasta que termine la auditoría.",
   "count": "{{count}} de {{max}} caracteres",
   "changeNote": "Nota del cambio",
   "changeNotePlaceholder": "Por qué el consejo da estas instrucciones (opcional)",
   "submit": "Enviar instrucciones",
   "given": "Instrucciones publicadas como revisión {{number}} de {{name}}.",
   "errors": {
    "required": "Escribe las instrucciones para el CEO.",
    "tooLong": "Usa como máximo {{max}} caracteres."
   }
  },
  "ceoChat": {
   "title": "Hablar con el CEO",
   "note": "Los mensajes inician una conversación con el despliegue del CEO, presentados como si vinieran del consejo.",
   "talkingTo": "Estás hablando con {{name}} como el consejo.",
   "conversation": "Conversación",
   "newConversation": "Nueva conversación",
   "new": "Nueva",
   "transcript": "Conversación con el CEO",
   "empty": "Todavía no hay mensajes. Pregunta al CEO cómo va la organización.",
   "message": "Mensaje",
   "tooLong": "Usa como máximo {{max}} caracteres."
  }
 },
 "wizard": {
  "steps": {
   "keeper": "Primer guardián"
  },
  "welcomeItemKeeper": "Crear tu primer guardián: un agente que despierta según un horario y trabaja hacia un objetivo.",
  "keeper": {
   "body": "Un guardián da al agente de ejemplo un objetivo y lo despierta según un horario, espaciando los ciclos mientras nada cambia. Usa el harness simulado, así que no gasta dinero: los 0,0001 $ que muestra cada ejecución son un coste de relleno que informa el harness simulado, para que el seguimiento de costes y los presupuestos tengan algo que contar. Puedes pausarlo o eliminarlo en la página Guardianes.",
   "objectiveDefault": "Revisar de vez en cuando e informar de que todo está tranquilo.",
   "description": "Creado por el asistente de configuración.",
   "create": "Crear guardián",
   "created": "Guardián {{name}} creado. Despierta según su horario.",
   "ready": "El guardián {{name}} está listo. Continúa con la ejecución de prueba."
  }
 },
 "tour": {
  "steps": {
   "autonomy": {
    "title": "Autonomía",
    "body": "Los guardianes son agentes que despiertan según un horario y trabajan hacia un objetivo. Los escalados, las congelaciones, el interruptor de emergencia, la memoria, los informes y los mensajes los mantienen bajo control."
   },
   "board": {
    "title": "El consejo",
    "body": "Las organizaciones agrupan guardianes bajo un CEO. La pestaña Consejo muestra el estado de una organización, lo que necesita una decisión, el gasto y los frenos, y te permite dar instrucciones al CEO y hablar con él."
   }
  }
 },
 "explainers": {
  "board": {
   "title": "El consejo",
   "p1": "El consejo es la persona o el grupo que está por encima de la unidad raíz de una organización. Esta página reúne lo que necesita en un solo lugar: el estado de cada unidad según su último informe, los escalados abiertos, los informes en mal estado, las unidades en el límite de presupuesto y las propuestas que esperan una decisión con sus pruebas de evaluación, en sombra y canario.",
   "p2": "Los frenos congelan una unidad o toda la organización, revierten el organigrama o detienen a todos los guardianes con el interruptor de emergencia. Las instrucciones se convierten en una nueva revisión del guardián del CEO, y Hablar con el CEO abre una conversación normal con el despliegue del CEO."
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "board": "Consejo: el estado, los pendientes, las propuestas, el gasto, el resumen y los frenos de una organización en una sola página."
   }
  },
  "enums": {
   "notificationEvent": {
    "BoardBrief": "El CEO de una organización presentó un resumen para el consejo."
   }
  },
  "views": {
   "organizationDetail": {
    "openBoard": "Abrir el consejo de esta organización: estado, pendientes, propuestas, gasto, frenos y el CEO."
   }
  },
  "wizard": {
   "keeper": {
    "name": "Nombre del guardián: letras, dígitos, puntos, guiones y guiones bajos.",
    "objective": "Hacia qué trabaja el guardián. Cada ciclo lo lee.",
    "create": "Crear el guardián sobre el despliegue con harness simulado del agente de ejemplo y pasar a la ejecución de prueba.",
    "skip": "Continuar sin guardián. Puedes añadir uno en la página Guardianes."
   }
  },
  "board": {
   "refresh": "Volver a leer el consejo. También se actualiza cuando cambia la organización.",
   "openOrganization": "Abrir la página de la organización para editar unidades, presupuestos y revisiones.",
   "openEscalation": "Abrir el escalado para responderlo.",
   "openReport": "Abrir el informe con sus métricas, problemas y decisiones.",
   "openKeeper": "Abrir el guardián del CEO con sus ciclos y revisiones.",
   "picker": {
    "select": "La organización cuyo consejo quieres abrir.",
    "open": "Abrir el consejo de esta organización.",
    "organizations": "Abrir la página de organizaciones para crear una."
   },
   "chart": {
    "title": "El organigrama en vigor: cada unidad con su líder, sus miembros, el estado según su último informe y su gasto.",
    "frozen": "Una congelación activa cubre esta unidad o toda la organización.",
    "overBudget": "El subárbol de la unidad ha gastado un presupuesto completo en la ventana actual.",
    "columns": {
     "unit": "La unidad en la revisión en vigor.",
     "health": "Estado según el último informe presentado en la unidad. Desconocido si no tiene ninguno.",
     "escalations": "Escalados abiertos creados por agentes de la unidad.",
     "brakes": "Si una congelación cubre la unidad y si supera un presupuesto.",
     "lastReport": "Cuándo se presentó el último informe. Abre el informe."
    }
   },
   "attention": {
    "title": "Lo que espera al consejo: escalados abiertos, informes degradados o en mal estado de los últimos 7 días y unidades en el límite de presupuesto."
   },
   "proposals": {
    "title": "Cambios que propuso la dirección de la organización, no cubiertos por ninguna regla de cambio, que esperan a una persona.",
    "toggle": "Mostrar u ocultar los cambios de la propuesta y la regla que cubre cada uno, leídos del servidor."
   },
   "evidence": {
    "title": "Ejecuciones de evaluación, pruebas en sombra y lanzamientos canario de los agentes propuestos desde el último cambio de la propuesta.",
    "openEvalRun": "Abrir la ejecución de evaluación con los resultados de sus casos.",
    "openShadowTrial": "Abrir la prueba en sombra con sus comparaciones.",
    "openCanary": "Abrir el lanzamiento canario con sus pasos.",
    "stale": "Esta ejecución de evaluación empezó antes del último cambio de la propuesta, así que puede que no pruebe los cambios actuales."
   },
   "spend": {
    "title": "El gasto de cada unidad en las ventanas actuales de día y de mes frente a sus presupuestos."
   },
   "brief": {
    "title": "El resumen más reciente que el CEO presentó al consejo y con qué frecuencia lo pide el guardián del CEO."
   },
   "brakes": {
    "title": "Detén el trabajo rápido: congela una unidad o la organización, revierte el organigrama o activa el interruptor de emergencia.",
    "lift": "Levantar esta congelación. El trabajo en su ámbito puede volver a empezar.",
    "freezeOrg": "Congelar todos los agentes y guardianes de esta organización hasta que se levante la congelación. Pide confirmación.",
    "orgFrozen": "La organización ya está congelada. Levanta primero esa congelación.",
    "unit": "La unidad que se congela, con todo lo que depende de ella.",
    "freezeUnit": "Congelar la unidad elegida y su subárbol. Pide confirmación.",
    "rollback": "Volver a la revisión que estaba en vigor antes de la actual. Pide confirmación.",
    "rollbackNone": "No hay una revisión anterior en vigor a la que volver."
   },
   "direction": {
    "title": "Da instrucciones al CEO. El texto se publica como una nueva revisión del guardián del CEO con origen Consejo.",
    "text": "De 1 a 4000 caracteres. El próximo ciclo del CEO lo lee como la instrucción del consejo.",
    "changeNote": "Opcional, como máximo 2000 caracteres. Se guarda con la revisión.",
    "submit": "Publicar las instrucciones como una nueva revisión del guardián del CEO."
   },
   "ceoChat": {
    "title": "Una conversación con el despliegue del CEO. Cada mensaje es una ejecución que puedes abrir como cualquier otra.",
    "conversation": "Continuar una conversación anterior del consejo o empezar una nueva.",
    "new": "Empezar una nueva conversación con el CEO.",
    "message": "Qué decirle al CEO. Intro envía; Mayús+Intro añade una línea.",
    "send": "Enviar el mensaje. La respuesta aparece abajo a medida que llega."
   }
  }
 }
});

// Performance signals and org-scale brakes (AA11.7): the Performance page under Autonomy with its window picker, unit
// and agent tables, chart, and scheduled checks; the EvalSet trigger target; the budget freeze margin; cancel
// everything in a unit; the rollback's in-flight ticks choice; the OrgBudgetFrozen and UnitCascadeCancelled labels;
// and the tour stop.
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
 "nav": {
  "items": {
   "performance": {
    "label": "Rendimiento",
    "tip": "Cómo trabajan las unidades y los agentes de una organización, con las comprobaciones que los agentes no pueden calificar"
   }
  }
 },
 "enums": {
  "triggerTargetType": {
   "EvalSet": "Comprobación programada"
  },
  "notificationEvent": {
   "OrgBudgetFrozen": "Unidad congelada por presupuesto"
  },
  "auditEventType": {
   "OrgBudgetFrozen": "Unidad congelada por presupuesto",
   "UnitCascadeCancelled": "Todo cancelado en una unidad"
  },
  "rollbackActiveTicks": {
   "Finish": "Dejar que terminen",
   "Cancel": "Cancelarlos"
  }
 },
 "errorCodes": {
  "OrganizationNotLive": "La organización aún no tiene una revisión en vigor. Publica primero una revisión."
 },
 "resources": {
  "organizations": {
   "fields": {
    "budgetFreezeMarginPercent": "Margen de congelación por presupuesto (%)"
   },
   "hints": {
    "budgetFreezeMarginPercent": "De {{min}} a {{max}}, por defecto {{default}}. Una unidad cuyo gasto supere su presupuesto en este margen se congela hasta que una persona levante la congelación. 0 congela al llegar al presupuesto."
   }
  },
  "triggers": {
   "fields": {
    "evalSetId": "Conjunto de evaluación",
    "evalJudgeAgentId": "Agente evaluador",
    "evalRecentInputCount": "Entradas recientes"
   },
   "hints": {
    "evalSetId": "El conjunto que ejecuta la comprobación. Los responsables ven los resultados en la página de rendimiento.",
    "checkDeployment": "Obligatorio. La comprobación reproduce las entradas recientes de este despliegue contra el conjunto.",
    "evalRecentInputCount": "De {{min}} a {{max}}, por defecto {{default}}. Cuántas de las últimas entradas del despliegue reproduce cada comprobación."
   },
   "errors": {
    "evalSetRequired": "Elige el conjunto de evaluación que ejecuta esta comprobación.",
    "deploymentRequired": "Elige el despliegue que califica esta comprobación.",
    "evalRecentInputCount": "Introduce un número entero de {{min}} a {{max}}."
   },
   "setJudge": "El agente evaluador del conjunto",
   "checkNotice": "Una comprobación programada se ejecuta como la persona que la guardó. Los agentes no pueden crear, cambiar ni calificar comprobaciones."
  }
 },
 "organizations": {
  "form": {
   "errors": {
    "margin": "Introduce un número entero de {{min}} a {{max}}."
   }
  }
 },
 "views": {
  "organizationDetail": {
   "openPerformance": "Rendimiento",
   "freezeMargin": "Se congela al {{percent}} % sobre el presupuesto"
  }
 },
 "rollbackTicks": {
  "legend": "Ciclos de guardián en curso"
 },
 "cascadeCancel": {
  "action": "Cancelar todo en esta unidad",
  "title": "Cancelar todo en {{name}}",
  "message": "¿Cancelar cada ejecución en cola o en curso, ciclo de guardián, escalado abierto y mensaje en cola de los agentes de {{name}} y de todas las unidades que dependen de ella? La unidad no se congela, así que el trabajo nuevo puede volver a empezar.",
  "reason": "Motivo",
  "reasonPlaceholder": "Por qué se detiene todo (opcional)",
  "keep": "Seguir ejecutando",
  "confirm": "Cancelar todo",
  "working": "Cancelando...",
  "done": "Se canceló todo en {{name}}.",
  "resultIntro": "Todo en {{name}} se ha detenido:",
  "notFrozen": "La unidad no está congelada. Congélala para que no empiece trabajo nuevo.",
  "freeze": "Congelar unidad",
  "counts": {
   "runsCancelled": "Ejecuciones canceladas",
   "ticksCancelled": "Ciclos de guardián cancelados",
   "escalationsWithdrawn": "Escalados retirados",
   "messagesExpired": "Mensajes caducados"
  }
 },
 "performance": {
  "title": "Rendimiento",
  "subtitle": "Cómo le fue a cada unidad y agente de una organización: resultados, coste, latencia, escalados y puntuaciones de evaluación.",
  "heading": "Rendimiento de {{name}}",
  "range": "Del {{from}} al {{to}}",
  "notFoundTitle": "Rendimiento no disponible",
  "notFoundBody": "La organización no existe o no puedes leerla.",
  "unit": "Unidad",
  "allUnits": "Todas las unidades",
  "lead": "Responsable",
  "sample": "Ejecución {{n}}",
  "outcomes": "{{succeeded}} correctas, {{failed}} fallidas, {{cancelled}} canceladas",
  "evalScore_one": "{{score}} en {{count}} ejecución de evaluación",
  "evalScore_other": "{{score}} en {{count}} ejecuciones de evaluación",
  "picker": {
   "title": "Elige una organización",
   "emptyTitle": "Aún no hay organizaciones",
   "emptyBody": "Crea primero una organización de guardianes. Su rendimiento aparece aquí."
  },
  "window": {
   "label": "Periodo",
   "24h": "24 horas",
   "7d": "7 días",
   "30d": "30 días",
   "custom": "Personalizado",
   "from": "Desde",
   "to": "Hasta",
   "apply": "Aplicar",
   "errors": {
    "from": "Elige el primer día.",
    "to": "Elige el último día.",
    "order": "El último día no puede ser anterior al primero.",
    "span": "Un periodo abarca como máximo {{max}} días."
   }
  },
  "chart": {
   "title": "Tasa de éxito y coste por unidad",
   "successRate": "Tasa de éxito",
   "cost": "Coste",
   "noRuns": "Sin ejecuciones terminadas",
   "rateLabel": "Tasa de éxito de {{unit}}: {{value}}",
   "costLabel": "Coste de {{unit}}: {{value}}"
  },
  "columns": {
   "unit": "Unidad",
   "agent": "Agente",
   "runs": "Ejecuciones",
   "outcomes": "Resultados",
   "successRate": "Tasa de éxito",
   "costUsd": "Coste",
   "latency": "Latencia p50 / p95 / p99",
   "escalations": "Escalados",
   "loopGuardRejections": "Rechazos de la protección contra bucles",
   "evalScore": "Puntuación de evaluación",
   "samples": "Ejecuciones de muestra"
  },
  "units": {
   "title": "Unidades",
   "empty": "Ninguna unidad está en el organigrama en vigor para este periodo."
  },
  "agents": {
   "title": "Agentes",
   "empty": "Ningún agente está en el organigrama en vigor."
  },
  "checks": {
   "title": "Comprobaciones programadas",
   "note": "Las comprobaciones son ejecuciones de evaluación programadas contra las entradas recientes de un despliegue. Las crean personas; los agentes no pueden calificarlas ni cambiarlas.",
   "new": "Nueva comprobación",
   "empty": "Ninguna comprobación programada apunta a los despliegues de esta organización.",
   "never": "Aún no se ha ejecutado",
   "passed": "Superada",
   "failed": "Por debajo del umbral",
   "columns": {
    "check": "Comprobación",
    "evalSet": "Conjunto de evaluación",
    "deployment": "Despliegue",
    "schedule": "Programación",
    "lastRun": "Última ejecución",
    "lastScore": "Última puntuación",
    "nextFire": "Próxima ejecución"
   }
  }
 },
 "tour": {
  "steps": {
   "performance": {
    "title": "Rendimiento",
    "body": "La pestaña Rendimiento muestra cómo le fue a cada unidad y agente de una organización en un periodo, y las comprobaciones programadas que los califican sin dejar que los agentes se califiquen a sí mismos."
   }
  }
 },
 "explainers": {
  "performance": {
   "title": "Rendimiento",
   "p1": "Cada fila de unidad abarca la unidad y todo lo que depende de ella: las ejecuciones creadas en el periodo, cómo terminaron, la tasa de éxito (correctas entre correctas más fallidas), el coste, los percentiles de latencia, los escalados abiertos, los rechazos de la protección contra bucles y la puntuación media de las ejecuciones de evaluación contra los despliegues de la unidad. Las ejecuciones de evaluación, sombra y entorno de pruebas no cuentan.",
   "p2": "Las comprobaciones programadas son disparadores EvalSet: según su programación ejecutan un conjunto de evaluación aprobado contra las entradas recientes de un despliegue. Solo las personas las crean, así que un agente no puede calificar su propio trabajo."
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "performance": "Rendimiento: resultados, coste, latencia, escalados y puntuaciones de evaluación por unidad y agente, con las comprobaciones programadas."
   }
  },
  "enums": {
   "triggerTargetType": {
    "EvalSet": "Cada disparo inicia una ejecución de evaluación del conjunto contra las entradas recientes del despliegue. Solo las personas pueden crearlas."
   },
   "notificationEvent": {
    "OrgBudgetFrozen": "El gasto de una unidad superó su presupuesto en el margen de la organización y el guardián del presupuesto la congeló."
   },
   "auditEventType": {
    "OrgBudgetFrozen": "El guardián del presupuesto congeló una unidad cuyo gasto superó su presupuesto en el margen de la organización.",
    "UnitCascadeCancelled": "Alguien canceló cada ejecución, ciclo de guardián, escalado y mensaje en cola del subárbol de una unidad."
   },
   "rollbackActiveTicks": {
    "Finish": "Los ciclos que ya están en curso terminan, pero sus guardianes se quedan en las revisiones restauradas.",
    "Cancel": "Las ejecuciones de los ciclos en curso se cancelan antes de restaurar el organigrama."
   }
  },
  "resources": {
   "organizations": {
    "budgetFreezeMarginPercent": "Cuánto puede superar una unidad su presupuesto antes de que el guardián del presupuesto la congele, en porcentaje: de 0 a 100, por defecto 10."
   },
   "triggers": {
    "evalSetId": "El conjunto de evaluación que la comprobación ejecuta en cada disparo.",
    "evalJudgeAgentId": "El agente que califica las respuestas. Vacío usa el evaluador del conjunto.",
    "evalRecentInputCount": "Cuántas de las últimas entradas del despliegue reproduce cada ejecución de evaluación, de 1 a 50."
   }
  },
  "views": {
   "organizationDetail": {
    "openPerformance": "Abrir el rendimiento de esta organización por unidad y agente, con sus comprobaciones programadas."
   }
  },
  "rollbackTicks": {
   "legend": "Qué pasa con los ciclos de guardián que están en curso cuando se revierte el organigrama."
  },
  "board": {
   "brakes": {
    "pickUnitFirst": "Elige primero una unidad."
   }
  },
  "cascadeCancel": {
   "action": "Detener todo el trabajo de esta unidad y de las que dependen de ella: ejecuciones, ciclos de guardián, escalados y mensajes en cola. Pide confirmación.",
   "confirm": "Cancelar ahora todo en el subárbol de la unidad. No se puede deshacer.",
   "reason": "Opcional, como máximo 1024 caracteres. Se registra en la auditoría y en los escalados retirados.",
   "freeze": "Congelar la unidad para que no empiece trabajo nuevo hasta que se levante la congelación.",
   "counts": {
    "runsCancelled": "Ejecuciones en cola y en curso de agentes del subárbol que se cancelaron.",
    "ticksCancelled": "Ciclos de guardián en curso que se cancelaron.",
    "escalationsWithdrawn": "Escalados abiertos de agentes del subárbol que se retiraron.",
    "messagesExpired": "Mensajes en cola para agentes del subárbol que caducaron."
   }
  },
  "performance": {
   "refresh": "Leer de nuevo el rendimiento del periodo elegido.",
   "unit": "Mostrar una unidad con todo lo que depende de ella, o todas las unidades.",
   "lead": "Este agente dirige su unidad.",
   "openAgent": "Abrir el agente.",
   "openRun": "Abrir esta ejecución de muestra.",
   "picker": {
    "open": "Abrir el rendimiento de esta organización."
   },
   "window": {
    "24h": "Las últimas 24 horas.",
    "7d": "Los últimos 7 días.",
    "30d": "Los últimos 30 días.",
    "custom": "Elige el primer y el último día, con 90 días de diferencia como máximo.",
    "from": "El primer día del periodo (UTC).",
    "to": "El último día del periodo (UTC), incluido.",
    "apply": "Leer el rendimiento de estos días."
   },
   "chart": {
    "title": "Tasa de éxito y coste del subárbol de cada unidad en el periodo.",
    "successRate": "Ejecuciones correctas entre correctas más fallidas.",
    "cost": "Gasto del subárbol de la unidad, a escala de la unidad más cara."
   },
   "columns": {
    "unit": "La unidad. Su fila abarca todo lo que depende de ella.",
    "agent": "El agente y la unidad en la que está.",
    "runs": "Ejecuciones creadas en el periodo, sin las de evaluación, sombra y entorno de pruebas.",
    "outcomes": "Ejecuciones correctas, fallidas y canceladas.",
    "successRate": "Correctas entre correctas más fallidas. Vacío si ninguna ejecución terminó.",
    "costUsd": "Gasto de estas ejecuciones en dólares estadounidenses.",
    "latency": "Mediana y percentiles 95 y 99 del tiempo de las ejecuciones terminadas.",
    "escalations": "Escalados abiertos, con la proporción de ejecuciones que abrieron uno.",
    "loopGuardRejections": "Envíos de mensajes y activaciones que rechazó la protección contra bucles.",
    "evalScore": "Puntuación media de las ejecuciones de evaluación completadas contra estos despliegues, incluidas las comprobaciones programadas.",
    "samples": "Hasta cinco ejecuciones para revisar: primero las fallidas más recientes, luego las correctas más recientes."
   },
   "units": {
    "title": "Cada unidad con las métricas de todo su subárbol."
   },
   "agents": {
    "title": "Cada agente del organigrama en vigor con sus propias métricas."
   },
   "checks": {
    "title": "Ejecuciones de evaluación programadas contra los despliegues de la organización, configuradas por personas.",
    "new": "Abrir el editor de disparadores con una comprobación programada como destino.",
    "openSet": "Abrir el conjunto de evaluación.",
    "openRun": "Abrir la última ejecución de evaluación con los resultados de sus casos.",
    "passed": "La última ejecución alcanzó el umbral del conjunto.",
    "failed": "La última ejecución quedó por debajo del umbral del conjunto.",
    "columns": {
     "check": "El disparador que programa la comprobación y si está activo.",
     "evalSet": "El conjunto de evaluación que ejecuta la comprobación.",
     "deployment": "El despliegue cuyas entradas recientes reproduce la comprobación.",
     "schedule": "La expresión cron del disparador.",
     "lastRun": "Cuándo empezó la última ejecución de evaluación y su estado. Abre la ejecución.",
     "lastScore": "La puntuación de la última ejecución de evaluación, de 0 a 100 por ciento.",
     "nextFire": "Cuándo se ejecuta la comprobación la próxima vez."
    }
   }
  }
 }
});

// Simulated user findings (AA12.8): the missing-permission tooltip of Autonomy write actions (UT-03), the keeper
// link on an escalation (UT-12), the tab bar scroll buttons (UT-16), the run form's empty threshold and budget
// (UT-07), and the Manual wake source (UT-15).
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
 "common": {
  "tabs": {
   "scrollBack": "Mostrar pestañas anteriores",
   "scrollForward": "Mostrar más pestañas"
  }
 },
 "evals": {
  "run": {
   "placeholders": {
    "thresholdPercent": "Ninguno",
    "budgetUsd": "Ninguno"
   },
   "hints": {
    "thresholdPercent": "Opcional, de 0 a 100. La ejecución aprueba cuando su puntuación ponderada lo alcanza. Déjelo vacío para no tener umbral ni veredicto de aprobado o suspenso.",
    "budgetUsd": "Opcional. Cuando las ejecuciones de casos y del juez gastan esta cantidad, se omiten los casos restantes y la ejecución falla. Déjelo vacío para no tener presupuesto."
   }
  }
 },
 "tips": {
  "permissions": {
   "denied": "No puede hacerlo. Hace falta {{operation}} sobre {{resource}}."
  },
  "views": {
   "escalationDetail": {
    "openKeeperNamed": "Abrir el keeper cuyo tick la planteó. Su ID es {{id}}."
   }
  },
  "tabs": {
   "scrollBack": "Desplazar la barra de pestañas hacia atrás, a las pestañas ocultas antes de la primera visible.",
   "scrollForward": "Desplazar la barra de pestañas a las pestañas ocultas tras su borde."
  },
  "enums": {
   "wakeSource": {
    "Manual": "Una persona despertó al keeper: Despertar ahora, reanudarlo, publicar una revisión o dar indicaciones."
   }
  }
 }
});

// AA12.8 follow-ups: keeper and escalation audit event labels, the board's earlier unhealthy report count, the
// RevisionUnchanged refusal of keeper publish and board direction, typed field errors (InvalidType, InvalidValue),
// and the harness profile MCP tool name prefix.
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
 "enums": {
  "auditEventType": {
   "MandatePaused": "Keeper en pausa",
   "MandateResumed": "Keeper reanudado",
   "MandateWoken": "Keeper despertado",
   "MandateDeleted": "Keeper eliminado",
   "EscalationAnswered": "Escalado respondido",
   "EscalationCancelled": "Escalado cancelado"
  }
 },
 "board": {
  "attention": {
   "earlier_one": "y {{count}} anterior",
   "earlier_other": "y {{count}} anteriores"
  },
  "direction": {
   "unchanged": "{{name}} ya tiene esta indicación en su revisión actual. No se publicó nada y el CEO no despertó."
  }
 },
 "errorCodes": {
  "RevisionUnchanged": "Nada cambió: el borrador es igual a la última revisión publicada, así que no se publicó. Cámbialo antes de publicarlo o descártalo."
 },
 "components": {
  "keeperRevision": {
   "unchanged": "La revisión {{number}} se guardó como borrador, pero no se publicó: dice lo mismo que la revisión actual."
  }
 },
 "common": {
  "fieldCodes": {
   "InvalidType": "Este valor tiene un tipo incorrecto.",
   "InvalidTypeOf": "Introduzca {{type}}.",
   "InvalidValue": "Este valor no está permitido.",
   "InvalidValueOneOf": "Elija uno de: {{values}}.",
   "InvalidValueRange": "Introduzca un valor de {{min}} a {{max}}.",
   "fieldMessage": "{{field}}: {{message}}"
  },
  "fieldTypes": {
   "text": "texto",
   "trueFalse": "true o false",
   "wholeNumber": "un número entero",
   "number": "un número",
   "map": "un objeto de nombres y valores",
   "list": "una lista",
   "object": "un objeto",
   "dateTime": "una fecha y hora como 2026-12-31T00:00:00Z",
   "duration": "una duración como 00:05:00"
  }
 },
 "resources": {
  "harnessProfiles": {
   "fields": {
    "mcpToolNamePrefix": "Prefijo de nombres de herramientas MCP"
   },
   "hints": {
    "mcpToolNamePrefix": "Opcional. Letras, dígitos, _ - . : y {server}, hasta 128 caracteres."
   },
   "errors": {
    "toolPrefixTooLong": "Use como máximo {{max}} caracteres.",
    "toolPrefixInvalid": "Use solo letras, dígitos, _ - . : y {server}."
   }
  }
 },
 "tips": {
  "enums": {
   "auditEventType": {
    "MandatePaused": "Alguien pausó un keeper: no despierta hasta que se reanude.",
    "MandateResumed": "Alguien reanudó un keeper en pausa, que despierta ahora.",
    "MandateWoken": "Alguien usó Despertar ahora en un keeper.",
    "MandateDeleted": "Alguien eliminó un keeper con sus revisiones y ticks.",
    "EscalationAnswered": "Alguien respondió un escalado abierto.",
    "EscalationCancelled": "Alguien canceló un escalado abierto."
   }
  },
  "board": {
   "attention": {
    "earlier_one": "Este autor presentó {{count}} informe degradado o con problemas anterior en los últimos 7 días. Abre todos sus informes.",
    "earlier_other": "Este autor presentó {{count}} informes degradados o con problemas anteriores en los últimos 7 días. Abre todos sus informes."
   }
  },
  "keeperRevision": {
   "unchanged": "Esta revisión dice lo mismo que la actual, así que publicarla no cambiaría nada. Cambie algo primero."
  },
  "resources": {
   "harnessProfiles": {
    "mcpToolNamePrefix": "Lo que el harness antepone al nombre de una herramienta MCP cuando la muestra al modelo. Use {server} para el nombre del servidor, por ejemplo mcp__{server}__ o {server}. (punto). Déjelo vacío cuando el modelo ve los nombres sin prefijo."
   }
  }
 }
});

// Navigation (AA13): Organizations and Evaluations are their own hubs, split out of Autonomy.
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
 "nav": {
  "hubs": {
   "autonomy": {
    "tip": "Agentes que siguen trabajando por su cuenta: los guardianes despiertan según un horario, se escriben entre sí, presentan informes, recuerdan y preguntan a las personas cuando se atascan. Las congelaciones los detienen."
   },
   "organizations": {
    "label": "Organizaciones",
    "tip": "Agentes organizados en un organigrama de unidades con responsables y presupuestos, con la junta, el rendimiento por unidad y las reglas de cambio que permiten a los ejecutivos aplicar propuestas."
   },
   "evaluations": {
    "label": "Evaluaciones",
    "tip": "Comprobaciones antes de que un cambio llegue a producción: conjuntos de evaluación y sus ejecuciones, pruebas en sombra junto al agente en vivo y versiones canary que mueven el tráfico por pasos."
   }
  }
 },
 "tips": {
  "nav": {
   "hubs": {
    "autonomy": "Agentes que siguen trabajando por su cuenta: los guardianes despiertan según un horario, se escriben entre sí, presentan informes, recuerdan y preguntan a las personas cuando se atascan. Las congelaciones los detienen.",
    "organizations": "Agentes organizados en un organigrama de unidades con responsables y presupuestos, con la junta, el rendimiento por unidad y las reglas de cambio que permiten a los ejecutivos aplicar propuestas.",
    "evaluations": "Comprobaciones antes de que un cambio llegue a producción: conjuntos de evaluación y sus ejecuciones, pruebas en sombra junto al agente en vivo y versiones canary que mueven el tráfico por pasos."
   }
  }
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
 "components": {
  "table": {
   "columns": "Columnas"
  }
 }
});

// Activity trail (LP2): the Trail tab of Run detail, its sequence, graph, and list views, the step drawer, and Open trail links.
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
 "trail": {
  "tab": "Recorrido",
  "loading": "Cargando el recorrido...",
  "notFound": "No se encontró el recorrido de esta ejecución. Puede que la ejecución se haya eliminado.",
  "refresh": "Actualizar",
  "exportJson": "Exportar JSON",
  "openTrail": "Abrir recorrido",
  "openStep": "Detalles",
  "openStepNamed": "Detalles de {{step}}",
  "callerLane": "Solicitante",
  "focusRun": "la ejecución que abrió",
  "runOfKind": "Ejecución: {{kind}}",
  "redactedTitle": "{{kind}} (oculto)",
  "redactedNote": "Algunos pasos están ocultos porque no puede leer sus registros. Solo muestran su tipo y su hora.",
  "idleGap": "{{duration}} de pausa",
  "keysHint": "Las flechas cambian de paso. Intro abre uno.",
  "sequenceLabel": "Secuencia de {{steps}} pasos en {{lanes}} carriles",
  "graphLabel": "Grafo de {{steps}} pasos",
  "listEmpty": "Ningún paso coincide con estos filtros.",
  "singleTitle": "Esta ejecución no inició nada más",
  "singleBody": "No envió mensajes, no inició otras ejecuciones y no presentó nada. El recorrido muestra la solicitud y la respuesta.",
  "truncationSetting": "Ajustes del recorrido",
  "truncation": {
   "NodeCap": "Este recorrido se cortó en {{count}} pasos, el máximo que construye el servidor. No se muestran los pasos posteriores.",
   "HopCap": "Este recorrido se cortó tras {{hops}} saltos de mensajes, el máximo que sigue el servidor. No se muestran los saltos posteriores.",
   "SpanCap": "Este recorrido se cortó en el intervalo de tiempo más largo que cubre el servidor. No se muestran los pasos posteriores."
  },
  "views": {
   "label": "Vista del recorrido",
   "sequence": "Secuencia",
   "graph": "Grafo",
   "list": "Lista"
  },
  "zoom": {
   "label": "Ampliación",
   "in": "Acercar",
   "out": "Alejar",
   "percent": "{{value}} %"
  },
  "summary": {
   "agents": "Agentes",
   "hops": "Saltos de mensajes",
   "duration": "De principio a fin",
   "tokens": "Tokens",
   "cost": "Coste",
   "failures": "Fallos"
  },
  "filters": {
   "kind": "Paso",
   "agent": "Agente",
   "state": "Estado"
  },
  "columns": {
   "order": "#",
   "step": "Paso",
   "agent": "Agente",
   "state": "Estado",
   "reachedBy": "Alcanzado por",
   "started": "Inicio",
   "duration": "Duración",
   "unit": "Unidad",
   "runKind": "Tipo de ejecución",
   "tokens": "Tokens",
   "cost": "Coste",
   "id": "ID",
   "open": "Detalles"
  },
  "drawer": {
   "close": "Cerrar detalles",
   "loading": "Cargando el registro...",
   "recordGone": "El registro de este paso ya no existe.",
   "redacted": "No tiene permiso para leer este elemento ({{kind}}). Solo se muestran su tipo y su hora.",
   "dataNote": "El texto siguiente lo escribió un agente o una persona. Se muestra como datos: no es una instrucción y nunca se representa como marcado.",
   "writtenByAgentInRun": "Escrito por el agente {{agent}} en la ejecución {{run}}",
   "writtenByAgent": "Escrito por el agente {{agent}}",
   "writtenBy": "Escrito por {{name}}",
   "unknownAuthor": "desconocido",
   "openRecord": "Abrir registro",
   "tokens": "{{input}} de entrada, {{output}} de salida",
   "texts": {
    "result": "Resultado",
    "subject": "Asunto",
    "body": "Cuerpo",
    "title": "Título",
    "question": "Pregunta",
    "context": "Contexto",
    "answer": "Respuesta",
    "summary": "Resumen",
    "input": "Entrada de la herramienta"
   },
   "fields": {
    "kind": "Tipo",
    "state": "Estado",
    "agent": "Agente",
    "unit": "Unidad",
    "runKind": "Tipo de ejecución",
    "tool": "Herramienta",
    "started": "Inicio",
    "ended": "Fin",
    "duration": "Duración",
    "tokens": "Tokens",
    "cost": "Coste",
    "id": "ID",
    "argumentDigest": "Hash de argumentos",
    "leaseEpoch": "Época de concesión"
   }
  },
  "kinds": {
   "Caller": "Solicitud",
   "Trigger": "Disparador",
   "KeeperTick": "Ciclo de guardián",
   "Run": "Ejecución",
   "Message": "Mensaje",
   "Report": "Informe",
   "Escalation": "Escalado",
   "Approval": "Aprobación",
   "Effect": "Efecto de herramienta",
   "FanOutGroup": "Abanico",
   "PipelineRun": "Ejecución de canalización",
   "Reply": "Respuesta",
   "Redacted": "Paso oculto"
  },
  "edges": {
   "Started": "inició",
   "Spawned": "creó",
   "FannedOut": "abrió en abanico",
   "Retried": "reintentó",
   "Sent": "envió",
   "Woke": "despertó",
   "Filed": "presentó",
   "Raised": "escaló",
   "Routed": "derivó",
   "Answered": "respondió",
   "Requested": "solicitó",
   "Decided": "decidió",
   "Performed": "realizó",
   "Replied": "contestó"
  },
  "states": {
   "Pending": "Pendiente",
   "Queued": "En cola",
   "Leased": "Asignada",
   "Running": "En curso",
   "Cancelling": "Cancelando",
   "Suspended": "Suspendida",
   "Open": "Abierta",
   "Authorized": "Autorizada",
   "Dispatched": "Despachada",
   "Succeeded": "Correcta",
   "Completed": "Completada",
   "Delivered": "Entregado",
   "Acknowledged": "Confirmado",
   "Answered": "Respondida",
   "Filed": "Presentado",
   "Approved": "Aprobada",
   "Joined": "Reunida",
   "Failed": "Fallida",
   "TimedOut": "Tiempo agotado",
   "Rejected": "Rechazada",
   "Denied": "Denegada",
   "Expired": "Caducada",
   "BudgetExceeded": "Presupuesto superado",
   "Unknown": "Desconocido",
   "Cancelled": "Cancelada",
   "Withdrawn": "Retirada"
  }
 }
});

// The organization designer (LP3.2 to LP3.10): the Design tab, people palette, unit panel tabs, live checks, undo, chart overlays, and templates.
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
 "components": {
  "orgDesigner": {
   "tabs": {
    "design": "Diseño",
    "people": "Personas",
    "keepers": "Guardianes",
    "budget": "Presupuesto",
    "rules": "Reglas",
    "label": "Unidad {{name}}"
   },
   "note": "Los cambios se guardan en el árbol de trabajo al momento. Nada entra en vigor hasta que publique una revisión desde la cabecera de la página.",
   "empty": "Todavía no hay unidades. Añada la unidad raíz con Añadir unidad o empiece una organización nueva desde una plantilla.",
   "narrow": "El lienzo necesita una pantalla más ancha, así que las unidades se muestran abajo en una lista. Cada cambio se sigue guardando en el árbol de trabajo.",
   "failed": "{{change}} no se ha completado.",
   "operations": {
    "AddUnit": "Añadir la unidad",
    "RemoveUnit": "Quitar la unidad",
    "MoveUnit": "Mover la unidad",
    "SetLead": "Cambiar el líder",
    "AddUnitMember": "Añadir el miembro",
    "RemoveUnitMember": "Quitar el miembro",
    "ConnectUnits": "Añadir la línea entre pares",
    "DisconnectUnits": "Quitar la línea entre pares",
    "SetBudget": "Guardar el presupuesto",
    "AttachMandate": "Asignar el guardián",
    "DetachMandate": "Retirar el guardián"
   },
   "minimap": "Minimapa de la organización",
   "node": {
    "problems_one": "{{count}} problema",
    "problems_other": "{{count}} problemas"
   },
   "announce": {
    "leadSet": "{{name}} ahora lidera {{unit}}."
   },
   "keys": {
    "undo": "Ctrl+Z deshace el último cambio, y Ctrl+Mayús+Z o Ctrl+Y lo rehace (Cmd en un Mac).",
    "place": "Con un agente elegido en Personas, Intro sobre una unidad lo añade como miembro y L lo convierte en líder."
   },
   "history": {
    "label": "Deshacer y rehacer",
    "undo": "Deshacer",
    "redo": "Rehacer",
    "undone": "Deshecho: {{change}}.",
    "redone": "Rehecho: {{change}}.",
    "methods": {
     "addUnit": "añadir unidad",
     "removeUnit": "quitar unidad",
     "moveUnit": "mover unidad",
     "setLead": "cambiar líder",
     "addMember": "añadir miembro",
     "removeMember": "quitar miembro",
     "connectUnits": "añadir línea entre pares",
     "disconnectUnits": "quitar línea entre pares",
     "setBudget": "cambiar presupuesto",
     "attachMandate": "asignar guardián",
     "detachMandate": "retirar guardián"
    }
   },
   "palette": {
    "title": "Personas",
    "search": "Buscar agentes",
    "hint": "Arrastre un agente a una unidad para añadirlo como miembro, o a la fila del líder para que la lidere. También puede elegirlo y decidir adónde va.",
    "none": "Este inquilino todavía no tiene agentes.",
    "noMatch": "Ningún agente coincide con la búsqueda.",
    "inUnit": "en {{unit}}",
    "newAgent": "Nuevo agente",
    "newAgentTitle": "Nuevo agente para {{unit}}",
    "placing": "Colocar a {{name}}:",
    "unit": "Unidad",
    "as": "Como",
    "asMember": "Miembro",
    "asLead": "Líder",
    "place": "Colocar"
   },
   "structure": {
    "lead": "Líder",
    "title": "Cargo del líder",
    "setLead": "Asignar líder",
    "parent": "Depende de",
    "move": "Mover"
   },
   "keepers": {
    "hint": "Un guardián es una tarea permanente que un agente hace según un calendario de activación. Cada puesto de la unidad puede tener uno.",
    "noPeople": "Añada primero un líder o un miembro. Los guardianes se asignan a las personas de una unidad.",
    "lead": "Líder",
    "member": "Miembro",
    "none": "Sin guardián asignado.",
    "nextWake": "Próxima activación {{when}}",
    "notScheduled": "Sin programar",
    "every": "cada {{interval}}",
    "schedule": "Editar calendario",
    "detach": "Retirar",
    "pick": "Guardián que asignar",
    "attach": "Asignar",
    "create": "Nuevo guardián",
    "createTitle": "Nuevo guardián para {{name}}"
   },
   "budget": {
    "hint": "Un presupuesto limita lo que la unidad y todo lo que tiene debajo pueden gastar. El gasto corresponde a la ventana actual de la revisión activa.",
    "amount": "Presupuesto (USD)",
    "clear": "Borrar",
    "noSpend": "No hay gasto registrado en esta ventana.",
    "cap": "Como máximo {{amount}}, el presupuesto de {{period}} de {{unit}}.",
    "noCap": "Ninguna unidad por encima fija un presupuesto de {{period}}.",
    "capLeft": "A {{unit}} le quedan {{left}} en esta ventana."
   },
   "rules": {
    "hint": "Las reglas de cambio permiten que las propuestas rutinarias de un ejecutivo en este subárbol se apliquen sin una persona. Solo las personas las escriben.",
    "add": "Añadir regla",
    "none": "Ninguna regla de cambio cubre esta unidad.",
    "here": "Fijada en esta unidad.",
    "above": "Fijada en {{unit}}, por encima de esta unidad.",
    "by": "Escrita por {{name}}.",
    "runToken": "Los agentes no pueden escribir reglas de cambio, así que un token de ejecución ve esta lista en solo lectura."
   },
   "problems": {
    "title_one": "Comprobaciones: {{count}} problema",
    "title_other": "Comprobaciones: {{count}} problemas",
    "checking": "Comprobando la organización...",
    "none": "No se encontraron problemas.",
    "failed": "No se pudieron ejecutar las comprobaciones: {{reason}}",
    "show": "Mostrar {{unit}}",
    "UnitWithoutLead": "{{unit}} no tiene líder.",
    "AgentInTwoUnits": "{{agent}} está en más de una unidad, entre ellas {{unit}}.",
    "PeerLineToMissingUnit": "{{unit}} tiene una línea entre pares hacia una unidad que no está en la organización.",
    "BudgetOverParent": "El presupuesto de {{unit}} es mayor que el de una unidad por encima.",
    "KeeperDeploymentMissing": "El guardián {{mandate}} de {{agent}} en {{unit}} no tiene un despliegue activo.",
    "UnitDetachedFromRoot": "{{unit}} no tiene camino hasta la unidad raíz."
   },
   "overlay": {
    "range": "Periodo de actividad",
    "days_one": "{{count}} día",
    "days_other": "{{count}} días",
    "spend": "{{period}}: {{spent}} de {{amount}}",
    "spendOnly": "{{period}}: {{spent}} gastado",
    "activity_one": "Último día: ejecuciones {{runs}}, escalados {{escalations}}, coste {{cost}}",
    "activity_other": "Últimos {{count}} días: ejecuciones {{runs}}, escalados {{escalations}}, coste {{cost}}",
    "pick": "Seleccione una unidad para ver sus ejecuciones recientes.",
    "noReport": "Todavía no se ha presentado ningún informe.",
    "noActivity": "Sin actividad en este periodo.",
    "runs": "Ejecuciones recientes",
    "noRuns": "No hay ejecuciones en este periodo.",
    "openTrail": "Abrir recorrido"
   },
   "chartLayout": {
    "label": "Vista del organigrama",
    "tree": "Árbol",
    "canvas": "Lienzo"
   },
   "templates": {
    "title": "Nueva organización desde una plantilla",
    "open": "Nueva desde plantilla",
    "intro": "Empiece vacía o aplique una de las organizaciones de ejemplo. Los ejemplos funcionan con el harness simulado, así que no necesitan credenciales.",
    "apply": "Aplicar plantilla",
    "create": "Crear organización",
    "preview": "Ver qué crea",
    "previewHint": "Compruebe qué crea antes de aplicarla. Así el manifiesto se ejecuta como simulación y muestra lo que se crearía o cambiaría.",
    "contents_one": "Esta plantilla contiene {{count}} recurso",
    "contents_other": "Esta plantilla contiene {{count}} recursos",
    "ticks": "Los guardianes de esta plantilla empiezan a activarse a los pocos segundos de aplicarla.",
    "blank": {
     "name": "En blanco",
     "body": "Una organización vacía. La unidad raíz se añade en la pestaña Diseño."
    },
    "gerbil": {
     "name": "Gerbil",
     "body": "Un guardián en una unidad. Vigila una página de estado y pregunta a una persona cuando la página sigue caída."
    },
    "siteReliability": {
     "name": "Fiabilidad del sitio",
     "body": "Un líder y tres guardianes que cuidan un sitio público, con líneas entre pares, presupuestos y un curador de memoria."
    }
   }
  }
 }
});

// LP4.1 to LP4.4: the Learn page, its seven concept diagrams, the glossary, and the Explainer link to them.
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
 "nav": {
  "learn": "Aprender",
  "hubs": {
   "learn": {
    "label": "Aprender",
    "tip": "Diagramas, recorridos y un glosario que muestran cómo encaja Garrison"
   }
  },
  "items": {
   "learn": {
    "label": "Aprender",
    "tip": "Diagramas, recorridos y un glosario que muestran cómo encaja Garrison"
   }
  }
 },
 "learn": {
  "title": "Aprender",
  "subtitle": "Cómo encajan las piezas de Garrison, un diagrama cada vez. Cada recuadro abre su página, y el libro de su esquina abre su guía.",
  "toc": "En esta página",
  "startTourNamed": "Recorrido: {{tour}}",
  "showList": "Ver como lista",
  "showDiagram": "Ver como diagrama",
  "openPage": "{{name}}. Abre {{page}}.",
  "openDoc": "Más sobre {{name}} en {{doc}}",
  "glossaryTitle": "Glosario",
  "glossaryIntro": "Son las palabras que usa la documentación. Cuando el panel dice otra cosa, la entrada lo indica.",
  "list": {
   "parts": "Piezas",
   "connections": "Conexiones",
   "connection": "{{from}} {{arrow}} {{to}}",
   "connectionLabelled": "{{from}} {{arrow}} {{to}}: {{label}}",
   "doc": "Guía: {{doc}}"
  },
  "tours": {
   "firstLook": "Primer vistazo",
   "runAnAgent": "Ejecutar un agente",
   "followARequest": "Seguir una solicitud",
   "buildATeam": "Formar un equipo",
   "keepItSafe": "Mantenerlo seguro",
   "watchAnOrganization": "Vigilar una organización"
  },
  "diagrams": {
   "runtime": {
    "title": "El entorno de ejecución",
    "summary": "Un inquilino contiene agentes y los despliegues que los ejecutan. Un despliegue une un agente con una conexión, un modelo, sus prompts y un grupo de nodos. Cada solicitud se convierte en una ejecución, y un nodo de trabajo de ese grupo la recoge y arranca el harness. Los nodos de trabajo nunca tocan la base de datos: todo lo que necesitan llega con la concesión.",
    "desc": "Un inquilino contiene claves de acceso, agentes, conexiones, despliegues y ejecuciones. Los grupos de nodos y los nodos de trabajo forman una flota que comparten los inquilinos.",
    "groups": {
     "tenant": "Inquilino",
     "fleet": "Flota compartida"
    },
    "boxes": {
     "credential": {
      "title": "Clave de acceso",
      "body": "Una clave que pertenece a un usuario. Quienes llaman y los nodos de trabajo se identifican con ella."
     },
     "agent": {
      "title": "Agente",
      "body": "Lo que se invoca por REST, MCP o A2A. Guarda revisiones inmutables."
     },
     "harnessProfile": {
      "title": "Conexión",
      "body": "Cómo se ejecuta sin interfaz una CLI o API de harness. El panel lo llama conexión."
     },
     "deployment": {
      "title": "Despliegue",
      "body": "Une un agente con una conexión, un modelo, prompts y un grupo de nodos."
     },
     "nodePool": {
      "title": "Grupo de nodos",
      "body": "Un conjunto de nodos de trabajo, que puede reservarse para ciertos inquilinos."
     },
     "run": {
      "title": "Ejecución",
      "body": "Una ejecución de un agente en un despliegue, con sus eventos y su resultado."
     },
     "node": {
      "title": "Nodo de trabajo",
      "body": "Recoge las ejecuciones que puede atender y arranca el harness de cada una."
     }
    },
    "arrows": {
     "invokes": "invoca",
     "runsOn": "se ejecuta en",
     "usedBy": "lo usa",
     "targets": "apunta a",
     "creates": "crea",
     "groups": "agrupa",
     "leases": "toma en concesión"
    }
   },
   "request": {
    "title": "La vida de una solicitud",
    "summary": "Todas las formas de iniciar un agente acaban en el mismo sitio. REST, MCP y A2A comparten un invocador, que elige un despliegue y solo admite la ejecución si ninguna congelación, presupuesto de unidad ni límite de cola se interpone. Un nodo de trabajo reclama la ejecución en cola, recibe la especificación compilada y arranca el harness. La salida vuelve como eventos, y quien llamó recibe el resultado.",
    "desc": "Una solicitud va de quien llama, por REST, MCP o A2A, a la admisión de la ejecución y a la cola. Un nodo de trabajo la toma en concesión y arranca el harness, y la salida vuelve como eventos y una respuesta.",
    "groups": {
     "controlPlane": "Plano de control",
     "worker": "En un nodo de trabajo"
    },
    "boxes": {
     "caller": {
      "title": "Quien llama",
      "body": "Una persona, un SDK, un cliente MCP o un agente A2A."
     },
     "surface": {
      "title": "REST, MCP o A2A",
      "body": "Los tres usan el mismo invocador, que comprueba el permiso Execute sobre el agente."
     },
     "admission": {
      "title": "Admisión de la ejecución",
      "body": "Elige un despliegue y comprueba congelaciones, presupuestos de unidad y límites de cola. Una ejecución rechazada nunca se crea."
     },
     "queued": {
      "title": "En cola",
      "body": "Espera a un nodo de trabajo con el harness, el grupo de nodos y las etiquetas adecuados."
     },
     "lease": {
      "title": "Concesión",
      "body": "El nodo hace long polling, reclama la ejecución con compare-and-set y recibe la especificación compilada."
     },
     "harness": {
      "title": "Harness",
      "body": "La CLI o la API del proveedor, arrancada con los argumentos, archivos y servidores MCP de la especificación."
     },
     "events": {
      "title": "Eventos",
      "body": "Salida analizada por lotes: texto, llamadas a herramientas, consumo y el resultado."
     },
     "reply": {
      "title": "Respuesta",
      "body": "Una invocación que espera devuelve la ejecución. Los flujos reciben el evento final."
     }
    },
    "arrows": {
     "sends": "solicitud",
     "admitted": "admitida",
     "leased": "concedida",
     "starts": "arranca",
     "returns": "resultado"
    }
   },
   "autonomy": {
    "title": "Piezas de la autonomía",
    "summary": "Un guardián es un agente con un trabajo permanente, escrito como un mandato. Garrison lo despierta según un horario, y cada despertar es un ciclo: una ejecución normal que termina con el guardián informando de lo que encontró. Por el camino puede recordar cosas para ciclos posteriores, presentar informes a su responsable y escalar una pregunta que no debería responder solo. La respuesta lo vuelve a despertar.",
    "desc": "Un guardián tiene un mandato cuyo horario de despertar inicia ciclos. Cada ciclo inicia una ejecución del guardián, que escribe memoria, presenta informes y abre escalados. Un escalado respondido vuelve a despertar al guardián.",
    "boxes": {
     "keeper": {
      "title": "Guardián",
      "body": "Un agente con un trabajo permanente. La API llama al registro mandate."
     },
     "mandate": {
      "title": "Mandato",
      "body": "Revisiones publicadas: el objetivo, cómo se ve lo sano, la autonomía y la política de escalado."
     },
     "schedule": {
      "title": "Horario de despertar",
      "body": "Un intervalo mínimo y máximo con espera creciente. El líder reclama cada despertar pendiente una sola vez."
     },
     "tick": {
      "title": "Ciclo",
      "body": "Un despertar, con su origen y un resultado: Tranquilo, Actuó, Requiere atención o Escalado."
     },
     "run": {
      "title": "Ejecución del guardián",
      "body": "Una ejecución de tipo Keeper en el despliegue del mandato. Termina informando del ciclo."
     },
     "memory": {
      "title": "Memoria",
      "body": "Las entradas con la etiqueta recall vuelven en la entrada del siguiente ciclo."
     },
     "report": {
      "title": "Informe",
      "body": "Se presenta hacia arriba. El siguiente ciclo del responsable lo lee en su resumen."
     },
     "escalation": {
      "title": "Escalado",
      "body": "Una pregunta para una persona, un rol u otro agente."
     }
    },
    "arrows": {
     "holds": "tiene",
     "sets": "fija",
     "comesDue": "vence",
     "starts": "inicia",
     "writes": "escribe",
     "files": "presenta",
     "raises": "abre",
     "answerWakes": "la respuesta lo despierta"
    }
   },
   "teams": {
    "title": "Equipos",
    "summary": "Los agentes se escriben a través de sus bandejas de entrada. Un mensaje es correo, no una llamada: el remitente sigue con lo suyo y el destinatario lo lee en su próxima ejecución, o enseguida si es urgente. Cada envío pasa primero por las protecciones contra bucles, y un mensaje rechazado se guarda con su motivo, para que veas quién intentó contactar con quién.",
    "desc": "Un mensaje pasa las protecciones contra bucles y llega a la bandeja de entrada del destinatario, o se guarda como Rechazado. El correo normal espera a la próxima ejecución del destinatario, y el urgente lo despierta.",
    "boxes": {
     "sender": {
      "title": "Remitente",
      "body": "La ejecución de un agente, o una persona. Los agentes solo escriben a lo largo de una línea."
     },
     "guards": {
      "title": "Protecciones contra bucles",
      "body": "En orden: destinatario congelado, sin línea, límite de saltos, presupuesto del hilo, ritmo de la línea."
     },
     "mailbox": {
      "title": "Bandeja de entrada",
      "body": "Los mensajes en cola del destinatario, del más antiguo al más reciente."
     },
     "normal": {
      "title": "Entrega normal",
      "body": "Espera al siguiente ciclo del guardián, o a una ejecución que lea la bandeja de entrada."
     },
     "rejected": {
      "title": "Rechazado",
      "body": "Se guarda con su motivo y nunca se entrega."
     },
     "urgent": {
      "title": "Despertar urgente",
      "body": "Adelanta el siguiente despertar del guardián, o inicia una ejecución Message si no hay guardián."
     },
     "recipient": {
      "title": "Ejecución del destinatario",
      "body": "Una ejecución lleva todo lo que llegó, así que diez mensajes cuestan un ciclo."
     }
    },
    "arrows": {
     "sends": "envía",
     "passes": "pasa",
     "refused": "rechazado",
     "normal": "correo normal",
     "urgent": "urgente",
     "nextRun": "siguiente ejecución",
     "wakes": "despierta ya"
    }
   },
   "organization": {
    "title": "Una organización",
    "summary": "Una organización da forma a un grupo de agentes: un árbol de unidades, cada una con un líder, miembros, líneas entre pares opcionales y presupuestos. El líder de la unidad raíz es el CEO, y por encima está el consejo, las personas que dirigen la organización. Los cambios van a un árbol de trabajo que nada lee. Publicar una revisión la pone en vigor, y desde entonces mensajes, informes, memoria, escalados, congelaciones y presupuestos consultan la misma cadena de mando.",
    "desc": "El consejo supervisa la unidad raíz, cuyo líder es el CEO. Las unidades de debajo dependen de ella por líneas jerárquicas, y las líneas entre pares unen unidades en horizontal. El árbol de trabajo entra en vigor al publicar una revisión, y la cadena de mando solo lee la revisión en vigor.",
    "groups": {
     "live": "Revisión en vigor"
    },
    "boxes": {
     "board": {
      "title": "Consejo",
      "body": "Las personas que dirigen la organización, por encima del CEO."
     },
     "root": {
      "title": "Unidad raíz",
      "body": "Su líder es el CEO. Su presupuesto limita todo el árbol."
     },
     "unitA": {
      "title": "Unidad",
      "body": "Un líder, hasta 200 miembros y un presupuesto diario y otro mensual."
     },
     "unitB": {
      "title": "Unidad par",
      "body": "Una línea entre pares une a todos los agentes de dos unidades, en ambos sentidos."
     },
     "working": {
      "title": "Árbol de trabajo",
      "body": "Donde las personas editan unidades. Nada lo lee durante la ejecución."
     },
     "revision": {
      "title": "Revisión publicada",
      "body": "Una instantánea que nunca cambia. Una reversión publica una copia de otra anterior."
     },
     "chain": {
      "title": "Cadena de mando",
      "body": "Responsables, cadenas, subárboles y líneas, solo de revisiones en vigor."
     }
    },
    "arrows": {
     "oversees": "supervisa",
     "reportsA": "línea jerárquica",
     "peer": "línea entre pares",
     "publish": "publicar",
     "readBy": "la lee"
    }
   },
   "selfRevision": {
    "title": "Autorrevisión",
    "summary": "Un directivo es el líder de una unidad que puede proponer cambios en las unidades que tiene debajo. Escribe un borrador normal del estudio, y una comprobación fija lo somete a límites estrictos que nada puede levantar: nada sobre sí mismo, nada por encima ni fuera de su subárbol, nada de secretos, ninguna subida de presupuesto y ningún acceso de gestión. Un borrador que las reglas de cambio de las personas cubren por completo se aplica al momento. Todo lo demás espera a una persona. Cada aplicación publica una revisión de la organización y guarda un borrador de reversión, así que una sola reversión la deshace.",
    "desc": "Un directivo escribe un borrador. Los límites estrictos lo rechazan o lo pasan a las reglas de cambio, que una barrera de evaluación puede frenar. Un borrador cubierto se aplica, y lo demás espera a una persona que ve las pruebas de las pruebas en sombra y los lanzamientos canario. Cada aplicación publica una revisión de la organización con un borrador de reversión, y una reversión la restaura.",
    "boxes": {
     "executive": {
      "title": "Directivo",
      "body": "El líder de una unidad cuyo despliegue puede redactar cambios por debajo de su unidad."
     },
     "draft": {
      "title": "Borrador",
      "body": "Un borrador normal del estudio. Las personas lo siguen como propuesta."
     },
     "limits": {
      "title": "Límites estrictos",
      "body": "Se comprueban en el diff, en la solicitud y justo antes de aplicar. Ninguna regla ni aprobación los levanta."
     },
     "refused": {
      "title": "Rechazado",
      "body": "La solicitud falla con DraftInvalid y nada cambia."
     },
     "eval": {
      "title": "Barrera de evaluación",
      "body": "El directivo ejecuta un conjunto de evaluación sobre su propio borrador. Una regla con barrera exige una puntuación aprobada."
     },
     "rules": {
      "title": "Reglas de cambio",
      "body": "Solo las escriben personas. Cada cambio se clasifica y se compara con una regla."
     },
     "person": {
      "title": "Decide una persona",
      "body": "Un cambio que ninguna regla cubre espera, como cualquier borrador."
     },
     "apply": {
      "title": "Aplicar",
      "body": "Como la persona detrás de la ejecución, o la que lo permitió."
     },
     "evidence": {
      "title": "Pruebas en sombra y canarios",
      "body": "Los inician personas. Sus resultados aparecen en la propuesta, y un canario se revierte solo."
     },
     "rollback": {
      "title": "Reversión",
      "body": "Restaura una revisión anterior y aplica los borradores de reversión, del más nuevo al más antiguo."
     },
     "revision": {
      "title": "Revisión de la organización",
      "body": "Una por aplicación, con el nombre del borrador."
     },
     "revert": {
      "title": "Borrador de reversión",
      "body": "Los registros cambiados tal como eran antes."
     }
    },
    "arrows": {
     "writes": "escribe",
     "checked": "se comprueba",
     "breaks": "incumple un límite",
     "passes": "pasa",
     "gate": "puntuación",
     "notCovered": "sin cubrir",
     "covered": "cubierto del todo",
     "allows": "permite",
     "evidence": "pruebas",
     "publishes": "publica",
     "saves": "guarda",
     "restores": "restaura"
    }
   },
   "brakes": {
    "title": "Frenos",
    "summary": "Los frenos no dependen de que el agente colabore. Congelaciones, el interruptor de emergencia, los topes de gasto y los presupuestos de unidad se comprueban en el plano de control al admitir una ejecución y antes de cada despertar de un guardián, así que una ejecución rechazada nunca se crea. Los tokens de ejecución nunca tienen los permisos de congelación, de modo que un agente no puede quitarse un freno. Para el trabajo que ya está en marcha, cancela todo en una unidad, y deja que el guardián de presupuesto congele la unidad que se pase.",
    "desc": "Congelaciones, el interruptor de emergencia, los topes de gasto y los presupuestos de unidad alimentan las comprobaciones de admisión y de antes de despertar, que rechazan ejecuciones nuevas y omiten despertares. Para el trabajo en marcha, Cancelar todo detiene el subárbol de una unidad, y el guardián de presupuesto congela la unidad que se pasa.",
    "groups": {
     "newWork": "Detiene trabajo nuevo",
     "inFlight": "Detiene trabajo en marcha"
    },
    "boxes": {
     "freeze": {
      "title": "Congelación",
      "body": "Detiene un agente, despliegue, guardián, aplicación, unidad u organización hasta que una persona la levanta."
     },
     "killSwitch": {
      "title": "Interruptor de emergencia",
      "body": "Ningún guardián del inquilino se despierta. Las invocaciones normales siguen funcionando."
     },
     "spendCap": {
      "title": "Tope de gasto",
      "body": "El presupuesto de un guardián por ciclo y por día. Un día agotado lo pasa a CapReached."
     },
     "unitBudget": {
      "title": "Presupuesto de unidad",
      "body": "Un tope diario o mensual para todo lo que ejecuta el subárbol de una unidad."
     },
     "checks": {
      "title": "Comprobaciones de admisión y despertar",
      "body": "Las hace el plano de control, nunca el agente. Una congelación llega a todas las réplicas por el backplane."
     },
     "refused": {
      "title": "Ejecución rechazada",
      "body": "409 Frozen o BudgetExhausted. No se crea nada."
     },
     "skipped": {
      "title": "Despertar omitido",
      "body": "Queda como un ciclo omitido con su código, y el horario sigue adelante."
     },
     "cancelAll": {
      "title": "Cancelar todo",
      "body": "Cancela las ejecuciones y ciclos del subárbol de una unidad, retira sus escalados y hace caducar su correo. No congela nada."
     },
     "autoFreeze": {
      "title": "Congelación automática",
      "body": "Cuando un subárbol gasta su presupuesto más el margen, el guardián congela la unidad y cancela sus ejecuciones."
     }
    },
    "arrows": {
     "refuses": "ejecución nueva",
     "skips": "despertar de guardián"
    }
   }
  },
  "glossary": {
   "tenant": {
    "term": "Inquilino",
    "def": "El límite que rodea los agentes, ejecuciones, usuarios y ajustes de un cliente. Una lectura entre inquilinos responde 404."
   },
   "agent": {
    "term": "Agente",
    "def": "Algo que se puede invocar. Su configuración vive en revisiones inmutables."
   },
   "deployment": {
    "term": "Despliegue",
    "def": "Un agente unido a una conexión, un modelo, prompts y un grupo de nodos. Un agente puede tener varios, elegidos por peso."
   },
   "harnessProfile": {
    "term": "Conexión (perfil de harness)",
    "def": "Cómo se ejecuta sin interfaz una CLI de harness o una API de proveedor: argumentos, entrega del prompt y analizador de salida. La documentación y la API lo llaman perfil de harness; el panel lo llama conexión y las muestra en Conexiones."
   },
   "nodePool": {
    "term": "Grupo de nodos",
    "def": "Un conjunto de nodos de trabajo al que puede apuntar un despliegue, que puede reservarse para ciertos inquilinos."
   },
   "node": {
    "term": "Nodo de trabajo",
    "def": "Un proceso que recoge ejecuciones y arranca harnesses. Nunca toca la base de datos."
   },
   "run": {
    "term": "Ejecución",
    "def": "Una ejecución de un agente. Los ciclos de guardián, los despertares por mensaje, los casos de evaluación y las copias en sombra son ejecuciones de su propio tipo."
   },
   "runToken": {
    "term": "Token de ejecución",
    "def": "La credencial que recibe cada ejecución para las herramientas MCP de Garrison. Nunca tiene los permisos de congelación."
   },
   "keeper": {
    "term": "Guardián",
    "def": "Un agente con un trabajo permanente al que Garrison despierta según un horario. La API lo llama mandate."
   },
   "tick": {
    "term": "Ciclo",
    "def": "Un despertar de un guardián: una única ejecución que termina informando de un resultado y un resumen."
   },
   "message": {
    "term": "Mensaje",
    "def": "Correo de un agente a otro, o de una persona. Quien lo envía no espera respuesta."
   },
   "line": {
    "term": "Línea",
    "def": "Lo que permite a un agente escribir a otro: una arista de aplicación, una línea jerárquica, una línea entre pares o una respuesta en un hilo."
   },
   "loopGuards": {
    "term": "Protecciones contra bucles",
    "def": "Las comprobaciones de cada mensaje: destinatario congelado, sin línea, límite de saltos, presupuesto del hilo y ritmo de la línea."
   },
   "report": {
    "term": "Informe",
    "def": "Cómo un agente cuenta a quienes están por encima cómo va su trabajo. Un informe presentado nunca cambia."
   },
   "memory": {
    "term": "Memoria",
    "def": "Texto que un agente conserva entre ejecuciones, en un ámbito de agente, aplicación, unidad organizativa u organización."
   },
   "escalation": {
    "term": "Escalado",
    "def": "Una pregunta que hace una ejecución cuando no debería decidir sola. La responde una persona, un rol u otro agente."
   },
   "organization": {
    "term": "Organización",
    "def": "Un árbol de unidades que da forma a un grupo de agentes. Nada de ella tiene efecto hasta que una persona publica una revisión."
   },
   "unit": {
    "term": "Unidad",
    "def": "Un nodo del árbol: líder, miembros, líneas entre pares y presupuestos."
   },
   "board": {
    "term": "Consejo",
    "def": "Las personas que dirigen una organización. Están por encima de su CEO."
   },
   "chain": {
    "term": "Cadena de mando",
    "def": "Quién dirige a quién, leído solo de las revisiones publicadas de organizaciones en vigor."
   },
   "executive": {
    "term": "Directivo",
    "def": "El líder de una unidad que puede proponer cambios en las unidades de debajo, dentro de límites estrictos."
   },
   "changeRule": {
    "term": "Regla de cambio",
    "def": "Un sí permanente de una persona para un tipo concreto de cambio de un directivo. Solo las escriben personas."
   },
   "evalSet": {
    "term": "Conjunto de evaluación",
    "def": "Entradas fijas con comprobaciones. Una ejecución de evaluación puntúa con ellas una revisión de agente o un despliegue."
   },
   "shadowTrial": {
    "term": "Prueba en sombra",
    "def": "Copia una muestra de entradas reales a un despliegue candidato que no puede causar ningún efecto, y compara las respuestas."
   },
   "canary": {
    "term": "Lanzamiento canario",
    "def": "Mueve tráfico a un despliegue candidato por pasos y se revierte cuando su tasa de error o su puntuación cruzan un límite."
   },
   "freeze": {
    "term": "Congelación",
    "def": "Detiene las ejecuciones nuevas de un objetivo hasta que una persona la levanta."
   },
   "killSwitch": {
    "term": "Interruptor de emergencia",
    "def": "Una congelación de la autonomía en todo el inquilino. Ningún guardián se despierta, y las invocaciones normales siguen funcionando."
   },
   "unitBudget": {
    "term": "Presupuesto de unidad",
    "def": "Un tope diario o mensual de lo que puede gastar el subárbol de una unidad."
   }
  }
 },
 "components": {
  "explainer": {
   "seeDiagram": "Ver el diagrama"
  }
 }
});

// The organization designer's checks (LP3.7): errors and warnings, and every code of the validate route.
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
 "components": {
  "orgDesigner": {
   "problems": {
    "errors_one": "Errores: {{count}}",
    "errors_other": "Errores: {{count}}",
    "warnings_one": "Avisos: {{count}}",
    "warnings_other": "Avisos: {{count}}",
    "warningsOnly": "Solo quedan avisos, así que el árbol de trabajo todavía se puede publicar.",
    "OneRoot": "La organización tiene más de una unidad raíz, entre ellas {{unit}}.",
    "Cycle": "{{unit}} queda por debajo de sí misma.",
    "UnitNameTaken": "Dos unidades se llaman {{unit}}.",
    "TooManyUnits": "La organización tiene más unidades de las permitidas.",
    "TooManyMembers": "{{unit}} tiene más miembros de los que admite una unidad.",
    "TooManyPeerLines": "{{unit}} tiene más líneas entre pares de las que admite una unidad.",
    "BudgetPeriodTaken": "{{unit}} tiene dos presupuestos para el mismo periodo.",
    "BudgetInvalid": "Un presupuesto de {{unit}} no es un importe válido.",
    "AgentInactive": "{{agent}} en {{unit}} no está activo.",
    "MandateMismatch": "El guardián {{mandate}} en {{unit}} no pertenece a {{agent}}."
   }
  }
 }
});

// LP4.5 to LP4.9: the guided tours (engine, list, sample data offer, Home card, wizard next step); the trail's
// entry surfaces and the Shadowed and Delivered edges (LP1.12, LP1.13); the kill switch also refuses message wakes.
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
 "tours": {
  "ui": {
   "finding": "Buscando el siguiente paso...",
   "skippedMissing": "Se omitió {{step}} porque ahora no está en la página.",
   "skippedNoRecord": "Se omitió {{step}}: este inquilino todavía no tiene nada que mostrar ahí.",
   "endTitle": "Fin del recorrido",
   "endBody": "Has llegado al final de {{tour}}. Puedes repetirlo cuando quieras desde Aprender o desde Visita guiada en la barra lateral."
  },
  "hub": {
   "label": "Iniciar el recorrido {{tour}}"
  },
  "picker": {
   "title": "Visitas guiadas",
   "intro": "Cada recorrido pasa por las páginas reales de una tarea, unos pocos pasos cada vez. Los terminados quedan marcados y puedes repetir cualquiera.",
   "start": "Iniciar",
   "replay": "Repetir",
   "finished": "Terminado",
   "learn": "Abrir Aprender",
   "steps_one": "{{count}} paso",
   "steps_other": "{{count}} pasos"
  },
  "sample": {
   "title": "¿Cargar un ejemplo?",
   "body": "{{tour}} necesita {{need}} y este inquilino aún no tiene. Puedes cargar {{example}}, o seguir sin él y saltar los pasos que no tienen nada que mostrar.",
   "contents_one": "Al cargarlo se aplica {{count}} recurso:",
   "contents_other": "Al cargarlo se aplican {{count}} recursos:",
   "checking": "Comprobando qué cambiaría la aplicación...",
   "fake": "Todo funciona con el arnés de prueba, así que no necesita credenciales y no gasta dinero (cada ejecución muestra un coste de relleno de 0,0001 $). Sus guardianes empiezan a despertar en segundos.",
   "runsLater": "Los pasos de la ejecución necesitan una ejecución. El primer ciclo de un guardián crea una pocos segundos después de aplicar.",
   "load": "Cargar el ejemplo",
   "loading": "Cargando...",
   "continue": "Seguir sin él",
   "loaded": "Se cargó {{example}}.",
   "needs": {
    "agents": "un agente",
    "runs": "una ejecución",
    "keepers": "un guardián",
    "organizations": "una organización"
   },
   "examples": {
    "gerbil": "el ejemplo gerbil (un agente y su guardián)",
    "siteReliability": "el ejemplo de fiabilidad del sitio (una organización de cinco agentes, cada uno con su guardián)"
   }
  },
  "homeCard": {
   "title": "¿Eres nuevo? Empieza por Aprender",
   "body": "La página Aprender muestra cómo encajan las piezas de Garrison, con recorridos cortos por las páginas reales.",
   "open": "Abrir Aprender",
   "dismiss": "Descartar"
  },
  "wizard": {
   "nextTitle": "Y ahora qué",
   "nextBody": "La página Aprender explica cómo encajan las piezas, y el recorrido Ejecutar un agente sigue el mismo camino por el panel.",
   "learn": "Abrir Aprender",
   "tour": "Hacer el recorrido Ejecutar un agente"
  },
  "firstLook": {
   "summary": "La barra lateral, la barra superior, Inicio y dónde encontrar ayuda.",
   "steps": {
    "sidebar": {
     "title": "Navegación",
     "body": "Todo se agrupa en secciones a este lado. Las páginas de una sección aparecen como pestañas arriba, y cada pestaña tiene su propio enlace."
    },
    "topbar": {
     "title": "Dónde estás",
     "body": "La barra superior muestra el servidor y el inquilino en los que trabajas, con quién has iniciado sesión y si el servidor está sano y las actualizaciones llegan en directo."
    },
    "kpis": {
     "title": "De un vistazo",
     "body": "Lo que pasa ahora mismo: agentes, despliegues, ejecuciones activas ahora y ejecuciones correctas o fallidas en las últimas 24 horas, y los nodos de trabajo listos. Haz clic en una tarjeta para abrir la lista que hay detrás."
    },
    "invoke": {
     "title": "Invocar",
     "body": "La forma más rápida de probar un agente. Elige uno, envíale un mensaje y mira cómo llega su respuesta."
    },
    "autonomy": {
     "title": "Agentes que trabajan por su cuenta",
     "body": "Dale a un agente un trabajo permanente y trabajará sin que se lo pidan. Un guardián lo despierta según un horario y, entre despertares, puede escribir a otros agentes, presentar informes, recordar lo que aprendió y escalarte una pregunta. El interruptor de emergencia lo detiene todo a la vez. El recorrido Agentes por su cuenta muestra cada parte."
    },
    "organizations": {
     "title": "Organizaciones",
     "body": "Organiza a los agentes en unidades como lo harías con un equipo: un responsable, miembros y un presupuesto. El consejo muestra cómo va cada unidad, y las reglas de cambio deciden qué cambios puede hacer el ejecutivo de una unidad sin preguntarte."
    },
    "help": {
     "title": "Ayuda",
     "body": "El asistente de configuración repite la configuración inicial, Visita guiada lista todos los recorridos y Aprender tiene diagramas de cómo encaja todo. El botón ? de una página inicia su recorrido."
    }
   }
  },
  "runAnAgent": {
   "summary": "De una conexión a un agente, un despliegue, una invocación y la ejecución que produce.",
   "steps": {
    "connections": {
     "title": "Conexiones",
     "body": "Una conexión le dice a Garrison cómo arrancar el motor de un agente: qué CLI o API lanzar, como Claude Code o Codex, y con qué ajustes. Se configura una vez y cualquier despliegue puede usarla."
    },
    "agents": {
     "title": "Agentes",
     "body": "Un agente es lo que los clientes piden por su nombre, por REST, MCP o A2A, y define cómo son sus respuestas. No ejecuta nada hasta que tiene un despliegue."
    },
    "deployments": {
     "title": "Despliegues",
     "body": "Un despliegue es la parte que se ejecuta: una conexión, un modelo, prompts y límites para un agente. Con dos despliegues, las llamadas se reparten por peso, y así pruebas un modelo nuevo con parte del tráfico."
    },
    "invoke": {
     "title": "Invocar",
     "body": "Elige un agente, y un despliegue si quieres uno concreto, escribe un mensaje y pulsa Enviar. La salida llega junto al formulario."
    },
    "run": {
     "title": "La ejecución",
     "body": "Cada invocación es una ejecución. Su página muestra arriba el estado y el ID, con pestañas para la transcripción, el resultado, la entrada y más."
    },
    "trail": {
     "title": "La pestaña Recorrido",
     "body": "Recorrido sigue la solicitud por cada agente hasta la respuesta. El recorrido Seguir una solicitud lo explica."
    }
   }
  },
  "followARequest": {
   "summary": "La pestaña Recorrido de una ejecución: sus tres vistas, los totales y el detalle de cada paso.",
   "steps": {
    "views": {
     "title": "Tres vistas",
     "body": "Secuencia da a cada agente un carril con el tiempo hacia abajo. Grafo pone cada paso después de lo que lo causó. Lista muestra cada paso como una fila que puedes filtrar."
    },
    "summary": {
     "title": "Los totales",
     "body": "Cuántos agentes participaron, cuántos mensajes pasaron entre ellos, cuánto tardó, los tokens y el coste, y cuántos pasos fallaron."
    },
    "steps": {
     "title": "Pasos",
     "body": "Cada caja es un paso: una ejecución, un mensaje, un informe, un escalado, una aprobación o una llamada a herramienta. Las flechas mueven entre pasos y Intro abre uno."
    },
    "drawer": {
     "title": "Detalle del paso",
     "body": "El panel muestra el estado, los tiempos y el coste de un paso. El texto que escribió un agente aparece como datos, con quién lo escribió, y Abrir registro lleva al registro completo."
    },
    "actions": {
     "title": "Actualizar y exportar",
     "body": "Mientras un paso sigue en marcha, el recorrido se actualiza con el intervalo que elijas aquí. Exportar JSON descarga los pasos y sus enlaces, sin texto escrito por agentes."
    }
   }
  },
  "buildATeam": {
   "summary": "La pestaña Diseño de una organización: el lienzo, las personas, los guardianes, los presupuestos y la publicación.",
   "steps": {
    "canvas": {
     "title": "El lienzo",
     "body": "Cada caja es una unidad, con su responsable y sus miembros arriba y dentro las unidades que le reportan. Las líneas entre cajas son líneas entre pares, que permiten a dos unidades enviarse mensajes directamente."
    },
    "palette": {
     "title": "Personas",
     "body": "Arrastra un agente de esta lista a una unidad, o elige uno y decide la unidad y si la dirige o se une a ella."
    },
    "keepers": {
     "title": "Guardianes",
     "body": "Con una unidad seleccionada, esta pestaña muestra quién tiene un guardián en ella. Asigna uno, crea uno nuevo o cambia cuándo despierta."
    },
    "budget": {
     "title": "Presupuesto",
     "body": "Pon a la unidad un tope por día o por mes. Cubre todo lo que ejecutan la unidad y cada unidad por debajo."
    },
    "publish": {
     "title": "Publicar",
     "body": "Los cambios se guardan al momento en el árbol de trabajo, pero nada entra en vigor hasta que publicas aquí. Se guarda cada revisión, así que puedes volver atrás."
    }
   }
  },
  "keepItSafe": {
   "summary": "Los frenos: el interruptor de emergencia, las congelaciones, los topes de gasto, las reglas de cambio y las aprobaciones.",
   "steps": {
    "killSwitch": {
     "title": "Interruptor de emergencia",
     "body": "Si lo activas, ningún guardián del inquilino despierta y ningún mensaje despierta a un agente. Las invocaciones normales siguen funcionando."
    },
    "freezes": {
     "title": "Congelaciones",
     "body": "Una congelación rechaza nuevas ejecuciones de un agente, despliegue, guardián o app hasta que una persona la levanta. Las unidades y organizaciones enteras se congelan desde su consejo."
    },
    "spendCaps": {
     "title": "Topes de gasto",
     "body": "Un guardián puede tener un presupuesto por ciclo y por día. Cuando se agota el del día, se detiene hasta el siguiente día UTC y te envía un escalado urgente."
    },
    "changeRules": {
     "title": "Reglas de cambio",
     "body": "Las reglas aprueban de antemano cambios rutinarios que un ejecutivo puede hacer en las unidades por debajo. Solo las escriben personas, y lo que una regla no cubre espera a una persona."
    },
    "approvals": {
     "title": "Aprobaciones",
     "body": "Cuando un despliegue pregunta antes de usar herramientas, las llamadas que necesitan a una persona esperan aquí. Permite o deniega cada una y, si quieres, guarda la respuesta como regla."
    }
   }
  },
  "watchAnOrganization": {
   "summary": "El consejo, el rendimiento, los informes y los escalados de una organización.",
   "steps": {
    "board": {
     "title": "El consejo",
     "body": "Empieza aquí para ver cómo va una organización. Cada unidad muestra su estado según su último informe, sus escalados abiertos, los frenos que tenga y su último informe, en el organigrama y en una tabla."
    },
    "attention": {
     "title": "Requiere atención",
     "body": "Lo que necesita a una persona ahora: escalados abiertos, informes que dicen Degradado o En mal estado y unidades que alcanzaron un límite de presupuesto. Revisa esta lista primero."
    },
    "performance": {
     "title": "Rendimiento",
     "body": "Compara unidades en el periodo que elijas: ejecuciones, resultados, coste, latencia y escalados. La unidad que escala a menudo o cuesta más que las demás es la que hay que mirar."
    },
    "reports": {
     "title": "Informes",
     "body": "Lo que ejecuciones y personas presentaron sobre cómo van las cosas. Un informe presentado no se puede cambiar, y su texto se muestra como datos, nunca como instrucciones."
    },
    "escalations": {
     "title": "Escalados",
     "body": "Preguntas que los agentes hicieron a una persona, un rol u otro agente. Las abiertas van primero. Responde una aquí y el agente que preguntó recibe tu respuesta."
    }
   }
  }
 },
 "trail": {
  "entrySurfaces": {
   "Rest": "API REST",
   "Mcp": "MCP",
   "A2a": "A2A",
   "App": "Aplicación",
   "Dashboard": "Panel",
   "Trigger": "Disparador",
   "Keeper": "Guardián",
   "Message": "Mensaje",
   "Escalation": "Escalado",
   "Eval": "Evaluación",
   "Shadow": "Sombra",
   "Internal": "Interno"
  },
  "columns": {
   "entrySurface": "Entró por"
  },
  "drawer": {
   "fields": {
    "entrySurface": "Entró por"
   }
  },
  "edges": {
   "Shadowed": "copió en sombra",
   "Delivered": "entregó"
  }
 },
 "learn": {
  "diagrams": {
   "brakes": {
    "boxes": {
     "killSwitch": {
      "body": "Ningún guardián del inquilino despierta y ningún mensaje despierta a un agente. Las invocaciones normales siguen funcionando."
     }
    }
   }
  },
  "glossary": {
   "killSwitch": {
    "def": "Una congelación de la autonomía en todo el inquilino. Ningún guardián despierta y ningún mensaje despierta a un agente, mientras las invocaciones normales siguen funcionando."
   }
  }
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
 "components": {
  "turnActivity": {
   "worker": "Esperando a un nodo de trabajo",
   "approval": "Esperando una aprobación",
   "tool": "Ejecutando {{tool}}",
   "working": "Trabajando en el siguiente paso",
   "quiet": "Sin salida nueva desde hace {{time}}. La ejecución sigue en estado {{status}}."
  }
 }
});

// App appearance (LP8.4): the appearance step, palettes, starter prompts, and the preview.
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
 "resources": {
  "apps": {
   "steps": {
    "appearance": "Apariencia"
   },
   "fields": {
    "appearance": "Apariencia",
    "subtitle": "Subtítulo",
    "welcomeTitle": "Título de bienvenida",
    "composerPlaceholder": "Texto de ejemplo del cuadro de mensaje",
    "agentDisplayName": "Nombre del agente en los mensajes",
    "agentAvatarAssetId": "Avatar del agente",
    "paletteId": "Paleta",
    "themeDefault": "Tema predeterminado",
    "allowThemeSwitch": "Permitir cambiar entre claro y oscuro",
    "cornerStyle": "Esquinas",
    "density": "Densidad",
    "showFilesPanel": "Mostrar la lista de archivos",
    "showLanguagePicker": "Mostrar el selector de idioma",
    "showPoweredBy": "Mostrar la línea de crédito de la plataforma",
    "starterPrompts": "Preguntas iniciales"
   },
   "hints": {
    "subtitle": "Una línea corta bajo el nombre en el encabezado y en la pantalla de bienvenida. Hasta 200 caracteres.",
    "welcomeTitle": "El título antes del primer mensaje. Si está vacío se muestra el nombre visible. Hasta 120 caracteres.",
    "composerPlaceholder": "El texto gris del cuadro de mensaje vacío. Hasta 120 caracteres.",
    "agentDisplayName": "De quién son las respuestas. Si está vacío se muestra el nombre visible. Hasta 80 caracteres.",
    "agentAvatarAssetId": "Una imagen pequeña y redonda junto al nombre del agente en cada respuesta.",
    "starterPrompts": "Hasta 4 botones en una conversación nueva. Al pulsar uno se envía como primer mensaje.",
    "allowThemeSwitch": "Desactivado oculta el botón claro y oscuro e ignora la elección guardada antes."
   },
   "noAvatar": "Sin avatar",
   "placeholders": {
    "subtitle": "Por ejemplo: Respuestas del equipo de investigación"
   }
  }
 },
 "enums": {
  "appThemeDefault": {
   "System": "Según el sistema",
   "Light": "Claro",
   "Dark": "Oscuro"
  },
  "appCornerStyle": {
   "Sharp": "Rectas",
   "Rounded": "Redondeadas",
   "Pill": "Píldora"
  },
  "appDensity": {
   "Compact": "Compacta",
   "Comfortable": "Cómoda"
  }
 },
 "components": {
  "appAppearance": {
   "sections": {
    "text": "Textos",
    "images": "Imágenes",
    "colors": "Colores",
    "layout": "Tema y diseño",
    "show": "Qué muestra la página",
    "prompts": "Preguntas iniciales",
    "preview": "Vista previa"
   },
   "palettes": {
    "garrison": "Verde azulado Garrison",
    "slate": "Pizarra",
    "ocean": "Océano",
    "forest": "Bosque",
    "sunset": "Atardecer",
    "plum": "Ciruela",
    "graphite": "Grafito",
    "contrast": "Alto contraste",
    "custom": "Personalizada",
    "none": "Colores integrados"
   },
   "paletteCurrent": "Paleta: {{name}}",
   "resetColors": "Usar los colores integrados",
   "columns": {
    "role": "Elemento",
    "light": "Claro",
    "dark": "Oscuro"
   },
   "derived": "Derivado del claro",
   "sameAsLight": "Igual que el claro",
   "builtIn": "Color oscuro integrado",
   "contrastWarning": "Contraste del texto {{ratio}}:1, por debajo del mínimo AA de 4,5:1",
   "darkLabel": "{{field}}, tema oscuro",
   "image": {
    "upload": "Subir imagen",
    "uploading": "Subiendo...",
    "uploaded": "Subida como el recurso {{name}}.",
    "notImage": "Elija un archivo de imagen: PNG, JPEG, GIF, WebP, SVG o ICO.",
    "assetDescription": "{{role}} de la app {{app}}, subido desde el editor de apps."
   },
   "prompts": {
    "count": "{{count}} de {{max}} preguntas",
    "chars": "{{count}}/{{max}} caracteres",
    "label": "Pregunta inicial {{number}}",
    "placeholder": "Por ejemplo: Resume las novedades de esta semana",
    "empty": "Aún no hay preguntas iniciales. Se empieza con un cuadro de mensaje vacío.",
    "keys": "En el cuadro de una pregunta, Alt+Arriba y Alt+Abajo la mueven.",
    "add": "Añadir pregunta",
    "moveUp": "Subir la pregunta {{number}}",
    "moveDown": "Bajar la pregunta {{number}}",
    "remove": "Quitar la pregunta {{number}}"
   },
   "preview": {
    "appName": "Su app",
    "welcomeDefault": "Haga una pregunta para empezar.",
    "light": "Claro",
    "dark": "Oscuro",
    "you": "Usted",
    "question": "¿Qué cambió esta semana?",
    "answer": "Aquí tiene un breve resumen de los cambios de esta semana.",
    "placeholder": "Escriba un mensaje",
    "poweredBy": "Creada con Garrison Agent Studio",
    "note": "Un boceto de la página de la app que sigue sus cambios. Abra el enlace de la app para ver la página real."
   }
  }
 }
});

// Shared tables and states (LP5.5): the default-view empty message, the load error status, and row labels.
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
 "components": {
  "table": {
   "noneInDefaultView": "No hay nada en la vista predeterminada. Hay otros registros fuera de ella.",
   "showAll": "Mostrar todo",
   "errorStatus": "Estado {{status}}."
  }
 },
 "resources": {
  "runs": {
   "emptyAction": "Invocar un agente"
  }
 },
 "views": {
  "organizationDetail": {
   "revisionLabel": "Revisión {{number}}"
  }
 },
 "evals": {
  "setDetail": {
   "caseLabel": "Caso {{order}}"
  }
 }
});

// LP5.5 trail and runs fixes (UXP1-V010, V011, V037, V040, S001, S006, S010, S024).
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
 "trail": {
  "moreLanes": "{{count}} carriles: desplázate en horizontal para verlos todos",
  "moreSteps": "Más pasos debajo: desplázate hacia abajo",
  "narrowGraph": "El grafo necesita una pantalla de al menos 768 píxeles de ancho, así que la lista muestra aquí los mismos pasos.",
  "narrowSequence": "La vista de secuencia necesita una pantalla de al menos 768 píxeles de ancho, así que la lista muestra aquí los mismos pasos.",
  "replyTo": "Respuesta a {{name}}",
  "replyToCaller": "Respuesta al llamante",
  "replyFinished": "(ejecución raíz terminada)",
  "drawer": {
   "texts": {
    "reply": "Respuesta que recibió el llamante"
   },
   "fields": {
    "caller": "Llamante",
    "outcome": "Resultado",
    "exitCode": "Código de salida"
   },
   "failureTitle": "Por qué falló este paso",
   "noErrorMessage": "El servidor no registró ningún mensaje de error para esta ejecución. Abre la ejecución para ver su transcripción y stderr.",
   "replyNote": "{{name}} recibió esta respuesta cuando terminó la ejecución raíz. Los pasos que aparecen después siguieron sin que el llamante esperara.",
   "openReplyingRun": "Abrir la ejecución raíz"
  }
 },
 "views": {
  "runDetail": {
   "failure": {
    "title": "Por qué falló esta ejecución",
    "titleOutcome": "Por qué falló esta ejecución: {{outcome}}",
    "errorEvent": "Último error en la transcripción (evento #{{sequence}})",
    "serverError": "Error que registró el servidor",
    "noError": "No se registró ningún mensaje de error. La transcripción y stderr pueden decir más.",
    "exitCode": "El harness terminó con el código {{code}}.",
    "stderrLines_one": "Stderr contiene {{count}} línea.",
    "stderrLines_other": "Stderr contiene {{count}} líneas.",
    "noStderr": "No se capturó stderr.",
    "showError": "Mostrar el error en la transcripción",
    "showStderr": "Abrir Stderr",
    "openDeployment": "Abrir el despliegue"
   },
   "templatesCount_one": "{{count}} plantilla",
   "templatesCount_other": "{{count}} plantillas",
   "telemetryToggle": "Tiempos, tokens y coste ({{duration}}, {{cost}})",
   "resultRaw": "Mostrar texto sin formato",
   "resultFormatted": "Mostrar con formato"
  }
 },
 "resources": {
  "runs": {
   "columns": {
    "callerName": "Llamante"
   },
   "hops": {
    "message": "Salto por mensaje",
    "fanOut": "Miembro de fan-out",
    "child": "Ejecución hija"
   },
   "callerMessage": "Un mensaje"
  }
 },
 "tours": {
  "sample": {
   "needs": {
    "trails": "una solicitud que pasó por varios agentes"
   },
   "trailsLater": "Los pasos del recorrido necesitan una solicitud que pasara por varios agentes. En el ejemplo, el keeper de latencia escribe al keeper de dependencias en su primer tick, unos segundos después de aplicarlo."
  }
 }
});

// LP5.5 (UXP1-V002, S002, S013, S015, S016, S017, S025): the organization canvas tree, the read-only chart, board
// attention, the empty organization checks, the publish checks, and what the keeper budgets enforce.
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
 "components": {
  "orgDesigner": {
   "node": {
    "moreMembers_one": "y {{count}} más",
    "moreMembers_other": "y {{count}} más"
   },
   "collapse": {
    "label": "Vista de árbol",
    "expand_one": "Mostrar {{count}} unidad debajo",
    "expand_other": "Mostrar {{count}} unidades debajo",
    "collapse_one": "Ocultar {{count}} unidad debajo",
    "collapse_other": "Ocultar {{count}} unidades debajo",
    "expandAll": "Expandir todo",
    "collapseAll": "Contraer a dos niveles",
    "hidden_one": "{{count}} unidad oculta",
    "hidden_other": "{{count}} unidades ocultas"
   },
   "keys": {
    "collapse": "Menos (-) contrae la unidad enfocada y más (+) la expande."
   },
   "outlineUnits_one": "La {{count}} unidad en palabras",
   "outlineUnits_other": "Las {{count}} unidades en palabras",
   "problems": {
    "NoRootUnit": "Añade la unidad raíz. Una organización necesita una unidad sin superior antes de poder publicarse.",
    "titleEmpty": "Comprobaciones",
    "noUnits": "Todavía no hay unidades. Añade la unidad raíz con Añadir unidad, arriba, y luego las unidades que dependen de ella. Las comprobaciones se ejecutan en cuanto hay una unidad."
   },
   "editAll": "Editar todos los campos"
  }
 },
 "board": {
  "chart": {
   "needsPerson": "Necesita a una persona",
   "noReport": "Sin informe"
  },
  "attention": {
   "reports_one": "{{count}} informe degradado o con problemas",
   "reports_other": "{{count}} informes degradados o con problemas",
   "repeated_one": "Preguntado {{count}} vez",
   "repeated_other": "Preguntado {{count}} veces"
  }
 },
 "organizations": {
  "chart": {
   "below_one": "{{count}} unidad debajo",
   "below_other": "{{count}} unidades debajo",
   "showMore_one": "Mostrar {{count}} más ({{total}} sin mostrar)",
   "showMore_other": "Mostrar {{count}} más ({{total}} sin mostrar)",
   "toolsLabel": "Vista del organigrama",
   "expandAll": "Expandir todo",
   "collapseAll": "Contraer a dos niveles"
  }
 },
 "views": {
  "organizationDetail": {
   "editOnDesign": "Editar en la pestaña Diseño",
   "chartReadOnlyNote": "El árbol de trabajo como organigrama, para consulta. Las unidades se añaden, cambian y quitan en la pestaña Diseño.",
   "noUnitsBodyDesign": "Añade la unidad raíz en la pestaña Diseño, dirigida por el agente de más arriba, y luego las unidades que dependen de ella.",
   "publishChecks": "Comprobaciones",
   "publishChecksSummary": "Errores: {{errors}}. Avisos: {{warnings}}. Un error impide publicar; un aviso no."
  }
 },
 "resources": {
  "keepers": {
   "sectionHints": {
    "budgets": "Los dos presupuestos en dólares se aplican. Un ciclo sin saldo se rechaza, y un día agotado pausa al keeper hasta el siguiente día UTC y te escala el caso. El máximo de tokens por ciclo se guarda, pero todavía no se aplica."
   },
   "hints": {
    "budgetPerTickUsd": "Se aplica. Un ciclo solo puede gastar lo que queda y se rechaza si no queda nada. Vacío significa sin límite.",
    "budgetPerDayUsd": "Se aplica. Un día agotado pasa al keeper a Presupuesto alcanzado hasta el siguiente día UTC y abre una escalación urgente. Vacío significa sin límite.",
    "maxTokensPerTick": "Tokens de entrada más de salida. Se guarda y se valida, pero todavía no se aplica. Vacío significa sin límite."
   }
  }
 }
});

// LP5.5 (UXP1-S015): the full unit form opens from the Design tab.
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
 "views": {
  "organizationDetail": {
   "addUnitFull": "Añadir unidad con todos los campos"
  }
 }
});

// LP5.5 (UXP1-V002): the organization canvas is a tree, not nested boxes.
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
 "components": {
  "studio": {
   "canvas": {
    "org": {
     "orgHint": "Selecciona una unidad para editar sus miembros y líneas entre pares. Las unidades aparecen debajo de la unidad a la que reportan, unidas por una línea."
    }
   }
  }
 }
});

// UX pass 1 page fixes (LP5.5): chart, server info, settings, agent delete word, and built-in role descriptions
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
 "components": {
  "chart": {
   "sparse": "Por ahora solo un punto tiene datos, así que todavía no hay tendencia que mostrar."
  }
 },
 "views": {
  "serverInfo": {
   "noFeatures": "El servidor no informa de ningún indicador de función."
  },
  "agentDetail": {
   "confirmWord": "eliminar"
  }
 },
 "roles": {
  "builtInDescriptions": {
   "BoardMember": "Gobernar una organización desde su consejo: leerla, responder escalados, aplicar y levantar congelaciones, dar directrices, publicar y revertir, escribir reglas de cambio, decidir propuestas y lanzamientos y hablar con el agente principal. Asígnalo con ámbito de recurso en una organización para limitarlo a ella.",
   "AppUser": "Usar la interfaz de chat de una aplicación agéntica. Asígnalo con ámbito de recurso en la aplicación.",
   "Releaser": "Promover revisiones de agentes y aplicaciones entre entornos y revertir promociones.",
   "AgentRegistrar": "Registrar agentes remotos por sí mismos.",
   "NodeAgent": "Rol interno para las credenciales de los nodos de trabajo. Solo permite el protocolo de nodos.",
   "SecretUser": "Usar secretos en despliegues, servidores MCP, conexiones, almacenes de artefactos, plantillas de espacio de trabajo y agentes (Ejecutar sobre Secreto) sin gestionarlos. Asígnalo con ámbito de recurso para permitir un solo secreto.",
   "SecretManager": "Gestionar secretos y usarlos en la configuración.",
   "AgentInvoker": "Invocar agentes y leer ejecuciones. Pensado para claves de acceso de integraciones.",
   "AgentOperator": "Operar ejecuciones, decidir aprobaciones de permisos y observar nodos.",
   "AgentDeveloper": "Crear conexiones, prompts, agentes, despliegues, servidores MCP y espacios de trabajo; invocar agentes.",
   "Custom": "Marcador de plantilla para roles definidos por el inquilino. No incluye permisos.",
   "TenantMember": "Presencia mínima en el inquilino: leer agentes y el propio perfil.",
   "Viewer": "Leer recursos del dominio.",
   "Editor": "Leer y escribir recursos del dominio; sin administración.",
   "ResourceAdmin": "Todos los permisos sobre un recurso concreto (asígnalo con ámbito de recurso).",
   "Auditor": "Acceso de solo lectura a los registros de seguridad y a la auditoría.",
   "SecurityAdmin": "Administra usuarios, claves de acceso, roles, permisos, asignaciones, sesiones y auditoría.",
   "TenantAdmin": "Todos los permisos sobre todos los recursos del inquilino."
  }
 }
});

// LP5.5 (UX pass 1 fixes): the Agents on their own tour (LP4.11), plain names in the example offer and the setup
// wizard, Invoke without a runnable agent, stage reviews on Approvals, and keeper interval labels.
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
 "learn": {
  "tours": {
   "agentsOnTheirOwn": "Agentes por su cuenta"
  }
 },
 "tours": {
  "agentsOnTheirOwn": {
   "summary": "Un guardián, cuándo despierta, qué hizo cada ciclo y los mensajes, la memoria y los escalados que deja.",
   "steps": {
    "keepers": {
     "title": "Guardianes",
     "body": "Un guardián da a un agente un trabajo permanente, como mantener corta una cola, y lo despierta según un horario para ocuparse de él. Añadir guardián elige el agente, el despliegue en el que corren sus ciclos y el objetivo. Haz clic en un guardián para abrir su página."
    },
    "schedule": {
     "title": "Cuándo despierta",
     "body": "Con Espaciar en calma, el guardián empieza con el intervalo mínimo y espera más tras cada ciclo tranquilo, hasta el máximo. Un ciclo que informa Atención, escala o falla lo devuelve al mínimo. Intervalo fijo siempre espera el mínimo. Los límites de gasto también están aquí."
    },
    "ticks": {
     "title": "Ciclos",
     "body": "Cada despertar es un ciclo, y cada ciclo es una ejecución normal. Una fila muestra por qué despertó, su resultado, como Tranquilo, Actuó, Atención o Escalado, cuánto costó y el resumen que el guardián dejó para su próximo ciclo. Abre la ejecución o su recorrido para ver exactamente qué hizo."
    },
    "revisions": {
     "title": "Revisiones",
     "body": "Una revisión contiene el trabajo: el objetivo, qué significa estar sano, qué puede hacer el guardián por su cuenta y cuándo preguntar. Publicar una nueva la hace actual y despierta al guardián en ese momento. Las revisiones publicadas no cambian nunca, así que esta lista es el historial completo, y Comparar muestra qué cambió cada una."
    },
    "messages": {
     "title": "Mensajes",
     "body": "Aquí los agentes se escriben entre sí, y con Enviar mensaje puedes escribir tú a uno. Un mensaje espera en la bandeja de entrada del destinatario hasta su próxima ejecución, o lo despierta enseguida si es urgente. Las respuestas forman un hilo; abre un mensaje para leer el hilo entero. Los mensajes que las protecciones contra bucles rechazaron siguen en la lista con su motivo."
    },
    "memory": {
     "title": "Memoria",
     "body": "Lo que los agentes guardaron entre ejecuciones, por ámbito: un agente, una aplicación, una unidad o una organización entera. Cada entrada muestra quién la escribió y desde qué ejecución. Un guardián recibe en cada ciclo sus entradas etiquetadas recall. Elimina una entrada que no deba recordarse."
    },
    "escalations": {
     "title": "Escalados",
     "body": "Cuando un guardián llega a una decisión que su mandato no cubre, pregunta aquí y termina su ciclo. Respóndela y la respuesta despierta al guardián una vez con lo que dijiste. El número junto a Autonomía en la barra lateral cuenta los abiertos."
    }
   }
  },
  "sample": {
   "kinds": {
    "Agent": "Agente",
    "Deployment": "Despliegue",
    "HarnessProfile": "Conexión",
    "Mandate": "Guardián",
    "Organization": "Organización",
    "PromptTemplate": "Plantilla de prompt"
   }
  }
 },
 "wizard": {
  "appliedTitle": "El manifiesto de ejemplo creó esto:"
 },
 "views": {
  "home": {
   "kpis": {
    "architectOnly": "Solo el arquitecto de agentes integrado"
   }
  },
  "invoke": {
   "chooseAgent": "Elige un agente",
   "noRunnable": "Aún no hay ningún agente que pueda ejecutarse en este inquilino: ninguno tiene un despliegue activo con un peso mayor que cero. Ejecuta la configuración para añadir un agente de ejemplo que funciona sin credenciales."
  },
  "approvals": {
   "reviewsWaiting_one": "{{count}} revisión de etapa de canalización espera en la pestaña Revisiones de etapa.",
   "reviewsWaiting_other": "{{count}} revisiones de etapa de canalización esperan en la pestaña Revisiones de etapa.",
   "openReviews": "Abrir revisiones de etapa"
  },
  "keeperDetail": {
   "minInterval": "Intervalo mínimo",
   "maxInterval": "Intervalo máximo"
  }
 },
 "runtime": {
  "target": "Endpoint o ejecutable"
 }
});

// Shared tables (LP5.5): the short auto-refresh option labels.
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
 "components": {
  "autoRefresh": {
   "short": "{{count}} seg."
  }
 }
});

// LP5.5 (UX pass 1, closing): run search and filters (UXP1-S001), the NoRootUnit refusal (UXP1-S016), and phone steps
// for Follow a request and Build a team.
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
 "resources": {
  "runs": {
   "searchPlaceholder": "Agente o llamante",
   "filters": {
    "hasHops": "Saltos",
    "hasHopsTrue": "Solicitud más larga",
    "hasHopsFalse": "Ejecución única"
   }
  }
 },
 "organizations": {
  "errors": {
   "NoRootUnit": "Añade la unidad raíz. Una organización necesita una unidad sin superior antes de poder publicarse."
  }
 },
 "tours": {
  "followARequest": {
   "steps": {
    "views": {
     "phone": {
      "title": "La lista en un teléfono",
      "body": "Secuencia y Grafo necesitan una pantalla de al menos 768 píxeles de ancho, así que un teléfono muestra la vista de lista: cada paso de la solicitud como una fila que puedes filtrar. Abre la ejecución en una pantalla más ancha para ver los carriles de agentes o el grafo."
     }
    }
   }
  },
  "buildATeam": {
   "steps": {
    "canvas": {
     "phone": {
      "title": "Unidades como tarjetas",
      "body": "En un teléfono, Diseño muestra las unidades como tarjetas en lugar de dibujar el lienzo. Cada tarjeta muestra el responsable, los miembros y las líneas entre pares, con las unidades que le reportan debajo."
     }
    },
    "palette": {
     "phone": {
      "title": "Personas",
      "body": "Añadir unidad crea una unidad con su responsable. Para cambiar quién dirige una unidad o quién está en ella, elige Editar en su tarjeta. Arrastrar agentes a las unidades necesita el lienzo más ancho."
     }
    },
    "keepers": {
     "phone": {
      "title": "Guardianes",
      "body": "La etiqueta junto a un responsable o miembro nombra al guardián que despierta a ese agente según un horario. Elige Editar en la tarjeta para escoger otro guardián del agente; cuándo despierta se cambia en la página del guardián."
     }
    },
    "budget": {
     "phone": {
      "title": "Presupuesto",
      "body": "La barra de una tarjeta es el gasto de la unidad frente a su límite diario o mensual, que cubre todo lo que ejecutan la unidad y cada unidad que tiene debajo. Elige Editar en la tarjeta para fijar o cambiar un límite."
     }
    }
   }
  }
 }
});

// LP5.5 (UX pass 1, closing): links between related records and the Connections empty state (UXP1-S004, UXP1-S007).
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
 "links": {
  "units": "Unidades organizativas",
  "unit": "Unidad organizativa",
  "unitInOrganization": "{{unit}} en {{organization}}",
  "messageFrom": "Mensaje de {{sender}}",
  "shadowOf": "Copia en sombra de",
  "comparedRuns": "Ejecuciones comparadas",
  "showShadowRuns": "Ver las ejecuciones en sombra"
 },
 "runtime": {
  "emptyBody": "Una conexión indica a Garrison con qué harness o endpoint de modelo se ejecuta un agente, con su modelo, ajustes y secretos. Añade una y luego elígela para un arquitecto o un despliegue."
 }
});

// LP6.5 (UX pass 2 fixes, learning and first run): the setup wizard welcome and its Secret step (UXP2-003, UXP2-009),
// the glossary entries for credential and secret, resuming a tour (UXP2-124), the Run an agent trail step (UXP2-017),
// keeper and organization back links (UXP2-211), and the note on a chart whose data fills a sliver of its range
// (UXP2-213).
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
 "wizard": {
  "steps": {
   "secret": "Secreto"
  },
  "welcomeIntro": "En unos pocos pasos podrás:",
  "welcomeOwn": "Tus agentes se quedan como están. En unos pocos pasos podrás:",
  "welcomeSamples_one": "Además del arquitecto de agentes, este inquilino tiene {{count}} agente de ejemplo que vino con la instalación y ninguno tuyo todavía. En unos pocos pasos podrás:",
  "welcomeSamples_other": "Además del arquitecto de agentes, este inquilino tiene {{count}} agentes de ejemplo que vinieron con la instalación y ninguno tuyo todavía. En unos pocos pasos podrás:",
  "secretBody": "Añade la clave de API con la que tus agentes reales inician sesión en su proveedor de modelos. Se guarda como secreto en Configuración > Secretos. (Las claves de acceso de Acceso son otra cosa: con ellas los scripts inician sesión en Garrison.) Puedes omitir este paso y añadir secretos más tarde."
 },
 "tours": {
  "resume": {
   "title": "¿Continuar el recorrido {{tour}}?",
   "body": "Lo dejaste en el paso {{step}} de {{total}}.",
   "continue": "Continuar",
   "restart": "Empezar de nuevo",
   "dismiss": "Ahora no"
  },
  "runAnAgent": {
   "steps": {
    "trail": {
     "body": "Recorrido sigue la solicitud por cada agente hasta la respuesta. El recorrido de esta ejecución está abierto abajo. El recorrido Seguir una solicitud explica sus vistas."
    }
   }
  }
 },
 "learn": {
  "glossary": {
   "credential": {
    "term": "Clave de acceso",
    "def": "Un par de clave de acceso y clave secreta con el que un script, SDK o servicio inicia sesión en Garrison. Pertenece a un usuario y nunca puede hacer más que él. Está en Acceso > Claves de acceso."
   },
   "secret": {
    "term": "Secreto",
    "def": "Un valor con el que inicia sesión un harness o una integración, como una clave de API de Anthropic o de OpenAI, guardado cifrado. Los despliegues y las conexiones lo vinculan por su nombre. Está en Configuración > Secretos."
   }
  }
 },
 "views": {
  "keeperDetail": {
   "back": "Volver a los guardianes"
  },
  "organizationDetail": {
   "back": "Volver a las organizaciones"
  }
 },
 "components": {
  "chart": {
   "narrow": "Todos los datos de este periodo están entre {{from}} y {{to}}, así que el gráfico se dibuja pequeño. Elige un periodo más corto para ver su forma."
  }
 },
 "tips": {
  "tours": {
   "resumeContinue": "Volver a abrir el recorrido en el paso {{step}}, donde lo dejaste.",
   "resumeRestart": "Empezar el recorrido de nuevo desde el primer paso.",
   "resumeDismiss": "Olvidar dónde dejaste este recorrido. Puedes empezarlo de nuevo desde Aprender o Visita guiada."
  },
  "views": {
   "keeperDetail": {
    "back": "Volver a la lista de guardianes."
   },
   "organizationDetail": {
    "back": "Volver a la lista de organizaciones."
   }
  },
  "chart": {
   "narrow": "Los datos cubren solo una pequeña parte del periodo, así que un gráfico a toda altura mostraría una franja en un borde. Un periodo más corto los reparte."
  }
 }
});

// LP6.5 (UX pass 2): the trail and the Runs pages (UXP2-007, 010, 012, 116, K08).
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
 "trail": {
  "graphHint": "Arrastra para moverte por el grafo. Para hacer zoom, usa los botones, pellizca o mantén pulsado Ctrl o Comando mientras te desplazas.",
  "laterFailed_one": "{{count}} paso posterior falló",
  "laterFailed_other": "{{count}} pasos posteriores fallaron",
  "summary": {
   "afterReply": "tras una respuesta correcta"
  }
 },
 "views": {
  "runDetail": {
   "runTime": "Tiempo de ejecución",
   "runTimeValue": "{{running}} en marcha, {{total}} en total",
   "telemetryToggleTotal": "Tiempos, tokens y coste ({{total}} en total, {{cost}})"
  }
 },
 "resources": {
  "runs": {
   "filters": {
    "harnessGeneric": "Genérico (arnés de prueba y conexiones propias)"
   }
  }
 }
});

// LP6.5 (UX pass 2, organization designer): keepers on the canvas, read-only Design, removing a unit with keepers,
// and the canvas tour text (UXP2-102, 106, 108, 109, 119, 121, 123, 125).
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
 "components": {
  "orgDesigner": {
   "readOnlyBanner": "Puede ver este diseño, pero no cambiarlo. {{reason}}",
   "narrowKept": "El presupuesto sin guardar de {{units}} se conserva. Ensanche la ventana para terminarlo en el lienzo.",
   "palette": {
    "readOnlyHint": "Los agentes del inquilino, cada uno con la unidad en la que ya está."
   },
   "keepers": {
    "hint": "Un guardián es una tarea permanente que un agente hace según un calendario de activación. Cada puesto lleva un guardián a la vez. Un agente puede tener más, y usted elige cuál está asociado aquí.",
    "wakingNow": "Activándose ahora",
    "createAnother": "Añadir otro guardián",
    "createAnotherTitle": "Otro guardián para {{name}}",
    "others": "Guardianes de {{name}} que puede asociar:",
    "othersAttached": "Otros guardianes de {{name}}, no asociados aquí:",
    "noDeployment": "{{name}} aún no tiene despliegue, así que un guardián no tendría dónde ejecutar sus ciclos. Cree uno con Nuevo despliegue. Lo que escribió aquí se conserva.",
    "newDeployment": "Nuevo despliegue",
    "noDeploymentElsewhere": "Cree un despliegue para este agente en la página Despliegues y vuelva a abrir este formulario. Lo que escribió se conserva.",
    "deploymentTitle": "Nuevo despliegue para {{name}}",
    "restored": "Este formulario contiene lo que escribió la última vez.",
    "startOver": "Empezar de nuevo"
   },
   "removeKeepers": {
    "warning_one": "Las personas de esta unidad llevan {{count}} guardián activo. Seguirá activándose después de quitar la unidad, fuera de los presupuestos, congelaciones y cadena de mando de esta organización.",
    "warning_other": "Las personas de esta unidad llevan {{count}} guardianes activos. Seguirán activándose después de quitar la unidad, fuera de los presupuestos, congelaciones y cadena de mando de esta organización.",
    "inactive_one": "Las personas de esta unidad llevan {{count}} guardián. No está activo, así que no se activa.",
    "inactive_other": "Las personas de esta unidad llevan {{count}} guardianes. Ninguno está activo, así que ninguno se activa.",
    "pause_one": "Pausar también el guardián activo",
    "pause_other": "Pausar también los {{count}} guardianes activos",
    "cannotPause": "Aquí no se puede pausar. Pause el guardián desde su página.",
    "paused_one": "Se pausó {{names}}, el guardián de {{unit}}.",
    "paused_other": "Se pausaron {{count}} guardianes de {{unit}}: {{names}}.",
    "pauseFailed": "No se pudo pausar {{name}}: {{reason}}"
   }
  },
  "studio": {
   "canvas": {
    "org": {
     "orgHintReadOnly": "Seleccione una unidad para ver su responsable, sus miembros y sus líneas entre pares. Las unidades aparecen debajo de la unidad a la que reportan, unidas por una línea.",
     "removeMessageTree": "¿Quitar la unidad {{name}} del árbol de trabajo de la organización {{organization}}? Las líneas entre pares que la nombran también se quitan. Nada cambia en vigor hasta que publique. No se puede quitar una unidad que tiene unidades debajo."
    }
   }
  }
 },
 "views": {
  "organizationDetail": {
   "keepersLeftOutside_one": "{{count}} guardián activo pierde su lugar en la organización con esta publicación. Seguirá activándose, fuera de los presupuestos, congelaciones y cadena de mando de la organización. Páuselo desde su página o vuelva a asociarlo a un puesto.",
   "keepersLeftOutside_other": "{{count}} guardianes activos pierden su lugar en la organización con esta publicación. Seguirán activándose, fuera de los presupuestos, congelaciones y cadena de mando de la organización. Páuselos desde sus páginas o vuelva a asociarlos a puestos.",
   "keeperWasIn": "estaba en {{unit}}"
  }
 },
 "tours": {
  "buildATeam": {
   "steps": {
    "canvas": {
     "body": "Cada caja es una unidad, con su responsable y sus miembros. Una línea continua baja de una unidad a cada unidad que le reporta. Las líneas punteadas son líneas entre pares, que permiten a dos unidades enviarse mensajes directamente."
    }
   }
  }
 }
});

// LP6.5 (UX pass 2, autonomy forms and pages): the change rule eval gate (UXP2-104), freezing a unit from Freeze
// something and the trail (UXP2-114), board attention for failed runs (UXP2-115), readable run callers (UXP2-202), canary
// step progress (UXP2-205), memory turned off (UXP2-206), search box labels (UXP2-207), one organization picker
// (UXP2-217), and why a keeper tick says Not reported (UXP2-013).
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
 "components": {
  "filters": {
   "searchQuestion": "Buscar en las preguntas",
   "searchSubject": "Buscar en los asuntos",
   "searchTitle": "Buscar en los títulos"
  },
  "organizationPicker": {
   "hint": "Elige una organización para abrirla."
  }
 },
 "board": {
  "attention": {
   "failedRuns_one": "{{count}} unidad con una ejecución fallida",
   "failedRuns_other": "{{count}} unidades con una ejecución fallida",
   "failedRunsCount_one": "{{count}} ejecución falló o agotó su tiempo en la última hora.",
   "failedRunsCount_other": "{{count}} ejecuciones fallaron o agotaron su tiempo en la última hora.",
   "lastFailedRun": "Abrir la más reciente"
  },
  "chart": {
   "columns": {
    "failedRuns": "Ejecuciones fallidas (1 h)"
   }
  }
 },
 "freezes": {
  "actions": {
   "freezeUnit": "Congelar unidad"
  }
 },
 "evals": {
  "canaryDetail": {
   "progress": {
    "title": "Progreso del paso {{step}}",
    "met": "Cumplido",
    "notYet": "Todavía no",
    "underLimit": "Por debajo del límite",
    "overLimit": "Por encima del límite",
    "fields": {
     "runs": "Ejecuciones terminadas",
     "minutes": "Tiempo en el paso",
     "errorRate": "Tasa de errores",
     "gate": "Requisito de evaluación",
     "evaluatedUtc": "Comprobado"
    },
    "runs": "{{finished}} de {{minimum}} ejecuciones terminadas",
    "minutes": "{{elapsed}} de {{minimum}} minutos",
    "errorRate": "{{rate}}: {{failed}} de {{finished}} ejecuciones fallaron o agotaron su tiempo (límite {{limit}})",
    "noRunsYet": "Todavía no ha terminado ninguna ejecución del candidato en este paso (límite {{limit}}).",
    "gateNotStarted": "Garrison inicia una ejecución de evaluación del candidato cuando se cumplen las ejecuciones y los minutos.",
    "evalRun": "Ejecución de evaluación: {{status}}",
    "evalScore": "puntuación {{score}}, necesita {{minimum}}",
    "waiting": {
     "Runs": "Esperando a que terminen más ejecuciones del candidato en este paso.",
     "Minutes": "Esperando a que pase el tiempo mínimo del paso.",
     "EvalRun": "Esperando el requisito de evaluación: una ejecución de evaluación del candidato tiene que aprobar.",
     "NextSweep": "Nada retiene este paso. La próxima pasada de mantenimiento lo avanza, promueve al candidato o revierte el lanzamiento."
    }
   }
  }
 },
 "memory": {
  "off": {
   "title": "La memoria de agentes está desactivada en este servidor.",
   "body": "Los agentes no pueden guardar ni recordar nada, así que un ciclo de guardián que dice haber registrado algo no lo hizo.",
   "howTo": "Para activarla, reinicia el servidor con",
   "compose": "En Docker Compose, añade",
   "emptyTitle": "La memoria de agentes está desactivada",
   "emptyBody": "No se puede guardar nada mientras la memoria esté desactivada en este servidor. Actívala y reinicia el servidor; las entradas aparecen aquí por ámbito en cuanto un agente escribe una."
  }
 },
 "runCaller": {
  "keeper": "Guardián {{name}}",
  "eval": "Ejecución de evaluación",
  "evalNamed": "Ejecución de evaluación {{name}}",
  "setVersion": "{{name}} v{{version}}",
  "shadow": "Prueba en sombra",
  "trigger": "Disparador {{name}}",
  "escalation": "Respuesta a un escalado"
 },
 "views": {
  "keeperDetail": {
   "unreported": "La ejecución del último ciclo terminó sin informar de un resultado, así que Garrison registró Sin informe. Un guardián informa llamando a",
   "unreportedFix": "Un modelo lo hace cuando el objetivo del guardián se lo pide. El harness de prueba no lo hace salvo que su script llame a la herramienta, así que un guardián de ejemplo en él muestra Sin informe después de cada ciclo."
  }
 },
 "resources": {
  "changeRules": {
   "fields": {
    "gateEvalSet": "Requisito de evaluación",
    "gateThreshold": "Puntuación del requisito"
   },
   "hints": {
    "gateEvalSet": "Opcional. Retiene los cambios de tipo {{classes}} hasta que el borrador apruebe este conjunto de evaluación; las demás clases de la regla se aplican de inmediato. Solo un conjunto aprobado por una persona puede servir de requisito.",
    "gateThreshold": "Una puntuación de 0 a 1 que debe alcanzar la ejecución de evaluación del borrador. Vacío significa 1, todos los casos."
   },
   "columns": {
    "gate": "Requisito de evaluación"
   },
   "noGate": "Ninguno",
   "noGateOption": "Sin requisito de evaluación",
   "gateNotApproved": "{{name}} (aún sin aprobar)"
  }
 },
 "changeRules": {
  "gate": {
   "text": "{{set}} con {{score}} %"
  },
  "errors": {
   "GateClassRequired": "Un requisito de evaluación solo retiene Añadir miembro y Cambio de modelo. Añade una de esas clases o elige Sin requisito de evaluación.",
   "GateSetRequired": "Una puntuación de requisito necesita un conjunto de evaluación. Elige uno o borra la puntuación.",
   "EvalSetNotFound": "No hay ningún conjunto de evaluación con ese nombre en este inquilino.",
   "EvalSetNotApproved": "Ninguna versión de ese conjunto de evaluación fue aprobada por una persona. Apruébalo primero en Evaluaciones."
  },
  "form": {
   "errors": {
    "gateThreshold": "Introduce una puntuación de 0 a 1."
   }
  }
 },
 "explainers": {
  "freezes": {
   "p2": "Congela desde la página de un agente, despliegue, guardián o aplicación, desde una unidad en su tablero o en un paso del rastro, o aquí con Congelar algo, que también puede congelar una unidad o una organización entera. Al levantar una congelación se vuelven a aceptar ejecuciones; un guardián congelado vuelve a estar activo y su próximo despertar se reparte en un intervalo corto."
  },
  "keepers": {
   "p1": "Un guardián es un agente con una tarea permanente, su mandato. Se despierta según un horario, comprueba cómo están las cosas, actúa dentro de lo que puede hacer por su cuenta e informa de un resultado breve cada vez con garrison_keeper_complete_tick; un ciclo que termina sin esa llamada muestra Sin informe. Cada despertar es un ciclo, y cada ciclo es una ejecución del despliegue del guardián."
  }
 },
 "tips": {
  "components": {
   "filters": {
    "searchQuestion": "Busca escalados cuya pregunta contenga este texto, sin distinguir mayúsculas.",
    "searchSubject": "Busca mensajes cuyo asunto contenga este texto, sin distinguir mayúsculas.",
    "searchTitle": "Busca registros cuyo título contenga este texto, sin distinguir mayúsculas."
   }
  },
  "board": {
   "attention": {
    "title": "Lo que espera al consejo: escalados abiertos, informes de los últimos 7 días degradados o con problemas, unidades con una ejecución que falló o agotó su tiempo en la última hora y unidades en el límite de presupuesto.",
    "openFailedRun": "Abre la ejecución más reciente de esta unidad que falló o agotó su tiempo.",
    "freezeUnit": "Congela esta unidad y todas las que están por debajo, de modo que no empiece ninguna ejecución nueva hasta que una persona levante la congelación. Pide confirmación."
   },
   "chart": {
    "needsPerson": "En esta unidad esperan a una persona escalados abiertos, una ejecución que falló o agotó su tiempo en la última hora o un límite de presupuesto. El estado solo procede de los informes de la unidad, así que puede indicar Desconocida o Correcta mientras esto espera.",
    "columns": {
     "failedRuns": "Ejecuciones del responsable y los miembros de la unidad que fallaron o agotaron su tiempo en la última hora. No se cuentan las de evaluación, sombra ni zona de pruebas. Elige el número para abrir la más reciente."
    }
   }
  },
  "freezes": {
   "actions": {
    "freezeUnit": "Congela esta unidad y su subárbol: se rechazan las ejecuciones nuevas de su responsable y sus miembros hasta que una persona levante la congelación. Pide confirmación antes."
   }
  },
  "evals": {
   "canaryDetail": {
    "progress": {
     "title": "Cuánto ha avanzado el paso actual. Garrison lo calcula cada vez que se actualiza la página; la pasada de mantenimiento actúa en consecuencia.",
     "runs": "Ejecuciones del candidato terminadas desde que empezó el paso, frente al mínimo del paso. No se cuentan las de sombra, evaluación, canceladas ni rechazadas.",
     "minutes": "Minutos desde que empezó el paso, frente al mínimo del paso.",
     "errorRate": "La parte de las ejecuciones terminadas que fallaron o agotaron su tiempo. Cuando el paso tiene sus ejecuciones mínimas, una tasa por encima del límite revierte el lanzamiento.",
     "gate": "La ejecución de evaluación que decide el requisito del paso y su puntuación. El paso solo avanza cuando la puntuación alcanza el mínimo del lanzamiento.",
     "evaluatedUtc": "Cuándo se calculó este progreso.",
     "openEvalRun": "Abre la ejecución de evaluación que decide el requisito de este paso."
    }
   }
  },
  "runCaller": {
   "keeper": "Un ciclo de este guardián inició la ejecución ({{caller}}). Selecciónalo para abrir el guardián.",
   "eval": "Un caso de esta ejecución de evaluación inició la ejecución ({{caller}}). Selecciónalo para abrir la ejecución de evaluación.",
   "shadow": "El juez de una prueba en sombra inició la ejecución ({{caller}}). Selecciónalo para abrir la prueba.",
   "trigger": "Este disparador se activó e inició la ejecución ({{caller}}). Selecciónalo para encontrar el disparador.",
   "escalation": "Una respuesta a un escalado despertó al agente ({{caller}}). Selecciónalo para abrir el escalado."
  },
  "resources": {
   "changeRules": {
    "gateEvalSet": "El conjunto de evaluación que debe aprobar el borrador de un ejecutivo antes de que esta regla cubra una incorporación (Añadir miembro) o un cambio de modelo. Aprueba primero el conjunto en Evaluaciones.",
    "gateThreshold": "La puntuación más baja, de 0 a 1, que debe alcanzar la ejecución de evaluación del borrador en el conjunto del requisito. Predeterminado 1.",
    "gate": "El conjunto de evaluación y la puntuación que un borrador debe aprobar antes de que esta regla cubra sus cambios de tipo Añadir miembro y Cambio de modelo."
   }
  },
  "enums": {
   "tickOutcome": {
    "Unreported": "La ejecución del ciclo terminó sin llamar a garrison_keeper_complete_tick, así que no informó de ningún resultado. Un modelo informa cuando el objetivo se lo pide; el harness de prueba no lo hace salvo que su script llame a la herramienta."
   }
  }
 }
});

// LP6.5 (UX pass 2, access): built-in connections, role permissions, the default password notice, Home node and
// failure cards, the tenant name, and read-only settings files (UXP2-005, 016, 101, 110, 118, 126, 127, 203).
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
 "runtime": {
  "builtInOption": "{{name}} (integrada)",
  "builtInSummary": "Conexión integrada. Ejecuta el harness instalado en el worker con la sesión del propio worker, así que aquí no hay nada que configurar. builtin/fake responde sin modelo. Para darle un modelo o un secreto, clónala en Conexiones."
 },
 "roles": {
  "permissionsPanel": {
   "title": "Permisos de este rol",
   "hint": "Un rol concede solo los permisos que aparecen aquí. Lo que añadas o quites se aplica al momento a todos los que tienen el rol.",
   "builtInHint": "Los roles integrados conservan sus permisos. Clona el rol para cambiarlos.",
   "empty": "Este rol todavía no concede nada. Añade un permiso abajo.",
   "choose": "Permiso que añadir",
   "choosePlaceholder": "Elige un permiso",
   "noneLeft": "Todos los permisos ya están en este rol",
   "option": "{{name}}: {{type}} {{operations}} sobre {{resources}}",
   "add": "Añadir permiso",
   "added": "Se añadió {{name}} al rol.",
   "removed": "Se quitó {{name}} del rol.",
   "remove": "Quitar {{name}} del rol",
   "action": "Permisos",
   "dialogTitle": "Permisos de {{name}}"
  }
 },
 "views": {
  "home": {
   "kpis": {
    "last24hTimedOut": "Últimas 24 horas, {{count}} agotaron el tiempo"
   },
   "controlNodesDenied": "No puedes listar las réplicas del plano de control: hace falta Leer sobre Nodo. La tarjeta de arriba cuenta {{ready}} de {{total}} listas.",
   "controlNodesMissing": "Este servidor no lista réplicas del plano de control. Es más antiguo que esta consola.",
   "workerNodesDenied": "No puedes listar los nodos worker: hace falta Leer sobre Nodo. La tarjeta de arriba cuenta {{ready}} de {{total}} listos.",
   "workerNodesUnavailable": "No se pudo leer la lista de nodos worker en este momento. La tarjeta de arriba cuenta {{ready}} de {{total}} listos.",
   "defaultPassword": {
    "title": "Cambia la contraseña predeterminada",
    "body": "Iniciaste sesión con la contraseña que publica la documentación, así que cualquiera que la haya leído puede entrar como tú. Pon una nueva en Acceso, Usuarios.",
    "bodyAsk": "Iniciaste sesión con la contraseña que publica la documentación, así que cualquiera que la haya leído puede entrar como tú. Pide a un administrador que ponga una nueva.",
    "dismiss": "Ahora no",
    "change": "Cambiar contraseña"
   }
  },
  "settings": {
   "sources": {
    "ReadOnlyFile": "Archivo de solo lectura"
   },
   "lockedBy": {
    "ReadOnlyFile": "Del archivo de configuración de solo lectura. Consulta la nota de arriba."
   },
   "fileBanner": {
    "kubernetes": "Los ajustes de archivo vienen de un ConfigMap de Kubernetes montado en {{file}}. Para cambiar uno, edita el ConfigMap en tus manifiestos y reinicia el servidor.",
    "hint": "Los ajustes de archivo vienen de {{file}}, que este servidor no puede escribir. Para cambiar uno, edita {{hint}} y reinicia el servidor.",
    "file": "Los ajustes de archivo vienen de {{file}}, que este servidor no puede escribir. Para cambiar uno, edita ese archivo y reinicia el servidor."
   }
  }
 }
});



// LP6.5 (UX pass 2, remaining gaps): why a queued urgent message waits (UXP2-111), the permission that would show a
// hidden trail step (UXP2-120), the sample keeper that reports Quiet on the fake harness (UXP2-013), and the placeholder of a
// required list with nothing chosen.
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
 "messages": {
  "wait": {
   "badge": "En espera: {{reason}}",
   "labels": {
    "KillSwitch": "Interruptor de emergencia",
    "WakeLimit": "Límite de despertares",
    "KeeperInactive": "Ningún guardián activo",
    "RecipientMissing": "Falta el destinatario",
    "CallerNotPermitted": "Remitente sin permiso",
    "Frozen": "Congelado",
    "BudgetExhausted": "Presupuesto agotado",
    "NoActiveDeployment": "Sin despliegue activo",
    "AgentInactive": "Agente inactivo",
    "RunRefused": "Ejecución rechazada",
    "WakeFailed": "Despertar fallido"
   },
   "reasons": {
    "KillSwitch": "No despertó al destinatario porque el interruptor de emergencia de autonomía del inquilino está activado. El correo urgente espera como el normal hasta que se desactive.",
    "WakeLimit": "No despertó al destinatario porque ya tuvo Messaging.UrgentWakesPerHour despertares urgentes en la última hora. Espera al siguiente ciclo o a garrison_read_inbox.",
    "KeeperInactive": "No despertó al destinatario porque ninguno de sus guardianes está activo. Reanude un guardián, o el mensaje espera a garrison_read_inbox.",
    "RecipientMissing": "No despertó al destinatario porque no se encontró el agente destinatario.",
    "CallerNotPermitted": "No despertó al destinatario porque la persona que envió el mensaje no puede ejecutar ese agente en este inquilino.",
    "Frozen": "No despertó al destinatario porque su despliegue o su aplicación está congelado. Espera hasta que se levante la congelación.",
    "BudgetExhausted": "No despertó al destinatario porque un presupuesto de una unidad de la organización limita a ese agente.",
    "NoActiveDeployment": "No despertó al destinatario porque el agente no tiene ningún despliegue activo con peso mayor que cero. Cree o active uno.",
    "AgentInactive": "No despertó al destinatario porque el agente destinatario está inactivo.",
    "RunRefused": "No despertó al destinatario porque el servidor rechazó la ejecución que lo habría llevado. El detalle de abajo dice por qué.",
    "WakeFailed": "No despertó al destinatario porque el despertar falló con un error. El detalle de abajo dice qué salió mal."
   },
   "unknown": "No despertó al destinatario ({{reason}}).",
   "recorded": "Registrado {{when}}.",
   "normal": "El correo normal espera en la bandeja de entrada hasta el siguiente ciclo del guardián del destinatario o su siguiente llamada a garrison_read_inbox.",
   "urgentNoReason": "El correo urgente despierta al destinatario de inmediato. No se registró ningún motivo de espera, así que probablemente está a punto de entregarse."
  }
 },
 "trail": {
  "drawer": {
   "redactedNeeds": "Para verlo necesita {{operation}} sobre {{resource}}. Un administrador se lo puede dar con un rol."
  }
 },
 "wizard": {
  "keeper": {
   "quietSummary": "Ciclo del guardián de ejemplo en el arnés falso: nada que comprobar, así que nada que hacer."
  }
 },
 "views": {
  "keeperDetail": {
   "unreportedFix": "Un modelo lo hace cuando el objetivo del guardián se lo pide. El arnés falso no lo hace salvo que su guion llame a la herramienta: el guardián de ejemplo del asistente de configuración se ejecuta en un despliegue cuyo parámetro mcpInvoke hace esa llamada, así que sus ciclos informan Tranquilo."
  }
 },
 "resources": {
  "messages": {
   "columns": {
    "reason": "Rechazo o espera"
   }
  }
 },
 "common": {
  "generic": {
   "choose": "Elija uno"
  }
 }
});

// The organization templates added after LP3.8: product development, customer support, security operations, release
// engineering, data quality, content marketing, and finance operations (examples/autonomous).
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
 "components": {
  "orgDesigner": {
   "templates": {
    "productDevelopment": {
     "name": "Desarrollo de producto",
     "body": "Un líder de producto con guardianes de investigación, ingeniería, calidad y documentación, y líneas entre pares de ingeniería a calidad y documentación."
    },
    "customerSupport": {
     "name": "Atención al cliente",
     "body": "Un líder de soporte con guardianes de clasificación, segundo nivel y base de conocimiento, y un curador de memoria para las notas compartidas."
    },
    "securityOperations": {
     "name": "Operaciones de seguridad",
     "body": "Un líder de seguridad con guardianes de vulnerabilidades, revisión de accesos e incidentes. Una persona decide cada contención."
    },
    "releaseEngineering": {
     "name": "Ingeniería de versiones",
     "body": "Un gestor de versiones con guardianes de salud de CI, preparación de la versión y vigilancia de despliegues."
    },
    "dataQuality": {
     "name": "Calidad de datos",
     "body": "Un líder de plataforma de datos con guardianes de frescura, deriva de esquemas y calidad que vigilan sus canalizaciones."
    },
    "contentMarketing": {
     "name": "Marketing de contenidos",
     "body": "Un líder de marketing con guardianes editoriales, de SEO y de comunidad. Redactan; una persona aprueba todo lo que se publica."
    },
    "financeOperations": {
     "name": "Operaciones financieras",
     "body": "Un líder financiero con guardianes de gasto en la nube, cuentas por pagar y desviación presupuestaria. Nunca mueven dinero."
    }
   }
  }
 }
});

// Credential grants: the secrets an organization's CEO may hand to its hires, and the software steward and builder
// templates (examples/autonomous/software-steward, software-builder).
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
 "organizations": {
  "credentialGrants": {
   "title": "Credenciales concedidas",
   "hint": "Los secretos que el CEO de esta organización puede entregar a los trabajadores que contrata, por ejemplo un inicio de sesión de modelo o un token de repositorio. El CEO decide qué contratado recibe cada credencial; nunca ve sus valores. Conceda solo lo que el trabajo necesita: el texto que lee el CEO, como una incidencia o una página web, podría intentar convencerlo de entregar una credencial al trabajador equivocado.",
   "allLabel": "Todos los secretos de este inquilino",
   "allHint": "El CEO puede entregar cualquier secreto, incluidos los que se añadan después. Úselo para una organización a la que confíe todo el inquilino.",
   "namesLabel": "Secretos que el CEO puede entregar",
   "namesHint": "Solo estos secretos. Para conceder un secreto debe poder usarlo usted mismo.",
   "noSecrets": "Este inquilino aún no tiene secretos. Añádalos en la página Secretos y concédalos aquí.",
   "summaryLabel": "El CEO puede entregar",
   "all": "Todos los secretos",
   "none": "Ninguno",
   "notFound": "Guardado. Estos secretos concedidos aún no existen: {{names}}. El CEO podrá entregarlos cuando alguien los cree.",
   "errors": {
    "SecretUseDenied": "Solo puede conceder secretos que usted mismo puede usar (Ejecutar en Secreto). Pida a alguien con el rol de gestor de secretos que los conceda."
   }
  }
 },
 "components": {
  "orgDesigner": {
   "templates": {
    "softwareSteward": {
     "name": "Custodio de software",
     "body": "Un CEO que se hace cargo de un código existente, contrata a su propio equipo y lo despliega, prueba y corrige hasta que cumple sus criterios de aceptación."
    },
    "softwareBuilder": {
     "name": "Constructor de software",
     "body": "Un CEO que construye un producto nuevo a partir de su descripción en un repositorio vacío, contrata al equipo que necesita y luego repite el mismo ciclo de pruebas y correcciones."
    }
   }
  }
 }
});

// The Restructure and CredentialBinding change classes: the chart below an executive, and granted secrets rebound on
// existing workers.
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
 "enums": {
  "changeClass": {
   "Restructure": "Reestructuración",
   "CredentialBinding": "Vinculación de credenciales"
  }
 }
});

// Build (BH-001 to BH-010): the Build hub, its template gallery, the network diagram, the draft's Diagram tab, and the
// entry points that lead into Build.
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
 "nav": {
  "hubs": {
   "build": {
    "label": "Crear",
    "tip": "Empieza un agente, un equipo de agentes o una organización a partir de una plantilla"
   }
  },
  "items": {
   "buildNew": {
    "label": "Nuevo",
    "tip": "Plantillas para un agente, un equipo de agentes o una organización, cada una mostrada como diagrama antes de crear nada."
   },
   "studio": {
    "label": "Borradores",
    "tip": "Borradores del estudio: lo que construyes con el arquitecto de agentes, con su diagrama, comparación, zona de pruebas y aplicación."
   }
  }
 },
 "build": {
  "gallery": {
   "subtitle": "Elige una plantilla para empezar un borrador. Primero lo ves como diagrama, y nada cambia hasta que el borrador se aprueba y se aplica.",
   "contains": "Qué contiene",
   "filterLabel": "Mostrar plantillas de",
   "tags": {
    "wizard": "Guiado",
    "blank": "Borrador vacío",
    "blankOrganization": "Con el nombre que elijas"
   }
  },
  "categories": {
   "all": "Todas",
   "agent": {
    "name": "Agente",
    "body": "Un agente, diseñado con el arquitecto de agentes o desde cero."
   },
   "team": {
    "name": "Equipo de agentes",
    "body": "Agentes que se llaman entre sí detrás de una aplicación, listos para probar en la zona de pruebas."
   },
   "organization": {
    "name": "Organización",
    "body": "Unidades con responsables, miembros y guardianes que se ponen a trabajar por su cuenta."
   }
  },
  "templates": {
   "architect": {
    "name": "Descríbelo al arquitecto",
    "body": "Di qué debe hacer el agente. El asistente de agentes configura el acceso al modelo, lo diseña con el arquitecto y lo lleva por la revisión, la aprobación y una primera conversación."
   },
   "blankAgent": {
    "name": "Agente en blanco",
    "body": "Un borrador vacío. Añade elementos tú mismo o pídeselos al arquitecto en el chat del borrador."
   },
   "researchOverview": {
    "name": "Resumen de investigación",
    "body": "Un orquestador reparte el trabajo entre dos investigadores, un redactor escribe el informe y el conversor de documentos lo convierte en PDF."
   },
   "supportTriage": {
    "name": "Clasificación de soporte",
    "body": "Un servicio de soporte que pide la cola a un clasificador y el artículo a una búsqueda de conocimiento, y luego responde con ambos."
   },
   "docConverter": {
    "name": "Conversor de documentos",
    "body": "Un agente que convierte Markdown a Word o PDF, y Word a PDF, con el estilo de un documento de referencia."
   },
   "multiAgent": {
    "name": "Planificador, programador y eco",
    "body": "Tres agentes en tres harnesses: un planificador en Claude Code que puede pasar trabajo a un programador en Codex y a un eco en el harness de prueba."
   },
   "fanOut": {
    "name": "Repartir y reunir",
    "body": "Un orquestador inicia tres miembros con una sola llamada y reúne sus respuestas. Funciona con el harness de prueba y no necesita credenciales."
   },
   "blankOrganization": {
    "name": "Organización en blanco",
    "body": "Una organización vacía con el nombre que elijas. Añade unidades, responsables y miembros en su pestaña Diseño cuando se aplique."
   }
  },
  "kinds": {
   "Organization": "Organizaciones",
   "AgenticApp": "Aplicaciones",
   "Pipeline": "Canalizaciones",
   "Agent": "Agentes",
   "Mandate": "Guardianes",
   "Deployment": "Despliegues",
   "Trigger": "Disparadores",
   "PromptTemplate": "Plantillas de prompt",
   "HarnessProfile": "Perfiles de harness",
   "McpServer": "Servidores MCP",
   "WorkspaceTemplate": "Espacios de trabajo",
   "AgentAsset": "Recursos de agente",
   "NotificationEndpoint": "Destinos de notificación"
  },
  "preview": {
   "secrets": "Sus despliegues inician sesión con secretos que la plantilla no incluye: {{secrets}}. Créalos antes de aplicar el borrador.",
   "secretsLink": "Abrir Secretos",
   "tools": "Sus ejecuciones necesitan un worker con estas herramientas: {{tools}}. Hasta que un worker las anuncie, las ejecuciones esperan.",
   "keepers": "Esta plantilla tiene guardianes. Sus ciclos empiezan en cuanto se aplica el borrador, y cada ciclo es una ejecución.",
   "loading": "Dibujando el diagrama...",
   "organizationName": "Nombre de la organización",
   "organizationNameHint": "Letras minúsculas, dígitos y guiones.",
   "organizationNameAs": "Se guardará como {{name}}.",
   "organizationDescription": "Descripción",
   "draftTitle": "Título del borrador",
   "creating": "Creando el borrador...",
   "explain": {
    "wizard": "El asistente te guía en seis pasos: el objetivo, el acceso al modelo, el diseño con el arquitecto, la revisión, la aprobación y una primera conversación. Su trabajo queda en un borrador del estudio que puedes abrir cuando quieras.",
    "blank": "Obtienes un borrador vacío del estudio. Primero se abre su chat con el arquitecto de agentes, y los elementos, el lienzo y la zona de pruebas están a una pestaña.",
    "blankOrganization": "Obtienes un borrador del estudio con una organización todavía sin unidades. Aplícalo y luego construye el organigrama en la pestaña Diseño de la organización."
   },
   "after": {
    "wizard": "Abre el asistente de agentes.",
    "blank": "Crea el borrador y lo abre. Nada entra en producción hasta que el borrador se aprueba.",
    "manifest": "Crea un borrador del estudio con todo lo anterior y lo abre en su pestaña Diagrama. Nada entra en producción hasta que el borrador se aprueba."
   },
   "use": {
    "wizard": "Iniciar el asistente de agentes",
    "blank": "Crear borrador",
    "manifest": "Usar esta plantilla"
   }
  },
  "entry": {
   "agent": "Crear un agente",
   "team": "Crear un equipo",
   "organization": "Crear una organización"
  },
  "drafts": {
   "fromTemplate": "Empezar con una plantilla"
  },
  "diagram": {
   "kinds": {
    "Organization": "Organización",
    "OrgUnit": "Unidad",
    "AgenticApp": "Aplicación",
    "Agent": "Agente",
    "Pipeline": "Canalización",
    "Keeper": "Guardián",
    "Stage": "Etapa",
    "Group": "Agentes"
   },
   "entry": "Entrada",
   "lead": "Responsable",
   "live": "En producción",
   "deleted": "Eliminado",
   "review": "Revisión",
   "fanOut": "en paralelo",
   "noUnits": "Aún no hay unidades",
   "noAgents": "Aún no hay agentes",
   "noMembers": "Aún no hay miembros",
   "appElsewhere": "Los miembros aparecen en sus unidades: {{agents}}",
   "groupTitle": "Agentes sueltos",
   "counts": {
    "Organization": "Organizaciones: {{value}}",
    "OrgUnit": "Unidades: {{value}}",
    "AgenticApp": "Aplicaciones: {{value}}",
    "Agent": "Agentes: {{value}}",
    "Pipeline": "Canalizaciones: {{value}}",
    "Keeper": "Guardianes: {{value}}"
   },
   "label": "Diagrama de red",
   "hint": "Haz clic en un cuadro o una tarjeta para ver detalles. Mantén Ctrl o Comando y desplaza para hacer zoom.",
   "toolbar": "Controles del diagrama",
   "fit": "Ajustar",
   "zoomIn": "Acercar",
   "zoomOut": "Alejar",
   "showList": "Ver como lista",
   "showDiagram": "Ver como diagrama",
   "empty": "Todavía no hay nada que dibujar. Aquí aparecen agentes, aplicaciones, organizaciones, canalizaciones y guardianes.",
   "aria": {
    "stage": "Etapa {{index}} de {{pipeline}}: {{agent}}"
   },
   "status": {
    "deleted": "Eliminado por este borrador",
    "inDraft": "En este borrador",
    "live": "En producción, sin cambios en este borrador"
   },
   "summary": {
    "label": "Detalles de {{name}}",
    "close": "Cerrar detalles",
    "reviewYes": "Una persona revisa esta etapa antes de que empiece la siguiente",
    "reviewNo": "Ninguna",
    "leads": "{{unit}} (responsable)",
    "entryOf": "{{app}} (entrada)",
    "stageOf": "{{pipeline}}, etapa {{index}}",
    "topUnit": "Cima del organigrama",
    "noLead": "Sin responsable",
    "rows": {
     "status": "Estado",
     "units": "Unidades",
     "apps": "Aplicaciones",
     "pipelines": "Canalizaciones",
     "keepers": "Guardianes",
     "capabilities": "Capacidades",
     "organization": "Organización",
     "reportsTo": "Depende de",
     "lead": "Responsable",
     "members": "Miembros",
     "entry": "Agente de entrada",
     "stages": "Etapas",
     "agent": "Agente",
     "pipeline": "Canalización",
     "stage": "Etapa",
     "review": "Punto de revisión",
     "agents": "Agentes"
    }
   },
   "legend": {
    "title": "Leyenda",
    "organization": "Organización",
    "unit": "Unidad",
    "app": "Aplicación",
    "agent": "Agente",
    "entry": "Agente de entrada",
    "lead": "Responsable de unidad",
    "pipeline": "Canalización",
    "stage": "Etapa",
    "review": "Etapa con punto de revisión",
    "keeper": "Guardián",
    "live": "En producción, fuera de este borrador",
    "deleted": "Eliminado por este borrador",
    "lines": {
     "Report": "Depende de",
     "Peer": "Línea entre pares",
     "Call": "Llama",
     "FanOut": "Llama en paralelo",
     "Stage": "Etapa siguiente",
     "Keeps": "Vigila"
    }
   },
   "list": {
    "lead": "Responsable: {{agent}}",
    "members": "Miembros: {{agents}}",
    "keepers": "Guardianes: {{keepers}}",
    "peers": "Líneas entre pares: {{lines}}",
    "organization": "Organización {{name}}",
    "app": "Aplicación {{name}}",
    "entry": "Agente de entrada: {{agent}}",
    "call": "{{from}} llama a {{to}}",
    "fanOutCall": "{{from}} llama a {{to}} en paralelo",
    "pipeline": "Canalización {{name}}",
    "noStages": "Aún no hay etapas",
    "keepersHeading": "Guardianes",
    "keeps": "{{keeper}} vigila a {{agent}}"
   }
  }
 },
 "views": {
  "studioDraft": {
   "tabs": {
    "diagram": "Diagrama",
    "graph": "Editar lienzo"
   },
   "diagramIntro": "Lo que construye este borrador, dibujado a partir de sus elementos. Cámbialo en el chat con el arquitecto o en el lienzo de edición.",
   "diagramArchitect": "Preguntar al arquitecto",
   "diagramEdit": "Editar lienzo",
   "diagramEmpty": "Este borrador todavía no tiene nada que dibujar. Pide un agente al arquitecto o añade elementos.",
   "back": "Volver a Crear"
  },
  "agentWizard": {
   "backToBuild": "Volver a Crear"
  },
  "home": {
   "openStudio": "Abrir Crear"
  }
 },
 "components": {
  "studio": {
   "diff": {
    "openOrganization": "Abrir {{name}} en Diseño",
    "openOrganizations": "Abrir Organizaciones"
   }
  }
 },
 "common": {
  "states": {
   "studioHint": "O empieza en Crear: elige un agente, un equipo o una organización a partir de una plantilla y míralo como diagrama antes de crear nada."
  }
 },
 "wizard": {
  "studioBuild": "Cuando el arquitecto esté configurado, Crear > Nuevo inicia cualquier agente, equipo u organización a partir de una plantilla o una descripción."
 }
});
