// Cantonese (Traditional) catalog for the Garrison dashboard. Mirrors every key in en.js.

import { tips, explainers } from './yue-Hant.tips.js';

const rp = (title, subtitle, add, create, edit, view, deleteTitle, emptyTitle, emptyBody) => ({ title, subtitle, add, create, edit, view, deleteTitle, emptyTitle, emptyBody });

const yueHant = {
  processSecurity: { trustedOnly: "Process 執行器只適用於可信任嘅任務。執行共用工作節點嘅使用者、檔案系統同網絡，可以存取其他執行同工作節點憑證。唔可信任嘅輸入請用 KubernetesJob。" },
  common: {
    eventCodes: { ApprovalRequested: '已要求批核', ApprovalDecided: '已決定批核', StructuredOutputInvalid: '結構化輸出無效', RunBlocked: '執行受阻', EventsDropped: '事件丟棄咗', HarnessExited: 'Harness 結束咗', McpPreflightWarning: 'MCP 預檢警告', McpPreflightPassed: 'MCP 預檢通過', RepairAttemptStarted: '開始咗修復輸出', WorkspacePrepared: '工作區準備好咗', RunGuardTriggered: '執行防護停咗個執行', ConversationFallback: '對話回退', ConversationResumed: '對話已恢復', ConversationStateLost: '對話狀態遺失' },
    fieldCodes: { ExpiryInPast: '請揀一個將來嘅時間。', ParameterInvalid: '呢個值對呢個參數嚟講唔啱。', ParameterNotAllowed: '呢個部署唔畀調用者覆寫呢個參數。', SettingsFileReadOnly: '設定檔係唯讀嘅，所以呢個改動儲存唔到。', OverriddenByEnvironment: '呢個值係由環境變數設定嘅，所以喺度改唔到。', PathRequired: '一定要有設定路徑。', UnknownSetting: '呢部伺服器冇呢項設定。', TooLong: '呢個值太長。', NotAllowedValue: '請揀其中一個容許嘅值。', NotABoolean: '請揀 true 或者 false。', NotAnInteger: '請輸入整數。', OutOfRange: '個值超出咗容許範圍。' },
    serverText: {
      approvalWaitingExpires: '等緊有人批核 {{subject}}；批核 {{id}} 會喺 {{expires}} 到期。',
      approvalWaiting: '等緊有人批核 {{subject}}；批核 {{id}}。',
      notApplied: '冇套用，因為另一份文件驗證唔通過。',
      wouldBeUnchanged: '已經係最新，乜都唔會改。',
      wouldBeUpdated: '會更新。',
      wouldBeCreated: '會建立。',
      inUse: '{{what}} 仲俾呢啲部署綁定緊：{{deployments}}。請先移除綁定。',
      noActiveDeployment: '代理程式 {{agent}} 冇權重大過零嘅啟用部署。請加一個部署或者調高某個部署嘅權重，然後再試。',
      toolCallDenied: '工具調用俾人拒絕咗：{{id}}',
      threadStarted: '執行緒開始咗。',
      runStartedModel: '執行開始咗（{{model}}）。',
      runStarted: '執行開始咗。',
      sessionInitializedModel: '工作階段初始化咗（{{model}}）。',
      sessionInitialized: '工作階段初始化咗。',
      harnessFailed: 'Harness 報告咗失敗。',
      exitedNoResult: 'Harness 以代碼 {{code}} 結束，冇最終結果。',
      harnessExited: 'Harness 結束咗：{{status}}（{{outcome}}）。',
      harnessExitedCode: 'Harness 結束咗，代碼 {{code}}：{{status}}（{{outcome}}）。',
      mcpPreflight: 'MCP 預檢通過咗。檢查咗嘅伺服器：{{count}}。',
      repairAttempt: '結構化輸出修復第 {{attempt}} 次嘗試：喺 {{path}} 繼續 Harness 工作階段。',
      workspacePrepared: '工作區已經喺 {{path}} 準備好。',
      guardRepetitionUnit: '重複防護：助理文字最後 {{window}} 個字元係 {{size}} 個字元嘅單元「{{unit}}」重複咗 {{count}} 次。',
      guardDegenerate: '重複防護：助理文字最後 {{window}} 個字元冇字母亦冇數字（得空白、標點或者符號），結尾係「{{tail}}」。',
      guardNoProgress: '個執行 {{seconds}} 秒都冇進展（冇助理文字、思考、工具呼叫或者工具結果，亦冇未完成嘅工具呼叫）；佢嘅 noProgressSeconds 上限係 {{limit}}。',
      guardOutputLimit: '助理文字超過咗個執行嘅 maxAssistantChars 上限 {{limit}} 個字元。',
      valueClamped: '{{field}} 嘅值 {{given}} 超出咗容許範圍 {{minimum}} 至 {{maximum}}，所以儲存咗 {{stored}}。'
    },
    appName: 'Garrison',
    language: { label: '語言' },
    theme: { switchToLight: '轉做淺色主題', switchToDark: '轉做深色主題' },
    actions: {
      apply: '套用',
      back: '返回',
      cancel: '取消',
      clear: '清除',
      clone: '複製',
      close: '關閉',
      confirm: '確認',
      copied: '已複製',
      copy: '複製',
      delete: '刪除',
      duplicate: '建立副本',
      edit: '編輯',
      hide: '隱藏數值',
      logout: '登出',
      next: '下一步',
      openGithub: '喺 GitHub 打開 Garrison 儲存庫',
      remove: '移除',
      retry: '重試',
      reveal: '顯示數值',
      save: '儲存',
      view: '檢視',
      viewDetails: '睇詳情',
      viewJson: '睇 JSON'
    },
    boolean: { yes: '係', no: '唔係' },
    confirm: {
      deleteNamed: '確定要刪除「{{name}}」？刪咗就冇得復原。',
      bulkDelete: '確定要刪除揀咗嘅 {{count}} 筆記錄？刪咗就冇得復原。'
    },
    errors: {
      listItem: '第 {{index}} 項：{{message}}',
      chooseOne: '請最少揀一個選項。',
      fixFields: '有啲欄位要跟進，請檢查標示咗嘅數值。',
      invalidEmail: '請輸入有效嘅電郵地址。',
      invalidJson: '呢個唔係有效嘅 JSON。',
      loadFailed: '載入唔到資料。',
      requestId: '請求 {{id}}。',
      required: '呢個欄位一定要填。',
      requiredPermission: '需要 {{resource}} 嘅 {{permission}} 權限。'
    },
    generic: {
      deletedName: '{{name}}（已刪除）',
      actions: '操作',
      active: '啟用中',
      all: '全部',
      any: '任何',
      builtIn: '內置',
      custom: '自訂',
      inactive: '已停用',
      loading: '載入緊...',
      never: '從未',
      none: '無',
      notAvailable: '不適用',
      saving: '儲存緊...'
    },
    relativeTime: { now: '啱啱' },
    states: {
      forbiddenTitle: '你冇權限睇呢一頁',
      forbiddenBody: '請搵管理員畀你一個有存取權嘅角色，或者揀第二頁。',
      unavailableTitle: '呢部伺服器暫時未有呢個功能',
      unavailableBody: '伺服器冇提供 {{resource}} 嘅端點。請升級伺服器，或者喺 API 探索器睇吓佢支援啲乜。'
    },
    toasts: {
      bulkDeleted: '已刪除 {{count}} 筆記錄（{{failed}} 筆失敗）。',
      cloned: '已複製。',
      created: '已建立。',
      deleted: '已刪除。',
      saved: '已儲存。'
    },
    units: { msShort: '毫秒', sShort: '秒', mShort: '分鐘', tokPerSec: 'Token/秒' }
  },
  errorCodes: {
    ApprovalNotPending: '呢個批核已經決定咗，所以唔可以再決定。',
    MessageIdConflict: '呢個 A2A 訊息 ID 已經用過喺唔同嘅內容度。請用新嘅 ID 傳送訊息。',
    IdempotencyKeyConflict: '呢個冪等金鑰已經用咗喺另一個要求度。請用新嘅金鑰。',
    DeploymentDeleted: '呢個執行嘅部署已經刪咗，所以冇得重試。請再調用代理程式一次。',
    AgentDeleted: '呢個執行嘅代理程式已經刪咗，所以冇得重試。',
    NoActiveDeployment: '呢個代理程式冇權重大過零嘅啟用部署。請加一個部署或者調高某個部署嘅權重。',
    TenantNotFound: '呢個租用戶唔存在。請檢查租用戶 ID。',
    NetworkError: '連唔到伺服器。請檢查伺服器 URL，同埋確認伺服器係咪運行緊。',
    AuthenticationRequired: '你嘅工作階段已經過期，請重新登入。',
    InvalidCredentials: '租用戶、電郵、密碼或者金鑰唔啱。',
    RateLimited: '登入嘗試太多次，請等一分鐘再試。',
    AuthorizationDenied: '你冇權限做呢個操作。',
    NotFound: '搵唔到呢筆記錄。',
    RouteNotFound: '呢部伺服器唔支援嗰個端點。',
    ValidationFailed: '有啲數值無效。',
    InvalidBody: '請求內容無效。',
    InvalidJson: '請求內容唔係有效嘅 JSON。',
    Conflict: '同現有記錄有衝突。',
    BuiltInImmutable: '內置記錄唔改得。請複製一份再自訂。',
    Protected: '呢筆記錄受保護，刪唔到。',
    StaleLease: '嗰個節點已經冇再持有呢次執行嘅租約。',
    InternalError: '伺服器出咗內部錯誤。請用請求 ID 檢查伺服器日誌。',
    Http400: '請求無效，已被拒絕。',
    Http403: '你冇權限做呢個操作。',
    Http404: '搵唔到。',
    Http409: '同目前狀態有衝突。',
    Http500: '伺服器出咗內部錯誤。',
    Http503: '伺服器暫時用唔到。',
    ConversationBusy: '呢個對話仲喺度處理上一輪。請等待該執行結束或將其取消，然後再試一次。',
    ConversationAgentMismatch: '呢個對話屬於另一個代理程式。請將呢一輪傳送畀該代理程式，或開始新嘅對話。',
    ConversationDeploymentMismatch: '對話嘅每一輪都在第一輪嘅部署上執行。請將部署留空，或開始新嘅對話。',
    ConversationDeploymentUnavailable: '呢個對話所用嘅部署已被刪除，所以對話冇辦法繼續。請開始新嘅對話。'
  },
  enums: {
    approvalStatus: {
      Pending: '等候中',
      Approved: '已批准',
      Denied: '已拒絕',
      Expired: '已過期',
      Cancelled: '已取消'
    },
    approvalDecision: {
      Allow: '允許',
      Deny: '拒絕'
    },
    approvalSource: {
      DurableResume: "沿用嘅核准",
      Rule: '規則',
      Default: '部署預設',
      User: '人手',
      Timeout: '逾時',
      Cancelled: '執行已停止'
    },
    approvalRuleAction: {
      Allow: '允許',
      Deny: '拒絕',
      Ask: '問人'
    },
    approvalKind: {
      Tool: '工具呼叫',
      Command: '指令',
      FileChange: '檔案變更'
    },
    principalType: { Administrator: '系統管理員', User: '用戶', Credential: '存取金鑰', Run: '執行權杖' },
    runBlockedReason: { NoReadyWorker: '冇就緒嘅工作節點', NoCapableWorker: '冇工作節點做到', NoMatchingPool: '冇相符嘅節點池' },
    promptDelivery: { Stdin: '標準輸入', Argument: '命令列參數', File: '檔案', CodexAppServer: 'Codex 應用程式伺服器 (JSON-RPC)' },
    systemPromptDelivery: { File: '檔案', Argument: '命令列參數', Environment: '環境變數', PrependToPrompt: '加喺提示前面', None: '唔傳遞' },
    mcpConfigFormat: { None: '冇 MCP 設定', ClaudeJson: 'Claude Code JSON', CodexToml: 'Codex TOML', MuxJson: 'Mux JSON', GeminiSettings: 'Gemini CLI 設定' },
    outputParser: {
      ClaudeStreamJson: 'Claude Code 串流 JSON',
      CodexJsonl: 'Codex JSONL',
      CodexAppServer: 'Codex 應用程式伺服器 JSON-RPC',
      MuxJsonl: 'Mux JSONL',
      GeminiStreamJson: 'Gemini CLI 串流 JSON',
      GenericJsonl: '通用 JSONL',
      PlainText: '純文字'
    },
    resultSource: { ParserFinalEvent: '解析器最後事件', LastMessageFile: '最後訊息檔案', Stdout: 'Stdout' },
    successPolicy: { FinalEvent: '最後事件', ExitCode: '結束代碼', FinalEventAndExitCode: '最後事件同結束代碼' },
    fileBaseDirectory: { Config: '設定目錄', Workspace: '工作區', Home: '主目錄' },
    artifactStoreKind: { Database: '資料庫', Filesystem: '檔案系統', S3: 'S3' },
    agentInputMode: { Text: '文字', Structured: '結構化 JSON' },
    argumentOverrideOperation: { Append: '加喺尾', Prepend: '加喺頭', Remove: '移除', Replace: '取代' },
    runOverrideValidation: { Any: '任何值', Enum: '清單入面嘅值', Regex: '正規表達式', IntegerRange: '整數範圍' },
    credentialAuthMode: { DirectHeader: '直接標頭', SignedRequest: '簽署請求', SessionExchange: '換取工作階段權杖', Hybrid: '任何方式' },
    operationType: { All: '所有操作', Create: '建立', Read: '讀取', Write: '寫入', Update: '更新', Delete: '刪除', Execute: '執行', Admin: '管理' },
    usageQuotaScope: {"Tenant": "租用戶", "Agent": "代理程式", "Deployment": "部署"},
    resourceType: {
      All: '所有資源',
      Account: '帳戶',
      Tenant: '租用戶',
      Admin: '系統管理',
      User: '用戶',
      Credential: '存取金鑰',
      Session: '工作階段',
      Role: '角色',
      Permission: '權限',
      Assignment: '指派',
      Audit: '審計記錄',
      RequestHistory: '請求記錄',
      Settings: '設定',
      HarnessProfile: '連線',
      PromptTemplate: '提示範本',
      Agent: '代理程式',
      Deployment: '部署',
      McpServer: 'MCP 伺服器',
      Secret: '機密',
      Workspace: '工作區',
      ArtifactStore: '成品存放區',
      ModelPrice: "模型價格",
      UsageQuota: "使用配額",
      Run: '執行',
      Node: '節點',
      NodePool: '節點池',
      Manifest: '清單',
      Conversation: '對話',
      Approval: '批核',
      Artifact: '成品'
    },
    runStatus: {
      Pending: '等候中',
      Queued: '排隊中',
      Leased: '已租用',
      Running: '執行中',
      Cancelling: '取消緊',
      Succeeded: '成功',
      Failed: '失敗',
      Cancelled: '已取消',
      TimedOut: '逾時',
      Rejected: '已拒絕'
    },
    runOutcome: {
      None: '無',
      Succeeded: '成功',
      HarnessFailed: 'Harness 失敗',
      NotInstalled: '未安裝 Harness',
      NotCredentialed: '缺少憑證',
      McpPreflightFailed: 'MCP 預檢失敗',
      NodeLost: '節點失聯',
      OutputLimitExceeded: '輸出超出上限',
      SchemaValidationFailed: '輸出結構無效',
      TimedOut: '逾時',
      Cancelled: '已取消',
      StaleLease: '租約過時',
      CompileFailed: '編譯失敗',
      WorkspaceFailed: '工作區失敗',
      Rejected: '已拒絕',
      InternalError: '內部錯誤',
      NoCapableWorker: '冇工作節點做到',
      RepetitionDetected: '偵測到重複',
      NoProgress: '冇進展',
      PodFailed: '執行 Pod 失敗',
      ConversationStateLost: '對話狀態遺失'
    },
    runEventType: {
      Lifecycle: '生命週期',
      AssistantText: '助理',
      Thinking: '思考',
      ToolCall: '工具呼叫',
      ToolResult: '工具結果',
      Usage: '用量',
      Progress: '進度',
      Warning: '警告',
      Error: '錯誤',
      Stdout: 'Stdout',
      Stderr: 'Stderr',
      Result: '結果'
    },
    nodeStatus: { Ready: '就緒', Draining: '清空緊', Cordoned: '已封鎖', Lost: '失聯', Offline: '離線' },
    controlNodeStatus: { Starting: '啟動緊', Ready: '就緒', Draining: '清空緊', Offline: '離線' },
    backplane: { Local: '本機（單一副本）', Polling: '資料庫輪詢', PostgresNotify: 'PostgreSQL 通知' },
    harnessType: { ClaudeCode: 'Claude Code', Codex: 'Codex', Mux: 'Mux', GeminiCli: 'Gemini CLI', Generic: '通用' },
    agentKind: { Hosted: '託管', Remote: '遠端' },
    delegationMode: { None: '唔委派', AllowList: '允許清單', Any: '任何代理程式' },
    secretStatus: { Ok: '正常', NeedsReauthentication: '要重新驗證' },
    secretKind: {
      AnthropicApiKey: 'Anthropic API 金鑰',
      ClaudeCodeOAuthToken: 'Claude Code OAuth 權杖',
      OpenAiApiKey: 'OpenAI API 金鑰',
      CodexAuthJson: 'Codex auth.json',
      GeminiApiKey: 'Gemini API 金鑰',
      GenericEnv: '環境變數值',
      GenericFile: '檔案內容',
      BearerToken: 'Bearer 權杖',
      BasicAuth: '基本驗證',
      GitCredential: 'Git 憑證'
    },
    workspaceKind: { Empty: '空白', GitRepository: 'Git 儲存庫', Seeded: '預置檔案', PersistentVolume: '持久儲存卷' },
    runExecutor: { Process: '程序', KubernetesJob: 'Kubernetes Job' },
    workspaceRetention: { Delete: '刪除', Keep: '保留', KeepOnFailure: '失敗時保留' },
    promptTemplateKind: { System: '系統', Task: '任務', Fragment: '片段', ToolDescription: '工具描述', ConfigFile: '設定檔', Other: '其他' },
    permissionType: { Permit: '允許', Deny: '拒絕' },
    resourceScope: { Tenant: '租用戶', Resource: '資源' },
    resourceBindingKind: { McpServer: 'MCP 伺服器', Secret: '機密' },
    mcpTransport: { Http: 'HTTP', Stdio: 'stdio' },
    remoteProtocol: { A2A: 'A2A', Mcp: 'MCP' },
    manifestApplyResult: { Created: '已建立', Updated: '已更新', Unchanged: '冇變更', Failed: '失敗', Validated: '已驗證' },
    auditEventType: {
      ApprovalDecided: '已決定批核',
      AuthSuccess: '登入成功',
      AuthFailure: '登入失敗',
      SessionIssued: '已發出工作階段',
      SessionRevoked: '已撤銷工作階段',
      CredentialCreated: '已建立存取金鑰',
      CredentialRotated: '已輪換存取金鑰',
      CredentialUsed: '已使用存取金鑰',
      AuthorizationDenied: '授權被拒',
      AuthorizationBypass: '略過授權',
      RoleChanged: '角色已變更',
      PermissionChanged: '權限已變更',
      AssignmentChanged: '指派已變更',
      ConfigurationChanged: '配置已變更',
      SecretChanged: '機密已變更',
      SettingsChanged: '設定已變更',
      RestartRequested: '已要求重新啟動',
      ManifestApplied: '已套用清單',
      NodeRegistered: '節點已登記',
      NodeStatusChanged: '節點狀態已變更',
      RunCancelled: '執行已取消',
      ConversationDeleted: '對話已刪除'
    },
    conversationFallbackReason: {
      AffinityNodeLost: '親和節點未就緒',
      AffinityWaitExpired: '親和等待已逾時',
      WorkspaceLost: '工作區已遺失',
      SessionMissing: '冇可恢復嘅工作階段',
      HarnessChanged: '連線已變更',
      ResumeUnsupported: '唔支援恢復',
      ExecutorWithoutState: '執行器唔保留狀態'
    }
  },
  nav: {
    approvalsPending_one: '{{count}} 個批核等緊',
    approvalsPending_other: '{{count}} 個批核等緊',
    primary: '主要導覽',
    sections: {
      operate: '運作',
      platform: '平台',
      administration: '管理'
    },
    hubs: {
      approvals: {
        label: '批核',
        tip: '等緊有人處理嘅工具呼叫，同埋每一個決定'
      },
      home: { label: '主頁', tip: '一眼睇晒機群同執行嘅健康狀況' },
      invoke: { label: '調用', tip: '互動咁試用代理程式' },
      runs: { label: '執行', tip: '執行記錄同排程隊列' },
      analytics: { label: '分析', tip: '隨時間變化嘅執行速度、Token、成本同結果' },
      agents: { label: '代理程式', tip: '代理程式同負責運行佢哋嘅部署' },
      configuration: { label: '配置', tip: 'Harness 設定檔、提示範本、MCP 伺服器、機密、工作區、成品存放區同清單' },
      fleet: { label: '機群', tip: '控制平面、工作節點同節點池' },
      access: { label: '存取', tip: '租用戶、用戶、存取金鑰、角色同指派' },
      monitoring: { label: '監察', tip: '請求記錄、審計同 API 探索器' },
      system: { label: '系統', tip: '伺服器設定同伺服器資訊' }
    },
    items: {
      approvals: {
        label: '批核',
        tip: '允許或者拒絕代理程式要求做嘅工具呼叫'
      },
      home: { label: '主頁', tip: '一眼睇晒機群同執行嘅健康狀況' },
      invoke: { label: '調用', tip: '互動咁試用代理程式' },
      runs: { label: '執行', tip: '搜尋、檢查、取消同重試執行' },
      queue: { label: '隊列', tip: '按代理程式同 Harness 睇排程壓力' },
      analytics: { label: '分析', tip: '隨時間變化嘅執行速度、Token、成本同結果' },
      nodes: { label: '工作節點', tip: '工作節點同佢哋支援嘅 Harness' },
      controlNodes: { label: '控制平面', tip: '提供 API 同排程執行嘅伺服器副本' },
      nodePools: { label: '節點池', tip: '將節點分組，並專門分配畀租用戶' },
      agents: { label: '代理程式', tip: '經 REST、MCP 同 A2A 公開嘅代理程式' },
      deployments: { label: '部署', tip: '將代理程式綁定到 Harness、提示同資源' },
      harnessProfiles: { label: '連線', tip: '每個 Harness 點樣以無介面模式運行' },
      promptTemplates: { label: '提示範本', tip: 'Garrison 送出嘅每個提示，有版本控制' },
      mcpServers: { label: 'MCP 伺服器', tip: '代理程式用得到嘅工具' },
      secrets: { label: '機密', tip: 'Harness 同整合用嘅憑證' },
      workspaces: { label: '工作區', tip: '執行工作區點樣準備' },
      artifactStores: { label: '成品存放區', tip: '執行成品存放喺邊' },
      modelPrices: { label: "模型價格", tip: "執行器冇報告費用時，用操作員設定嘅美元費率估算。已報告費用（包括零）優先。" },
      usageQuotas: { label: "使用配額", tip: "租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。" },
      manifests: { label: '清單', tip: '以程式碼形式套用同匯出配置' },
      requests: { label: '請求記錄', tip: '檢查 HTTP 流量同失敗' },
      audit: { label: '審計', tip: '保安同配置事件' },
      explorer: { label: 'API 探索器', tip: '執行即時 API 呼叫' },
      tenants: { label: '租用戶', tip: '管理租用戶' },
      users: { label: '用戶', tip: '管理用戶' },
      credentials: { label: '存取金鑰', tip: '自動化用嘅存取金鑰' },
      roles: { label: '角色', tip: '角色同權限' },
      assignments: { label: '指派', tip: '將角色授予用戶同存取金鑰' },
      settings: { label: '設定', tip: '編輯伺服器同叢集設定' },
      serverInfo: { label: '伺服器資訊', tip: '端點、版本同你嘅身份' },
      conversations: {
        label: '對話',
        tip: '與代理程式嘅多輪交流'
      }
    },
    setup: '設定精靈',
    setupTip: '設定憑證、套用範例代理程式，再測試佢',
    tour: '導覽',
    tourTip: '重新播放導覽',
    version: '版本 {{version}}',
    collapseSidebar: '切換導覽列',
    skipToContent: '跳到內容'
  },
  login: {
    title: 'Garrison',
    subtitle: '登入代理程式控制平面',
    tabs: { password: '電郵同密碼', accessKey: '存取金鑰' },
    serverUrl: '伺服器 URL',
    serverInUse: '用緊嘅伺服器：',
    useDifferentServer: '用另一部伺服器',
    useDefaultServer: '用預設伺服器',
    tenantId: '租用戶 ID',
    email: '電郵',
    password: '密碼',
    accessKey: '存取金鑰',
    secretKey: '密鑰',
    submit: '登入',
    connecting: '登入緊...',
    restoring: '還原緊你嘅工作階段...',
    errorGeneric: '登入唔到。請檢查你嘅憑證，同埋伺服器係咪連得到。',
    footerHint: '預設憑證：租用戶 default 入面嘅 admin@garrison / password。'
  },
  topbar: {
    server: '伺服器',
    tenant: '租用戶',
    switchTenant: '切換租用戶',
    copyServer: '複製伺服器 URL',
    live: '即時',
    polling: '輪詢',
    liveOn: '經 WebSocket 接收緊即時更新',
    liveOff: '即時更新用唔到，頁面會用輪詢方式更新',
    health: { healthy: '正常', unhealthy: '連唔到', unknown: '檢查緊' }
  },
  roles: {
    systemAdmin: '系統管理員',
    tenantAdmin: '租用戶管理員',
    user: '用戶',
    credential: '存取金鑰',
    run: '執行權杖'
  },
  components: {
    fieldWarnings: { title_one: '已經儲存，{{count}} 個值調整咗', title_other: '已經儲存，{{count}} 個值調整咗', body: '伺服器已經接受咗個請求，但係以下啲值儲存落去同送出嘅唔一樣。', dismiss: '關閉', codes: { ValueClamped: '個值已經限制喺容許範圍之內' } },
    approvals: {
      awaiting: '等緊批核',
      decideTitle: '決定 {{tool}}',
      decision: '決定',
      reason: '原因',
      reasonPlaceholder: '可選。代理程式同審計記錄都會睇到。',
      remember: '記住做呢個部署嘅規則',
      rulePattern: '規則模式',
      rememberHint: '喺部署度加一條動作係 {{action}} 嘅規則，咁符合嘅呼叫就唔使問都會決定。呢個亦都需要更新部署嘅權限。',
      submitAllow: '允許',
      submitDeny: '拒絕',
      timeoutThen: '然後 {{decision}}',
      toasts: {
        allowed: '已允許 {{tool}}。',
        denied: '已拒絕 {{tool}}。',
        allowedRemembered: '已允許 {{tool}}，仲加咗規則 {{pattern}}。',
        deniedRemembered: '已拒絕 {{tool}}，仲加咗規則 {{pattern}}。',
        notPending: '呢個批核已經俾其他人或者逾時決定咗。清單而家會顯示結果。',
        forbidden: '你可以睇批核，但唔可以決定。請搵管理員攞 Approval Update 權限。',
        forbiddenRemember: '記住規則亦都需要更新部署嘅權限。你可以唔記住就直接決定，或者申請 Deployment Update。'
      }
    },
    approvalCheck: {
      title: '測試工具呼叫',
      saveFirst: '請先儲存部署。測試會檢查伺服器儲存咗嘅規則。',
      hint: '檢查嘅係已儲存嘅規則，所以測試之前要先儲存你嘅更改。唔會記錄任何嘢。',
      toolName: '工具',
      inputs: {
        command: '指令',
        url: 'URL',
        query: '搜尋查詢',
        file_path: '檔案路徑',
        notebook_path: '筆記本路徑',
        pattern: '模式'
      },
      run: '檢查',
      checking: '檢查緊...',
      byRule: '由呢條規則 {{action}}：',
      byDefault: '由部署預設 {{action}}，因為冇規則符合。',
      suggestedRule: '建議規則：',
      disabled: '呢個部署關咗批核，所以佢嘅執行永遠唔會問。開返佢再儲存，先會套用呢啲規則。'
    },
    blocked: {
      title: '等緊工作節點',
      body: '呢個執行排緊隊，但係而家冇工作節點接得到。',
      reasons: {
        NoReadyWorker: '冇就緒嘅工作節點。請啟動或者註冊一個工作節點，再喺機群頁面睇吓邊啲節點失聯、離線、清空緊或者已封鎖。',
        NoCapableWorker: '有就緒嘅工作節點，但係冇一個話 {{harness}} Harness 用得。請啟動或者註冊一個裝咗嗰個 Harness 嘅工作節點，或者喺機群頁面睇吓佢嘅憑證同探測結果。',
        NoMatchingPool: '有就緒嘅工作節點做到 {{harness}}，但係冇一個啱呢個部署嘅節點池或者節點選取器。請檢查部署嘅排程放置，或者喺嗰個節點池加工作節點。'
      },
      failNote: '如果叢集設定 Runtime.FailBlockedAfterSeconds 大過 0，塞住咗咁耐嘅執行會以結果「冇工作節點做到」失敗。',
      openFleet: '打開機群',
      openAgent: '打開代理程式嘅部署',
      homeBanner_other: '有 {{count}} 個排緊隊嘅執行開始唔到：冇就緒嘅工作節點做到佢哋。',
      showRuns: '睇排緊隊嘅執行',
      queueColumn: '塞住咗',
      queueCount_other: '{{count}} 個塞住咗'
    },
    autoRefresh: {
      label: '自動重新整理',
      none: '關閉',
      seconds_one: '每 {{count}} 秒',
      seconds_other: '每 {{count}} 秒'
    },
    chart: {
      success: '成功',
      failure: '失敗',
      total: '總數',
      avgDuration: '平均時長',
      noData: '呢段時間冇任何活動。',
      range: '時間範圍',
      ranges: { hour: '過去一小時', day: '過去一日', week: '過去一星期', month: '過去一個月', custom: '自訂' }
    },
    compilePreview: {
      title: '編譯預覽',
      input: '範例輸入',
      compile: '編譯',
      compiling: '編譯緊...',
      commandLine: '指令行',
      stdin: '標準輸入',
      environment: '環境',
      files_one: '{{count}} 個檔案',
      files_other: '{{count}} 個檔案'
    },
    confirm: { title: '請確認', message: '你肯定要繼續？' },
    diff: { before: '之前', after: '之後' },
    explainer: { about: '關於{{topic}}', dismiss: '收埋呢段說明' },
    export: { label: '匯出', csv: 'CSV（資料）', png: 'PNG 圖片', svg: 'SVG 圖片', json: 'JSON（資料）', failed: '匯出失敗。{{message}}', tableTitle: '表格 {{table}}' },
    filters: {
      allTenants: '所有租用戶',
      clear: '清除篩選',
      from: '由',
      to: '至',
      method: '方法',
      path: '路徑包含',
      pathPlaceholder: '例如 /v1.0/api/tenants',
      searchName: '按名稱搜尋',
      status: '狀態碼',
      statusPlaceholder: '例如 404',
      tenant: '租用戶'
    },
    form: {
      addItem: '新增項目',
      addRow: '新增一行',
      key: '鍵',
      value: '值',
      moveUp: '上移',
      moveDown: '下移',
      noItems: '仲未有項目。',
      onePerLine: '每行一個值',
      steps: '表單步驟'
    },
    mcpTest: {
      title: 'MCP 連線測試',
      testing: '連線緊同列出工具...',
      ok: '已連線',
      failed: '失敗',
      tools_one: '{{count}} 個工具',
      tools_other: '{{count}} 個工具'
    },
    permissions: {
      title: '實際權限',
      none: '冇任何授權。呢個主體只可以用略過規則（如果有嘅話）。',
      source: '角色',
      type: '類型',
      resources: '資源類型',
      operations: '操作',
      scope: '範圍'
    },
    requestDetails: {
      title: '請求詳情',
      metadata: '中繼資料',
      requestHeaders: '請求標頭',
      requestBody: '請求內容',
      responseHeaders: '回應標頭',
      responseBody: '回應內容',
      rawJson: '原始 JSON',
      truncated: '已截斷（原本 {{bytes}} 位元組）',
      empty: '冇內容。',
      fields: {
        id: '請求 ID',
        method: '方法',
        path: '路徑',
        url: 'URL',
        status: '狀態',
        duration: '時長',
        createdUtc: '建立時間',
        completedUtc: '完成時間',
        sourceIp: '來源 IP',
        principal: '主體',
        tenant: '租用戶',
        user: '用戶'
      }
    },
    secretOnce: {
      title: '即刻複製呢個密鑰',
      warning: '密鑰只會喺呢度顯示一次。關閉之前請將佢存放喺安全嘅地方。',
      accessKey: '存取金鑰',
      secretKey: '密鑰',
      done: '我已經儲存咗'
    },
    table: {
      bulkActions: '批次操作',
      bulkDelete: '刪除已揀項目',
      clearSelection: '清除選擇',
      empty: '冇記錄可以顯示。',
      first: '第一頁',
      jump: '跳到指定頁',
      last: '最後一頁',
      loading: '載入緊記錄...',
      next: '下一頁',
      noMatches: '冇記錄符合目前嘅篩選條件。',
      pageOf: '第 {{page}} 頁，共 {{total}} 頁',
      pageSize: '每頁',
      pinned: '一定顯示',
      prev: '上一頁',
      records_one: '筆記錄',
      records_other: '筆記錄',
      refresh: '重新整理',
      selectAll: '揀晒呢頁所有行',
      selectColumns: '揀欄',
      selected_one: '已揀 {{formattedCount}} 項',
      selected_other: '已揀 {{formattedCount}} 項',
      selectRow: '揀呢行',
      showing: '顯示緊第 {{from}} 至 {{to}} 筆',
      sortBy: '按{{column}}排序',
      sortPageOnly: '只會排序目前呢一頁'
    }
  },
  resources: {
    approvals: {
      ...rp('批核', '代理程式要求做嘅工具呼叫，由部署規則、部署預設、人手或者逾時決定。等候中嘅就等你處理。', '新增批核', '建立批核', '編輯批核', '批核詳情', '刪除批核', '仲未有批核', '開咗批核嘅部署喺工具呼叫之前問一聲，批核就會喺度出現。'),
      columns: {
        createdUtc: '要求時間',
        agentName: '代理程式',
        toolName: '工具',
        summary: '要求',
        status: '狀態',
        decision: '決定',
        decisionSource: '來源',
        decidedBy: '決定者',
        expiresUtc: '到期時間',
        kind: '類型',
        harnessType: 'Harness',
        runId: '執行',
        waitMs: '等候',
        reason: '原因',
        decidedUtc: '決定時間',
        id: 'ID'
      },
      fields: {
        status: '狀態',
        decision: '決定',
        decisionSource: '決定來源',
        decidedBy: '決定者',
        toolName: '工具',
        kind: '類型',
        harnessType: 'Harness',
        agentName: '代理程式',
        runId: '執行',
        rootRunId: '根執行',
        deploymentId: '部署',
        leaseEpoch: '租約世代',
        requestedUtc: '要求時間',
        expiresUtc: '到期時間',
        decidedUtc: '決定時間',
        waitMs: '等候時間',
        timeoutDecision: '逾時嘅決定',
        toolCallId: '工具呼叫 ID',
        reason: '原因',
        summary: '摘要',
        inputPreview: '輸入（已遮蓋）',
        rulePattern: '符合嘅規則',
        ruleId: '規則 ID',
        suggestedRule: '建議規則',
        rememberedRuleId: '已記住嘅規則 ID'
      },
      filters: {
        runId: '執行 ID',
        runIdPlaceholder: '執行 ID（run_...）'
      },
      actions: {
        allow: '允許',
        deny: '拒絕',
        openRun: '打開執行'
      }
    },
    tenants: {
      ...rp('租用戶', '互相隔離嘅空間，每個都有自己嘅用戶、代理程式、機密同執行。', '新增租用戶', '建立租用戶', '編輯租用戶', '租用戶詳情', '刪除租用戶', '仲未有租用戶', '建立一個租用戶，將一個團隊或者客戶隔離開。'),
      columns: { name: '名稱', id: 'ID', description: '描述', active: '啟用', createdUtc: '建立時間' },
      fields: { name: '名稱', description: '描述', active: '啟用' }
    },
    users: {
      ...rp('用戶', '用電郵同密碼登入呢個租用戶嘅人。', '新增用戶', '建立用戶', '編輯用戶', '用戶詳情', '刪除用戶', '仲未有用戶', '新增一個用戶，等佢可以登入呢個租用戶。'),
      columns: { email: '電郵', name: '名稱', id: 'ID', role: '角色', active: '啟用', createdUtc: '建立時間' },
      fields: { email: '電郵', password: '密碼', firstName: '名', lastName: '姓', isTenantAdmin: '租用戶管理員', isAdmin: '系統管理員', active: '啟用' },
      hints: { isAdmin: '系統管理員可以管理所有租用戶，仲可以略過所有授權檢查。', password: '編輯嗰陣留空就會保留現有密碼。' },
      actions: { permissions: '實際權限' }
    },
    credentials: {
      ...rp('存取金鑰', '自動化、SDK 同整合用嘅存取金鑰。密鑰只會顯示一次。', '新增存取金鑰', '建立存取金鑰', '編輯存取金鑰', '存取金鑰詳情', '刪除存取金鑰', '仲未有存取金鑰', '建立一條存取金鑰，等腳本或者服務可以呼叫 Garrison。'),
      columns: { name: '名稱', accessKey: '存取金鑰', secretKeyLast4: '密鑰', userId: '擁有者', lastUsedUtc: '最後使用', expiresUtc: '到期', active: '啟用', id: 'ID' },
      fields: { name: '名稱', userId: '擁有者', authMode: '驗證模式', expiresUtc: '到期', active: '啟用' },
      hints: { userId: '存取金鑰嘅權限永遠唔會超過佢擁有者嘅權限。' },
      actions: { rotate: '輪換密鑰' }
    },
    roles: {
      ...rp('角色', '角色係一組權限。內置角色係唯讀嘅，想自訂就複製一個。', '新增角色', '建立角色', '編輯角色', '角色詳情', '刪除角色', '仲未有角色', '建立自訂角色，或者複製一個內置角色。'),
      columns: { name: '名稱', description: '描述', isBuiltIn: '類型', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: { name: '名稱', description: '描述', active: '啟用' }
    },
    permissions: {
      ...rp('權限', '允許或者拒絕對資源類型嘅操作。拒絕一定優先。', '新增權限', '建立權限', '編輯權限', '權限詳情', '刪除權限', '仲未有權限', '建立一個權限，再將佢對應到角色。'),
      columns: { name: '名稱', permissionType: '類型', resourceTypes: '資源類型', operationTypes: '操作', isBuiltIn: '來源', id: 'ID' },
      fields: { name: '名稱', permissionType: '類型', resourceTypes: '資源類型', operationTypes: '操作', active: '啟用' }
    },
    userAssignments: {
      ...rp('用戶指派', '喺租用戶或者資源範圍將角色授予用戶。', '新增用戶指派', '建立用戶指派', '編輯用戶指派', '用戶指派詳情', '刪除用戶指派', '仲未有用戶指派', '將一個角色指派畀用戶。'),
      columns: { userId: '用戶', roleName: '角色', resourceScope: '範圍', resourceId: '資源', active: '啟用', createdUtc: '建立時間', id: 'ID' },
      fields: { userId: '用戶', roleId: '角色', resourceScope: '範圍', resourceId: '資源 ID', inheritsToChildren: '套用到租用戶入面嘅資源', active: '啟用' }
    },
    credentialAssignments: {
      ...rp('存取金鑰指派', '將角色授予存取金鑰。存取金鑰嘅權限應該比擁有者窄。', '新增存取金鑰指派', '建立存取金鑰指派', '編輯存取金鑰指派', '存取金鑰指派詳情', '刪除存取金鑰指派', '仲未有存取金鑰指派', '將一個角色指派畀存取金鑰。'),
      columns: { credentialId: '存取金鑰', roleName: '角色', resourceScope: '範圍', resourceId: '資源', active: '啟用', createdUtc: '建立時間', id: 'ID' },
      fields: { credentialId: '存取金鑰', roleId: '角色', resourceScope: '範圍', resourceId: '資源 ID', inheritsToChildren: '套用到租用戶入面嘅資源', active: '啟用' }
    },
    harnessProfiles: {
      ...rp('連線', '準確描述 Harness 點樣以無介面模式運行：執行檔、參數、環境、檔案同輸出解析。', '新增 連線', '建立 連線', '編輯 連線', '連線詳情', '刪除 連線', '仲未有 連線', '複製一個內置設定檔，就可以自訂 Harness 點樣啟動。'),
      steps: { basics: '基本', invocation: '調用方式', output: '輸出', limits: '限制' },
      columns: { name: '名稱', harnessType: 'Harness', executable: '執行檔', outputParser: '解析器', isBuiltIn: '來源', id: 'ID', createdUtc: '建立時間' },
      fields: {
        name: '名稱',
        description: '描述',
        harnessType: 'Harness 類型',
        executable: '執行檔',
        probeArguments: '版本探測參數',
        active: '啟用',
        arguments: '參數',
        argTemplate: '範本',
        argCondition: '條件',
        argRepeatOver: '逐項重複',
        promptDelivery: '提示傳遞方式',
        promptArgumentTemplate: '提示參數或者檔案名',
        systemPromptDelivery: '系統提示傳遞方式',
        systemPromptTarget: '系統提示目標',
        mcpConfigFormat: 'MCP 設定格式',
        mcpConfigFileName: 'MCP 設定檔名',
        environment: '環境',
        envName: '名稱',
        envValue: '值範本',
        isSecret: '機密',
        files: '檔案',
        fileBase: '基礎目錄',
        filePath: '路徑',
        fileContent: '內容範本',
        fileMode: '模式',
        credentialEnvironmentAllowlist: '允許嘅憑證變數',
        outputParser: '輸出解析器',
        genericTextField: '文字欄位路徑',
        genericFinalField: '最終結果欄位路徑',
        genericSuccessField: '成功欄位路徑',
        genericSuccessValue: '成功值',
        resultSource: '結果來源',
        resultFileName: '結果檔案名',
        successPolicy: '成功判定政策',
        successExitCodes: '成功結束碼',
        defaultTimeoutSeconds: '預設逾時（秒）',
        killGraceSeconds: '強制終止寬限（秒）',
        maxOutputBytes: '最大輸出（位元組）',
        stderrTailBytes: 'Stderr 尾段（位元組）',
        isolateHome: '每次執行隔離 HOME',
        supportsResume: '支援恢復工作階段'
      },
      hints: {
        arguments: '每個範本會渲染成一個參數。如果條件渲染出嚟係空白或者 false，就會略過嗰個參數。',
        executable: '工作節點 PATH 入面嘅指令名，或者絕對路徑。',
        environment: '用 {{secret.alias}} 引用已綁定嘅機密。程序環境一開始係空嘅，只有允許清單入面嘅變數。',
        successPolicy: 'Garrison 預設係睇解析器最後一個事件嚟判斷成功，唔係睇結束碼。'
      },
      errors: { reservedPrefix: 'builtin/ 前綴係保留咗嘅。' }
    },
    promptTemplates: {
      deleteBound_other: '「{{name}}」俾 {{count}} 個部署綁定緊，所以伺服器會拒絕刪除。請先喺以下部署移除綁定：',
      deleteBound_one: '「{{name}}」俾 {{count}} 個部署綁定緊，所以伺服器會拒絕刪除。請先喺以下部署移除綁定：',
      deleteUnbound: '確定要刪除「{{name}}」同佢所有版本？冇部署綁定佢。刪咗就冇得復原。',
      ...rp('提示範本', 'Garrison 渲染嘅每個提示同設定檔。每次儲存都會建立一個新版本。', '新範本', '建立範本', '編輯範本', '範本詳情', '刪除範本', '仲未有提示範本', '建立範本，或者複製一個內置範本。'),
      columns: { name: '名稱', kind: '種類', currentVersion: '版本', description: '描述', isBuiltIn: '來源', id: 'ID', lastUpdateUtc: '更新時間' },
      fields: { name: '名稱', kind: '種類', description: '描述' }
    },
    mcpServers: {
      ...rp('MCP 伺服器', '代理程式用得到嘅 MCP 伺服器。標頭同環境可以引用機密。', '新增 MCP 伺服器', '建立 MCP 伺服器', '編輯 MCP 伺服器', 'MCP 伺服器詳情', '刪除 MCP 伺服器', '仲未有 MCP 伺服器', '登記一部 MCP 伺服器，等部署可以綁定佢。'),
      columns: { name: '名稱', transport: '傳輸方式', endpoint: '端點', required: '必需', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: {
        name: '名稱',
        transport: '傳輸方式',
        description: '描述',
        url: '基礎 URL',
        path: 'MCP 路徑',
        headers: '標頭',
        headerName: '名稱',
        headerValue: '值範本',
        command: '指令',
        arguments: '參數',
        environment: '環境',
        requiredTools: '必需工具',
        toolTimeoutSeconds: '工具逾時（秒）',
        required: '連唔到就令執行失敗',
        active: '啟用'
      },
      hints: { requiredTools: '如果缺少列出咗嘅工具，預檢會喺啟動之前令執行失敗。' },
      actions: { test: '測試連線' }
    },
    secrets: {
      errors: { expiryPast: '請揀一個將來嘅到期時間，或者留空等機密永遠唔會過期。' },
      ...rp('機密', 'Harness 同整合用嘅加密憑證。數值只寫唔讀。', '新增機密', '建立機密', '編輯機密', '機密詳情', '刪除機密', '仲未有機密', '加入你啲代理程式需要嘅 API 金鑰或者權杖，例如 Anthropic API 金鑰。'),
      notSet: '未設定',
      neverRefreshed: '未更新過',
      reauth: { title: '呢個登入要重新驗證', since: '由 {{time}} 開始', action: '用緊呢個機密嘅執行會一直失敗，直至你換咗佢嘅數值。請用獨立嘅 CODEX_HOME 行 codex login 重新登入，再用「設定數值」儲存新嘅 auth.json，或者將部署改用 OpenAI API 金鑰機密。唔好喺另一部機繼續用同一個登入：兩份副本共用同一個更新權杖。' },
      columns: { status: '狀態', accessTokenExpiresUtc: '存取權杖到期時間', name: '名稱', kind: '種類', valueLast4: '數值', rotatedUtc: '最後變更', expiresUtc: '到期', active: '啟用', id: 'ID' },
      fields: { refreshedUtc: 'Garrison 上次更新', accessTokenExpiresUtc: '存取權杖到期時間', name: '名稱', kind: '種類', description: '描述', value: '數值', newValue: '新數值', expiresUtc: '到期', active: '啟用' },
      hints: { expiresUtc: '一定要係將來嘅時間。留空就代表機密永遠唔會過期。', kind: '喺共用伺服器用訂閱權杖可能違反供應商條款。共用部署最好用 API 金鑰。' },
      actions: { setValue: '設定數值', rotate: '輪換' }
    },
    workspaces: {
      ...rp('工作區', '執行工作區點樣準備：空白、由 Git 複製，或者預先放入檔案。', '新增工作區範本', '建立工作區範本', '編輯工作區範本', '工作區範本詳情', '刪除工作區範本', '仲未有工作區', '建立一個工作區範本，等部署可以由儲存庫或者檔案開始。'),
      columns: { name: '名稱', kind: '種類', gitUrl: '儲存庫', retention: '保留', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: { name: '名稱', kind: '種類', description: '描述', gitUrl: '儲存庫 URL', gitRef: '分支、標記或者 commit', gitDepth: '複製深度', gitCredentialSecretId: 'Git 憑證', persistentVolumeClaim: 'PersistentVolumeClaim 名稱', files: '檔案', filePath: '路徑', fileContent: '內容', retention: '保留', active: '啟用' },
      hints: { persistentVolumeClaim: '執行命名空間入面一個已經存在嘅 Claim。只有用 Kubernetes Job 執行器嘅部署先可以用呢個工作區；內容會喺每次執行之間保留。' },
      errors: { claimName: '請用細楷字母、數字、連字號同句點，開頭同結尾要係字母或者數字。' }
    },
    modelPrices: {
      ...{"title": "模型價格", "subtitle": "執行器冇報告費用時，用操作員設定嘅美元費率估算。已報告費用（包括零）優先。", "add": "新增模型價格", "create": "建立模型價格", "edit": "編輯模型價格", "view": "模型價格詳情", "deleteTitle": "刪除模型價格", "emptyTitle": "未有模型價格", "emptyBody": "為執行器同實際使用嘅精確模型名稱新增價格。唔會預設供應商費率。"},
      columns: {"name": "名稱", "active": "啟用", "id": "ID", "createdUtc": "建立時間", "model": "實際使用嘅模型", "harnessType": "執行器", "inputUsdPerMillion": "輸入美元 / 百萬權杖", "outputUsdPerMillion": "輸出美元 / 百萬權杖"},
      fields: {"name": "名稱", "description": "描述", "active": "啟用", "model": "實際使用嘅模型", "harnessType": "執行器", "inputUsdPerMillion": "輸入美元 / 百萬權杖", "outputUsdPerMillion": "輸出美元 / 百萬權杖", "cachedInputUsdPerMillion": "快取輸入美元 / 百萬權杖", "reasoningUsdPerMillion": "推理美元 / 百萬權杖", "inputIncludesCachedTokens": "輸入計數包含快取權杖", "outputIncludesReasoningTokens": "輸出計數包含推理權杖"},
      hints: {"cachedInputUsdPerMillion": "留空會用對應嘅輸入或輸出費率。零代表免費。", "reasoningUsdPerMillion": "留空會用對應嘅輸入或輸出費率。零代表免費。", "inputIncludesCachedTokens": "輸入計數包含快取權杖時啟用。Claude Code會分開報告快取讀取，應該停用呢項。", "outputIncludesReasoningTokens": "輸出計數包含推理權杖時啟用。先扣除已包含嘅子計數，再套用單獨費率。"},
      errors: {"rate": "請輸入0至1,000,000,000之間嘅有限費率。零係有效值。", "model": "請輸入1至256個字元、冇控制字元嘅精確模型名稱。"}
    },
    usageQuotas: {"title": "使用配額", "subtitle": "租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "add": "新增使用配額", "create": "建立使用配額", "edit": "編輯使用配額", "view": "使用配額詳情", "deleteTitle": "刪除使用配額", "emptyTitle": "未有使用配額", "emptyBody": "為租戶、代理或者部署新增配額。留空嘅限制代表無限制。", "columns": {"name": "名稱", "active": "啟用", "id": "ID", "createdUtc": "建立時間", "scope": "範圍", "resourceId": "目標資源", "dailyRunLimit": "每UTC日執行數", "dailyTokenLimit": "每UTC日權杖數", "dailyCostUsdLimit": "每UTC日已知美元", "maxConcurrentRuns": "最多活躍執行數", "enforcementEnabled": "套用限制"}, "fields": {"name": "名稱", "description": "描述", "active": "啟用", "scope": "範圍", "resourceId": "目標資源", "dailyRunLimit": "每UTC日執行數", "dailyTokenLimit": "每UTC日權杖數", "dailyCostUsdLimit": "每UTC日已知美元", "maxConcurrentRuns": "最多活躍執行數", "enforcementEnabled": "套用限制"}, "hints": {"dailyRunLimit": "留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。 只有啟用限制套用之後先會套用限制。", "dailyTokenLimit": "留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。 只有啟用限制套用之後先會套用限制。", "dailyCostUsdLimit": "留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。 只有啟用限制套用之後先會套用限制。", "maxConcurrentRuns": "留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。 只有啟用限制套用之後先會套用限制。", "resourceId": "為租戶、代理或者部署新增配額。留空嘅限制代表無限制。", "enforcementEnabled": "預設關閉。明確啟用之後，先會喺達到限制時拒絕執行，同降低支援嘅執行器預算。關閉時只記錄使用量，唔影響執行。"}, "errors": {"limit": "請輸入欄位範圍內嘅非負限制。計數必須係整數。"}, "incomplete": "成本統計唔完整：{{count}} 個已完成執行冇報告或估算成本。只有啟用限制套用之後先會套用限制；缺少成本本身唔會阻止執行。", "actions": {"usage": "每日使用量"}, "usage": {"windowStartUtc": "視窗開始 (UTC)", "windowEndUtc": "每日重設 (UTC)", "runsUsed": "已接收執行", "tokensUsed": "已完成權杖數", "costUsd": "已知費用 (USD)", "unknownCostRuns": "缺少費用嘅執行", "activeRuns": "活躍執行"}},
    artifactStores: {
      ...rp('成品存放區', '存放執行產生嘅檔案嘅地方。', '新增成品存放區', '建立成品存放區', '編輯成品存放區', '成品存放區詳情', '刪除成品存放區', '仲未有成品存放區', '建立一個成品存放區嚟保存執行輸出。'),
      columns: { name: '名稱', kind: '種類', description: '描述', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: { name: '名稱', kind: '種類', description: '描述', active: '啟用' }
    },
    agents: {
      deleteWithDeployments_other: '確定要刪除「{{name}}」同佢嘅 {{count}} 個部署？下面啲部署都會一齊刪咗。刪咗就冇得復原。',
      deleteWithDeployments_one: '確定要刪除「{{name}}」同佢嘅 {{count}} 個部署？下面個部署都會一齊刪咗。刪咗就冇得復原。',
      deleteNoDeployments: '確定要刪除「{{name}}」？佢冇任何部署。刪咗就冇得復原。',
      ...rp('代理程式', '經 REST、MCP 同 A2A 公開嘅具名功能。佢哋點樣運行由部署決定。', '新增代理程式', '建立代理程式', '編輯代理程式', '代理程式詳情', '刪除代理程式', '仲未有代理程式', '新增一個代理程式，或者喺「配置 > 清單」套用範例清單。'),
      sections: { identity: '身份', exposure: '公開方式', io: '輸入同輸出', delegation: '委派' },
      columns: { name: '名稱', displayName: '顯示名稱', kind: '種類', exposure: '公開方式', delegationMode: '委派', tags: '標記', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: {
        name: '名稱',
        displayName: '顯示名稱',
        description: '描述',
        kind: '種類',
        agentVersion: '版本',
        tags: '標記',
        remoteProtocol: '遠端協定',
        remoteEndpointUrl: '遠端端點 URL',
        exposeA2A: '經 A2A 公開',
        exposeMcpTool: '公開做獨立 MCP 工具',
        mcpToolName: 'MCP 工具名稱',
        skills: 'A2A 技能',
        skillId: '技能 ID',
        skillName: '名稱',
        skillDescription: '描述',
        inputMode: '輸入模式',
        inputSchema: '輸入 JSON Schema',
        outputSchema: '輸出 JSON Schema',
        delegationMode: '委派',
        delegationAllowList: '可以呼叫嘅代理程式',
        delegationMaxDepth: '最大深度',
        delegationAllowRecursion: '允許遞迴',
        active: '啟用'
      },
      hints: { name: '細楷字母、數字同連字號。會用喺 URL 同 A2A 卡入面。' },
      errors: { dnsName: '請用細楷字母、數字同連字號，開頭同結尾一定要係字母或者數字。' }
    },
    deployments: {
      approvalsOn_one: '開咗，{{count}} 條規則',
      approvalsOn_other: '開咗，{{count}} 條規則',
      approvalsOff: '關閉',
      promptRoles: { Repair: '結構化輸出修復', DelegatedTask: '委派執行嘅任務包裝', Task: '任務包裝', System: '系統提示', ConversationFallback: '對話回退（紀錄）' },
      ...rp('部署', '將代理程式綁定到 連線、提示、機密、MCP 伺服器、排程放置同限制。', '新增部署', '建立部署', '編輯部署', '部署詳情', '刪除部署', '仲未有部署', '建立一個部署，等代理程式可以執行。'),
      steps: { approvals: '批核', basics: '基本', harness: 'Harness', prompts: '提示', resources: '資源', overrides: '覆寫', placement: '排程放置同限制' },
      columns: { approvalsEnabled: '批核', name: '名稱', agentId: '代理程式', harnessProfileId: '連線', model: '模型', executor: '執行器', weight: '權重', configVersion: '配置版本', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: {
        approvalsEnabled: '工具呼叫前先問（批核）',
        approvalDefaultAction: '冇規則符合嘅時候',
        approvalTimeoutSeconds: '批核逾時（秒）',
        approvalTimeoutDecision: '冇人回應嘅決定',
        approvalRules: '批核規則',
        ruleAction: '動作',
        rulePattern: '規則',
        ruleInputPattern: '輸入模式',
        ruleDescription: '描述',
        approvalTest: '測試工具呼叫',
        name: '名稱',
        agentId: '代理程式',
        description: '描述',
        weight: '流量權重',
        active: '啟用',
        harnessProfileId: '連線',
        model: '模型',
        fallbackModel: '後備模型',
        effort: '投入程度',
        maxTurns: '最多回合',
        maxBudgetUsd: '最高預算（USD）',
        parameters: '參數',
        paramName: '名稱',
        paramValue: '值',
        promptBindings: '提示綁定',
        promptRole: '角色',
        template: '範本',
        pinnedVersion: '固定版本',
        resourceBindings: '資源綁定',
        bindingKind: '種類',
        alias: '別名',
        resource: '資源',
        workspaceTemplateId: '工作區範本',
        artifactStoreId: '成品存放區',
        argumentOverrides: '參數覆寫',
        operation: '操作',
        match: '比對',
        argTemplate: '範本',
        condition: '條件',
        environmentOverrides: '環境覆寫',
        envName: '名稱',
        envValue: '值範本',
        isSecret: '機密',
        fileOverrides: '檔案覆寫',
        allowedRunOverrides: '呼叫者每次執行可以設定嘅覆寫',
        validation: '驗證',
        pattern: '模式或者數值',
        nodePoolId: '節點池',
        nodeSelector: '節點選擇器',
        maxConcurrentRuns: '最大同時執行數',
        timeoutSeconds: '逾時（秒）',
        maxAttempts: '最多嘗試次數',
        repetitionGuard: '重複防護',
        maxAssistantChars: '最大助理字元數',
        noProgressSeconds: '冇進展逾時（秒）',
        executor: '執行器',
        podCpuRequest: 'CPU 請求',
        podCpuLimit: 'CPU 上限',
        podMemoryRequest: '記憶體請求',
        podMemoryLimit: '記憶體上限',
        podEphemeralStorageRequest: '臨時儲存請求',
        podEphemeralStorageLimit: '臨時儲存上限'
      },
      hints: {
        approvalsEnabled: '適用於 Claude Code 設定檔，同埋用 Codex app-server 嘅設定檔。其他 Harness 冇批核掛鈎，所以伺服器會拒絕佢哋用呢個設定。',
        approvalDefaultAction: '「問人」會喺批核收件匣度等，直至有人決定或者過咗逾時時間。',
        approvalTimeoutSeconds: '由 10 至 3,600 秒。留空就用 300。',
        approvalRules: '「拒絕」凌駕「問人」，「問人」凌駕「允許」。例子：Bash(npm test)、Bash(npm run *)、Edit(src/**)、WebFetch(domain:example.com)、mcp__github__*。',
        secretsKinds: '連線 {{profile}} 需要任何一個類型係 {{kinds}} 嘅機密。用咩別名綁定都得。',
        secretsAliases: '連線 {{profile}} 會讀用呢啲別名綁定嘅機密：{{aliases}}。',
        secretsNone: '連線 {{profile}} 唔會讀任何機密，所以唔使綁定機密。',
        promptBindings: '將提示角色（System、Task、DelegatedTask，同 連線用到嘅任何角色）對應到範本。版本留空就會跟最新版本。',
        resourceBindings: '別名會變成範本變數，例如 {{secret.anthropic}}。',
        weight: '冇指明部署嘅請求，會按權重分配畀啟用中嘅部署。',
        maxConcurrentRuns: '0 即係冇上限。',
        timeoutCap: '叢集設定 {{setting}} 將每個執行限制喺 {{value}} 秒。',
        zeroUnlimited: '0 即係唔設上限。',
        zeroOff: '0 即係熄咗呢個防護。',
        guardDefault: '留空就用 {{setting}} 嘅叢集預設值 {{value}}。',
        guardDefaultUnknown: '留空就用叢集設定 {{setting}}。',
        guardOwn: '已經喺呢個部署設定咗。叢集預設值（{{setting}}）係 {{value}}。',
        guardOwnUnknown: '已經喺呢個部署設定咗，唔用叢集設定 {{setting}}。',
        guardFollowing: '跟緊 {{setting}} 嘅叢集預設值 {{value}}。',
        executorInherit: '留空就用節點池嘅預設值：{{executor}}。',
        executorSet: '程序喺 worker 入面執行 harness；Kubernetes Job 就喺佢自己嘅 Pod 入面執行。',
        podCpuRequest: 'Pod 資源只適用於 Kubernetes Job 執行。請用 Kubernetes 數量，例如 500m、2、512Mi 或者 4Gi；留空就用 worker 預設值。'
      },
      actions: { addRule: '新增規則', compilePreview: '編譯預覽', test: '測試調用', useClusterDefault: '用叢集預設值' },
      sections: {
        guards: '執行防護',
        execution: '執行器同 Pod 資源'
      },
      placeholders: {
        ruleInputPattern: '可選，用嚟比對輸入 JSON 嘅正規表達式',
        clusterDefault: '叢集預設值（{{value}}）',
        clusterDefaultUnknown: '叢集預設值'
      },
      executorInherit: '節點池預設值',
      executorInheritShort: '節點池預設',
      errors: { rulePatternRequired: '請輸入規則模式。', rulePatternOneLine: '規則模式一定要寫喺同一行。', rulePatternTooLong: '規則模式最多只可以有 1,000 個字元。', tooManyRules: '一個部署最多只可以有 500 條批核規則。', approvalTimeout: '請輸入 10 至 3,600 之間嘅整數秒數。', quantity: '請用 Kubernetes 數量，例如 500m、2、512Mi 或者 4Gi。' },
      guardStates: {
        on: '開',
        off: '熄'
      }
    },
    nodePools: {
      ...rp('節點池', '按標籤將工作節點分組，亦可以專門分配畀指定租用戶。', '新增節點池', '建立節點池', '編輯節點池', '節點池詳情', '刪除節點池', '仲未有節點池', '建立一個節點池嚟預留專用容量。'),
      allTenants: '所有租用戶',
      columns: { name: '名稱', description: '描述', tenants: '租用戶', defaultExecutor: '預設執行器', active: '啟用', id: 'ID', createdUtc: '建立時間' },
      fields: { name: '名稱', description: '描述', defaultExecutor: '預設執行器', tenants: '允許嘅租用戶 ID', active: '啟用' },
      hints: { tenants: '留空就允許所有租用戶。' }
    },
    runs: {
      ...rp('執行', '每次代理程式調用，連同佢嘅狀態、節點、時長同結果。', '新增執行', '建立執行', '編輯執行', '執行詳情', '刪除執行', '仲未有執行', '調用一個代理程式就會開始一次執行。'),
      columns: {
        approvalWaitMs: '批核等候',
        delegationWaitMs: '委派等候時間',
        timeToFirstTokenExcludingDelegationMs: 'TTFT（唔計委派）',
        id: '執行',
        agentName: '代理程式',
        status: '狀態',
        outcome: '結果',
        harnessType: 'Harness',
        leaseNodeName: '節點',
        timeToFirstTokenMs: 'TTFT',
        streamingMs: '串流',
        executionMs: '時長',
        queueMs: '排隊時間',
        totalMs: '總時間',
        inputTokens: '輸入 Token',
        outputTokens: '輸出 Token',
        cachedTokens: '快取 Token',
        reasoningTokens: '推理 Token',
        outputTokensPerSecond: 'Token/秒',
        costUsd: '成本',
        toolCallCount: '工具呼叫',
        depth: '深度',
        createdUtc: '建立時間',
        conversationId: '對話'
      },
      actions: { cancel: '取消執行', retry: '重試執行' },
      toasts: { cancelRequested: '已要求取消。', retried: '已開始重試。' },
      turn: '第 {{turn}} 輪'
    },
    nodes: {
      ...rp('節點', '租用同執行任務嘅工作節點。維護之前請先封鎖或者清空節點。', '新增節點', '建立節點', '編輯節點', '節點詳情', '刪除節點', '仲未有節點', '工作節點啟動嗰陣會自動登記。請部署 worker StatefulSet，或者喺本機運行 Garrison.Worker。'),
      columns: { name: '名稱', status: '狀態', capacity: '執行', harnesses: 'Harness', executors: '執行器', containerized: '容器化', labels: '標籤', nodeVersion: '版本', lastHeartbeatUtc: '最後心跳', id: 'ID' },
      fields: { address: '地址', maxConcurrentRuns: '容量', childReserveSlots: '子執行預留', maxResidentWaiters: '最多等緊嘅執行', activeRuns: '進行中嘅執行', capabilities: '能力', detectedVersion: '版本', available: '可用', detail: '詳情' },
      actions: { cordon: '封鎖', uncordon: '解除封鎖', drain: '清空', runs: '睇執行', grafana: '喺 Grafana 打開' },
      toasts: { cordoned: '節點已封鎖。', uncordoned: '節點已解除封鎖。', draining: '節點清空緊。' }
    },
    controlNodes: {
      ...rp('控制平面', '提供 API、MCP 同 A2A，並且排程執行嘅伺服器副本。每個副本會自己登記，每 5 秒發一次心跳。', '新增控制節點', '建立控制節點', '編輯控制節點', '控制節點詳情', '刪除控制節點', '冇回報任何控制節點', '伺服器副本一啟動，控制節點就會喺度出現。比呢個主控台舊嘅伺服器唔會回報控制節點。'),
      columns: { name: '名稱', status: '狀態', version: '版本', schemaVersion: '結構版本', backplane: '事件匯流排', uptime: '運行時間', lastHeartbeatUtc: '最後心跳', activeRequests: '請求', openStreams: '串流', heldLongPolls: '長輪詢', address: '位址', hostname: '主機名稱', startedUtc: '啟動時間', id: 'ID' },
      fields: { name: '名稱', id: '節點 ID', hostname: '主機名稱', address: '位址', isLeader: '領導者', leaderEpoch: '領導者紀元', version: '版本', schemaVersion: '資料庫結構版本', backplane: '事件匯流排', startedUtc: '啟動時間', uptime: '運行時間', lastHeartbeatUtc: '最後心跳', activeRequests: '處理緊嘅請求', openStreams: '開咗嘅串流', heldLongPolls: '保留緊嘅長輪詢', respondingNodeId: '回應嘅副本' },
      leader: '領導者',
      stale: '冇心跳',
      answeredBy: '邊個副本回應：{{node}}',
      answeredByLeader: '邊個副本回應：{{node}}（領導者）',
      actions: { grafana: '喺 Grafana 打開' }
    },
    audit: {
      ...rp('審計', '呢個租用戶嘅驗證、授權同配置事件。', '新增記錄', '建立記錄', '編輯記錄', '審計記錄詳情', '刪除記錄', '仲未有審計記錄', '當有人或者代理程式用 Garrison，保安事件就會喺度出現。'),
      emptyTitle: '仲未有審計記錄',
      columns: { createdUtc: '時間', eventType: '事件', principalName: '主體', resource: '資源', reason: '原因', sourceIp: '來源 IP', id: 'ID' },
      fields: {
        eventType: '事件',
        principalType: '主體類型',
        principalName: '主體',
        principalId: '主體 ID',
        resourceType: '資源類型',
        resourceId: '資源 ID',
        operation: '操作',
        method: '方法',
        path: '路徑',
        authResult: '驗證結果',
        authorizationResult: '授權結果',
        reason: '原因',
        bypassReason: '略過原因',
        statusCode: '狀態碼',
        sourceIp: '來源 IP',
        requestId: '請求 ID',
        createdUtc: '時間'
      }
    },
    manifestApplies: {
      ...rp('套用記錄', '每次清單套用同試行，連同每份文件嘅結果。', '新增記錄', '建立記錄', '編輯記錄', '套用詳情', '刪除記錄', '仲未有套用記錄', '你套用或者試行一份清單之後，記錄就會喺度出現。'),
      columns: { createdUtc: '時間', principalName: '套用者', dryRun: '試行', counts: '結果' }
    },
    conversations: {
      title: '對話',
      subtitle: '與代理程式嘅多輪交流。每一輪都係一次執行，會恢復上一輪嘅 Harness 工作階段。',
      add: '新增對話',
      create: '建立對話',
      edit: '編輯對話',
      view: '對話詳細資料',
      deleteTitle: '刪除對話',
      emptyTitle: '仲冇對話',
      emptyBody: '在「調用」頁面選擇「開始新對話」來建立一個，或傳送 A2A 訊息：每個 A2A 情境都係一個對話。',
      untitled: '未命名對話',
      columns: {
        title: '標題',
        agentName: '代理程式',
        state: '狀態',
        turnCount: '輪數',
        affinityNodeName: '親和節點',
        fallbackCount: '回退次數',
        lastFallbackReason: '最近一次回退',
        harnessType: 'Harness',
        callerName: '發起者',
        contextId: '情境 ID',
        sessionId: '工作階段 ID',
        lastActivityUtc: '最近活動',
        createdUtc: '建立時間',
        id: 'ID'
      },
      states: {
        busy: '處理中',
        idle: '閒置'
      },
      actions: {
        continue: '繼續',
        runs: '以執行形式睇各輪'
      }
    }
  },
  views: {
    approvalDetail: {
      title: '批核',
      titleWithTool: '{{tool}} 嘅批核',
      backToInbox: '所有批核',
      pending: '等緊有人允許或者拒絕呢個工具呼叫。',
      pendingExpires: '等緊有人處理。如果冇人決定，佢會喺 {{when}} 到期，並用 {{decision}} 呢個決定。',
      request: '要求',
      rules: '規則',
      noRule: '冇規則符合',
      noInput: '冇記錄到任何輸入。',
      notFoundTitle: '搵唔到批核',
      notFoundBody: '佢可能屬於另一個租用戶，或者 ID 唔啱。'
    },
    home: {
      observabilityState: { reachable: '連得到', unreachable: '連唔到', checking: '檢查緊', unknown: '狀態未知' },
      observabilityVersion: '版本 {{version}}',
      observabilityOpen: '打開 {{service}}',
      kpisGrafana: '喺 Grafana 打開總覽',
      grafanaDashboards: 'Grafana 儀表板',
      grafanaSections: { overview: '總覽', http: 'HTTP API', runs: '執行', agents: '代理程式', models: '模型同權杖', workers: '工作節點', kubernetes: 'Kubernetes 執行器', protocols: '協定', scheduler: '排程器同佇列', database: '資料庫', controlPlane: '控制平面', security: '安全同驗證', integrations: '整合', logs: '日誌同追蹤', autonomy: '自主' },
      observabilitySetup: '設定可觀測性',
      observabilityNone: '呢個環境冇設定任何可觀測性服務（Grafana、Prometheus、Tempo 或者 Loki）。',
      observability: '可觀測性',
      title: '主頁',
      subtitle: '你啲代理程式同工作節點而家做緊乜。',
      lastLoaded: '{{time}} 更新',
      partial: '有啲面板載入唔到，顯示嘅數值唔齊全。',
      getStartedTitle: '仲未有你自己嘅代理程式',
      getStartedBody: '設定精靈會幫你加一個憑證、套用一個範例代理程式，再行一次測試。',
      runSetup: '開始設定',
      kpis: {
        agents: '代理程式',
        deployments: '部署',
        activeRuns: '進行中嘅執行',
        queued: '排隊中',
        succeeded: '成功',
        failed: '失敗',
        nodes: '就緒節點',
        controlNodes: '控制平面就緒',
        nodesNote: '就緒 / 總數',
        last24h: '過去 24 小時'
      },
      requestActivity: 'API 請求活動',
      nodesTitle: '節點',
      noNodesTitle: '未有登記咗嘅工作節點',
      noNodesBody: '啟動 Garrison.Worker，或者擴展 worker StatefulSet。節點會自己登記。',
      nodeLoad: '{{active}} / {{max}} 個執行',
      controlPlaneSection: '控制平面',
      workersSection: '工作節點',
      openControlPlane: '睇晒全部',
      openWorkers: '睇晒全部',
      noControlNodes: '仲未有控制節點登記。',
      controlNodesUnavailable: '顯示唔到控制節點：伺服器比呢個主控台舊，或者你冇權讀取節點。',
      recentFailures: '最近失敗',
      noFailures: '最近冇失敗嘅執行。',
      cta: {
        title: '常用操作',
        invoke: '調用代理程式',
        addAgent: '新增代理程式',
        applyManifest: '套用清單',
        inspectRuns: '檢查執行',
        nodes: '檢查工作節點',
        apiExplorer: '打開 API 探索器',
        analytics: '睇執行分析'
      },
      externalServices: '外部服務',
      externalServicesNote: '隨附嘅可觀測性工具。分享呢個部署之前，請改咗預設憑證先。',
      externalServicesNone: '呢個部署冇設定任何外部服務。',
      credentials: '預設憑證',
      services: { loki: 'Loki', grafana: 'Grafana', prometheus: 'Prometheus', tempo: 'Tempo' }
    },
    markdown: {
      showRaw: '顯示原始文字',
      showRendered: '顯示格式化內容'
    },
    invoke: {
      stream: {
        tabsLabel: '回應檢視',
        cardLabel: '執行輸出',
        preview: '預覽',
        response: '回應',
        starting: '開緊執行...',
        live: '即時',
        finished: '完成咗',
        elapsed: '用咗時間',
        firstToken: '第一個 Token',
        tokensPerSecond: '速度',
        finishedHint: '執行完成咗。',
        showResponse: '睇回應',
        reasoning: '推理過程',
        waiting: '等緊輸出...',
        waitingCodex: '等緊輸出。Codex 會喺完成嗰陣一次過送出答案。',
        codexNote: 'Codex 唔支援串流：執行完咗嗰陣，答案會一次過喺呢度出現。',
        noText: '呢次執行冇串流文字。結果喺「回應」分頁度。',
        jump: '跳去最新',
        tool: {
          running: '執行緊',
          ok: '成功',
          failed: '失敗'
        }
      },
      noDeployment: '呢個代理程式冇權重大過零嘅啟用部署，所以調用會俾人拒絕。請喺「部署」分頁加一個部署，或者調高某個部署嘅權重。',
      title: '調用',
      subtitle: '傳訊息畀代理程式，即時睇住對話記錄串流出嚟。',
      request: '請求',
      agent: '代理程式',
      deployment: '部署',
      weighted: '任何啟用中嘅部署（按權重）',
      default: '部署預設值',
      message: '訊息',
      messagePlaceholder: '你想代理程式做乜？',
      shortcut: '撳 Ctrl+Enter 或者 Cmd+Enter 就可以傳送。',
      send: '傳送',
      sending: '傳送緊...',
      openRun: '打開執行',
      idleTitle: '仲未有執行',
      idleBody: '傳一個訊息就會開始執行，對話記錄會喺度即時串流出嚟。',
      noAgentsTitle: '冇代理程式可以調用',
      noAgentsBody: '建立一個代理程式同一個部署，或者套用範例清單。',
      applySample: '去清單',
      stopOnLeave: '離開時停止執行',
      cancel: '取消執行',
      cancelling: '取消緊...',
      timeLimit: '時間限制',
      timeLimitPlaceholder: '部署預設值',
      timeLimitClear: '用返預設值',
      timeLimitRange: '容許範圍：{{min}} 至 {{max}}。',
      timeLimitAny: '執行喺逾時之前可以用嘅秒數。',
      timeLimitCap: '叢集會喺 {{max}} 之後停止每個執行。',
      timeLimitErrors: {
        notInteger: '請輸入整數秒數。',
        range: '請輸入 {{min}} 至 {{max}} 之間嘅時間限制。',
        aboveCap: '叢集每個執行最多容許 {{max}}。'
      },
      timeUnits: {
        seconds: '{{value}} 秒',
        minutes: '{{value}} 分鐘',
        hours: '{{value}} 小時',
        secondsWord: '秒'
      },
      conversation: {
        mode: '對話',
        modes: {
          none: '單次執行（唔用對話）',
          start: '開始新對話',
          continue: '繼續對話'
        },
        pick: '要繼續嘅對話',
        choose: '選擇對話',
        option: '{{title}}（輪數：{{turns}}）',
        pinned: '每一輪都在對話第一輪嘅部署上執行，因此呢度冇辦法選擇部署。',
        busy: '呢個對話仲喺度處理上一輪。在該執行結束之前，新嘅訊息會被拒絕。',
        open: '打開對話（第 {{turn}} 輪）'
      }
    },
    runDetail: {
      awaitingApproval_one: '呢個執行等緊有人批核 {{count}} 個工具呼叫。',
      awaitingApproval_other: '呢個執行等緊有人批核 {{count}} 個工具呼叫。',
      reviewApprovals: '審閱',
      approvals_one: '批核（{{count}}）',
      approvals_other: '批核（{{count}}）',
      noApprovals: '呢個執行未有要求過任何批核。',
      openApproval: '打開批核',
      viewTrace: '睇追蹤',
      viewLogs: '睇日誌',
      traceId: '追蹤 ID',
      deploymentDeleted: '呢個執行用嘅部署已經刪咗，所以冇得重試。請再調用代理程式 {{agent}} 一次。',
      templatesUsed: '用咗嘅範本',
      agentDeleted: '代理程式 {{agent}} 已經唔存在，所以呢個執行冇得重試。佢嘅記錄、對話記錄同遙測仍然可以喺度睇。',
      title: '執行',
      titleWithAgent: '{{agent}} 嘅執行',
      deployment: '部署',
      model: '實際使用模型',
      tokensLabel: 'Token',
      tokens: '輸入 {{input}}，輸出 {{output}}',
      estimated: '估算',
      caller: '呼叫者',
      parent: '上層執行',
      attempt: '嘗試次數',
      outputSchema: '輸出結構',
      outputSchemaStates: {
        valid: '有效',
        validAfterRepair: '修復一次之後有效',
        invalid: '無效',
        invalidAfterRepair: '修復一次之後仍然無效'
      },
      started: '開始時間',
      completed: '完成時間',
      exitCode: '結束碼',
      transcript: '對話記錄',
      result: '結果',
      input: '輸入',
      stderr: 'Stderr',
      children_one: '子執行（{{count}}）',
      children_other: '子執行（{{count}}）',
      eventFilter: '顯示',
      eventCount_one: '{{count}} 個事件',
      eventCount_other: '{{count}} 個事件',
      noEvents: '仲未有事件。Harness 產生事件嗰陣就會喺度出現。',
      failed: '失敗',
      noResult: '呢次執行冇產生任何結果文字。',
      pending: '執行完成之後就會顯示結果。',
      structuredOutput: '結構化輸出',
      templateVersions: '用咗嘅提示範本版本',
      noStderr: '冇擷取到任何 stderr。',
      noChildren: '呢次執行冇委派畀其他代理程式。',
      confirmCancel: '確定要取消呢次執行？Harness 程序會喺佢嘅節點度停止。',
      notFoundTitle: '搵唔到呢次執行',
      notFoundBody: '佢可能已經被刪除，或者屬於另一個租用戶。',
      telemetry: {
        approvalNote: '呢個執行用咗 {{wait}} 等批核決定。執行時間包括呢段等候。',
        delegationNote: '呢個執行等咗委派執行 {{wait}}。第一個 Token 時間計埋呢段等候係 {{ttft}}，唔計就係 {{excluding}}；同唔委派嘅代理程式比較就要用後者。',
        title: '遙測',
        phases: '各階段執行時間',
        phase: { delegation: '等緊委派執行', queue: '排隊', startup: '啟動至第一個 Token', streaming: '串流', tail: '最後一個 Token 之後' },
        fields: {
          approvalWaitMs: '批核等候',
          delegationWaitMs: '委派等候時間',
          timeToFirstTokenExcludingDelegationMs: '第一個 Token 時間（唔計委派）',
          timeToFirstTokenMs: '第一個 Token 時間',
          streamingMs: '串流時間',
          executionMs: '執行時間',
          queueMs: '排隊時間',
          totalMs: '總時間',
          outputTokensPerSecond: '每秒輸出 Token',
          inputTokens: '輸入 Token',
          outputTokens: '輸出 Token',
          cachedTokens: '快取 Token',
          reasoningTokens: '推理 Token',
          toolCallCount: '工具呼叫',
          costUsd: '成本',
          firstTokenUtc: '第一個 Token 時間點',
          lastTokenUtc: '最後一個 Token 時間點'
        }
      },
      conversation: '對話',
      conversationSession: '工作階段',
      resumeSessionId: '恢復嘅工作階段',
      affinityNode: '親和節點',
      affinityUntil: '直到 {{time}}'
    },
    queue: {
      title: '隊列',
      subtitle: '按代理程式同 Harness 睇等緊節點、已租用同執行中嘅工作。',
      queued: '排隊中',
      leased: '已租用',
      running: '執行中',
      emptyTitle: '冇嘢等緊',
      emptyBody: '執行等緊工作節點嗰陣會喺度出現。'
    },
    agentDetail: {
      invoke: '調用',
      grafana: '喺 Grafana 打開',
      noActiveDeployment: '呢個代理程式冇啟用中嘅部署，所以調用會被拒絕。',
      deployments_one: '部署（{{count}}）',
      deployments_other: '部署（{{count}}）',
      recentRuns: '最近執行',
      card: 'A2A 卡',
      traffic: '流量分佈',
      noDeploymentsTitle: '冇部署',
      noDeploymentsBody: '建立一個部署，將呢個代理程式綁定到 Harness。',
      noRuns: '呢個代理程式仲未執行過。',
      selectionNote: '每次冇指明部署嘅調用，都會按權重比例隨機揀一個啟用中嘅部署。',
      manageDeployments: '管理部署',
      conversations: '對話'
    },
    templateEditor: {
      cloneToEdit: '複製一份嚟改',
      builtInReadOnly: '內置範本係唯讀嘅，所以呢度所有欄位都鎖咗。複製一份就可以攞到可以編輯嘅副本。',
      renameHint: '你可以幫呢個範本改名。部署用 ID 參照佢，所以綁定唔受影響；不過用名稱引入佢嘅範本就要自己手動更新。',
      cloneDialog: { taken: '已經有個叫 {{name}} 嘅範本。請揀過第二個名。', reserved: '以 builtin/ 開頭嘅名係留畀內置範本用嘅。', hint: '之後可以喺副本嘅頁面改名。', name: '副本名稱', body: '副本會用而家嘅內容做第 1 版，之後可以編輯、改名同刪除。', title: '複製 {{name}}' },
      newTitle: '新提示範本',
      subtitle: '寫好範本，用範例上下文預覽，然後儲存。',
      builtInNote: '內置範本係唯讀嘅。想自訂就複製一份，或者重設返原本隨附嘅內容。',
      content: '內容',
      changeNote: '變更備註',
      syntaxHint: '語法：{{variable}}、{{value | default: "x"}}、{{#if x}}...{{else}}...{{/if}}、{{#each list}}...{{/each}}、{{> template-name}}。',
      variables: '用咗嘅變數',
      noVariables: '冇引用任何變數。',
      preview: '即時預覽',
      sampleContext: '範例上下文（JSON）',
      rendered: '渲染結果',
      previewEmpty: '渲染出嚟嘅文字會喺度顯示。',
      missing: '缺少變數：{{list}}',
      versions_one: '版本（{{count}}）',
      versions_other: '版本（{{count}}）',
      noVersions: '仲未有已儲存嘅版本。',
      version: '版本',
      note: '備註',
      author: '作者',
      diff: '差異',
      restore: '還原',
      diffTitle: '版本 {{version}} 同編輯器內容比較',
      current: '編輯器',
      reset: '重設為預設',
      savedVersion: '已儲存新版本。',
      restored: '已還原版本 {{version}}。',
      resetDone: '已重設返原本隨附嘅內容。',
      confirm: {
        restoreTitle: '還原版本',
        restoreMessage: '確定要還原版本 {{version}}？目前嘅內容會保留喺歷史記錄。',
        resetTitle: '重設範本',
        resetMessage: '確定要將「{{name}}」重設返原本隨附嘅內容？',
        deleteTitle: '刪除範本',
        deleteMessage: '確定要刪除「{{name}}」？綁定咗佢嘅部署會編譯失敗。'
      }
    },
    manifests: {
      warnings_one: '{{count}} 個警告',
      warnings_other: '{{count}} 個警告',
      planned: '預計結果：{{result}}',
      changes: { count_other: '有 {{count}} 個欄位會改。', count_one: '有 {{count}} 個欄位會改。', empty: '（空白）', after: '改之後', before: '改之前', field: '欄位' },
      title: '清單',
      subtitle: '以程式碼形式套用配置。試行只會驗證，唔會寫入。',
      applyTab: '套用',
      exportTab: '匯出',
      historyTab: '記錄',
      upload: '上載檔案',
      loadSample: '載入範例',
      document: '清單（YAML 或者 JSON，可以有多份文件）',
      dryRun: '試行',
      apply: '套用',
      validated: '驗證完成。',
      applied: '已套用清單。',
      results: '結果',
      dryRunResults: '試行結果',
      kind: '種類',
      name: '名稱',
      result: '結果',
      message: '訊息',
      confirmTitle: '套用清單',
      confirmMessage: '確定要將呢份清單入面每份文件套用到目前嘅租用戶？',
      exportHelp: '匯出呢個租用戶嘅配置。機密數值永遠唔會匯出。',
      export: '匯出',
      download: '下載',
      counts: '{{created}} 個已建立，{{updated}} 個已更新，{{unchanged}} 個冇變更，{{failed}} 個失敗'
    },
    requests: {
      grafana: 'Grafana 嘅 HTTP 儀表板',
      title: '請求記錄',
      subtitle: '擷取咗嘅 API 流量。可以深入睇任何請求，同埋管理保留期。',
      kpis: { total: '保留咗嘅請求', success: '成功', failure: '失敗', avgDuration: '平均時長' },
      columns: { time: '時間', method: '方法', path: '路徑', status: '狀態', duration: '時長', principal: '主體' },
      bulkDeleteTitle: '刪除請求記錄',
      bulkDeleteMessage: '確定要刪除符合目前篩選條件嘅全部 {{count}} 個請求？',
      bulkDeleteAll: '刪除所有符合嘅',
      deleteOneTitle: '刪除請求',
      deleteOneMessage: '確定要刪除請求 {{id}}？',
      deleted: '已刪除。',
      emptyTitle: '冇請求記錄',
      emptyBodyNoTraffic: '仲未保留到任何 API 流量。',
      emptyBodyNoMatch: '冇請求符合目前嘅篩選條件。'
    },
    explorer: {
      title: 'API 探索器',
      subtitle: '根據呢部伺服器嘅 OpenAPI 文件，對佢執行即時呼叫。',
      operations: '操作',
      selectOperation: '揀一個操作嚟建立請求。',
      selectOperationOption: '揀一個操作...',
      pathParams: '路徑參數',
      queryParams: '查詢參數',
      headers: '標頭',
      addHeader: '新增標頭',
      headerName: '標頭名稱',
      headerValue: '標頭 {{name}} 嘅值',
      removeHeader: '移除標頭 {{name}}',
      body: '請求內容',
      resolvedUrl: '解析後 URL',
      copyUrl: '複製 URL',
      execute: '執行',
      executing: '執行緊...',
      stop: '停止',
      streaming: '串流中',
      response: '回應',
      responseHeaders: '回應標頭',
      responseBody: '回應內容',
      snippets: '程式碼片段',
      history: '最近請求',
      historyEmpty: '最近冇請求。',
      loadHistory: '載入',
      deleteHistory: '刪除',
      clearHistory: '清除記錄',
      required: '必填',
      confirmTitle: '執行破壞性操作',
      confirmMessage: '呢個 {{method}} 請求可能會修改或者刪除資料。確定繼續？',
      noSpecTitle: '冇 OpenAPI 文件',
      noSpecBody: '呢部伺服器冇傳回可用嘅 /openapi.json 文件，所以 API 探索器列唔到操作。'
    },
    settings: {
      errors: { allowed: '請喺以下值之中揀一個：{{values}}。', boolean: '請揀 true 或者 false。', max: '請輸入唔多過 {{max}} 嘅值。', min: '請輸入唔少過 {{min}} 嘅值。', range: '請輸入 {{min}} 至 {{max}} 之間嘅值。', integer: '請輸入整數。', number: '請輸入數字。' },
      notSaved: '乜都冇儲存到。請改好標示咗嘅設定，再儲存一次。',
      title: '設定',
      subtitle: '嚟自設定檔嘅伺服器設定，同埋儲存喺資料庫嘅叢集設定。',
      readOnly: '你而家係以唯讀模式睇設定。只有系統管理員先可以改。',
      restartBanner: '有啲已儲存嘅變更要重新啟動之後先生效。',
      restarting: '伺服器重新啟動緊。呢一頁會自動重新連線。',
      restarted: '伺服器已經重新上線。',
      restartTimeout: '伺服器三分鐘內都冇返嚟。請檢查 Pod 狀態。',
      restart: '重新啟動伺服器',
      restartConfirmTitle: '重新啟動伺服器',
      restartConfirmMessage: '確定要即刻重新啟動呢個控制平面節點？進行中嘅請求會先處理完，控制台會自動重新連線。',
      savedLive: '設定已儲存同套用。',
      savedRestart: '設定已儲存。要重新啟動伺服器，所有變更先會生效。',
      live: '即時生效',
      restartRequired: '需要重新啟動',
      secretSet: '已設定（輸入新數值就會取代）',
      secretNotSet: '未設定',
      invalidNumber: '請輸入數字。',
      range: '允許範圍 {{min}} 至 {{max}}',
      testDatabase: '測試資料庫連線',
      testing: '測試緊...',
      dbOk: '連線成功',
      dbFailed: '連線失敗',
      unavailableTitle: '冇設定可以顯示',
      unavailableBody: '呢部伺服器冇傳回佢嘅設定。',
      sources: { File: '設定檔', Environment: '環境', ConfigMap: 'ConfigMap', Database: '叢集' },
      lockedBy: {
        Environment: '由環境變數設定，會以環境變數嘅值為準。',
        ConfigMap: '由 Kubernetes ConfigMap 管理。請喺你嘅清單入面改。',
        other: '呢個設定唔可以喺度編輯。'
      },
      groups: { Codex: 'Codex', Archive: '封存', General: '一般', Rest: 'REST', Mcp: 'MCP', Database: '資料庫', Logging: '日誌', Auth: '驗證', Security: '保安', RequestHistory: '請求記錄', Telemetry: '遙測', Cluster: '叢集', Scheduling: '排程', Runs: '執行', Audit: '審計', Runtime: '執行階段', Observability: '可觀測性' },
      fields: {
        Observability: {
          GrafanaUrl: 'Grafana URL',
          PrometheusUrl: 'Prometheus URL',
          LokiUrl: 'Loki URL',
          TempoUrl: 'Tempo URL',
          GrafanaInternalUrl: 'Grafana 內部 URL',
          PrometheusInternalUrl: 'Prometheus 內部 URL',
          LokiInternalUrl: 'Loki 內部 URL',
          TempoInternalUrl: 'Tempo 內部 URL'
        },
        Rest: {
          ExternalBaseUrl: '外部 REST URL',
          PublicBaseUrl: '畀執行用嘅內部 REST URL',
          Ssl: 'REST TLS 加密',
          Port: 'REST 連接埠',
          Hostname: 'REST 綁定主機名稱'
        },
        Mcp: {
          InternalPort: '內部 MCP 埠',
          SessionIdleTimeoutSeconds: 'MCP 工作階段閒置逾時（秒）',
          MaxToolWaitSeconds: 'MCP 工具最長等候時間（秒）',
          ExternalUrl: '外部 MCP URL',
          PublicUrl: '畀執行用嘅內部 MCP URL',
          Path: 'MCP 路徑',
          Port: 'MCP 連接埠',
          Hostname: 'MCP 綁定主機名稱',
          Enable: '啟用 MCP 伺服器'
        },
        Database: {
          MinPoolSize: '連線池最少連線數',
          ConnectionTimeoutSeconds: '等連線逾時（秒）',
          CommandTimeoutSeconds: '指令逾時（秒）',
          ConnectionIdleLifetimeSeconds: '閒置連線保留時間（秒）',
          MaxPoolSize: '連線池大小',
          Schema: '資料庫架構',
          Password: '資料庫密碼',
          Username: '資料庫用戶',
          DatabaseName: '資料庫名稱',
          Port: '資料庫連接埠',
          Host: '資料庫主機',
          Filename: 'Sqlite 檔案',
          Type: '資料庫類型'
        },
        Logging: {
          MinimumSeverity: '最低日誌嚴重程度',
          LogFilename: '日誌檔名',
          LogDirectory: '日誌目錄',
          FileLogging: '將日誌寫入檔案',
          ConsoleLogging: '將日誌輸出去主控台'
        },
        Auth: {
          RateLimitPerMinute: '每分鐘登入嘗試次數',
          PasswordHashIterations: '密碼雜湊迭代次數',
          SignedRequestSkewSeconds: '簽署要求容許嘅時鐘誤差（秒）',
          AdminApiKey: '管理員 API 金鑰',
          TokenLifetimeMinutes: '工作階段有效時間（分鐘）',
          SigningKey: '權杖簽署金鑰',
          Issuer: '權杖簽發者'
        },
        Security: {
          NodeSecretKey: '工作節點私密金鑰',
          NodeAccessKey: '工作節點存取金鑰',
          DefaultSecretKey: '預設私密金鑰',
          DefaultAccessKey: '預設存取金鑰',
          AdminPassword: '初始管理員密碼',
          AdminEmail: '初始管理員電郵',
          MasterKey: '機密加密主金鑰'
        },
        RequestHistory: {
          CaptureNodeProtocol: '記錄成功嘅工作節點協定請求',
          MaxResponseBodyBytes: '記錄嘅回應內容上限（位元組）',
          MaxRequestBodyBytes: '記錄嘅要求內容上限（位元組）',
          RetentionDays: '要求歷史保留日數',
          Enabled: '記錄要求歷史'
        },
        Telemetry: {
          OtlpEndpoint: 'OTLP 端點',
          OtlpEnable: '啟用 OTLP 匯出',
          PrometheusPort: 'Prometheus 連接埠',
          PrometheusEnable: '啟用 Prometheus 端點',
          ServiceName: '遙測服務名稱',
          Enabled: '啟用遙測'
        },
        Archive: {
          Directory: '封存目錄'
        },
        Cluster: {
          Backplane: '事件背板',
          BackplanePollMs: '背板輪詢間隔（毫秒）',
          ExpectedReplicas: '控制平面預期副本數目'
        },
        Scheduling: {
          EventPollMs: '事件輪詢間隔（毫秒）',
          InvocationWaitPollMs: '調用等待後備重讀間隔（毫秒）',
          NodeHeartbeatTimeoutMs: '節點心跳逾時（毫秒）',
          LeaseWaitMs: '租約長輪詢等候時間（毫秒）',
          LeaseDurationMs: '執行租約時長（毫秒）',
          PauseGraceMs: '主機暫停之後嘅寬限時間（毫秒）'
        },
        Runs: {
          EventRetentionDays: '執行事件保留日數',
          RetentionDays: '執行保留日數',
          MaxDelegationDepth: '最大委派深度',
          DelegationChildQueueDepth: '等緊嘅執行最多可以排隊嘅子執行數',
          DelegationRetryAfterSeconds: '委派容量用盡時嘅重試提示（秒）',
          DefaultTimeoutSeconds: '預設執行逾時（秒）'
        },
        Codex: {
          RefreshBeforeExpirySeconds: '到期前更新 Codex 登入（秒）',
          RefreshCheckIntervalSeconds: '背景檢查間隔（秒）',
          RefreshTimeoutSeconds: '登入更新逾時（秒）',
          TokenEndpoint: 'OAuth 權杖端點',
          ClientId: 'OAuth 用戶端 ID'
        },
        Runtime: {
          FailBlockedAfterSeconds: '受阻執行幾多秒之後當失敗',
          MaxRunSeconds: '最長執行時間（秒）',
          RepetitionGuard: '預設開啟重複防護',
          MaxAssistantChars: '預設最大助理字元數',
          NoProgressSeconds: '預設冇進展逾時（秒）',
          ConversationAffinityWaitMs: '對話親和等待時間（毫秒）',
          ConversationTranscriptTurns: '回退紀錄嘅輪數',
          ConversationTranscriptChars: '回退紀錄中每則訊息嘅字元數'
        },
        Audit: {
          RetentionDays: '審計保留日數'
        }
      }
    },
    analytics: {
      grafana: 'Grafana 嘅執行儀表板',
      deletedAgent: '已刪除嘅代理程式（{{id}}）',
      deletedDeployment: '已刪除嘅部署（{{id}}）',
      title: '分析',
      subtitle: '你啲執行隨時間有幾快、幾貴、幾可靠。',
      loading: '載入緊分析...',
      filters: { ttft: 'TTFT 唔計委派等候', range: '範圍', from: '由', to: '至', agentId: '代理程式', harnessType: 'Harness', deploymentId: '部署', model: '模型', groupBy: '分組方式' },
      allAgents: '所有代理程式',
      allHarnesses: '所有 Harness',
      allDeployments: '所有部署',
      allModels: '所有模型',
      unknownModel: '未知模型',
      groupBy: { none: '唔分組', agent: '代理程式', harness: 'Harness', model: '模型', harnessModel: 'Harness 同模型' },
      export: { window: '時間範圍：{{from}} 至 {{to}}' },
      usage: { title: '按 Harness 同模型劃分嘅用量', help: '範圍內每個 Harness 同模型組合隨時間嘅 Token 同成本，另外附一個明細表。' },
      breakdown: {
        title: 'Harness 按模型明細',
        columns: { harness: 'Harness', model: '模型', runs: '執行', inputTokens: '輸入 Token', outputTokens: '輸出 Token', cachedTokens: '快取 Token', reasoningTokens: '推理 Token', costUsd: '成本', timeToFirstTokenMsAvg: '平均 TTFT' }
      },
      rangeError: {
        incomplete: '自訂範圍要揀埋開始同結束時間。',
        reversed: '自訂範圍嘅開始時間一定要早過結束時間。'
      },
      truncated: '呢個範圍嘅執行數量多過伺服器一次請求可以彙總嘅數量，所以數字只係涵蓋咗部分。想要準確數字，請收窄範圍或者加篩選條件。',
      unavailableTitle: '呢部伺服器暫時未有分析功能',
      unavailableBody: '呢部伺服器冇提供執行分析端點。升級伺服器之後就可以喺度睇圖表。',
      emptyTitle: '呢個範圍冇執行',
      emptyBody: '冇嘢符合呢個範圍同篩選條件。可以擴闊範圍、清除篩選，或者調用一個代理程式。',
      noDataInChart: '揀咗嘅範圍入面，呢個圖表冇資料。',
      cards: {
        delegationWait: '平均委派等候時間',
        ttftExcludingDelegation: '平均 TTFT（唔計委派）',
        runs: '執行',
        runsNote: '{{succeeded}} 個成功，{{failed}} 個失敗',
        successRate: '成功率',
        ttft: '平均第一個 Token 時間',
        execution: '平均執行時間',
        queue: '平均排隊時間',
        tokens: 'Token',
        tokensNote: '輸入 {{input}}，輸出 {{output}}',
        throughput: '平均輸出速度',
        cost: '成本',
        toolCalls: '工具呼叫',
        p95: 'p95 {{value}}'
      },
      charts: {
        outcomes: { title: '執行結果', help: '每個時段按結束方式劃分嘅執行數量。' },
        ttft: { helpExcluding: '由 Harness 啟動到模型第一個輸出嘅時間，唔計等委派執行嘅時間。', title: '第一個 Token 時間', help: '由 Harness 啟動到模型第一次輸出，包括 CLI 啟動時間。' },
        duration: { title: '串流同執行時間', help: '串流係由模型第一次到最後一次輸出；執行係由程序啟動到結束。' },
        queue: { title: '排隊時間', help: '由排隊到被工作節點租用嘅時間。' },
        tokens: { title: 'Token', help: '每個時段嘅輸入、輸出、快取同推理 Token。' },
        throughput: { title: '每秒輸出 Token', help: '輸出 Token 除以串流時間，按每個時段平均。' },
        cost: { title: '成本', help: '每個時段報告嘅成本（美元）。' },
        toolCalls: { title: '工具呼叫', help: '每個時段嘅工具呼叫事件。' },
        usageTokens: { title: '按 Harness 同模型劃分嘅 Token', help: '每個時段嘅輸入加輸出 Token，按 Harness 同模型堆疊。' },
        usageCost: { title: '按 Harness 同模型劃分嘅成本', help: '每個時段報告嘅成本，按 Harness 同模型堆疊。' }
      },
      groupedTitle: '{{chart}}：{{metric}}',
      metrics: {
        delegationWaitMsAvg: '委派等候時間（平均）',
        timeToFirstTokenExcludingDelegationMsP95: '唔計委派（p95）',
        timeToFirstTokenExcludingDelegationMsP50: '唔計委派（p50）',
        timeToFirstTokenExcludingDelegationMsAvg: '唔計委派（平均）',
        runs: '執行',
        succeeded: '成功',
        failed: '失敗',
        cancelled: '已取消',
        timedOut: '逾時',
        inputTokens: '輸入',
        outputTokens: '輸出',
        cachedTokens: '快取',
        reasoningTokens: '推理',
        totalTokens: '輸入加輸出 Token',
        costUsd: '成本',
        toolCalls: '工具呼叫',
        timeToFirstTokenMsAvg: '平均',
        timeToFirstTokenMsP50: '中位數（p50）',
        timeToFirstTokenMsP95: 'p95',
        streamingMsAvg: '串流（平均）',
        executionMsAvg: '執行（平均）',
        executionMsP95: '執行（p95）',
        queueMsAvg: '平均排隊時間',
        outputTokensPerSecondAvg: '平均每秒 Token'
      },
      other: '其他',
      hiddenGroups_one: '有 {{count}} 個比較少活動嘅組冇顯示。',
      hiddenGroups_other: '有 {{count}} 個比較少活動嘅組冇顯示。',
      legend: '{{chart}} 入面嘅數列',
      dataTable: '資料表',
      bucketStart: '時段開始'
    },
    serverInfo: {
      serverInUse: '使用緊嘅伺服器',
      title: '伺服器資訊',
      subtitle: '端點、版本，同你而家登入緊嘅身份。',
      endpoints: '端點',
      rest: 'REST API',
      mcp: 'MCP',
      a2a: 'A2A',
      openapi: 'OpenAPI',
      server: '伺服器',
      version: '伺服器版本',
      dashboardVersion: '控制台版本',
      node: '控制節點',
      database: '資料庫',
      health: '健康狀況',
      replicas: '預期副本數',
      routes: '已登記操作',
      serverTime: '伺服器時間',
      principal: '登入身份',
      principalName: '主體',
      principalType: '主體類型',
      role: '角色',
      tenant: '租用戶',
      expires: '工作階段到期',
      features: '功能旗標'
    },
    runGuard: {
      titles: {
        RepetitionDetected: '已停止：個模型不停重複',
        NoProgress: '已停止：個執行冇再進展',
        OutputLimitExceeded: '已停止：個回答去到大小上限'
      },
      bodies: {
        RepetitionDetected: '重複防護見到同一段短文字不停咁寫出嚟（或者得空白同標點），所以 Garrison 停咗個執行，唔會俾佢一直行到截止時間。',
        NoProgress: '超過冇進展逾時時間都冇文字、思考或者工具活動，所以 Garrison 停咗個執行。',
        OutputLimitExceeded: '個回答超過咗每次執行容許嘅最大助理字元數，所以 Garrison 停咗個執行。'
      },
      detected: '偵測到嘅情況：{{reason}}',
      partialKept: '停止之前寫咗嘅輸出（{{chars}} 個字元）會保留做執行結果。',
      noPartial: '個執行喺停止之前冇寫過任何輸出。',
      tune: '想改幾時觸發，就編輯部署 {{deployment}}：佢嘅「排程放置同限制」步驟有重複防護、最大助理字元數同冇進展逾時。留空嘅話，佢哋會跟設定（執行階段）入面嘅叢集預設值。',
      tuneAny: '想改幾時觸發，就編輯個部署：佢嘅「排程放置同限制」步驟有重複防護、最大助理字元數同冇進展逾時。留空嘅話，佢哋會跟設定（執行階段）入面嘅叢集預設值。',
      openDeployments: '打開部署',
      openSettings: '打開設定'
    },
    conversationDetail: {
      title: '對話',
      notFoundTitle: '搵唔到對話',
      notFoundBody: '佢可能已被刪除，或屬於另一個租用戶。佢嘅各輪仍然保留喺「執行」頁面。',
      deployment: '部署',
      activeRun: '未完成嘅一輪',
      turns: '各輪',
      turnsCount: '各輪 ({{count}})',
      noTurns: '呢個對話仲冇任何一輪。',
      pending: '等待結果',
      columns: {
        turn: '輪次',
        run: '執行',
        status: '狀態',
        outcome: '結果',
        session: '工作階段',
        input: '輸入',
        result: '回答',
        node: '節點',
        created: '建立時間'
      },
      session: {
        first: '新工作階段',
        resumed: '已恢復',
        fallback: '全新工作階段',
        pending: '尚未分配'
      },
      continueTitle: '繼續對話',
      message: '下一則訊息',
      messagePlaceholder: '問跟進問題，或者畀下一個指示...',
      busyNotice: '上一輪仲喺度處理中。完成後就可以傳送下一則訊息。',
      send: '傳送呢一輪',
      turnStarted: '第 {{turn}} 輪已開始。',
      openInvoke: '在「調用」中繼續',
      confirmDelete: '要刪除對話「{{title}}」咩？佢嘅各輪會作為一般執行保留在「執行」頁面，但冇辦法再有新嘅一輪繼續佢。'
    }
  },
  wizard: {
    title: '設定 Garrison',
    stepOf: '第 {{step}} 步，共 {{total}} 步',
    steps: { welcome: '歡迎', secret: '憑證', manifest: '範例代理程式', invoke: '測試執行' },
    welcomeBody: '呢個租用戶仲未有代理程式。只要幾個步驟，你就會：',
    welcomeItem1: '儲存一個 Harness 憑證，例如 Anthropic 或者 OpenAI API 金鑰（可選）。',
    welcomeItem2: '套用一個用內置模擬 Harness 嘅範例代理程式，所以冇憑證都用得。',
    welcomeItem3: '執行佢，然後睇對話記錄。',
    start: '開始',
    skip: '略過設定',
    skipStep: '略過呢一步',
    secretBody: '加入你嘅真正代理程式需要嘅憑證。你可以先略過，遲啲先加機密。',
    saveSecret: '儲存並繼續',
    secretSaved: '機密已儲存。',
    manifestBody: '呢份清單會建立一個 echo 代理程式，同一個用模擬 Harness 嘅部署。',
    invokeBody: '傳一個訊息畀 echo 代理程式。執行開始之後會帶你去睇嗰次執行。',
    invoke: '執行',
    noAgent: '搵唔到範例代理程式。請先套用清單。'
  },
  tour: {
    title: '導覽',
    skip: '略過導覽',
    done: '完成',
    steps: {
      sidebar: { title: '導覽列', body: '頁面按中心分組。每個中心喺頁面頂部都有分頁，而每個分頁都有自己嘅連結。' },
      topbar: { title: '環境資訊', body: '伺服器、租用戶、你嘅身份、健康狀況同即時狀態，一直都會喺度顯示。' },
      kpis: { title: '一覽', body: '每張卡都概述一種資源。撳一張卡就會打開篩選咗嘅清單。' },
      invoke: { title: '調用', body: '互動咁試用任何代理程式，睇住佢嘅對話記錄串流出嚟。' },
      configure: { title: '配置', body: '連線、提示範本、MCP 伺服器同機密，準確決定執行嘅內容。代理程式同部署有自己嘅中心。' },
      observe: { title: '監察', body: '請求記錄、審計同 API 探索器幫你驗證同除錯。' }
    }
  },
  tips,
  explainers
};


// Executor capability negotiation (P11.18).
Object.assign(yueHant.resources.deployments.fields, {"capIsolation": "最低隔離級別", "capColdStartClass": "啟動類別", "capEgressControl": "需要控制對外流量", "capFilesystemSnapshot": "需要檔案系統快照", "capSessionContinuation": "需要延續工作階段", "capCrossNodeRestore": "需要跨節點還原"});
Object.assign(yueHant.tips.resources.deployments, {"capIsolation": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。", "capColdStartClass": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。", "capEgressControl": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。", "capFilesystemSnapshot": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。", "capSessionContinuation": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。", "capCrossNodeRestore": "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。"});
yueHant.resources.deployments.hints.capabilities = "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。";
yueHant.resources.nodes.columns.executorCapabilities = "執行器能力";
yueHant.tips.resources.nodes.executorCapabilities = "執行會等具備呢啲能力嘅工作節點。容器隔離請揀 KubernetesJob。要求未提供嘅能力會令執行繼續排隊。";
yueHant.enums.executorIsolation = {"Process": "程序", "Container": "容器", "SandboxedRuntime": "沙箱執行環境"};
yueHant.enums.executorColdStart = {"Immediate": "即時", "Cold": "冷啟動", "Warm": "預熱"};
// Artifact collection and browsing (P12.8).
yueHant.nav.items.artifacts = { label: "產物", tip: "從執行收集嘅檔案。" };
yueHant.resources.artifacts = { ...yueHant.resources.artifactStores, title: "產物", subtitle: "從執行收集嘅檔案。", view: "產物", deleteTitle: "產物", emptyTitle: "產物", emptyBody: "設定儲存同明確嘅部署比對模式嚟收集檔案。", columns: {"name": "名稱", "runId": "執行", "artifactStoreId": "儲存", "mediaType": "媒體類型", "sizeBytes": "位元組", "sha256": "SHA-256 雜湊", "createdUtc": "建立時間", "id": "ID", "leaseEpoch": "租約世代", "repairAttempt": "修復次數"}, fields: {"name": "名稱", "runId": "執行", "artifactStoreId": "儲存", "mediaType": "媒體類型", "sizeBytes": "位元組", "sha256": "SHA-256 雜湊", "createdUtc": "建立時間", "id": "ID", "leaseEpoch": "租約世代", "repairAttempt": "修復次數"}, actions: { download: "下載" } };
yueHant.tips.resources.artifacts = { ...{"name": "從執行收集嘅檔案。 名稱", "runId": "從執行收集嘅檔案。 執行", "artifactStoreId": "從執行收集嘅檔案。 儲存", "mediaType": "從執行收集嘅檔案。 媒體類型", "sizeBytes": "從執行收集嘅檔案。 位元組", "sha256": "從執行收集嘅檔案。 SHA-256", "createdUtc": "從執行收集嘅檔案。 建立時間", "id": "從執行收集嘅檔案。 ID", "leaseEpoch": "從執行收集嘅檔案。 租約世代", "repairAttempt": "從執行收集嘅檔案。 修復次數"}, actions: { download: "用臨時連結下載呢個檔案。" }, filters: { runId: "執行", storeId: "儲存" } };
Object.assign(yueHant.resources.artifactStores.fields, {"pathPrefix": "路徑前綴", "bucket": "儲存桶", "endpoint": "端點", "region": "區域", "secretId": "憑證", "forcePathStyle": "路徑式請求"});
Object.assign(yueHant.tips.resources.artifactStores, {"pathPrefix": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。", "bucket": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。", "endpoint": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。", "region": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。", "secretId": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。", "forcePathStyle": "S3 端點可選，留空用 AWS。將含 accessKey、secretKey 同可選 sessionToken 嘅 JSON 儲存為 GenericEnv 密鑰。冇指定憑證就用伺服器憑證鏈。"});
yueHant.resources.deployments.fields.artifactGlobs = "收集比對模式";
yueHant.tips.resources.deployments.artifactGlobs = "只收集符合模式嘅工作區相對檔案，例如 reports/**/*.json。留空會停用收集。";
yueHant.resources.deployments.hints.artifactGlobs = "只收集符合模式嘅工作區相對檔案，例如 reports/**/*.json。留空會停用收集。";
Object.assign(yueHant.common.eventCodes, { ArtifactCollectionWarning: "產物收集警告", ArtifactsCollected: "已收集產物" });
yueHant.tips.nav.tabs.artifacts = yueHant.nav.items.artifacts.tip + " " + yueHant.tips.resources.artifacts.actions.download;
Object.assign(yueHant.components.mcpTest, {"worker": "工作節點", "chooseWorker": "選擇已就緒嘅工作節點。設定嘅命令會喺該節點列出工具，唔會呼叫工具。", "runTest": "執行測試"});
export default yueHant;

yueHant.views.settings.groups.Leases = "協調租約";
yueHant.views.settings.fields.Leases = {"Provider": "供應方", "ClutchEndpoint": "Clutch 端點", "ClutchAccessKey": "Clutch 存取金鑰", "KeyPrefix": "鍵前綴", "RequestTimeoutMs": "請求逾時 (ms)", "SweepIntervalMs": "檢查間隔 (ms)", "MaxLeaseMs": "最長租約 (ms)", "MaxHoldMs": "最長持有時間 (ms)"};

yueHant.enums.harnessType.ProviderApi = "供應方 API";
yueHant.enums.outputParser.ProviderApiJsonl = "供應方 API JSONL";
yueHant.enums.harnessType.OpenCode = "opencode";
yueHant.enums.harnessType.Pi = "pi";
yueHant.enums.outputParser.OpenCodeJsonl = "opencode JSONL";
yueHant.enums.outputParser.PiJsonl = "pi JSONL";
yueHant.enums.mcpConfigFormat.OpenCodeJson = "opencode JSON";
yueHant.enums.mcpConfigFormat.PiJson = "pi JSON";

// Pipelines (P12.9): definitions (Agents > Pipelines), pipeline runs (Runs > Pipeline runs), and stage reviews
// (Approvals > Stage reviews).
yueHant.nav.hubs.approvals.tip = '等緊有人處理嘅工具呼叫同管線階段，同埋每一個決定';
Object.assign(yueHant.nav, { approvalsPending_one: '{{count}} 項等緊有人處理', approvalsPending_other: '{{count}} 項等緊有人處理' });
Object.assign(yueHant.nav.items, {
  pipelines: { label: '管線', tip: '按次序排好嘅代理程式階段，可以加審閱關卡' },
  pipelineRuns: { label: '管線執行', tip: '管線嘅每次執行，逐個階段睇' },
  pipelineReviews: { label: '階段審閱', tip: '等緊有人審閱嘅管線階段' }
});
Object.assign(yueHant.errorCodes, {
  RevisionLimitReached: '呢個階段已經用晒所有修訂次數，所以唔可以再要求修改。請改為批准或者駁回。',
  ReviewNotPending: '呢個審閱已經由其他人或者逾時決定咗，所以唔可以再決定。',
  PipelineInUse: '呢條管線仲有未完成嘅管線執行。等佢哋完成或者取消佢哋，再刪除管線。',
  PipelineRunActive: '只可以刪除已完成嘅管線執行。請先取消呢個管線執行。',
  PipelineRunFinished: '呢個管線執行已經完成，所以唔可以取消。',
  PipelineRunNotRetryable: '只有失敗、逾時或者已取消嘅管線執行先可以重試。',
  PipelineRunChanged: '處理請求期間呢個管線執行有變。請重新載入再試。',
  PipelineInactive: '呢條管線未啟用。開始之前請先啟用佢。',
  PipelineEmpty: '一條管線最少要有一個階段。',
  PipelineStageRun: '呢個執行係某個管線執行嘅一個階段，所以唔可以單獨重試。請改為重試成個管線執行。',
  ReferencedByPipeline: '有管線階段用緊呢個代理程式。刪除之前請先喺所有管線度移除佢。'
});
yueHant.enums.pipelineRunStatus = { Running: '執行中', AwaitingReview: '等候審閱', Cancelling: '取消緊', Succeeded: '成功', Failed: '失敗', Cancelled: '已取消', TimedOut: '逾時' };
yueHant.enums.pipelineRunOutcome = { None: '無', Succeeded: '成功', StageFailed: '階段失敗', StageStartFailed: '階段開始唔到', ReviewRejected: '審閱被駁回', ReviewExpired: '審閱已過期', Cancelled: '已取消', TimedOut: '逾時', InternalError: '內部錯誤' };
yueHant.enums.pipelineStageStatus = { Pending: '等候中', Running: '執行中', AwaitingReview: '等候審閱', Succeeded: '成功', Failed: '失敗', Cancelled: '已取消' };
yueHant.enums.pipelineReviewStatus = { Pending: '等候中', Approved: '已批准', ChangesRequested: '已要求修改', Rejected: '已駁回', Expired: '已過期', Cancelled: '已取消' };
yueHant.enums.pipelineReviewDecision = { Approve: '批准', RequestChanges: '要求修改', Reject: '駁回' };
yueHant.enums.pipelineReviewSource = { User: '人手', Timeout: '逾時', Cancelled: '管線執行已停止' };
Object.assign(yueHant.enums.resourceType, { Pipeline: '管線', PipelineRun: '管線執行' });
Object.assign(yueHant.enums.auditEventType, { PipelineReviewDecided: '階段審閱已決定', PipelineRunCancelled: '管線執行已取消' });
yueHant.resources.deployments.promptRoles.PipelineStage = '管線階段（交接）';
Object.assign(yueHant.resources.runs.columns, { pipelineRunId: '管線執行' });
yueHant.resources.runs.pipelineStage = '第 {{position}} 階段，第 {{execution}} 次執行';
yueHant.resources.pipelines = {
  ...rp('管線', '按次序排好嘅代理程式階段：每個階段執行一個代理程式，再將輸出交畀下一個階段，可以加審閱關卡。', '新增管線', '建立管線', '編輯管線', '管線詳情', '刪除管線', '仲未有管線', '建立一條管線將代理程式串連起嚟：每個階段都會收到上一個階段嘅輸出。'),
  columns: { name: '名稱', stages: '階段', reviewGates: '審閱關卡', maxDurationSeconds: '時間上限', version: '版本', active: '啟用', description: '描述', id: 'ID', lastUpdateUtc: '更新時間', createdUtc: '建立時間' },
  fields: {
    name: '名稱',
    description: '描述',
    maxDurationSeconds: '時間上限（秒）',
    active: '啟用',
    stages: '階段',
    stageName: '階段名稱',
    agentId: '代理程式',
    deploymentId: '部署',
    handoffTemplateId: '交接範本',
    handoffTemplateVersion: '固定範本版本',
    outputCharLimit: '交接字元上限',
    maxAttempts: '最多嘗試次數',
    continueOnFailure: '失敗都繼續',
    requiresReview: '需要審閱',
    reviewTimeoutSeconds: '審閱逾時（秒）',
    reviewTimeoutAction: '審閱逾時嗰陣',
    maxRevisions: '最多修訂次數',
    stageDescription: '階段描述',
    parameters: '執行參數'
  },
  hints: {
    maxDurationSeconds: '由 {{min}} 到 {{max}}。0 即係冇上限。上限涵蓋成個管線執行，包括等審閱嘅時間。',
    stages: '階段會按呢個次序執行。每個階段喺上一個階段成功（或者喺「失敗都繼續」下失敗）之後開始；如果需要審閱，就要等有人批准。',
    noDeployments: '呢個代理程式仲未有部署。部署可以留空，或者喺「部署」度新增一個。',
    handoffTemplateVersion: '留空就用範本嘅目前版本。',
    outputCharLimit: '由 {{min}} 到 {{max}}。預設 {{default}}。',
    maxAttempts: '由 {{min}} 到 {{max}}。預設 {{default}}。',
    reviewTimeoutSeconds: '由 {{min}} 到 {{max}}。0 即係一直等。',
    maxRevisions: '由 {{min}} 到 {{max}}。預設 {{default}}。',
    parameters: '只限有部署嘅時候，而且只可以用嗰個部署允許呼叫者覆寫嘅參數。'
  },
  errors: {
    dnsName: '用 1 到 64 個細楷字母、數字同連字號，開頭同結尾要係字母或者數字。',
    range: '請輸入 {{min}} 到 {{max}} 之間嘅整數。',
    noStages: '最少要加一個階段。',
    tooManyStages: '一條管線最多有 {{max}} 個階段。',
    stageNameLong: '階段名稱最多 128 個字元。',
    stageNameDuplicate: '已經有另一個階段叫 {{name}}。',
    version: '請輸入 1 或以上嘅版本號，或者留空。',
    parametersNeedDeployment: '執行參數需要一個部署，因為佢哋要對照嗰個部署允許嘅覆寫嚟檢查。',
    parametersUnique: '每個參數名稱只可以出現一次。',
    stageInvalid: '呢個階段有錯誤。'
  },
  actions: { start: '開始', preview: '預覽提示', runs: '睇管線執行' },
  stageHeading: '第 {{position}} 階段：{{name}}',
  stageCount: '{{count}} 個，最多 {{max}} 個',
  stageSummary: '{{count}} 個階段：{{chain}}',
  addStage: '新增階段',
  removeStage: '移除階段',
  noStages: '仲未有階段。',
  chooseAgent: '揀一個代理程式',
  anyDeployment: '任何啟用中嘅部署（按權重）',
  defaultHandoff: '部署綁定或者內置範本',
  parameterName: '參數',
  parameterValue: '數值',
  noLimit: '冇上限',
  versionNotice: '版本 {{version}}。儲存會建立新版本；已經開始嘅管線執行會保留開始時嘅階段。'
};
yueHant.resources.pipelineRuns = {
  ...rp('管線執行', '管線嘅每一次執行。打開一個就可以跟進佢嘅階段、決定審閱，或者取消同重試。', '新增管線執行', '建立管線執行', '編輯管線執行', '管線執行詳情', '刪除管線執行', '仲未有管線執行', '喺「代理程式 > 管線」開始一條管線，佢嘅執行就會喺度出現。'),
  columns: { id: 'ID', pipelineName: '管線', status: '狀態', outcome: '結果', progress: '階段', callerName: '開始者', errorMessage: '錯誤', priority: '優先次序', deadlineUtc: '期限', completedUtc: '完成時間', createdUtc: '建立時間' },
  actions: { cancel: '取消', retry: '重試', stageRuns: '睇階段執行', finalRun: '打開最後執行' },
  toasts: { cancelRequested: '已要求取消管線執行同佢目前嘅階段。', retried: '管線執行會喺停低嗰個階段繼續。' },
  progressValue: '{{position}} / {{count}}',
  versionShort: '（版本 {{version}}）'
};
yueHant.resources.pipelineReviews = {
  ...rp('階段審閱', '等緊有人批准、要求修改或者駁回嘅管線階段。', '新增階段審閱', '建立階段審閱', '編輯階段審閱', '階段審閱詳情', '刪除階段審閱', '仲未有階段審閱', '需要審閱嘅階段完成之後就會喺度出現。'),
  columns: { createdUtc: '要求時間', pipelineName: '管線', stageName: '階段', status: '狀態', decision: '決定', decisionSource: '決定方式', comment: '備註', decidedBy: '審閱者', expiresUtc: '逾時時間', pipelineRunId: '管線執行', runId: '階段執行', decidedUtc: '決定時間', id: 'ID' },
  filters: { pipelineRunId: '管線執行 ID', pipelineRunIdPlaceholder: '管線執行 ID（plr_...）' },
  actions: { approve: '批准', requestChanges: '要求修改', reject: '駁回', openStageRun: '打開階段執行' },
  noTimeout: '一直等'
};
yueHant.components.pipelineReviews = {
  decideTitle: '審閱 {{pipeline}} 嘅階段 {{stage}}',
  decision: '決定',
  positionExecution: '第 {{position}} 階段，第 {{execution}} 次執行',
  revisionsLeft: '剩餘修訂次數',
  revisionsLeftValue: '{{max}} 次之中剩 {{left}} 次',
  noRevisionsLeft: '呢個階段已經用晒 {{max}} 次修訂。伺服器會拒絕「要求修改」；請改為批准或者駁回。',
  timeoutThen: '之後{{decision}}',
  commentApprove: '畀下一個階段嘅備註',
  commentApprovePlaceholder: '可選。下一個階段會連同輸出收到呢啲備註。',
  commentRequestChanges: '要改啲乜',
  commentRequestChangesPlaceholder: '必填。階段會帶住呢個意見再執行一次。',
  commentReject: '原因',
  commentRejectPlaceholder: '可選。會同決定一齊記錄；管線執行會失敗。',
  commentRequired: '請講清楚要改啲乜。階段會帶住呢個意見再執行一次。',
  commentTooLong: '備註最多 {{max}} 個字元。',
  submit: { Approve: '批准階段', RequestChanges: '要求修改', Reject: '駁回階段' },
  toasts: {
    Approve: '已批准 {{pipeline}} 嘅階段 {{stage}}。',
    RequestChanges: '已要求修改 {{pipeline}} 嘅階段 {{stage}}；佢會帶住你嘅意見再執行。',
    Reject: '已駁回 {{pipeline}} 嘅階段 {{stage}}；管線執行會失敗。',
    notPending: '呢個審閱已經由其他人或者逾時決定咗。清單而家顯示目前狀態。',
    revisionLimit: '呢個階段已經用晒所有修訂次數（最多 {{max}} 次），所以唔可以再要求修改。請改為批准或者駁回。'
  }
};
yueHant.components.pipelineStart = {
  title: '開始 {{name}}',
  intro_one: '輸入會交畀管線唯一嘅階段。',
  intro_other: '輸入會交畀 {{count}} 個階段之中嘅第一個；每個階段都會將佢當做原本嘅任務。',
  input: '輸入',
  inputPlaceholder: '管線要處理啲乜？',
  shortcut: '撳 Ctrl+Enter 或者 Cmd+Enter 開始。',
  submit: '開始管線',
  starting: '開始緊...',
  started: '已開始 {{name}}。'
};
yueHant.components.pipelinePreview = {
  title: '預覽 {{name}} 嘅提示',
  input: '範例輸入',
  sampleInput: '總結未處理嘅問題，再為最急嗰個提出修正方法。',
  sampleOutput: '{{stage}} 嘅範例輸出。',
  outputOf: '第 {{position}} 階段（{{stage}}）嘅範例輸出',
  render: '渲染提示',
  rendering: '渲染緊...',
  stageHeading: '第 {{position}} 階段：{{stage}}（{{agent}}）',
  deployment: '部署：{{deployment}}',
  rendered: '已渲染',
  failed: '失敗'
};
yueHant.views.pipelineRunDetail = {
  title: '管線執行',
  heading: '{{pipeline}} 嘅管線執行',
  notFoundTitle: '搵唔到管線執行',
  notFoundBody: '佢可能已經刪咗，或者屬於另一個租用戶。',
  live: '即時',
  polling: '重新整理緊',
  finalRun: '最後執行',
  started: '開始時間',
  input: '輸入',
  reviewTitle: '等緊你審閱',
  reviewBody: '第 {{position}} 階段（{{stage}}）完成咗第 {{execution}} 次執行，等緊審閱。請喺階段執行度睇佢嘅輸出：',
  reviewExpires: '如果 {{time}} 之前冇人決定，審閱就會自動決定：{{decision}}。',
  reviewNoTimeout: '審閱會一直等到有人決定，除非管線嘅時間上限先結束咗個執行。',
  stages: '階段',
  stagesCount_one: '{{count}} 個階段',
  stagesCount_other: '{{count}} 個階段',
  noStages: '呢個管線執行冇階段。',
  current: '目前',
  reviewGate: '審閱關卡',
  agent: '代理程式 {{agent}}',
  counts: '執行 {{executions}} 次，嘗試 {{attempts}} / {{maxAttempts}}，修訂 {{revisions}} / {{maxRevisions}}',
  startedAt: '開始於',
  blocked: '等緊開始：{{reason}}。',
  nextAttempt: '下次嘗試喺 {{time}}。',
  reviewItem: '第 {{execution}} 次執行嘅審閱',
  columns: { execution: '執行序號', run: '階段執行', status: '狀態', outcome: '結果', error: '錯誤', created: '建立時間' },
  confirmCancelTitle: '取消管線執行',
  confirmCancel: '要取消 {{pipeline}} 嘅呢個管線執行嗎？佢目前嘅階段執行會被取消，等候中嘅審閱會關閉。你之後可以重試。',
  confirmDelete: '要刪除 {{pipeline}} 嘅呢個管線執行同佢嘅審閱嗎？佢嘅階段執行會留喺「執行」頁。'
};
Object.assign(yueHant.views.runDetail, { pipelineRun: '管線執行' });
yueHant.views.settings.fields.Runtime.PipelineSweepIntervalMs = '管線巡查間隔（毫秒）';
yueHant.views.settings.fields.Runtime.PipelineMaxStages = '每條管線最多階段數';

// Deployment trust level (P11.14).
yueHant.enums.trustLevel = { Trusted: "可信任", Untrusted: "唔可信任" };
yueHant.enums.runBlockedReason.NoIsolatingWorker = "冇可以隔離嘅工作節點";
yueHant.components.blocked.reasons.NoIsolatingWorker = "呢個執行唔可信任，需要容器隔離，但係冇一個做到 {{harness}} 嘅就緒工作節點提供。請喺可以建立 Job 嘅叢集度，加一個用 Kubernetes Job 執行器嘅工作節點。";
yueHant.tips.enums.runBlockedReason.NoIsolatingWorker = "塞住咗：呢個唔可信任嘅執行需要容器隔離，但係冇一個有呢個 Harness 嘅就緒工作節點提供。佢會喺佇列度等，直到有用 Kubernetes Job 執行器嘅工作節點登記。";
yueHant.tips.enums.trustLevel = { Trusted: "輸入只會嚟自可信任嘅呼叫者。執行可以用 Process 執行器，但佢冇同其他執行或者工作節點隔離。", Untrusted: "輸入可能嚟自唔可信任嘅來源。執行只會交俾有容器隔離或者更強隔離嘅執行器，冇嘅話會喺佇列度等。" };
Object.assign(yueHant.common.fieldCodes, { TenantRequiresUntrusted: "呢個租用戶要求每個部署都係唔可信任。", UntrustedNeedsIsolation: "唔可信任嘅部署唔可以用 Process 執行器。請揀 Kubernetes Job，或者將執行器留空。" });
yueHant.resources.deployments.fields.trustLevel = "信任等級";
yueHant.resources.deployments.columns.trustLevel = "信任等級";
yueHant.resources.deployments.hints.trustLevel = "如果呼叫者或者內容可能唔可信任，請揀唔可信任。呢啲執行需要容器隔離：執行器留空就代表 Kubernetes Job，執行會等到有工作節點可以隔離佢哋。";
yueHant.tips.resources.deployments.trustLevel = "可信任容許用冇隔離嘅 Process 執行器。唔可信任只會喺有容器隔離或者更強隔離嘅執行器度執行。";
yueHant.tips.resources.deployments.trustFlagged = "呢個租用戶要求唔可信任嘅部署。呢個部署喺開啟政策之前係可信任：佢會照現有設定繼續執行，但下次儲存嗰陣一定要改做唔可信任。";
yueHant.resources.deployments.trust = { tenantRequiresUntrusted: "呢個租用戶要求唔可信任嘅部署。請將信任等級改做唔可信任先可以儲存呢個部署。", untrustedProcess: "唔可信任嘅部署唔可以用 Process 執行器。請揀 Kubernetes Job，或者將執行器留空。", flagged: "可信任，但政策要求唔可信任" };
yueHant.resources.tenants.fields.requireUntrustedDeployments = "要求部署唔可信任";
yueHant.resources.tenants.columns.requireUntrustedDeployments = "要求唔可信任";
yueHant.resources.tenants.hints = { ...(yueHant.resources.tenants.hints || {}), requireUntrustedDeployments: "建立或者儲存可信任嘅部署會被拒絕。現有嘅可信任部署會繼續執行，並會一直被標示，直到儲存做唔可信任為止。" };
yueHant.tips.resources.tenants.requireUntrustedDeployments = "開啟之後，呢個租用戶嘅每個部署都一定要係唔可信任，咁佢哋嘅執行只會交俾有隔離嘅執行器。";
yueHant.views.runDetail.trustLevel = "信任等級";
yueHant.tips.views.runDetail.trustLevel = "呢個執行入佇列嗰陣部署嘅信任等級。唔可信任嘅執行只會交俾有容器隔離或者更強隔離嘅執行器。";

// Deployment effect policy (P12.29).
yueHant.enums.effectPolicy = { AtMostOnce: "最多一次", AtLeastOnce: "最少一次", Journaled: "日誌模式" };
yueHant.tips.enums.effectPolicy = { AtMostOnce: "如果執行開始咗之後 worker 失聯，執行會以節點失聯失敗，之後唔會再開始。冇外部作用會發生兩次。係預設值。", AtLeastOnce: "如果執行開始咗之後 worker 失聯，只要仲有嘗試次數，執行就會返入隊列。失聯嗰次嘗試已經做咗嘅作用 (例如 push 或者訊息) 可能會再發生。", Journaled: "只有當所有作用都經過作用日誌先會重新排隊。日誌暫時未有，所以而家同最多一次一樣。" };
Object.assign(yueHant.common.fieldCodes, { EffectPolicyConflict: "作用策略同已棄用嘅 retryOnNodeLoss 值唔一致。請只傳送作用策略。" });
yueHant.resources.deployments.fields.effectPolicy = "作用策略";
yueHant.resources.deployments.columns.effectPolicy = "作用策略";
yueHant.resources.deployments.hints.effectPolicy = "最多一次 (預設) 會令 worker 失聯嘅已開始執行以節點失聯失敗。最少一次會喺仲有嘗試次數時重新排隊，作用可能會重複。日誌模式喺作用日誌出現之前同最多一次一樣。從未開始嘅執行一定會重新排隊。";
yueHant.tips.resources.deployments.effectPolicy = "worker 失聯時點樣處理已開始嘅執行: 令佢失敗 (最多一次)、重新排隊 (最少一次)，或者日誌模式，而家同最多一次一樣。";
yueHant.views.runDetail.effectPolicy = "作用策略";
yueHant.tips.views.runDetail.effectPolicy = "呢個執行入隊列時部署嘅作用策略。佢決定執行嘅 worker 失聯時點處理；之後改部署唔會影響呢個執行。";
yueHant.views.settings.fields.Scheduling.QueueWakeFanout = "每個副本叫醒嘅輪詢數";
yueHant.views.settings.fields.Scheduling.RemoteWakeDelayMs = "遠端喚醒暫緩時間 (ms)";
yueHant.views.settings.fields.Auth.CacheSeconds = "認證快取有效時間 (秒)";

// Deployment egress allowlists (P11.15).
yueHant.resources.deployments.fields.egressRules = "出站允許清單";
yueHant.resources.deployments.fields.egressCidr = "CIDR 位址區塊";
yueHant.resources.deployments.fields.egressPort = "目的連接埠";
yueHant.resources.deployments.fields.egressProtocol = "通訊協定";
yueHant.resources.deployments.columns.egressRules = "出站";
yueHant.resources.deployments.hints.egressRules = "留空就用叢集預設嘅執行出站規則 (容許 HTTPS 連去任何位址)。設定咗規則之後，執行 Pod 只可以連去 DNS、Garrison MCP 連接埠同呢啲位址區塊，而執行需要一部可以強制執行規則嘅 Kubernetes worker。請輸入 CIDR 位址區塊，唔好用主機名稱；請自己將名稱解析成位址。連接埠留空即係容許所有連接埠。最多 64 條規則。";
yueHant.resources.deployments.egress = {"add": "新增出站規則", "allPorts": "所有連接埠", "default": "預設", "count_one": "允許清單，{{count}} 條規則", "count_other": "允許清單，{{count}} 條規則", "note_one": "呢個部署有 {{count}} 條出站規則。佢嘅執行只會喺啟用咗出站允許清單嘅 Kubernetes worker 上面行，而執行所在 Pod 嘅 NetworkPolicy 只容許 DNS、Garrison MCP 連接埠同呢啲規則。冇呢類 worker 就緒嘅時候，執行會喺佇列等 (冇可以隔離嘅工作節點)；絕對唔會喺冇允許清單嘅情況下行。", "note_other": "呢個部署有 {{count}} 條出站規則。佢嘅執行只會喺啟用咗出站允許清單嘅 Kubernetes worker 上面行，而執行所在 Pod 嘅 NetworkPolicy 只容許 DNS、Garrison MCP 連接埠同呢啲規則。冇呢類 worker 就緒嘅時候，執行會喺佇列等 (冇可以隔離嘅工作節點)；絕對唔會喺冇允許清單嘅情況下行。", "errors": {"cidrRequired": "請輸入 CIDR 位址區塊，例如 203.0.113.0/24。", "cidrFormat": "請用有前置長度嘅 CIDR 表示法，例如 198.51.100.7/32。唔接受主機名稱。", "cidrAddress": "呢個位址唔係有效嘅 IPv4 或者 IPv6 位址。", "cidrPrefix": "前置長度超出範圍 (IPv4 係 0 到 32，IPv6 係 0 到 128)。", "cidrMapped": "唔可以用 IPv4 對應嘅 IPv6 位址；請改為輸入 IPv4 位址區塊。", "cidrHostBits": "呢個位址喺前置長度之後有設定咗嘅位元；請用位址區塊嘅網絡位址。"}};
Object.assign(yueHant.common.fieldCodes, {"InvalidCidr": "CIDR 位址區塊無效。", "PortOutOfRange": "連接埠一定要喺 1 到 65535 之間，或者留空代表所有連接埠。", "InvalidProtocol": "唔明嘅通訊協定；請用 TCP 或者 UDP。", "TooManyEgressRules": "一個部署最多可以有 64 條出站規則。", "EgressRulesNeedKubernetesJob": "出站規則只會對 Kubernetes Job 執行強制執行。請揀 Kubernetes Job，或者將執行器留空。", "EgressRulesNeedColdStart": "出站規則需要冷啟動，因為預熱 Pod 已經喺預設出站規則之下行緊。請清空啟動類別或者揀冷啟動。"});
yueHant.components.blocked.reasons.NoIsolatingWorkerEgress = "呢個執行嘅部署有出站允許清單，只有啟用咗出站允許清單嘅 Kubernetes worker 先可以強制執行，但係可以行 {{harness}} 嘅就緒 worker 冇一部提供呢項能力。執行會喺佇列等，絕對唔會喺冇允許清單嘅情況下行。請喺網絡外掛會強制執行 NetworkPolicy 嘅叢集入面，幫 Kubernetes Job worker 啟用出站允許清單。";
yueHant.tips.enums.runBlockedReason.NoIsolatingWorker = "已封鎖：呢個執行需要可以隔離嘅 worker (唔可信任嘅執行要容器隔離，有出站允許清單嘅部署要出站控制)，但係有佢 harness 嘅就緒 worker 冇一部提供。佢會喺佇列等，直到有合適嘅 Kubernetes Job worker 註冊。";
yueHant.tips.resources.deployments.egressRules = "呢個部署嘅執行 Pod 可以連去嘅目的地，用 CIDR 位址區塊表示，可以加連接埠同通訊協定。留空就用預設嘅執行出站規則。";
yueHant.tips.resources.deployments.egressRulesItems = {"cidr": "用 CIDR 表示法寫嘅目的位址區塊，IPv4 或者 IPv6，例如 203.0.113.0/24。請自己將主機名稱解析成位址。", "port": "1 到 65535 之間嘅目的連接埠。留空就容許呢個位址區塊嘅所有連接埠。", "protocol": "大部分服務用 TCP，或者揀 UDP。"};
yueHant.tips.resources.deployments.egressDefault = "冇出站允許清單：執行 Pod 用叢集預設嘅執行出站規則。";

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
})(yueHant, {
 "nav": {
  "items": {
   "triggers": {
    "label": "觸發器",
    "tip": "用 cron 排程同簽章 Webhook 開始執行"
   },
   "notifications": {
    "label": "通知",
    "tip": "關於執行、管線同核准嘅簽章 Webhook"
   }
  }
 },
 "enums": {
  "triggerType": {
   "Cron": "cron 排程",
   "Webhook": "簽章 Webhook"
  },
  "triggerTargetType": {
   "Agent": "代理程式執行",
   "Pipeline": "管線執行"
  },
  "triggerFireSource": {
   "Cron": "排程",
   "Webhook": "Webhook 傳遞",
   "Manual": "手動觸發"
  },
  "triggerFireOutcome": {
   "Started": "已啟動",
   "Failed": "失敗",
   "Skipped": "跳咗"
  },
  "notificationEvent": {
   "RunSucceeded": "執行成功",
   "RunFailed": "執行失敗",
   "RunCancelled": "執行已取消",
   "RunTimedOut": "執行逾時",
   "PipelineCompleted": "管線已完成",
   "PipelineFailed": "管線失敗",
   "ApprovalRequested": "要求核准",
   "Test": "測試通知"
  },
  "notificationDeliveryStatus": {
   "Pending": "等待中",
   "Delivering": "傳遞中",
   "Succeeded": "已經送到",
   "Failed": "已放棄"
  },
  "runKind": {
   "Invoke": "呼叫",
   "Delegated": "委派",
   "Test": "測試執行",
   "Retry": "重試",
   "Pipeline": "管線階段",
   "Trigger": "由觸發器啟動"
  },
  "resourceType": {
   "Trigger": "觸發器",
   "NotificationEndpoint": "通知端點"
  },
  "auditEventType": {
   "SigningSecretRotated": "已輪替簽章密鑰"
  }
 },
 "errorCodes": {
  "ReferencedByTrigger": "有觸發器正在使用呢筆記錄。請先修改或刪除該觸發器。",
  "ReferencedByNotificationEndpoint": "有通知端點依呢筆記錄篩選。請先修改或刪除該端點。",
  "NotAWebhookTrigger": "只有 Webhook 觸發器才有簽章密鑰。",
  "TriggerInactive": "呢個觸發器未啟用。",
  "InvalidSignature": "Webhook 簽章遺失、格式錯誤、過期或不相符。",
  "PayloadTooLarge": "酬載超過伺服器可接受嘅大小。"
 },
 "common": {
  "fieldCodes": {
   "InvalidUrl": "請輸入不含使用者名稱同密碼嘅絕對 HTTP 或 HTTPS URL。",
   "DestinationBlocked": "伺服器拒絕此目嘅地：除非維運人員允許私人目嘅地，否則迴路、私人、連結本機同中繼資料位址都會遭到封鎖。",
   "EventsRequired": "請至少選擇一個事件。",
   "InvalidEvent": "其中有不支援嘅事件。",
   "InvalidCron": "cron 運算式無效。請使用五個欄位：分、時、日、月、星期。",
   "InvalidTimeZone": "不明嘅時區。請使用 UTC 或 Asia/Taipei 等 IANA 名稱。",
   "TypeImmutable": "觸發器類型冇辦法變更。請改為建立新嘅觸發器。",
   "TargetMismatch": "此欄位不屬於所選嘅目標。",
   "PayloadTooLarge": "酬載超過伺服器可接受嘅大小。"
  }
 },
 "resources": {
  "runs": {
   "columns": {
    "triggerId": "觸發器",
    "kind": "執行類型"
   }
  },
  "triggers": {
   "title": "觸發器",
   "subtitle": "啟動代理程式執行或管線執行嘅 cron 排程同簽章 Webhook。",
   "add": "新增觸發器",
   "create": "建立觸發器",
   "edit": "編輯觸發器",
   "view": "觸發器詳細資料",
   "deleteTitle": "刪除觸發器",
   "emptyTitle": "仲未有觸發器",
   "emptyBody": "建立觸發器，依排程或在其他系統傳送 Webhook 時執行代理程式。",
   "columns": {
    "name": "名稱",
    "type": "類型",
    "target": "啟動對象",
    "schedule": "排程",
    "active": "啟用",
    "lastFire": "上次觸發",
    "nextFireUtc": "下次觸發",
    "fireCount": "觸發次數",
    "runAs": "執行身分",
    "signingSecretLast4": "密鑰結尾",
    "description": "說明",
    "id": "ID",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "type": "類型",
    "description": "說明",
    "targetType": "啟動對象",
    "agentId": "代理程式",
    "deploymentId": "部署",
    "pipelineId": "管線",
    "inputTemplateId": "輸入範本",
    "priority": "優先順序",
    "cronExpression": "cron 運算式",
    "timeZone": "時區",
    "active": "啟用",
    "webhook": "Webhook 網址"
   },
   "hints": {
    "type": "建立後冇辦法變更類型。",
    "inputTemplateId": "以 trigger.* 同 webhook.* 變數產生執行輸入嘅 Task 範本。留空則使用內建嘅 trigger-input 範本。",
    "priority": "{{min}} 到 {{max}}。數值越大越先執行。",
    "cronExpression": "五個欄位：分、時、日、月、星期。範例：0 9 * * 1-5 表示平日 09:00 執行。",
    "timeZone": "UTC 或 Asia/Taipei 等 IANA 名稱。日光節約時間嘅切換會自動處理。",
    "webhookNew": "儲存後會顯示 Webhook 網址同簽章密鑰。密鑰只會顯示一次。"
   },
   "errors": {
    "name": "請使用 1 到 64 個小寫字母、數字同連字號，並以字母或數字開頭同結尾。",
    "description": "說明最多 {{max}} 個字元。",
    "agentRequired": "請選擇此觸發器要執行嘅代理程式。",
    "pipelineRequired": "請選擇此觸發器要啟動嘅管線。",
    "cron": "請輸入五個欄位（分 時 日 月 星期）或 @daily 等巨集。",
    "priority": "請輸入 {{min}} 到 {{max}} 之間嘅整數。"
   },
   "actions": {
    "fire": "立即觸發",
    "fires": "觸發紀錄",
    "runs": "檢視執行",
    "rotateSecret": "輪替密鑰"
   },
   "fires": {
    "firedUtc": "觸發時間",
    "source": "來源",
    "outcome": "結果",
    "started": "已啟動嘅執行",
    "deliveryId": "傳遞 ID",
    "error": "錯誤",
    "runId": "執行",
    "pipelineRunId": "管線執行"
   },
   "confirmRotateTitle": "輪替簽章密鑰",
   "confirmRotate": "要取代 {{name}} 嘅簽章密鑰嗎？舊密鑰會立即失效，傳送端必須改用新密鑰。",
   "anyDeployment": "任何啟用中嘅部署（依權重）",
   "builtinTemplate": "內建 trigger-input 範本",
   "webhookSchedule": "收到簽章 Webhook 時",
   "neverFired": "仲未觸發",
   "runAsNotice": "以 {{name}} 嘅身分執行。儲存變更後，此觸發器會以你嘅身分執行。",
   "secretEnding": "目前嘅密鑰結尾為 {{last4}}。"
  },
  "notifications": {
   "title": "通知",
   "subtitle": "在執行同管線結束或核准等待時接收簽章通知嘅 Webhook 端點。",
   "add": "新增端點",
   "create": "建立通知端點",
   "edit": "編輯通知端點",
   "view": "通知端點詳細資料",
   "deleteTitle": "刪除通知端點",
   "emptyTitle": "仲未有通知端點",
   "emptyBody": "新增端點，在執行失敗、管線結束或核准等待時接收簽章嘅 HTTP POST。",
   "columns": {
    "name": "名稱",
    "url": "URL",
    "events": "事件",
    "filters": "篩選",
    "active": "啟用",
    "signingSecretLast4": "密鑰結尾",
    "includeResultText": "結果文字",
    "description": "說明",
    "id": "ID",
    "createdUtc": "建立時間",
    "agent": "代理程式",
    "deployment": "部署"
   },
   "fields": {
    "name": "名稱",
    "description": "說明",
    "url": "URL",
    "events": "事件",
    "agentId": "僅此代理程式",
    "deploymentId": "僅此部署",
    "includeResultText": "包含結果文字",
    "resultTextMaxChars": "結果文字上限（字元）",
    "active": "啟用"
   },
   "hints": {
    "url": "HTTP 或 HTTPS URL。除非維運人員允許私人目嘅地，否則迴路、私人同中繼資料位址會遭拒，且不跟隨重新導向。",
    "events": "設定代理程式或部署篩選時，唔會傳送管線事件。",
    "agentId": "留空則傳送所有代理程式嘅事件。",
    "deploymentId": "留空則傳送所有部署嘅事件。",
    "includeResultText": "預設關閉：通知包含識別碼、狀態同時間戳記，但不含執行輸出。",
    "resultTextMaxChars": "{{min}} 到 {{max}}。預設 {{default}}。"
   },
   "errors": {
    "name": "請使用 1 到 64 個小寫字母、數字同連字號，並以字母或數字開頭同結尾。",
    "url": "請輸入不含使用者名稱同密碼嘅絕對 HTTP 或 HTTPS URL。",
    "events": "請至少選擇一個事件。",
    "resultTextMaxChars": "請輸入 {{min}} 到 {{max}} 之間嘅整數。"
   },
   "actions": {
    "test": "傳送測試",
    "deliveries": "傳遞紀錄",
    "rotateSecret": "輪替密鑰"
   },
   "deliveries": {
    "createdUtc": "排入佇列",
    "event": "事件",
    "status": "狀態",
    "attempts": "嘗試次數",
    "lastStatusCode": "HTTP 狀態",
    "lastError": "最近錯誤",
    "lastAttemptUtc": "最近嘗試",
    "nextAttemptUtc": "下次嘗試",
    "deliveredUtc": "送達時間",
    "payload": "酬載",
    "id": "傳遞 ID"
   },
   "confirmRotateTitle": "輪替簽章密鑰",
   "confirmRotate": "要取代 {{name}} 嘅簽章密鑰嗎？之後嘅通知（包括已排入佇列嘅重試）都會以新密鑰簽章。",
   "anyAgent": "所有代理程式",
   "anyDeployment": "所有部署",
   "noFilter": "全部",
   "eventCount_one": "{{count}} 個事件",
   "eventCount_other": "{{count}} 個事件",
   "resultTextUpTo_one": "最多 {{count}} 個字元",
   "resultTextUpTo_other": "最多 {{count}} 個字元",
   "secretNotice": "通知以結尾為 {{last4}} 嘅密鑰簽章，設定於 {{time}}。輪替即可取得新密鑰。"
  }
 },
 "components": {
  "signingSecret": {
   "title": "簽章密鑰",
   "warning": "請立即複製呢個密鑰。Garrison 會加密儲存且唔會再次顯示；遺失時請輪替。",
   "secret": "密鑰",
   "url": "Webhook 網址",
   "done": "我已儲存",
   "scheme": "以標頭 {{header}} 為每個要求簽章：{{format}}。傳送 {{delivery}} 可讓重複嘅傳遞只算一次。"
  },
  "triggerFire": {
   "title": "觸發 {{name}}",
   "intro": "立即啟動呢個觸發器。酬載為選填；輸入範本會以 webhook.body 讀取。",
   "body": "酬載",
   "contentType": "酬載內容類型",
   "submit": "觸發",
   "firing": "觸發中..."
  },
  "triggerFires": {
   "title": "觸發紀錄",
   "count_one": "共 {{count}} 次觸發，顯示 {{shown}} 次",
   "count_other": "共 {{count}} 次觸發，顯示 {{shown}} 次",
   "empty": "呢個觸發器仲未觸發。",
   "scheduled": "對應 {{time}}"
  },
  "notificationDeliveries": {
   "title": "傳遞紀錄",
   "count_one": "共 {{count}} 次傳遞，顯示 {{shown}} 次",
   "count_other": "共 {{count}} 次傳遞，顯示 {{shown}} 次",
   "empty": "仲未傳送任何內容到呢個端點。",
   "detail": "所選嘅傳遞"
  },
  "notificationTest": {
   "title": "測試通知",
   "sending": "正在傳送測試通知...",
   "succeeded": "端點已接受測試通知。",
   "failed": "測試通知失敗，且唔會重試。請睇下方錯誤。",
   "pending": "第一次嘗試失敗；Garrison 會重試。請睇下方錯誤。"
  }
 },
 "views": {
  "runDetail": {
   "trigger": "觸發器"
  },
  "settings": {
   "groups": {
    "Triggers": "觸發器",
    "Notifications": "通知"
   },
   "fields": {
    "Triggers": {
     "WebhookMaxBodyBytes": "Webhook 本文上限（位元組）",
     "WebhookToleranceSeconds": "Webhook 時間戳記容許差（秒）",
     "CronMaxLatenessSeconds": "cron 補觸發上限（秒）",
     "FireRetentionDays": "觸發紀錄保留天數"
    },
    "Notifications": {
     "AllowPrivateDestinations": "允許私人目嘅地",
     "MaxAttempts": "傳遞嘗試次數",
     "InitialBackoffSeconds": "首次重試等待（秒）",
     "MaxBackoffSeconds": "最長重試等待（秒）",
     "TimeoutSeconds": "傳遞逾時（秒）",
     "DispatchIntervalMs": "派送間隔（毫秒）",
     "SweepOverlapSeconds": "事件掃描重疊（秒）",
     "DeliveryRetentionDays": "傳遞紀錄保留天數"
    }
   }
  }
 }
});
Object.assign(yueHant.common.fieldCodes, {"SecretUseDenied": "你冇權限用呢個機密。請人俾你呢個機密嘅 SecretUser 或者 SecretManager 角色。", "GrantCeiling": "你只可以授予你自己有嘅權限。", "ReservedRoleName": "呢個係內建角色嘅名。請揀第二個名。"});
yueHant.components.mcpTest.noWorkers = "冇一部就緒嘅工作節點提供 stdio 診斷。因為指令會喺工作節點主機度、執行隔離以外運行，所以只有營運人員喺工作節點設定 GARRISON_WORKER_MCP_TESTS_ENABLED=true 先會運行。";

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
})(yueHant, {
 "components": {
  "transcriptExport": {
   "label": "匯出對話紀錄",
   "exporting": "匯出緊...",
   "markdown": "Markdown 文件 (.md)",
   "json": "JSON (.json)",
   "includeThinking": "包埋思考過程",
   "failed": "匯出對話紀錄失敗：{{message}}"
  }
 },
 "views": {
  "invoke": {
   "schemaForm": {
    "title": "結構化輸入",
    "modeLabel": "輸入編輯器",
    "modeForm": "表格",
    "modeJson": "原始 JSON",
    "required": "必填",
    "choose": "揀一個值",
    "addItem": "加項目",
    "removeItem": "移除項目",
    "jsonLabel": "輸入 JSON",
    "jsonPlaceholder": "JSON 值",
    "unsupported": "呢個輸入結構冇可以用嚟整表格嘅屬性。請輸入代理預期嘅 JSON 文件。",
    "invalidRaw": "JSON 唔啱。轉去表格之前請先改好佢。",
    "errors": {
     "required": "呢個欄位係必填嘅。",
     "number": "請輸入數字。",
     "integer": "請輸入整數。",
     "json": "請輸入有效嘅 JSON。"
    }
   }
  },
  "manifests": {
   "bundle": {
    "scope": "匯出範圍",
    "scopeAll": "所有資源",
    "scopeSelected": "揀咗嘅資源",
    "kinds": "類型",
    "resources": "資源",
    "resourcesHint": "每行一個 類型/名稱，或者用逗號分隔，例如 Agent/triage。",
    "invalidSelectors": "唔係已知類型嘅 類型/名稱：{{entries}}",
    "followReferences": "包埋佢哋參照嘅資源",
    "includeBuiltIn": "包埋參照嘅內建資源",
    "exporting": "匯出緊...",
    "noSecrets": "呢個套件唔使任何密鑰。",
    "requiredSecrets": "套用之前，請喺目標租戶度建立呢啲密鑰。密鑰值永遠唔會匯出。",
    "requiredArtifactStores": "套用之前，請喺目標租戶度建立呢啲成品儲存區。"
   }
  }
 }
});

// Durable continuation and remote execution.
yueHant.enums.runStatus.Suspended = "已暫停";
yueHant.resources.deployments.fields.suspensionEnabled = "等批核時暫停";
yueHant.resources.harnessProfiles.fields.sessionFormat = "Harness 工作階段格式";
yueHant.enums.auditEventType.QueueFull = "佇列滿咗";
yueHant.enums.runExecutor.RemoteA2A = "遠端 A2A";
yueHant.enums.runExecutor.RemoteMcp = "遠端 MCP";
yueHant.tips.resources.deployments.suspensionEnabled = "等候時啟用持久檢查點。需要 Process、獨立主目錄、相容而可恢復嘅 Harness 同產物儲存。";
yueHant.tips.resources.harnessProfiles.sessionFormat = "可攜式檢查點嘅版本化工作階段格式。Harness 更新改變相容性時要更新呢個值。";
yueHant.tips.enums.runStatus.Suspended = "執行有持久工作階段檢查點，等候時唔會佔用工作節點租約或者執行位置。";
yueHant.tips.enums.runExecutor.RemoteA2A = "執行已驗證嘅註冊 A2A 代理，支援期限同取消。";
yueHant.tips.enums.runExecutor.RemoteMcp = "用驗證過嘅 JSON 輸入呼叫揀咗嘅遠端 MCP 工具。";
yueHant.tips.enums.auditEventType.QueueFull = "叢集、租戶或者代理嘅佇列滿咗，所以唔接受新執行。";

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
})(yueHant, {
 "enums": {
  "agentRevisionState": {
   "Draft": "草稿",
   "Published": "已發佈"
  },
  "promotionKind": {
   "Promote": "推進",
   "Rollback": "還原"
  },
  "promotionOutcome": {
   "Applied": "已套用",
   "RolledBack": "已還原"
  },
  "revisionChangeType": {
   "Changed": "改咗",
   "Added": "加咗",
   "Removed": "移除咗"
  },
  "resourceType": {
   "AgentRevision": "代理程式修訂",
   "Promotion": "推進"
  }
 },
 "errorCodes": {
  "PromotionOrderViolation": "目標唔係來源嘅下一個環境。想唔跟次序推進，請開啟「容許跳過環境」。",
  "NoNextEnvironment": "來源已經係最後一個環境，冇得再推進。",
  "NoTargetDeployments": "呢個代理程式喺目標環境冇部署。請先喺嗰度建立一個。",
  "NoSourceRevision": "冇修訂可以推進：代理程式喺來源環境冇部署，或者冇已發佈嘅修訂。請明確揀一個修訂。",
  "AmbiguousSourceRevision": "來源環境嘅部署行緊唔同嘅修訂。請揀要推進嘅修訂。",
  "RevisionNotPublished": "嗰個修訂係草稿。請先發佈再推進。",
  "PromotionConflict": "套用推進期間有部署改咗。乜都冇改到；請重新載入再試。",
  "NotAPromotion": "只可以還原推進記錄，唔可以還原還原記錄。",
  "AlreadyRolledBack": "呢次推進已經還原咗。",
  "RevisionUnchanged": "草稿同最新發佈嘅修訂一樣。請先改咗佢先發佈，或者捨棄佢。",
  "RevisionPublished": "呢個修訂已經發佈咗，唔可以再改。",
  "EnvironmentInUse": "你移除咗嘅某個環境仲有部署。請先搬走或者刪除嗰啲部署。"
 },
 "views": {
  "agentDetail": {
   "revisions": "修訂",
   "draftNotice": "呢個代理程式有未發佈嘅草稿改動。草稿發佈之前，部署會繼續行已發佈嘅修訂。",
   "reviewDraft": "睇下草稿"
  }
 },
 "components": {
  "revisions": {
   "columns": {
    "number": "修訂編號",
    "state": "狀態",
    "author": "作者",
    "changeNote": "改動說明",
    "publishedUtc": "發佈時間",
    "actions": "動作"
   },
   "number": "修訂 {{number}}",
   "option": "修訂 {{number}}（{{state}}）",
   "latest": "最新",
   "empty": "呢個代理程式仲未有修訂。",
   "compareTitle": "比較修訂",
   "from": "由",
   "to": "去",
   "pickTwo": "請揀兩個唔同嘅修訂嚟比較。",
   "identical": "修訂 {{from}} 同 {{to}} 嘅內容一樣。",
   "diffSummary": "修訂 {{from}} 同修訂 {{to}} 之間改咗嘅欄位：{{changed}}。",
   "diffColumns": {
    "field": "欄位",
    "change": "改動",
    "before": "之前",
    "after": "之後"
   },
   "emptyValue": "（空白）",
   "compare": "比較",
   "publish": "發佈",
   "discard": "捨棄草稿",
   "publishTitle": "發佈修訂 {{number}}",
   "publishBody": "發佈之後，修訂 {{number}} 會成為最新發佈嘅修訂。跟最新修訂嘅部署由下一次執行開始用佢；釘選咗嘅部署會保留自己嘅修訂。",
   "changeNote": "改動說明",
   "changeNotePlaceholder": "改咗乜同點解（可選）",
   "publishing": "發佈緊...",
   "published": "已發佈修訂 {{number}}。",
   "discardTitle": "捨棄草稿修訂 {{number}}",
   "discardMessage": "要捨棄草稿？佢嘅改動會冇咗。已發佈嘅修訂同部署唔受影響。",
   "discarded": "草稿已經捨棄咗。"
  },
  "promote": {
   "title": "推進修訂",
   "intro": "將目標環境入面呢個代理程式嘅每個部署，釘選到來源環境行緊嘅修訂。每次推進都會記錄低，而且可以還原。",
   "agent": "代理程式",
   "revision": "要推進嘅修訂",
   "revisionFromSource": "來源環境行緊嘅修訂",
   "source": "來源環境",
   "target": "目標環境",
   "targetNext": "下一個環境（{{name}}）",
   "allowSkip": "容許跳過環境",
   "skipWarning": "{{target}} 唔係緊接 {{source}} 嘅環境。",
   "note": "備註",
   "notePlaceholder": "點解要推進（可選）",
   "submit": "推進",
   "promoting": "推進緊...",
   "promoted": "已經推進到 {{target}}。更新咗嘅部署：{{deployments}}。",
   "errors": {
    "noNext": "來源環境之後冇其他環境。",
    "sameEnvironment": "請揀一個同來源唔同嘅目標環境。",
    "needsSkip": "呢個目標會跳過一個環境。想唔跟次序推進，請開啟「容許跳過環境」。"
   }
  },
  "promotions": {
   "title": "推進紀錄",
   "agentFilter": "代理程式",
   "allAgents": "所有代理程式",
   "empty": "仲未有推進或者還原紀錄。",
   "columns": {
    "createdUtc": "時間",
    "kind": "類型",
    "outcome": "結果",
    "agent": "代理程式",
    "revision": "修訂",
    "environments": "環境",
    "deployments": "部署",
    "actor": "執行人",
    "note": "備註",
    "actions": "動作"
   },
   "path": "{{source}} 去 {{target}}",
   "pinChange": "（{{from}} 去 {{to}}）",
   "skipped": "跳過咗環境",
   "rollback": "還原",
   "rollbackTitle": "還原推進",
   "rollbackMessage": "要將呢次由 {{source}} 去 {{target}} 嘅推進改過嘅部署，還原返之前嘅修訂釘選？受影響嘅部署：{{deployments}}。",
   "rollbackNote": "還原備註",
   "rolledBack": "已經還原。之前嘅修訂釘選已經恢復。"
  }
 },
 "resources": {
  "deployments": {
   "columns": {
    "environment": "環境",
    "agentRevisionId": "釘選嘅修訂"
   },
   "fields": {
    "environment": "環境",
    "agentRevisionId": "修訂釘選"
   },
   "hints": {
    "environment": "推進會跟租用戶嘅次序，喺環境之間移動修訂。",
    "agentRevisionId": "留空就跟代理程式最新發佈嘅修訂。釘選之後，呢個部署會停喺一個修訂，直到你或者某次推進改咗佢。"
   },
   "followLatest": "跟最新發佈",
   "latest": "最新",
   "selectAgentFirst": "請先揀一個代理程式。",
   "noPublished": "呢個代理程式仲未有已發佈嘅修訂。",
   "actions": {
    "promote": "推進",
    "promotions": "推進紀錄"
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
})(yueHant, {
 "nav": {
  "items": {
   "agentAssets": {
    "label": "資產",
    "tip": "有版本管理嘅系統提示、技能、參考檔案同文件範本，俾代理程式修訂釘選。"
   }
  }
 },
 "enums": {
  "agentAssetKind": {
   "SystemPrompt": "系統提示",
   "Skill": "技能",
   "ReferenceFile": "參考檔案",
   "DocumentTemplate": "文件範本"
  },
  "runOutcome": {
   "AssetIntegrityFailed": "資產完整性檢查失敗"
  },
  "resourceType": {
   "AgentAsset": "代理程式資產"
  }
 },
 "errorCodes": {
  "AssetInUse": "仍然有代理程式修訂釘選緊呢個資產。請先喺嗰啲修訂移除佢，再刪除。",
  "AssetKindImmutable": "資產建立之後唔可以改類型。請建立一個新資產。",
  "AssetStoreImmutable": "資產建立之後唔可以改成品存放區。請建立一個新資產。",
  "AssetTemplateRequired": "系統提示資產需要一個提示範本，其他類型就唔可以有。",
  "AssetFileTooLarge": "有個檔案超過 Assets.MaxFileBytes 設定容許嘅大小。",
  "AssetVersionTooLarge": "啲檔案加埋超過 Assets.MaxVersionBytes 設定容許嘅大小。",
  "AssetTooManyFiles": "呢次上載嘅檔案數目超過 Assets.MaxFilesPerVersion 設定容許嘅上限。",
  "AssetHasNoFiles": "系統提示資產冇檔案。請改佢嘅提示範本。"
 },
 "common": {
  "fieldCodes": {
   "InvalidAssetPath": "請用相對路徑，用正斜線分隔，唔可以有「.」或者「..」片段，最多 512 個字元。",
   "MacroFormatRefused": "唔接受啟用咗巨集嘅 Office 檔案（Assets.AllowMacroFormats）。請將檔案儲存做 .docx 或者 .dotx。",
   "AssetHasNoFiles": "系統提示資產冇檔案。請改佢嘅提示範本。",
   "AssetTemplateRequired": "請為系統提示資產揀一個提示範本。"
  },
  "serverText": {
   "assetInUse": "資產 {{asset}} 俾以下代理程式嘅修訂釘選緊：{{agents}}。請先喺嗰啲修訂移除佢。",
   "assetFileTooLarge": "檔案 {{path}} 有 {{size}} 位元組；上限係 {{limit}} 位元組（Assets.MaxFileBytes）。",
   "assetVersionTooLarge": "呢個版本超過 {{limit}} 位元組（Assets.MaxVersionBytes）。",
   "assetTooManyFiles": "每個版本最多 {{limit}} 個檔案（Assets.MaxFilesPerVersion）；呢次上載有 {{count}} 個。",
   "assetHasNoFiles": "系統提示資產冇檔案。請改佢嘅提示範本。"
  }
 },
 "resources": {
  "agentAssets": {
   "title": "資產",
   "subtitle": "有版本管理嘅系統提示、技能、參考檔案同文件範本，俾代理程式修訂釘選。",
   "add": "新增資產",
   "create": "建立資產",
   "edit": "編輯資產",
   "view": "資產詳情",
   "deleteTitle": "刪除資產",
   "emptyTitle": "仲未有資產",
   "emptyBody": "建立一個資產，將佢嘅檔案上載做一個版本，再喺代理程式修訂釘選佢。",
   "columns": {
    "name": "名稱",
    "kind": "類型",
    "currentVersion": "目前版本",
    "description": "描述",
    "tags": "標籤",
    "artifactStoreId": "存放區",
    "id": "資產 ID",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "kind": "類型",
    "promptTemplateId": "提示範本",
    "artifactStoreId": "成品存放區",
    "description": "描述",
    "tags": "標籤"
   },
   "hints": {
    "kind": "建立之後固定。系統提示資產嘅文字嚟自提示範本；其他類型就存放上載嘅檔案。",
    "promptTemplateId": "呢個資產用嚟提供代理程式系統提示文字嘅提示範本。",
    "artifactStoreId": "上載檔案存放嘅位置。建立之後固定。留空就會存喺 Garrison 資料庫。"
   },
   "errors": {
    "templateRequired": "請揀呢個系統提示資產用嘅提示範本。"
   },
   "version": "版本 {{number}}",
   "noVersion": "冇版本",
   "databaseStore": "Garrison 資料庫",
   "actions": {
    "versions": "版本"
   }
  }
 },
 "components": {
  "revisions": {
   "columns": {
    "assetPins": "資產"
   }
  },
  "assets": {
   "versionsTitle": "{{name}} 嘅版本",
   "current": "目前",
   "noVersions": "呢個資產仲未有版本。請喺下面上載佢嘅檔案。",
   "systemPromptNotice": "系統提示資產冇檔案。佢嘅文字嚟自提示範本，所以要改就請編輯範本。",
   "showFiles": "檔案",
   "filesTitle": "版本 {{number}} 嘅檔案",
   "noFiles": "呢個版本冇檔案。",
   "preview": "預覽",
   "download": "下載",
   "previewTitle": "{{path}}（版本 {{number}}）",
   "emptyFile": "呢個檔案係空嘅。",
   "versionColumns": {
    "number": "版本",
    "author": "作者",
    "changeNote": "改動說明",
    "totalBytes": "總大小",
    "createdUtc": "建立時間",
    "actions": "動作"
   },
   "fileColumns": {
    "path": "路徑",
    "mediaType": "媒體類型",
    "sizeBytes": "大小",
    "sha256": "SHA-256 摘要",
    "actions": "動作"
   },
   "uploadTitle": "上載新版本",
   "uploadHint": "揀一個或者多個檔案。每次上載都係一個完整版本：冇揀嘅檔案唔會由目前版本帶過嚟。",
   "files": "檔案",
   "uploadColumns": {
    "path": "資產入面嘅路徑",
    "mediaType": "媒體類型",
    "size": "大小",
    "actions": "移除"
   },
   "mediaTypeGuessed": "按副檔名推斷",
   "removeFile": "喺今次上載移除呢個檔案",
   "changeNote": "改動說明",
   "changeNotePlaceholder": "呢個版本改咗啲乜",
   "upload": "上載版本",
   "uploading": "上載緊...",
   "uploadCreated": "已建立版本 {{number}}。",
   "uploadUnchanged": "啲檔案同目前版本 {{number}} 一樣，所以冇建立新版本。",
   "limitSetting": "呢個上限由伺服器設定 {{setting}} 決定。",
   "duplicatePath": "今次上載有另一個檔案用咗同一個路徑。",
   "pinVersion": "{{name}} 版本 {{version}}",
   "pinCurrent": "{{name}}（目前）",
   "pinsTitle": "資產釘選",
   "pinsSave": "儲存草稿",
   "pinsSaved": "已喺草稿修訂 {{number}} 儲存資產釘選。",
   "pinsDraft": "會改草稿修訂 {{number}} 嘅資產釘選。草稿其他部分維持不變。",
   "pinsNewDraft": "而家冇開啟緊嘅草稿。儲存會由已發佈修訂 {{number}} 開一個新草稿，並用呢啲資產釘選。",
   "pinsEmpty": "冇釘選任何資產。",
   "pinAsset": "資產",
   "pinVersionLabel": "版本",
   "chooseAsset": "揀一個資產",
   "assetOption": "{{name}}（{{kind}}）",
   "followCurrent": "目前版本",
   "removePin": "移除呢個資產釘選",
   "addPin": "新增資產",
   "editPins": "資產",
   "pinsNewDraftButton": "喺新草稿釘選資產"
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
})(yueHant, {
 "views": {
  "conversationDetail": {
   "tabsLabel": "對話分區",
   "tabs": {
    "turns": "各輪",
    "files": "檔案"
   }
  },
  "runDetail": {
   "fileSpace": "檔案空間",
   "openFiles": "打開檔案"
  }
 },
 "resources": {
  "deployments": {
   "fields": {
    "fileSpaceMountPath": "檔案空間資料夾"
   },
   "hints": {
    "fileSpaceMountPath": "執行工作區入面嘅資料夾，執行開始嗰陣會收到對話嘅共用檔案，完咗之後會將入面嘅改動寫返去。預設係 files。"
   }
  }
 },
 "errorCodes": {
  "InvalidFilePath": "請用相對路徑，用正斜線分隔，唔可以有「.」或者「..」片段。",
  "FileTooLarge": "個檔案大過 FileSpaces.MaxFileBytes 設定容許嘅大小。",
  "FileSpaceFull": "檔案空間會超出 FileSpaces.MaxTotalBytes 設定。",
  "TooManyFiles": "檔案空間嘅檔案數已經到咗 FileSpaces.MaxFiles 設定嘅上限。",
  "StaleFileUpload": "呢個執行已經冇再持有租約，所以佢嘅檔案改動冇寫入。"
 },
 "common": {
  "fieldCodes": {
   "InvalidFilePath": "請用相對路徑，用正斜線分隔，唔可以有「.」或者「..」片段。"
  },
  "serverText": {
   "fileSpaceFileTooLarge": "檔案 {{path}} 有 {{size}} 位元組；上限係 {{limit}} 位元組 (FileSpaces.MaxFileBytes)。",
   "fileSpaceFull": "檔案空間會超過 {{limit}} 位元組 (FileSpaces.MaxTotalBytes)。",
   "fileSpaceTooManyFiles": "檔案空間已經有 {{count}} 個檔案 (FileSpaces.MaxFiles)。",
   "fileNotFound": "搵唔到檔案 {{path}}。"
  }
 },
 "components": {
  "files": {
   "title": "檔案",
   "summary": "共用檔案：{{count}} 個 ({{size}})",
   "live": "即時",
   "polling": "定時重新整理",
   "includeDeleted": "顯示已刪除嘅檔案",
   "refresh": "重新整理",
   "spaceId": "檔案空間 {{id}}",
   "emptyTitle": "未有檔案",
   "emptyBody": "各輪寫入共用資料夾嘅檔案，同埋你喺下面上載嘅檔案，都會喺呢度顯示。",
   "emptyBodyDeleted": "呢個對話嘅共用資料夾仲未寫入過任何嘢，連之後刪咗嘅檔案都冇。",
   "columns": {
    "path": "路徑",
    "currentVersion": "版本",
    "sizeBytes": "大小",
    "mediaType": "媒體類型",
    "lastUpdateUtc": "更新時間",
    "actions": "動作"
   },
   "deleted": "已刪除",
   "version": "版本 {{number}}",
   "versions": "版本紀錄",
   "download": "下載",
   "deleteLabel": "刪除 {{path}}",
   "deletedToast": "已經刪除 {{path}}。佢嘅版本會保留。",
   "deleteTitle": "刪除檔案",
   "confirmDelete": "要喺共用檔案度刪除 {{path}} 嗎？之後嘅各輪會睇唔到佢。佢嘅版本會保留，仲可以下載。",
   "versionsTitle": "{{path}} 嘅版本",
   "noVersions": "呢個檔案冇版本。",
   "current": "目前",
   "versionColumns": {
    "number": "版本",
    "sizeBytes": "大小",
    "mediaType": "媒體類型",
    "sha256": "SHA-256 摘要",
    "writtenBy": "寫入者",
    "createdUtc": "寫入時間",
    "actions": "動作"
   },
   "preview": "預覽",
   "previewTitle": "{{path}} (版本 {{number}})",
   "emptyFile": "呢個版本係空嘅。",
   "uploadTitle": "上載檔案",
   "uploadHint": "揀一個或者多個檔案，然後檢查佢哋嘅路徑。路徑同清單入面嘅檔案一樣嘅話，就會幫嗰個檔案加一個新版本。如果清單載入之後有一輪改咗嗰個檔案，你上載嘅嘢會用衝突名稱放喺佢隔籬，唔會取代佢。",
   "uploadCreated": "已經將 {{path}} 加入做版本 {{version}}。",
   "uploadReplaced": "已經將 {{path}} 儲存做版本 {{version}}。",
   "uploadConflict": "{{requested}} 喺清單載入之後改咗，所以你上載嘅嘢存咗做 {{path}}。請比較兩個檔案，再刪除唔要嗰個。",
   "chooseFiles": "要上載嘅檔案",
   "uploadColumns": {
    "path": "喺共用資料夾嘅路徑",
    "replaces": "取代",
    "size": "大小",
    "actions": "移除"
   },
   "replacesVersion": "版本 {{version}}",
   "newFile": "新檔案",
   "removeFile": "將呢個檔案由上載移除",
   "upload": "上載",
   "uploading": "上載緊...",
   "limitSetting": "呢個上限由伺服器設定 {{setting}} 決定。"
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
})(yueHant, {
 "nav": {
  "items": {
   "capabilities": {
    "label": "能力",
    "tip": "能力目錄：負責統籌嘅代理程式搵到同用得到嘅代理程式、MCP 工具同 Harness 內置工具，附成本同延遲提示。"
   }
  }
 },
 "enums": {
  "capabilityKind": {
   "Agent": "代理程式",
   "McpTool": "MCP 工具",
   "HarnessBuiltIn": "Harness 內置工具"
  },
  "capabilityOrigin": {
   "Derived": "衍生",
   "Manual": "手動"
  },
  "capabilityHintStatus": {
   "Unknown": "未知",
   "Known": "已知"
  },
  "runBlockedReason": {
   "NoToolWorker": "冇工作節點有呢個工具"
  },
  "resourceType": {
   "ConversationFileSpace": "對話檔案空間",
   "Capability": "能力"
  }
 },
 "errorCodes": {
  "InvalidJsonSchema": "有個結構唔係有效嘅 JSON Schema。請改好輸入或者輸出結構，再儲存。",
  "NameConflict": "已經有另一個手動能力用緊呢個名。請揀過第二個名。",
  "CapabilityDerived": "呢個能力係由佢嘅來源衍生出嚟，會跟住來源變，所以喺度改唔到亦刪唔到。請改返個來源。",
  "InvalidTags": "最多用 32 個標籤，每個 1 至 64 個字元。",
  "TooManyRequirements": "最多用 16 項節點標籤要求。"
 },
 "common": {
  "fieldCodes": {
   "InvalidJsonSchema": "呢個唔係有效嘅 JSON Schema。",
   "InvalidTags": "最多用 32 個標籤，每個 1 至 64 個字元。",
   "TooManyRequirements": "最多用 16 項節點標籤要求。"
  },
  "serverText": {
   "capabilityDerivedEdit": "能力 {{name}} 係由佢嘅來源衍生出嚟，會跟住來源變。請改返個來源。",
   "capabilityDerivedDelete": "能力 {{name}} 係由佢嘅來源衍生出嚟，來源冇咗佢就會一齊冇咗，所以唔可以直接刪除。",
   "capabilityShared": "能力 {{name}} 係所有租用戶共用，嚟自內置嘅 連線，所以改唔到。",
   "capabilityNameConflict": "已經有一個叫 {{name}} 嘅手動能力。",
   "capabilitySecretsDenied": "你冇權用 MCP 伺服器 {{server}} 會傳送嘅機密，所以冇列出佢嘅工具。",
   "capabilityNoStdioWorker": "冇一個就緒嘅工作節點開咗 stdio MCP 診斷（GARRISON_WORKER_MCP_TESTS_ENABLED），所以列唔到 stdio 伺服器嘅工具。",
   "capabilityRefreshFailed": "喺 {{when}} 重新整理失敗：{{error}}",
   "capabilityMissingTools": "缺少必要嘅工具：{{tools}}。",
   "capabilityProbeShadowed": "工作節點用 {{probe}} 探測 {{name}}，呢個探測係另一個 連線先定義咗。呢個連線嘅定義唔會被探測。"
  }
 },
 "components": {
  "blocked": {
   "reasons": {
    "NoToolWorker": "呢個執行嘅代理程式用到 {{tools}}，但係冇一個做到 {{harness}} 嘅就緒工作節點話有呢個工具。請喺工作節點主機裝好個工具，等佢嘅探測報返節點標籤 garrison.io/tool-{name}=true，或者自己手動幫工作節點加呢個標籤。"
   }
  },
  "revisions": {
   "columns": {
    "capabilities": "能力"
   }
  },
  "capabilities": {
   "noSource": "手動項目",
   "shared": "共用",
   "hintsLine": "中位數 {{median}}，p90 {{p90}}，每次執行 {{cost}}",
   "hintsLineNoCost": "中位數 {{median}}，p90 {{p90}}，冇記錄成本",
   "hintsTitle": "成本同延遲提示",
   "noCost": "冇記錄成本",
   "windowDays_one": "{{count}} 日",
   "windowDays_other": "{{count}} 日",
   "refreshWarning": "上次重新整理呢個項目嘅來源失敗咗。",
   "requirementsTitle": "執行需要嘅節點標籤",
   "noRequirements": "冇。用呢個能力嘅執行可以去任何工作節點。",
   "noSchema": "冇結構",
   "fields": {
    "kind": "類型",
    "origin": "來源方式",
    "source": "來源",
    "lastRefreshedUtc": "上次重新整理",
    "tags": "標籤",
    "id": "ID 識別碼",
    "summary": "摘要",
    "hintStatus": "狀態",
    "sampleSize": "統計咗嘅執行數",
    "medianDurationMs": "時長中位數",
    "p90DurationMs": "p90 時長",
    "meanCostUsd": "平均成本",
    "windowDays": "統計期",
    "computedUtc": "計算時間",
    "inputSchema": "輸入結構",
    "outputSchema": "輸出結構"
   },
   "refreshTitle": "重新整理能力目錄",
   "refreshHint": "Garrison 會重新衍生代理程式同 Harness 內置工具嘅項目，列出每個 MCP 伺服器嘅工具（stdio 伺服器就經一個開咗 stdio 診斷嘅工作節點列出），再重新計算代理程式提示。列出一個伺服器嗰陣會將佢範本指明嘅機密傳畀佢，所以你要有權用嗰啲機密。",
   "refreshServer": "要列出嘅 MCP 伺服器",
   "refreshAll": "所有啟用緊嘅 MCP 伺服器",
   "refreshRun": "即刻重新整理",
   "refreshing": "重新整理緊...",
   "refreshDone": "能力目錄已經係最新。",
   "refreshPartial_one": "目錄重新整理咗，但係有 {{count}} 個 MCP 伺服器列唔到。",
   "refreshPartial_other": "目錄重新整理咗，但係有 {{count}} 個 MCP 伺服器列唔到。",
   "refresh": {
    "agents": "改咗嘅代理程式項目",
    "harnessBuiltIns": "改咗嘅內置工具項目",
    "hints": "重新計算咗嘅提示",
    "servers": "列出咗嘅 MCP 伺服器",
    "tools": "寫入咗嘅工具項目",
    "removed": "移除咗嘅工具項目",
    "failed": "失敗嘅伺服器",
    "noServers": "冇列出任何 MCP 伺服器。",
    "failedBadge": "失敗",
    "listedBadge": "已列出",
    "columns": {
     "server": "MCP 伺服器",
     "status": "結果",
     "tools": "工具",
     "removed": "已移除",
     "warned": "保留但有警告",
     "error": "錯誤"
    }
   },
   "errors": {
    "nameLength": "請用 1 至 {{max}} 個字元。",
    "summaryLength": "最多用 {{max}} 個字元。",
    "tags": "最多用 {{max}} 個標籤，每個 1 至 {{length}} 個字元。",
    "requirementCount": "最多用 {{max}} 項節點標籤要求。",
    "requirement": "每項要求都要有一個 1 至 {{max}} 個字元嘅節點標籤鍵。",
    "toolNeedsServer": "請揀個工具所屬嘅 MCP 伺服器。",
    "probeCount": "一個 連線最多有 {{max}} 個工具探測。",
    "probeName": "工具名稱係 1 至 63 個細階字母、數字、點同連字號，要用字母或者數字開頭。",
    "probeDuplicate": "呢個設定檔已經有另一個探測叫 {{name}}。",
    "probeExecutable": "執行檔要係一個喺 PATH 搵得到嘅純檔案名（字母、數字、點、底線、加號同連字號），唔可以有資料夾。",
    "probeArgument": "唔揀參數，或者喺 {{allowed}} 入面揀一個。",
    "probeDescription": "最多用 {{max}} 個字元。"
   },
   "draftTitle": "能力",
   "draftSave": "儲存草稿",
   "draftSaved": "已喺草稿修訂 {{number}} 儲存能力。",
   "draftEdit": "會改草稿修訂 {{number}} 嘅能力。草稿其他部分維持不變。",
   "draftNew": "而家冇開啟緊嘅草稿。儲存會由已發佈修訂 {{number}} 開一個新草稿，並用呢啲能力。",
   "draftPlacementHint": "喺度指明嘅 Harness 內置工具會將佢嘅節點標籤加落呢個代理程式嘅執行，咁啲執行就只會去報咗有呢個工具嘅工作節點。",
   "draftEmpty": "呢個修訂冇用任何能力。",
   "notInCatalog": "唔喺目錄入面",
   "removeName": "移除 {{name}}",
   "chooseName": "揀一個能力",
   "nameOption": "{{name}}（{{kinds}}）",
   "addName": "加入能力",
   "newDraftButton": "喺新草稿揀能力",
   "editDraft": "能力"
  }
 },
 "resources": {
  "capabilities": {
   "title": "能力",
   "subtitle": "負責統籌嘅代理程式搵到同用得到嘅代理程式、MCP 工具同 Harness 內置工具，附成本同延遲提示。",
   "add": "新增能力",
   "create": "建立能力",
   "edit": "編輯能力",
   "view": "能力詳情",
   "deleteTitle": "刪除能力",
   "emptyTitle": "仲未有能力",
   "emptyBody": "發佈一個代理程式修訂、註冊一個 MCP 伺服器，或者喺 連線加一個工具探測，然後重新整理。你亦可以自己加手動項目。",
   "columns": {
    "name": "名稱",
    "kind": "類型",
    "origin": "來源方式",
    "summary": "摘要",
    "source": "來源",
    "hints": "提示",
    "tags": "標籤",
    "lastRefreshedUtc": "上次重新整理",
    "id": "ID 識別碼",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "kind": "類型",
    "summary": "摘要",
    "sourceAgentId": "代表嘅代理程式",
    "sourceMcpServerId": "所屬嘅 MCP 伺服器",
    "sourceToolName": "喺嗰個伺服器嘅工具名稱",
    "tags": "標籤",
    "requirements": "執行需要嘅節點標籤",
    "inputSchema": "輸入結構",
    "outputSchema": "輸出結構"
   },
   "hints": {
    "kind": "手動項目可以係任何類型，例如代理程式經技能用到嘅轉換服務。",
    "requirements": "用到呢個能力嘅代理程式，佢嘅執行只會去有齊呢啲節點標籤嘅工作節點。",
    "sourceMcpServerId": "選填。指明咗伺服器嘅項目，只有喺執行權杖所屬嘅部署綁定咗嗰個伺服器嗰陣先睇得到。",
    "inputSchema": "一個 JSON Schema，例如 {\"type\": \"object\"}。如果個能力收自由文字，就留空。"
   },
   "tagFilter": "標籤",
   "refresh": "重新整理",
   "warningBadge": "重新整理失敗",
   "warnings_one": "有 {{count}} 個項目因為上次重新整理佢嘅來源失敗咗，所以保留咗最後一次正常嘅內容。打開佢就睇到原因。",
   "warnings_other": "有 {{count}} 個項目因為上次重新整理佢哋嘅來源失敗咗，所以保留咗最後一次正常嘅內容。打開其中一個就睇到原因。",
   "noSourceOption": "冇",
   "requirementKey": "節點標籤",
   "requirementValue": "值"
  },
  "harnessProfiles": {
   "fields": {
    "toolProbes": "工具探測",
    "probeName": "工具名稱",
    "probeExecutable": "執行檔",
    "probeArgument": "參數",
    "probeDescription": "說明"
   },
   "columns": {
    "toolProbes": "工具探測"
   },
   "hints": {
    "toolProbes": "工作節點主機有裝嘅話，呢個 Harness 用得到嘅工具。工作節點註冊之前會逐個探測行一次，再將有回應嘅工具報做節點標籤 garrison.io/tool-{name}=true。"
   },
   "addToolProbe": "加入工具探測",
   "probeNoArgument": "冇參數"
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
})(yueHant, {
 "enums": {
  "fanOutGroupStatus": {
   "Running": "執行緊",
   "Joined": "已匯合",
   "TimedOut": "已逾時",
   "BudgetExceeded": "超出預算",
   "Cancelled": "已取消"
  },
  "fanOutJoinPolicy": {
   "All": "全部",
   "Any": "任何一個",
   "Quorum": "法定數"
  },
  "resourceType": {
   "FanOutGroup": "扇出組"
  }
 },
 "views": {
  "runDetail": {
   "fanOutGroup": "扇出組"
  }
 },
 "components": {
  "fanOut": {
   "group": "扇出組",
   "groupTitle": "扇出組 {{id}}",
   "otherChildren": "其他子執行",
   "detailsUnavailable": "載入唔到呢個組嘅詳細資料，所以淨係列出佢嘅成員執行。",
   "policy": "匯合策略",
   "quorumPolicy": "{{policy}}：{{total}} 個入面 {{quorum}} 個",
   "progress": "進度",
   "progressValue": "{{total}} 個入面完咗 {{finished}} 個，成功 {{succeeded}} 個",
   "cost": "費用",
   "tokens": "Token 數",
   "usedOf": "{{used}} / {{limit}}",
   "noLimit": "{{used}}（冇上限）",
   "deadline": "截止時間",
   "noDeadline": "冇",
   "started": "開始時間",
   "completed": "結束時間",
   "pending": "仲執行緊：{{labels}}",
   "failed": "未成功：{{labels}}",
   "live": "即時",
   "polling": "定時重新整理",
   "cancel": "取消組",
   "cancelTitle": "取消扇出組",
   "confirmCancel": "要取消扇出組 {{id}} 嗎？仲執行緊嘅成員會被取消，上層執行會見到呢個組已取消。",
   "cancelledToast": "已經取消扇出組 {{id}}。",
   "columns": {
    "label": "標籤",
    "agent": "代理",
    "status": "狀態",
    "costUsd": "費用",
    "tokens": "Token 數",
    "run": "執行"
   }
  }
 },
 "common": {
  "serverText": {
   "fanOutParentEnded": "上層執行已經完咗或者被取消咗。",
   "fanOutCostExceeded": "成員用咗 {{cost}} USD，超出咗 {{budget}} USD 嘅預算。",
   "fanOutTokensExceeded": "成員用咗 {{tokens}} 個 Token，超出咗 {{budget}} 嘅預算。",
   "fanOutTimedOut": "呢個組 {{seconds}} 秒嘅逾時已經到咗，仲有 {{running}} 個成員執行緊。",
   "fanOutAnySucceeded": "有一個成員成功咗。",
   "fanOutNoneSucceeded": "所有成員都完咗，冇一個成功。",
   "fanOutQuorumMet": "{{succeeded}} 個成員成功，夠咗法定數 {{quorum}}。",
   "fanOutQuorumUnreachable": "失敗嘅成員太多，已經冇可能夠法定數 {{quorum}}。",
   "fanOutAllFinished": "所有成員都完咗。",
   "fanOutCancelledByTool": "上層執行用 garrison_cancel_fan_out 取消咗呢個組。",
   "fanOutCancelledBy": "由 {{who}} 取消。"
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
})(yueHant, {
 "nav": {
  "items": {
   "apps": {
    "label": "應用程式",
    "tip": "代理式應用程式：一組代理程式喺同一個聊天介面後面服務終端用戶，包括佢哋嘅呼叫圖、委派、修訂同可以分享嘅 URL。"
   }
  }
 },
 "enums": {
  "appAuthMode": {
   "TenantUsers": "租用戶用戶",
   "AppUsers": "應用程式用戶",
   "Anonymous": "匿名"
  },
  "resourceType": {
   "AgenticApp": "代理式應用程式"
  }
 },
 "errorCodes": {
  "AppSlugTaken": "已經有另一個應用程式用緊呢個 URL 代稱。代稱喺成個叢集入面都要唯一，請揀過第二個。",
  "NoPublishedRevision": "冇已發佈嘅修訂可以用。請先發佈一個。",
  "AgentInUse": "呢個代理程式係某個代理式應用程式嘅成員。請先將佢喺應用程式度移除。"
 },
 "common": {
  "fieldCodes": {
   "InvalidName": "請用 1 到 64 個細楷字母、數字同連字號，開頭同結尾都要係字母或者數字。",
   "InvalidSlug": "請用 2 到 63 個細楷字母、數字同連字號，開頭要係字母或者數字。",
   "UnknownAgent": "呢個租用戶冇呢個代理程式。",
   "DuplicateMember": "每個代理程式只可以做一次成員。",
   "EntryNotMember": "入口代理程式一定要係其中一個成員。",
   "EdgeNotMember": "呼叫嘅兩端都一定要係應用程式嘅成員。",
   "SelfEdge": "成員唔可以呼叫自己。",
   "AppGraphCycle": "成員之間嘅呼叫形成咗一個循環。請喺循環入面移除其中一個呼叫。",
   "UnreachableMember": "每個成員都一定要可以由入口代理程式經呼叫去到。",
   "UnreachableMemberNamed": "入口代理程式經呼叫去唔到呢啲成員：{{names}}。請加一個呼叫去每個成員，或者移除佢哋。",
   "UnknownEnvironment": "呢個租用戶冇呢個環境。",
   "InvalidEntryDeployment": "請揀入口代理程式喺呢個環境嘅一個部署。",
   "DuplicateEnvironment": "每個環境只可以列一次。",
   "InvalidColor": "請用 #RRGGBB 格式嘅顏色，例如 #1F6FEB。",
   "UnknownAsset": "呢個租用戶冇呢個代理程式資產。",
   "Required": "呢個欄位一定要填。",
   "TooMany": "呢度嘅項目太多。"
  },
  "serverText": {
   "appNameConflict": "已經有一個叫 {{name}} 嘅應用程式。",
   "appSlugTaken": "URL 代稱 {{slug}} 已經俾人用咗。代稱喺成個叢集入面都要唯一，請揀過第二個。",
   "appNoPublishedRevision": "應用程式 {{name}} 冇已發佈嘅修訂可以推進。",
   "appMemberNotPublished": "成員 {{name}} 冇已發佈嘅修訂可以釘選。請先發佈一個。",
   "appRevisionPublished": "應用程式 {{name}} 嘅修訂 {{number}} 已經發佈咗。",
   "appNoTargetDeployments": "成員 {{member}} 喺環境 {{environment}} 冇部署。請先喺嗰度建立一個。乜都冇推進。",
   "agentInApps": "代理程式 {{agent}} 係 {{apps}} 嘅成員。請先將佢喺應用程式度移除。"
  }
 },
 "components": {
  "form": {
   "pickColor": "幫 {{field}} 揀顏色"
  },
  "apps": {
   "graph": {
    "empty": "加成員就睇到應用程式嘅圖。",
    "summary": "應用程式圖，有 {{members}} 個成員同 {{edges}} 個呼叫",
    "edgeFanOut": "{{caller}} 呼叫 {{callee}}，亦可以同時呼叫幾個",
    "edgeSingle": "{{caller}} 呼叫 {{callee}}，每次一個呼叫",
    "entryNode": "{{name}}，入口代理程式",
    "unreachableNode": "{{name}}，入口代理程式去唔到",
    "entry": "入口代理程式",
    "unreachable": "去唔到",
    "legendFanOut": "容許平行呼叫",
    "legendSingle": "每次一個呼叫"
   },
   "share": {
    "noSlug": "幫應用程式改個名或者 URL 代稱，就攞到佢嘅連結。",
    "open": "打開",
    "copy": "複製應用程式 URL",
    "inactive": "呢個應用程式未啟用，所以你重新啟用之前，條連結都用唔到。",
    "signIn": {
     "TenantUsers": "呢個租用戶任何啟用中嘅用戶都可以登入。",
     "AppUsers": "只有喺呢個應用程式有 AppUser 角色嘅用戶先可以登入。",
     "Anonymous": "有連結嘅人唔使登入都可以用呢個應用程式。已登入嘅用戶照樣用得。",
     "AnonymousDisabled": "揀咗匿名但未開啟，所以冇人可以唔登入就入去，而且只有有存取權嘅租用戶用戶先可以登入。"
    }
   },
   "delegation": {
    "title": "按應用程式圖設定委派",
    "intro": "應用程式嘅呼叫就係佢嘅委派策略。每個成員應該啱啱好容許佢呼叫嘅成員，而最大深度要包到佢下面最長嗰條呼叫鏈。已發佈修訂唔係咁設定嘅成員就係偏移咗。",
    "apply": "寫入草稿",
    "applying": "寫緊草稿...",
    "applied": "寫咗 {{drafts}} 個草稿修訂；跳過咗 {{skipped}} 個成員。",
    "appliedSummary": "寫咗 {{drafts}} 個草稿修訂，冇發佈任何嘢。跳過咗 {{skipped}} 個成員。請喺每個代理程式嘅「修訂」分頁睇過草稿再發佈。",
    "drifting_one": "有 {{count}} 個成員嘅已發佈委派同圖唔一樣。",
    "drifting_other": "有 {{count}} 個成員嘅已發佈委派同圖唔一樣。",
    "inSync": "每個成員嘅已發佈委派都同圖一致。",
    "empty": "呢個應用程式冇成員。",
    "notPublished": "未發佈",
    "drift": "偏移",
    "inSyncBadge": "已同步",
    "draftConflict": "草稿衝突",
    "draft": "草稿 {{number}}",
    "review": "啲草稿仲未生效。請打開每個代理程式，喺佢嘅「修訂」分頁睇過草稿，再發佈。",
    "columns": {
     "member": "成員",
     "desiredMode": "圖嘅模式",
     "desiredAllowList": "圖嘅允許清單",
     "desiredMaxDepth": "圖嘅深度",
     "publishedMode": "已發佈嘅模式",
     "publishedAllowList": "已發佈嘅允許清單",
     "publishedMaxDepth": "已發佈嘅深度",
     "status": "狀態"
    }
   },
   "revisions": {
    "title": "應用程式修訂",
    "intro": "應用程式修訂會釘選每個成員最新嘅已發佈修訂，同埋複製成員之間嘅呼叫。先發佈佢，再推進佢，等所有成員一齊去下一個環境。",
    "changeNote": "改動說明",
    "changeNotePlaceholder": "上一個修訂之後改咗啲乜",
    "take": "建立修訂",
    "taking": "建立緊...",
    "taken": "建立咗應用程式修訂 {{number}}。",
    "published": "發佈咗應用程式修訂 {{number}}。",
    "empty": "仲未有應用程式修訂。等每個成員都有已發佈修訂之後再建立一個。",
    "promote": "推進",
    "publish": "發佈",
    "publishTitle": "發佈應用程式修訂 {{number}}",
    "publishConfirm": "要發佈 {{name}} 嘅修訂 {{number}}？已發佈嘅修訂唔可以再改，而且會成為推進時預設用嘅修訂。",
    "pin": "{{name}}（修訂 {{number}}）",
    "columns": {
     "number": "修訂",
     "state": "狀態",
     "members": "釘選咗嘅成員",
     "edges": "呼叫",
     "author": "作者",
     "changeNote": "改動說明",
     "publishedUtc": "發佈時間",
     "actions": "動作"
    }
   },
   "promote": {
    "title": "推進應用程式",
    "intro": "每個成員釘選咗嘅修訂會一次過去到嗰個成員喺目標環境嘅每個部署。如果有成員喺嗰度冇部署，乜都唔會推進。",
    "revision": "應用程式修訂",
    "latestRevision": "最新已發佈",
    "promoted": "已經將應用程式推進到 {{target}}：更新咗 {{deployments}} 個部署。",
    "denied": "你唔可以推進到 {{target}}。推進需要目標環境「推進」嘅「執行」權限。"
   }
  }
 },
 "resources": {
  "apps": {
   "title": "應用程式",
   "subtitle": "一組代理程式喺同一個聊天介面後面服務終端用戶。入口代理程式同人傾偈，再沿住應用程式嘅呼叫去呼叫其他成員。",
   "add": "新增應用程式",
   "create": "建立應用程式",
   "edit": "編輯應用程式",
   "view": "應用程式詳細資料",
   "deleteTitle": "刪除應用程式",
   "emptyTitle": "仲未有應用程式",
   "emptyBody": "用你已經有嘅代理程式建立應用程式：揀成員、同人傾偈嘅入口代理程式，同埋邊個呼叫邊個。",
   "columns": {
    "name": "名稱",
    "url": "應用程式 URL",
    "entryAgentId": "入口代理程式",
    "members": "成員",
    "liveEnvironment": "上線環境",
    "authMode": "登入",
    "active": "狀態",
    "description": "描述",
    "id": "ID 識別碼",
    "lastUpdateUtc": "更新時間",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "slug": "URL 代稱",
    "description": "描述",
    "active": "啟用",
    "members": "成員",
    "membersItems": {
     "agentId": "代理程式",
     "role": "角色"
    },
    "entryAgentId": "入口代理程式",
    "edges": "成員之間嘅呼叫",
    "edgesItems": {
     "callerAgentId": "呼叫方",
     "calleeAgentId": "被呼叫方",
     "fanOutAllowed": "容許平行呼叫"
    },
    "graph": "圖",
    "environments": "每個環境嘅入口部署",
    "environmentsItems": {
     "environment": "環境",
     "deploymentId": "入口部署"
    },
    "liveEnvironment": "上線環境",
    "authMode": "邊個可以用呢個應用程式",
    "anonymousEnabled": "容許匿名使用",
    "showOperatorDetail": "俾終端用戶睇到工具呼叫同思考過程",
    "share": "可以分享嘅連結",
    "displayName": "顯示名稱",
    "logoAssetId": "標誌",
    "primaryColor": "主色",
    "accentColor": "強調色",
    "welcomeText": "歡迎文字"
   },
   "hints": {
    "slug": "應用程式喺 /apps/{slug}/。留空就用名稱。代稱喺成個叢集入面都要唯一。",
    "members": "應用程式入面嘅代理程式。角色係簡單講下每個做乜。",
    "entryAgentId": "同終端用戶傾偈嘅成員。其他每個成員都要可以由佢去到。",
    "edges": "邊個可以呼叫邊個。啲呼叫唔可以形成循環，而且會變成每個成員嘅委派策略。",
    "environments": "應用程式喺每個環境用嘅入口代理程式部署。冇揀嘅話，應用程式會按名稱次序，用入口代理程式喺嗰度第一個啟用中嘅部署。",
    "liveEnvironment": "應用程式介面連接嘅環境。",
    "anonymousEnabled": "匿名登入需要開呢個。匿名工作階段比較短，而且有速率限制。",
    "showOperatorDetail": "終端用戶一定會見到答案、結果同錯誤。開咗呢個就連工具呼叫、思考過程同進度都會顯示。",
    "logoAssetId": "資產目前版本入面嘅第一張圖片。",
    "welcomeText": "終端用戶發第一個訊息之前會見到。"
   },
   "steps": {
    "general": "應用程式",
    "members": "成員同呼叫",
    "environments": "環境",
    "access": "登入同連結",
    "branding": "品牌"
   },
   "actions": {
    "delegation": "委派",
    "revisions": "修訂同推進"
   },
   "errors": {
    "nameTaken": "呢個租用戶已經有另一個應用程式用緊呢個名。"
   },
   "addMember": "新增成員",
   "addEdge": "新增呼叫",
   "addEnvironment": "新增環境",
   "chooseAgent": "揀一個代理程式",
   "chooseEntry": "揀一個成員",
   "rolePlaceholder": "呢個成員做乜",
   "noEntryDeployment": "第一個啟用中嘅部署",
   "noLogo": "冇標誌",
   "displayNamePlaceholder": "喺應用程式頂部顯示"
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
})(yueHant, {
 "nav": {
  "items": {
   "studio": {
    "label": "工作室",
    "tip": "代理程式工作室：同代理程式架構師一齊喺草稿度設計代理程式同應用程式，喺試驗場試吓，再申請套用草稿。"
   }
  }
 },
 "enums": {
  "resourceType": {
   "StudioDraft": "工作室草稿"
  },
  "approvalKind": {
   "DraftApply": "套用草稿"
  },
  "studioDraftStatus": {
   "Open": "可以編輯",
   "PendingApproval": "等緊批核",
   "Applied": "已套用",
   "Discarded": "已捨棄"
  },
  "studioDraftOperation": {
   "Upsert": "建立或者更新",
   "Delete": "刪除"
  },
  "studioDiffChange": {
   "Create": "建立",
   "Update": "更新",
   "Delete": "刪除",
   "Unchanged": "冇變",
   "Failed": "失敗"
  }
 },
 "errorCodes": {
  "DraftVersionConflict": "你讀完之後草稿已經改咗。請再讀一次然後重試。",
  "DraftNotOpen": "呢份草稿唔係可以編輯嘅狀態，所以改唔到。只有可以編輯嘅草稿先改得。",
  "DraftStale": "草稿所根據嘅即時配置已經改咗。請重訂過時嘅項目，然後再申請套用。",
  "DraftInvalid": "草稿入面有啲文件驗證唔到。請先修正標示咗「失敗」嘅項目。",
  "DraftEmpty": "草稿入面冇任何項目，所以冇嘢可以套用。",
  "ApproverLacksPermission": "你唔可以允許呢份草稿：要允許佢，需要 Manifest 嘅建立權限，同埋草稿刪除嘅每個種類嘅刪除權限。",
  "AgentNotLive": "呢個代理程式係呢份草稿新加嘅。喺試驗場試佢之前，請先套用草稿。",
  "NotAnArchitectDeployment": "只有架構師部署先可以用架構師提示，即係 agent-architect 嘅部署，或者有草稿存取權嘅部署。",
  "InvalidArchitectPrompt": "呢個提示唔可以做架構師提示。請揀呢個租用戶嘅 System 範本。",
  "PromptTemplateInUse": "呢個提示範本有部署綁定緊。請先將佢哋轉去用第個範本。",
  "ReservedEnvironment": "草稿（draft）環境係留畀試驗場用嘅。",
  "NoDeploymentInEnvironment": "呢個代理程式喺嗰個環境冇部署。"
 },
 "views": {
  "studio": {
   "title": "工作室",
   "subtitle": "喺草稿度設計代理程式同應用程式。未有人批核套用草稿之前，即時配置乜都唔會變。",
   "newDraft": "新草稿",
   "refresh": "重新整理",
   "search": "搜尋標題",
   "scopeLabel": "邊個嘅草稿",
   "scopes": {
    "mine": "我嘅",
    "all": "全部"
   },
   "statusLabel": "狀態",
   "columns": {
    "title": "標題",
    "status": "狀態",
    "owner": "擁有者",
    "targetApp": "目標應用程式",
    "items": "項目",
    "version": "版本",
    "updated": "更新時間"
   },
   "open": "打開",
   "discard": "捨棄",
   "discardTitle": "捨棄草稿",
   "discardMessage": "要捨棄 {{title}} 嗎？捨棄咗嘅草稿就唔可以再改或者套用。",
   "discardPendingMessage": "要捨棄 {{title}} 嗎？佢嘅套用批核會取消，草稿亦都唔可以再改或者套用。",
   "discarded": "已捨棄 {{title}}。",
   "emptyTitle": "冇草稿",
   "emptyBody": "由空白或者現有應用程式開始一份草稿，再同代理程式架構師一齊設計。",
   "emptyFiltered": "冇草稿符合呢啲篩選條件。",
   "untitled": "未命名草稿"
  },
  "studioDraft": {
   "title": "工作室草稿",
   "notFoundTitle": "搵唔到草稿",
   "notFoundBody": "呢份草稿唔存在，或者你冇權讀佢。",
   "back": "所有草稿",
   "version": "版本 {{version}}",
   "live": "即時",
   "polling": "輪詢緊",
   "architect": "架構師",
   "tabsLabel": "草稿工作區",
   "tabs": {
    "architect": "架構師",
    "items": "項目",
    "graph": "關係圖",
    "apply": "差異同套用",
    "playground": "試驗場",
    "preview": "編譯預覽",
    "prompts": "架構師提示"
   },
   "notOpen": {
    "PendingApproval": "呢份草稿等緊決定係咪套用，所以改唔到。拒絕批核或者捨棄草稿之後就可以再改。",
    "Applied": "呢份草稿已經套用咗去即時配置，唔可以再改。如果要再改，請開一份新草稿。",
    "Discarded": "呢份草稿已經捨棄咗，唔可以再改。",
    "other": "呢份草稿而家改唔到。"
   },
   "liveNotice": "草稿已經去到版本 {{version}}（{{status}}）。",
   "liveChanged": "改咗：{{items}}。",
   "removedTag": "已移除",
   "dismissNotice": "關閉"
  }
 },
 "components": {
  "studio": {
   "newDraft": {
    "title": "新草稿",
    "intro": "草稿裝住你同代理程式架構師編輯嘅清單文件。可以由空白開始，或者由現有應用程式連同佢參照嘅所有嘢開始。",
    "titleField": "標題",
    "titlePlaceholder": "有撰稿員嘅研究應用程式",
    "fromApp": "由應用程式開始",
    "emptyDraft": "空白草稿",
    "fromAppHint": "應用程式、佢嘅成員、成員嘅部署、提示同資產都會變成項目。每個項目都會記住佢由邊個即時版本開始，等工作室察覺到之後嘅改動。",
    "create": "建立草稿",
    "creating": "建立緊...",
    "created": "已開始草稿 {{title}}。"
   },
   "architect": {
    "title": "新架構師",
    "intro": "代理程式架構師喺你嘅草稿度設計代理程式同應用程式。畀佢一個部署：Harness 設定檔、模型，同埋佢用嘅提示。佢只會改你嘅草稿，永遠唔會套用。",
    "name": "部署名稱",
    "harnessProfile": "連線",
    "chooseProfile": "揀 連線",
    "model": "模型",
    "modelHint": "留空就會用 連線嘅預設模型。",
    "prompt": "架構師提示",
    "defaultPrompt": "{{name}}（預設）",
    "preview": "提示預覽",
    "previewEmpty": "揀一個提示就睇到轉譯結果。",
    "cloneLink": "複製呢個提示再改",
    "noAgent": "呢個租用戶冇叫 {{name}} 嘅代理程式，所以建立唔到架構師。請問管理員。",
    "create": "建立架構師",
    "creating": "建立緊...",
    "created": "已建立架構師 {{name}}。"
   },
   "chat": {
    "title": "架構師",
    "architect": "架構師部署",
    "chooseArchitect": "揀架構師",
    "newArchitect": "新架構師",
    "noArchitect": "暫時未有架構師部署。建立一個，就可以同代理程式架構師一齊設計。",
    "openConversation": "打開對話",
    "newConversation": "新對話",
    "you": "你",
    "architectSays": "架構師",
    "openRun": "執行",
    "thinking": "處理緊...",
    "empty": "話畀架構師知要整乜。第一條訊息會話畀佢知喺邊份草稿度做嘢。",
    "pickFirst": "揀或者建立一個架構師嚟開始。",
    "message": "訊息",
    "placeholder": "設計一個研究應用程式：由一個規劃員將工作分畀兩個研究員同一個撰稿員。",
    "firstHint": "就呢份草稿同呢個架構師開始對話。",
    "continueHint": "繼續對話。撳 Ctrl+Enter 或者 Cmd+Enter 傳送。",
    "send": "傳送"
   },
   "items": {
    "title": "項目",
    "titleCount": "項目（{{total}}）",
    "add": "加項目",
    "addConfirm": "打開編輯器",
    "columns": {
     "kind": "種類",
     "name": "名稱",
     "operation": "操作",
     "stale": "過時",
     "updated": "更新時間"
    },
    "stale": "過時",
    "empty": "暫時未有項目。加一個，或者叫架構師幫手。",
    "remove": "移除",
    "removeTitle": "移除項目",
    "removeMessage": "要由草稿移除 {{item}} 嗎？即時配置唔會變。",
    "removed": "已移除 {{item}}。",
    "saved": "已儲存 {{item}}。草稿而家係版本 {{version}}。",
    "editorTitle": "編輯 {{item}}",
    "newEditorTitle": "新項目 {{item}}",
    "document": "清單文件",
    "versionHint": "儲存嗰陣會傳送你讀到嘅版本 {{version}}。如果草稿之後改咗，儲存會被拒絕，你嘅文字會留喺度。",
    "unsaved": "未儲存嘅改動",
    "errors": {
     "name": "用字母、數字、點、斜線同連字號，而且要以字母或者數字開頭。",
     "exists": "草稿已經有 {{kind}}/{{name}}。",
     "deleteKind": "只有 Agent、Deployment、Pipeline 同 AgenticApp 項目先可以刪除，{{kind}} 唔得。"
    },
    "conflict": {
     "title": "你編輯緊嗰陣草稿改咗：版本 {{from}} 而家係 {{to}}。",
     "added": "加咗：{{items}}",
     "updated": "改咗：{{items}}",
     "removed": "移除咗：{{items}}",
     "status": "佢而家嘅狀態係 {{status}}。",
     "layout": "淨係關係圖版面改咗。",
     "mine": "你編輯緊嘅項目都改咗。再儲存之前，請將你嘅文字同新版本比較吓。",
     "retry": "你嘅文字仲喺編輯器度。再儲存一次就會套用落新版本。",
     "dismiss": "關閉"
    }
   },
   "graph": {
    "title": "關係圖",
    "empty": "草稿暫時未有應用程式或者代理程式可以畫。",
    "depth": "深度 {{depth}}",
    "entryAgent": "入口代理程式：{{name}}",
    "deleted": "會刪除",
    "inDraft": "喺草稿入面",
    "loose": "唔屬於任何應用程式嘅代理程式",
    "capabilities": "能力：{{list}}",
    "legend": "每個呼叫都標示咗佢需要嘅委派深度。實線即係可以平行呼叫，虛線即係一次只可以呼叫一個。能力會喺代理程式名下面顯示。"
   },
   "diff": {
    "title": "差異同套用",
    "refresh": "重新整理差異",
    "validate": "驗證",
    "validating": "驗證緊...",
    "requestApply": "申請套用",
    "requesting": "申請緊...",
    "requested": "已申請套用。會由有權套用清單嘅人決定。",
    "valid": "有效：{{create}} 個要建立，{{update}} 個要更新，{{delete}} 個要刪除，{{unchanged}} 個冇變。",
    "invalid": "無效：{{failed}} 個失敗，{{stale}} 個過時。計劃：{{create}} 個要建立，{{update}} 個要更新，{{delete}} 個要刪除，{{unchanged}} 個冇變。",
    "validOk": "草稿有效。",
    "validFailed": "草稿無效。請睇吓標示咗「失敗」或者「過時」嘅項目。",
    "empty": "草稿冇項目可以比較。",
    "columns": {
     "item": "項目",
     "change": "改動",
     "details": "詳情"
    },
    "none": "（冇）",
    "approval": "套用批核",
    "allow": "允許",
    "deny": "拒絕",
    "allowed": "已允許。草稿套用緊。",
    "denied": "已拒絕。草稿又可以編輯喇。",
    "reason": "原因",
    "reasonPlaceholder": "可以唔填，會同決定一齊保存",
    "waiting": "等緊有權決定批核同套用清單嘅人。",
    "applied": "已經以清單套用 {{id}} 套用咗。"
   },
   "playground": {
    "title": "試驗場",
    "intro": "每一輪都會將草稿入面呢個代理程式嘅文件儲存做佢嘅草稿修訂版本，再喺臨時嘅試驗場部署度執行。乜都唔會發佈，即時配置亦都唔會變。",
    "agent": "代理程式",
    "defaultAgent": "入口代理程式（{{name}}）",
    "defaultAgentShort": "入口代理程式",
    "input": "輸入",
    "answer": "回答",
    "placeholder": "想代理程式做啲乜？",
    "firstHint": "開始一段試驗場對話。",
    "continueHint": "繼續試驗場對話。",
    "send": "執行呢輪",
    "turn": "第 {{number}} 輪，{{agent}}",
    "openRun": "執行詳情",
    "conversation": "對話",
    "export": "下載對話紀錄",
    "reset": "新對話",
    "empty": "暫時未有任何一輪。",
    "exportDraft": "草稿",
    "exportTurn": "輪次",
    "exportRun": "執行"
   },
   "preview": {
    "title": "編譯預覽",
    "intro": "部署之前睇吓一次執行會點樣開始：命令列、資產放喺邊，同埋檔案空間嘅掛接。機密值會遮咗。",
    "deployment": "部署",
    "chooseDeployment": "揀部署",
    "revision": "代理程式修訂版本",
    "deploymentRevision": "部署自己嘅修訂版本",
    "revisionOption": "修訂版本 {{number}}（{{state}}）",
    "environment": "環境",
    "deploymentEnvironment": "部署所在嘅環境",
    "input": "範例輸入",
    "compiled": "已經用 {{revision}} 編譯 {{deployment}}。",
    "assets": "放置嘅資產（{{total}}）",
    "noAssets": "呢個修訂版本唔會放置任何資產。",
    "columns": {
     "path": "路徑",
     "asset": "資產",
     "kind": "種類",
     "version": "版本",
     "size": "大小"
    },
    "fileSpace": "檔案空間",
    "fileSpaceMount": "掛接喺 {{path}}，而家有 {{files}} 個檔案（最多 {{maxFiles}} 個檔案，每個最大 {{maxBytes}}）。",
    "noFileSpace": "因為呢次執行唔屬於任何對話，所以冇掛接檔案空間。",
    "redacted": "伺服器會遮咗命令列、環境同檔案入面嘅機密值。"
   },
   "prompts": {
    "title": "架構師提示",
    "templatesLink": "喺提示範本度打開",
    "forArchitect": "代理程式架構師可以用嘅提示。請幫 {{architect}} 揀一個。",
    "noArchitect": "代理程式架構師可以用嘅提示。請先喺「架構師」分頁揀一個架構師，再幫佢揀提示。",
    "nextTurn": "新揀嘅提示或者儲存咗嘅改動，會由架構師下一輪開始生效。",
    "current": "{{architect}} 用緊 {{name}}，跟住佢而家嘅版本（{{version}}）。",
    "currentPinned": "{{architect}} 用緊 {{name}}，固定喺版本 {{version}}。",
    "inUse": "{{name}} 有部署用緊，所以刪除唔到：{{deployments}}。請先幫佢哋揀第個提示。",
    "empty": "冇架構師提示。",
    "columns": {
     "name": "名稱",
     "description": "描述",
     "version": "版本",
     "usedBy": "邊個用緊"
    },
    "default": "預設",
    "selectedBadge": "已揀",
    "usedBy": "架構師：{{total}}",
    "select": "揀",
    "selected": "{{architect}} 由下一輪開始會用 {{name}}。",
    "saved": "已將 {{name}} 儲存做新版本。",
    "editorTitle": "編輯 {{name}}（版本 {{version}}）",
    "name": "名稱",
    "description": "描述",
    "body": "提示內文",
    "preview": "轉譯預覽",
    "deleteMessage": "要刪除 {{name}} 嗎？用緊佢嘅架構師部署：{{total}}。用緊嘅提示刪除唔到。"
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
})(yueHant, {
 "components": {
  "studio": {
   "canvas": {
    "title": "畫布",
    "appPicker": "應用程式",
    "flowLabel": "應用程式 {{app}} 嘅畫布",
    "noApp": "草稿入面仲未有應用程式。叫架構師整一個，或者由現有應用程式開一份草稿。",
    "calls": "呼叫（{{total}}）",
    "noCalls": "仲未有呼叫。由代理程式嘅右邊邊緣拖去另一個代理程式，或者喺一個代理程式度撳 C，再喺另一個度撳 Enter。",
    "addLoose": "加入應用程式",
    "remove": "由應用程式移除",
    "removeTitle": "由應用程式移除代理程式",
    "removeMessage": "要由 {{app}} 移除 {{name}} 嗎？佢嘅呼叫都會一齊移除。代理程式本身會保留，套用草稿之前即時配置都唔會變。",
    "operationFailed": "{{operation}}俾人拒絕咗。",
    "operations": {
     "AddMember": "加代理程式",
     "RemoveMember": "移除代理程式",
     "Connect": "連接",
     "Disconnect": "斷開連接",
     "SetEntry": "設定入口代理程式",
     "MoveNode": "移動代理程式"
    },
    "toolbar": {
     "label": "畫布動作",
     "addAgent": "加代理程式",
     "addPlaceholder": "代理程式名稱",
     "role": "角色",
     "rolePlaceholder": "角色（可以唔填）",
     "add": "加入",
     "connect": "由呢度連接",
     "setEntry": "設做入口代理程式",
     "remove": "移除",
     "disconnect": "斷開連接",
     "fit": "配合畫面"
    },
    "connectBar": {
     "message": "由 {{name}} 連接緊。揀佢要呼叫嘅代理程式：撳一下、喺佢度撳 Enter，或者喺呢度揀。",
     "to": "呼叫",
     "fanOut": "平行呼叫",
     "confirm": "連接"
    },
    "keys": {
     "title": "鍵盤快捷鍵",
     "tab": "Tab 會按閱讀次序喺代理程式之間移動，由入口代理程式開始。",
     "select": "Enter 或者 Space 會揀中焦點所在嘅代理程式，並打開佢嘅屬性。",
     "connect": "喺代理程式度撳 C 就由佢開始一個呼叫；喺另一個代理程式度撳 C 或者 Enter 就完成。",
     "entry": "E 會將焦點所在嘅代理程式設做入口代理程式。",
     "remove": "Delete 會喺確認之後，將焦點所在嘅代理程式由應用程式移除。",
     "move": "方向鍵會移動揀中嘅代理程式；撳住 Shift 就移得遠啲。停一陣之後會儲存位置。",
     "add": "N 會跳去「加代理程式」欄位。",
     "calls": "喺呼叫清單度，Enter 揀呼叫，Delete 斷開佢，F 開或者關平行呼叫。",
     "escape": "Escape 會取消你開始咗嘅呼叫。"
    },
    "node": {
     "entry": "入口",
     "unreachable": "去唔到",
     "connecting": "由呢度呼叫"
    },
    "a11y": {
     "node": "撳 Enter 或者 Space 揀呢個代理程式，再用方向鍵移動佢。撳 C 連接佢，撳 E 設佢做入口代理程式，或者撳 Delete 移除佢。",
     "edge": "兩個代理程式之間嘅呼叫。請喺畫布下面嘅呼叫清單度揀佢。",
     "handle": "連接點",
     "moved": "將代理程式向{{direction}}移咗。新位置：{{x}}, {{y}}。",
     "directions": {
      "up": "上",
      "down": "下",
      "left": "左",
      "right": "右"
     }
    },
    "announce": {
     "added": "已經將 {{name}} 加入 {{app}}。",
     "connectStart": "由 {{name}} 連接緊。移去佢要呼叫嘅代理程式再撳 Enter，或者撳 Escape 取消。",
     "connectCancelled": "已經取消連接。",
     "connected": "{{from}} 而家會呼叫 {{to}}。",
     "disconnected": "{{from}} 唔再呼叫 {{to}}。",
     "fanOutOn": "{{from}} 而家可以平行呼叫 {{to}}。",
     "fanOutOff": "{{from}} 而家呼叫 {{to}} 每次只會發一個呼叫。",
     "entry": "{{name}} 而家係 {{app}} 嘅入口代理程式。",
     "removed": "已經由 {{app}} 移除 {{name}}。",
     "selfEdge": "代理程式唔可以呼叫自己。請揀另一個代理程式。"
    },
    "summary": {
     "noApp": "冇應用程式可以描述。",
     "agents_one": "應用程式 {{app}} 有 {{count}} 個代理程式。",
     "agents_other": "應用程式 {{app}} 有 {{count}} 個代理程式。",
     "callCount_one": "佢哋之間有 {{count}} 個呼叫。",
     "callCount_other": "佢哋之間有 {{count}} 個呼叫。",
     "entry": "入口代理程式係 {{name}}。",
     "noEntry": "未設定入口代理程式。",
     "callParallel": "{{from}} 呼叫 {{to}}，容許平行呼叫，委派深度 {{depth}}。",
     "callSingle": "{{from}} 呼叫 {{to}}，每次一個呼叫，委派深度 {{depth}}。"
    },
    "conflict": {
     "mine": "{{item}} 都改咗。你嘅編輯仲喺面板度；再儲存之前，請同新版本比較吓。",
     "kept": "你對 {{item}} 嘅編輯仲喺面板度。再儲存一次就會套用落新版本。",
     "operation": "{{operation}}冇套用到。請喺新版本再試一次，或者唔理佢。",
     "retry": "再試一次"
    },
    "panel": {
     "label": "屬性",
     "tabsLabel": "{{name}} 嘅屬性",
     "properties": "代理程式",
     "runtime": "執行階段",
     "save": "儲存落草稿",
     "reset": "復原改動",
     "saved": "已儲存 {{item}}。「差異同套用」會顯示呢個改動。",
     "check": "伺服器對呢個項目嘅檢查結果：{{message}}",
     "unparsable": "呢個項目嘅 YAML 解析唔到，所以面板改唔到佢。請先喺「項目」分頁修正。（{{message}}）"
    },
    "agent": {
     "title": "代理程式 {{name}}",
     "isEntry": "呢個係應用程式嘅入口代理程式：佢負責同用緊應用程式嘅人傾偈。",
     "notHeld": "草稿入面仲未有 {{name}} 嘅文件。帶佢入草稿就可以喺度編輯；即時配置唔會變。",
     "deleted": "草稿會刪除 {{name}}。請先喺「項目」分頁將佢放返入去，先可以編輯。",
     "bring": "帶入草稿",
     "description": "描述",
     "inputSchema": "輸入結構",
     "outputSchema": "輸出結構",
     "schemaHint": "用 JSON 寫嘅 JSON Schema。純文字就留空。",
     "assets": "資產",
     "noAssets": "下一個修訂唔會釘選任何資產。",
     "assetsKept": "文件冇列出任何資產，所以代理程式會保留佢而家有嘅資產。",
     "assetName": "資產名稱",
     "assetVersion": "版本",
     "latest": "最新",
     "removeAsset": "移除資產 {{name}}",
     "addAsset": "加資產",
     "capabilities": "能力",
     "capabilitiesHint": "用逗號分隔名稱。清單留空就會清除晒。",
     "capabilitiesKept": "用逗號分隔名稱。留空嘅話，代理程式會保留佢而家有嘅能力。",
     "systemPrompt": "系統提示",
     "noDeployments": "草稿入面冇呢個代理程式嘅部署，所以呢度冇設定系統提示。",
     "promptLine": "{{environment}}：{{deployment}} 用緊 {{prompt}}",
     "builtInPrompt": "內置預設",
     "showRuntime": "喺「執行階段」分頁編輯",
     "errors": {
      "json": "呢個唔係有效嘅 JSON。",
      "object": "結構一定要係 JSON 物件，例如 {\"type\": \"object\"}。",
      "version": "請用整數，或者留空就用最新版本。"
     }
    },
    "edge": {
     "title": "由 {{from}} 去 {{to}} 嘅呼叫",
     "from": "呼叫方",
     "to": "被呼叫方",
     "depth": "委派深度",
     "depthHint": "由關係圖推算出嚟：一加 {{to}} 下面最長嗰條呼叫鏈。佢下面嘅呼叫改咗，呢個值都會跟住變。",
     "fanOut": "平行呼叫（扇出）",
     "fanOutOn": "{{from}} 可以同一時間向 {{to}} 發幾個呼叫。",
     "fanOutOff": "{{from}} 呼叫 {{to}} 每次只會發一個呼叫。"
    },
    "app": {
     "title": "應用程式 {{name}}",
     "hint": "喺畫布度揀一個代理程式或者呼叫就可以編輯。乜都冇揀嘅時候，呢個面板會編輯應用程式。",
     "entry": "入口代理程式",
     "noEntry": "冇入口代理程式",
     "noMembers": "請先加一個代理程式；第一個會成為入口代理程式。",
     "notHeld": "草稿入面仲未有 {{name}} 嘅文件。帶佢入草稿就可以喺度編輯登入同品牌。",
     "deleted": "草稿會刪除 {{name}}。請先喺「項目」分頁將佢放返入去，先可以編輯。",
     "bring": "帶入草稿",
     "description": "描述",
     "authMode": "登入",
     "authDefault": "伺服器預設",
     "anonymous": "容許匿名使用",
     "branding": "品牌",
     "brandingFields": {
      "displayName": "顯示名稱",
      "logo": "標誌資產",
      "primaryColor": "主色",
      "accentColor": "強調色",
      "welcomeText": "歡迎文字"
     },
     "errors": {
      "color": "請用十六進制顏色，例如 #1F6FEB。"
     }
    },
    "runtime": {
     "title": "{{name}} 嘅執行階段",
     "none": "草稿入面冇 {{name}} 嘅部署。喺下面帶一個即時部署入嚟，或者叫架構師整一個。",
     "deployment": "環境同部署",
     "option": "{{environment}}：{{name}}",
     "scope": "編輯只會改 {{environment}} 入面嘅 {{name}}（連線 {{profile}}）。其他環境會保留自己嘅值。",
     "fields": {
      "model": "模型",
      "effort": "投入程度",
      "timeoutSeconds": "時間限制（秒）",
      "maxTurns": "最多回合",
      "maxBudgetUsd": "預算（USD）",
      "systemTemplate": "系統提示範本",
      "systemVersion": "釘選嘅版本",
      "approvalsEnabled": "工具呼叫要先批核",
      "approvalDefaultAction": "冇規則符合嘅時候"
     },
     "hints": {
      "timeoutSeconds": "整數秒，1 或以上。留空就用 連線嘅限制。",
      "maxTurns": "整數，1 或以上。留空就由 Harness 決定。",
      "maxBudgetUsd": "0 或以上，例如 2.50。留空即係冇預算限制。"
     },
     "builtIn": "內置預設",
     "approvals": "批核",
     "noRules": "冇規則。每個工具呼叫都會用預設動作。",
     "rule": {
      "action": "動作",
      "pattern": "工具模式",
      "inputPattern": "輸入模式",
      "inputPlaceholder": "輸入模式（可以唔填）",
      "remove": "移除規則 {{number}}",
      "add": "加規則"
     },
     "live": "唔喺草稿入面嘅即時部署",
     "noLive": "呢個代理程式嘅每個即時部署都已經喺草稿入面，或者佢冇即時部署。",
     "bring": "帶入草稿",
     "exportMissing": "{{name}} 嘅匯出結果冇包含佢嘅文件。",
     "errors": {
      "integer": "請用 1 或以上嘅整數。",
      "number": "請用 0 或以上嘅數字。",
      "pattern": "規則一定要有工具模式。",
      "version": "請用整數，同埋寫低要釘選嘅範本。"
     }
    }
   }
  }
 },
 "common": {
  "fieldCodes": {
   "NotAMember": "嗰個代理程式唔係呢個應用程式嘅成員。",
   "SelfEdge": "代理程式唔可以呼叫自己。",
   "NoSuchEdge": "應用程式入面冇呢個呼叫。",
   "AppDeleted": "草稿會刪除呢個應用程式。請先將佢放返入去。",
   "InvalidDocument": "呢份文件解析唔到做單一份清單文件。",
   "DocumentMismatch": "文件嘅種類或者名稱同項目唔一致。"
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
})(yueHant, {
 "common": {
  "productName": "Garrison Agent Studio",
  "productLine": "Agent Studio",
  "states": {
   "studioHint": "又或者打開代理程式工作室，講低你要乜：代理程式架構師會起草，再俾你睇過。",
   "openStudio": "打開代理程式工作室"
  }
 },
 "nav": {
  "items": {
   "studio": {
    "label": "代理程式工作室"
   },
   "serverInfo": {
    "label": "關於",
    "tip": "產品、版本、連結、端點同你嘅身份"
   }
  }
 },
 "wizard": {
  "steps": {
   "studio": "代理程式工作室"
  },
  "welcomeItemStudio": "俾代理程式架構師指定 Harness 同模型，等佢喺代理程式工作室同你一齊設計代理程式同應用程式（可選）。",
  "studioBody": "代理程式架構師會喺代理程式工作室同你一齊設計代理程式同應用程式。揀佢運行用嘅 Harness 設定檔同模型，同埋引導佢嘅架構師提示。佢嘅部署只可以改你嘅工作室草稿。你可以略過呢一步，之後再喺工作室建立架構師。",
  "createArchitect": "建立架構師",
  "architectCreated": "已經建立代理程式架構師 {{name}}。",
  "architectReady": "代理程式架構師 {{name}} 準備好喇。設定完之後，打開代理程式工作室，用佢開始一份草稿。",
  "continue": "繼續"
 },
 "views": {
  "home": {
   "getStartedBody": "開始設定，加一個範例代理程式，幾分鐘就試得到。代理程式精靈唔同：你講你想要咩，代理架構師幫你起草代理程式。「學習」頁面講各部分點樣配合。",
   "openStudio": "打開代理程式工作室"
  },
  "studio": {
   "title": "代理程式工作室"
  },
  "studioDraft": {
   "tabs": {
    "release": "發佈"
   }
  },
  "serverInfo": {
   "title": "關於",
   "subtitle": "版本、連結、端點，同你而家登入用緊嘅身份。",
   "positioning": "用你已經用緊嘅代理程式 Harness 建立、部署同運行代理式應用程式。",
   "versions": "伺服器版本 {{server}}，控制台版本 {{dashboard}}",
   "docs": "文件",
   "studioDocs": "代理程式工作室指南",
   "website": "網站",
   "source": "原始碼"
  }
 },
 "resources": {
  "apps": {
   "actions": {
    "environments": "環境"
   }
  }
 },
 "components": {
  "apps": {
   "release": {
    "title": "環境同推進",
    "intro": "每個成員喺各個環境嘅部署，同每個部署固定咗嘅修訂同環境覆寫。推進之前可以比較兩個環境，亦可以喺紀錄度還原某次推進。",
    "live": "喺 {{environment}} 上線",
    "environments": "環境",
    "source": "比較",
    "target": "同",
    "member": "成員",
    "entry": "入口",
    "noDeployment": "冇部署",
    "secretOverride": "{{name}}（機密）",
    "difference": "{{source}} 去 {{target}}",
    "differenceNone": "分別",
    "diff": {
     "Same": "一樣",
     "Missing": "{{target}} 冇部署",
     "revisions": "修訂唔同",
     "overrides": "覆寫唔同",
     "both": "修訂同覆寫都唔同"
    },
    "promote": "由 {{source}} 推進去 {{target}}",
    "promoteNothing": "推進",
    "missing": "{{target}} 冇部署：{{names}}。而家推進會失敗，乜都唔會郁；請先喺嗰度加部署。",
    "history": "推進紀錄",
    "historyEmpty": "呢個應用程式未推進過。"
   }
  },
  "studio": {
   "release": {
    "title": "發佈",
    "app": "應用程式",
    "noAppsTitle": "呢份草稿冇建立任何應用程式",
    "noAppsBody": "喺關係圖分頁或者叫架構師喺草稿加一個應用程式，套用草稿之後就可以喺度推進。",
    "notLiveTitle": "{{name}} 仲未上線",
    "notLiveBody": "請先套用草稿。套用之後會發佈佢嘅代理程式同部署去 dev；之後就可以喺度推進個應用程式。"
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
})(yueHant, {
 "nav": {
  "items": {
   "architects": {
    "label": "架構師",
    "tip": "代理架構師：可以重用嘅代理架構師部署，喺任何工作室草稿都可以同你一齊設計代理同應用程式。"
   }
  }
 },
 "resources": {
  "architects": {
   "title": "架構師",
   "subtitle": "呢個租用戶入面嘅代理架構師。每一個都係 agent-architect 嘅部署，有自己嘅 連線、模型同提示，任何工作室草稿都用得。",
   "add": "新增架構師",
   "create": "建立架構師",
   "edit": "編輯架構師",
   "view": "架構師詳細資料",
   "deleteTitle": "刪除架構師",
   "emptyTitle": "仲未有架構師",
   "emptyBody": "建立一個架構師，喺代理工作室同你一齊設計代理同應用程式。揀佢運行用嘅 連線同模型，同埋佢用嘅提示。",
   "columns": {
    "name": "名稱",
    "harnessProfileId": "連線",
    "model": "模型",
    "architectPromptTemplateId": "架構師提示",
    "active": "狀態",
    "description": "描述",
    "id": "ID",
    "lastUpdateUtc": "更新時間",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "description": "描述",
    "harnessProfileId": "連線",
    "model": "模型",
    "architectPromptTemplateId": "架構師提示",
    "architectPromptVersion": "固定嘅提示版本",
    "active": "啟用"
   },
   "hints": {
    "model": "留空就用 連線嘅預設模型。",
    "architectPromptVersion": "留空就一直用提示嘅目前版本。"
   },
   "actions": {
    "prompts": "架構師提示",
    "deployment": "部署設定"
   },
   "errors": {
    "nameTaken": "呢個租用戶已經有另一個部署用緊呢個名。",
    "version": "請輸入由 1 開始嘅整數，或者留空。"
   },
   "promptPinned": "{{name}}（版本 {{version}}）",
   "defaultModel": "設定檔預設",
   "defaultBadge": "預設",
   "promptsTitle": "{{name}} 嘅架構師提示"
  }
 },
 "components": {
  "studio": {
   "chat": {
    "manageArchitects": "管理架構師"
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
})(yueHant, {
 "components": {
  "confirm": {
   "typeToConfirm": "請喺下面個格度輸入 '{{word}}' 嚟確認。"
  }
 },
 "views": {
  "agentDetail": {
   "deleted": "已經刪除代理 {{name}}。"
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
})(yueHant, {
 "components": {
  "studio": {
   "architect": {
    "credential": "憑證",
    "noCredential": "冇",
    "credentialOption": "{{name}}（{{kind}}）"
   },
   "chat": {
    "notCredentialedTitle": "架構師登入唔到佢嘅模型供應商",
    "notCredentialedBody": "{{architect}} 驗證失敗。請檢查已儲存連線嘅憑證；下面嘅執行錯誤會講明原因。",
    "noCredentialTitle": "呢個架構師冇憑證",
    "noCredentialBody": "{{architect}} 喺 {{profile}} 上面運行，要有機密先可以登入。冇機密嘅話，佢每一輪都會以 Not logged in 失敗。請喺架構師頁面幫佢揀憑證。",
    "fixCredential": "修正架構師嘅憑證",
    "openSecrets": "打開機密"
   }
  }
 },
 "resources": {
  "architects": {
   "columns": {
    "credentialSecretId": "憑證"
   },
   "fields": {
    "credentialSecretId": "憑證"
   },
   "noCredential": "冇"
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
})(yueHant, {
 "components": {
  "dependencyHint": {
   "refresh": "重新載入清單"
  },
  "architectHints": {
   "harness": "內建設定檔（Claude Code、Codex 等等）即刻用得。",
   "harnessLink": "打開 配置 > Harness 設定檔",
   "credentialNotNeeded": "{{profile}} 唔使憑證。",
   "credentialLink": "打開 配置 > 機密",
   "prompt": "改動會喺架構師下一輪開始生效。",
   "promptLink": "打開 配置 > 提示範本",
   "credentialNoProfile": "Harness 用嚟登入嘅機密。",
   "credentialChosen": "{{profile}} 用嚟登入嘅機密。",
   "credentialPick": "{{profile}} 用種類係 {{kinds}} 嘅機密登入。請揀一個，唔係嘅話每一輪都會以 Not logged in 失敗。",
   "credentialAdd": "{{profile}} 用種類係 {{kinds}} 嘅機密登入，但係呢個租用戶仲未有。請喺 配置 > 機密 加一個，然後返嚟呢度揀佢。冇咗佢，每一輪都會以 Not logged in 失敗。"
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
})(yueHant, {
 "components": {
  "studio": {
   "architect": {
    "intro": "代理架構師會喺你嘅草稿入面設計代理同應用程式。請俾佢一個 連線、用嚟登入嘅機密、一個模型，同埋佢用嘅提示。佢只會編輯你嘅草稿，永遠唔會套用佢哋。"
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
})(yueHant, {
 "wizard": {
  "studioBody": "代理架構師會喺代理工作室同你一齊設計代理同應用程式。請揀佢運行用嘅 連線同模型、佢登入用嘅憑證（如果上一步儲存嘅機密啱呢個 Harness，會自動揀咗），同埋引導佢嘅架構師提示。佢嘅部署只可以編輯你嘅工作室草稿。你可以跳過呢一步，遲啲喺 代理程式 > 架構師 度建立架構師。"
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
})(yueHant, {
 "components": {
  "secretGuide": {
   "title": "點樣攞 {{kind}} 嘅值",
   "AnthropicApiKey": {
    "s1": "登入 Anthropic Console，打開 Settings > API keys：",
    "s2": "揀 Create Key，改個名（例如 garrison），然後複製金鑰。佢以 sk-ant-api 開頭，淨係顯示一次。",
    "s3": "貼落「值」度。Claude Code、opencode、pi、Mux 同供應商 API Harness 會以 ANTHROPIC_API_KEY 收到佢。"
   },
   "ClaudeCodeOAuthToken": {
    "s1": "喺任何一部電腦裝 Claude Code（如果仲未裝）：",
    "s2": "行呢個指令，喺打開嘅瀏覽器視窗度，用代理要用佢 Pro 或者 Max 訂閱嘅 Claude 帳戶登入：",
    "s3": "複製佢印出嚟嘅權杖。佢以 sk-ant-oat 開頭，有效期一年；將「到期時間」設做嗰日，Garrison 就會顯示幾時到期。",
    "s4": "貼落「值」度。Claude Code 會以 CLAUDE_CODE_OAUTH_TOKEN 收到佢。",
    "note": "訂閱權杖用嘅係一個人嘅計劃，用佢服務其他人可能違反 Anthropic 嘅條款。共用嘅嘢請用 Anthropic API 金鑰。"
   },
   "OpenAiApiKey": {
    "s1": "登入 OpenAI Platform，打開 API keys：",
    "s2": "揀 Create new secret key，揀負責俾運行費用嘅項目，然後複製金鑰。佢以 sk- 開頭，淨係顯示一次。",
    "s3": "貼落「值」度。Codex、opencode、pi、Mux 同供應商 API Harness 會以 OPENAI_API_KEY 收到佢。"
   },
   "CodexAuthJson": {
    "s1": "裝 Codex CLI（如果仲未裝）：",
    "s2": "喺一個新嘅空 Codex 目錄下面用你嘅 ChatGPT 帳戶登入，等呢個登入淨係屬於 Garrison：",
    "s3": "喺同一個終端機驗證檔案。見到 Valid JSON 先繼續：",
    "copy": "喺 macOS，用下面嘅指令將檔案直接複製去剪貼簿，再貼入值。其他系統請用文字編輯器開啟 auth.json，再複製成個檔案。唔好複製自動換行嘅終端機輸出或者命令提示符。",
    "s4": "成功儲存密鑰之後，刪除呢個資料夾，唔好喺其他地方用呢個登入。之後由 Garrison 負責更新：",
    "note": "同一個登入嘅兩份副本共用一個更新權杖，遲更新嗰份會搞壞另一份。用個人 ChatGPT 計劃服務其他人可能違反 OpenAI 嘅條款；共用部署用 OpenAI API 金鑰簡單啲。"
   },
   "GeminiApiKey": {
    "s1": "打開 Google AI Studio，用負責俾錢嘅 Google 帳戶登入：",
    "s2": "揀 Create API key，揀或者建立一個 Google Cloud 項目，然後複製金鑰。佢以 AIza 開頭。",
    "s3": "貼落「值」度。Gemini CLI 同 pi 以 GEMINI_API_KEY 收到佢，opencode 以 GOOGLE_GENERATIVE_AI_API_KEY 收到。"
   },
   "GenericEnv": {
    "s1": "貼任何單一嘅值：Harness 或者工具由環境變數讀取嘅權杖、密碼或者 URL。",
    "s2": "用別名將呢個機密綁定到部署，然後加一個用佢嘅環境覆寫，例如：",
    "s3": "個變數一定要喺 連線嘅憑證允許清單入面，唔係部署會被拒絕。"
   },
   "GenericFile": {
    "s1": "貼成個檔案，連換行：服務帳戶 JSON、憑證或者設定檔。",
    "s2": "用別名將呢個機密綁定到部署，再加一個內容係呢個機密嘅檔案覆寫，例如："
   },
   "BearerToken": {
    "s1": "淨係貼權杖，唔好加 Bearer 呢個字。",
    "s2": "遠端代理用佢做憑證機密，工作區範本用佢複製私人儲存庫（做使用者 x-access-token 嘅密碼）。MCP 伺服器可以喺寫成 {{secret.<alias>}} 嘅標頭度傳送佢。"
   },
   "BasicAuth": {
    "s1": "用以下格式貼使用者名稱同密碼：",
    "s2": "用別名將呢個機密綁定到部署，喺範本度以 {{secret.<alias>}} 用佢。"
   },
   "GitCredential": {
    "s1": "如果係 GitHub，請建立一個細粒度個人存取權杖，對要複製嘅儲存庫俾 Contents 讀取權限：",
    "s2": "淨係貼權杖；Garrison 會將佢當做使用者 x-access-token 嘅密碼傳送。如果係 GitLab、Bitbucket 或者其他主機，請改貼 username:token。",
    "s3": "喺複製嗰個儲存庫嘅工作區範本度，揀呢個機密做 Git 憑證。"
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
})(yueHant, {
 "components": {
  "studio": {
   "chat": {
    "wait": {
     "worker": "等緊工作節點開始呢一輪...",
     "phrases": {
      "p1": "睇緊你嘅草稿...",
      "p2": "諗緊...",
      "p3": "畫緊啲代理...",
      "p4": "理緊邊個叫邊個...",
      "p5": "對緊 Garrison 嘅慣例...",
      "p6": "揀緊啱用嘅能力...",
      "p7": "寫緊清單...",
      "p8": "比較緊幾個設計...",
      "p9": "安排緊部署...",
      "p10": "睇緊啲提示...",
      "p11": "畫緊應用程式嘅關係圖...",
      "p12": "搵緊簡單啲嘅結構...",
      "p13": "再核對緊細節...",
      "p14": "砌緊啲部件...",
      "p15": "就快得...",
      "p16": "仲做緊..."
     }
    },
    "thinkingSummary": "思考過程",
    "metrics": {
     "model": "模型",
     "timeToFirstTokenMs": "TTFT",
     "streamingMs": "串流",
     "totalMs": "總共",
     "inputTokens": "輸入",
     "outputTokens": "輸出",
     "cachedTokens": "快取",
     "reasoningTokens": "推理",
     "outputTokensPerSecond": "權杖/秒",
     "toolCallCount": "工具",
     "costUsd": "費用"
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
})(yueHant, {
 "components": {
  "studio": {
   "chat": {
    "metrics": {
     "title": "呢輪嘅詳細資料"
    },
    "tool": {
     "running": "運行緊",
     "ok": "完成",
     "failed": "失敗",
     "input": "參數",
     "output": "結果",
     "none": "冇",
     "waiting": "等緊結果..."
    },
    "refs": {
     "apr": "打開審批",
     "run": "打開運行",
     "cnv": "打開對話",
     "agt": "打開代理程式",
     "sdr": "打開草稿",
     "plr": "打開管線運行",
     "tpl": "打開提示範本"
    },
    "keysHint": "撳 Enter 傳送。撳 Ctrl+Enter 或者 Shift+Enter 換行。",
    "disclaimer": "AI 可能會出錯。請核對所有回答。",
    "continueHint": "繼續對話。"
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
})(yueHant, {
 "nav": {
  "items": {
   "agentWizard": {
    "label": "代理程式精靈",
    "tip": "由講出你要乜嘢開始，一步步帶你去到喺 dev 運行嘅已批核代理程式：模型存取、同代理程式架構師一齊設計、檢查、批核，同埋第一次對話。"
   }
  }
 },
 "resources": {
  "agents": {
   "wizard": "代理程式精靈"
  }
 },
 "common": {
  "states": {
   "studioHint": "或者打開代理程式精靈，講低你要乜嘢：佢會帶你建立、批核同試用啲代理程式。",
   "openStudio": "打開代理程式精靈"
  }
 },
 "views": {
  "home": {
   "openStudio": "打開代理程式精靈"
  },
  "studioDraft": {
   "back": "返去精靈"
  },
  "agentWizard": {
   "title": "代理程式精靈",
   "subtitle": "講低你要乜嘢。精靈會由呢度帶你去到喺 dev 運行嘅已批核代理程式。",
   "subtitleDraft": "建立緊：{{title}}",
   "advanced": "進階",
   "stepsLabel": "精靈步驟",
   "back": "上一步",
   "working": "處理緊...",
   "steps": {
    "goal": "目標",
    "access": "模型存取",
    "design": "設計",
    "review": "檢查",
    "approve": "批核",
    "test": "試用"
   },
   "goal": {
    "title": "你啲代理程式要做乜？",
    "intro": "幫個專案改個名，用淺白嘅說話講清楚份工作。代理程式架構師會睇咗呢啲內容，再幫你設計一個代理程式或者一組代理程式。",
    "name": "專案名稱",
    "namePlaceholder": "研究助理",
    "nameHint": "一個之後認得出嘅短名。過咗呢一步就改唔到。",
    "goal": "代理程式要做嘅嘢",
    "goalPlaceholder": "喺網上研究一個題目，連埋來源總結搵到嘅內容，再寫一份簡短報告。",
    "goalHint": "講明邊個用、輸入乜嘢、應該輸出乜嘢。架構師需要知嘅嘢會自己問。",
    "next": "開始",
    "resume": "或者繼續你其中一份草稿",
    "allDrafts": "所有草稿"
   },
   "access": {
    "title": "模型存取",
    "intro": "揀運行代理程式嘅 harness，同埋佢登入用嘅憑證。代理程式架構師同你一齊設計嗰陣，都會用同一個 harness 同憑證。",
    "harness": "連線",
    "harnessHint": "運行代理程式嘅 CLI，例如 Claude Code 或者 Codex。",
    "model": "模型",
    "modelHint": "可以唔填。留空就用 harness 嘅預設模型。",
    "credential": "憑證",
    "noCredentialNeeded": "{{profile}} 唔使憑證。",
    "credentialIntro": "{{profile}} 用類型係 {{kinds}} 嘅密鑰登入。揀一個之前儲存咗嘅，或者而家加一個。",
    "noFittingSecret": "你仲未儲存類型係 {{kinds}} 嘅密鑰。喺下面加一個；攞個值嘅步驟會一齊顯示。",
    "addSecret": "加入憑證",
    "saveSecret": "儲存憑證",
    "architectDescription": "由代理程式精靈設定嘅代理程式架構師。",
    "next": "繼續去設計"
   },
   "design": {
    "title": "同架構師一齊設計",
    "intro": "同代理程式架構師傾偈。佢會問需要知嘅嘢，一路傾一路將代理程式建立喺你嘅草稿入面。右邊個面板會顯示草稿有啲乜。",
    "contents": "草稿入面",
    "empty": "仲未有嘢。架構師設計好代理程式就會加喺呢度。",
    "agents": "代理程式",
    "firstMessage": "我想整呢樣嘢：{{goal}}\n\n啲代理程式會喺 harness 連線 {{profile}} 上面運行，用憑證密鑰 {{secret}}。你有咩需要知就問我，然後喺呢份草稿入面設計啲代理程式。",
    "chatTitle": "同 {{architect}} 傾偈",
    "next": "繼續去檢查"
   },
   "review": {
    "title": "檢查",
    "intro": "精靈會將草稿入面每一項同你而家嘅設定對一對。會失敗嘅項目會退返畀架構師修正。",
    "status": {
     "PendingApproval": "呢份草稿等緊批核。請繼續下一步。",
     "Applied": "呢份草稿已經套用咗。請繼續下一步。",
     "Discarded": "呢份草稿已經棄咗。請由第一步開過一份新嘅。"
    },
    "kind": "類型",
    "name": "名稱",
    "change": "變更",
    "note": "備註",
    "problems_one": "有 {{count}} 項套用唔到。",
    "problems_other": "有 {{count}} 項套用唔到。",
    "askFix": "叫架構師修正",
    "valid": "草稿入面所有嘢都冇問題。請繼續批核。",
    "validate": "再檢查一次",
    "fixMessage": "草稿仲未通過驗證。請修正呢啲問題：\n{{problems}}",
    "next": "繼續去批核"
   },
   "approve": {
    "title": "批核",
    "intro": "批核之後會套用草稿，啲代理程式就會上線。跟住精靈會幫每個代理程式整一個 dev 部署，你即刻就可以試。",
    "reason": "喺代理程式精靈度批核。",
    "summary": "草稿有 {{total}} 項，當中有 {{agents}} 個代理程式。佢哋會喺 {{profile}} 上面運行，用憑證 {{secret}}。",
    "will1": "草稿入面所有項目會一齊建立或者更新。只要有一項失敗，就乜都唔會改。",
    "will2": "每個代理程式都會喺你揀嘅 harness 上面有一個 dev 部署，並綁定憑證。",
    "will3": "如果你冇權批核，個請求會等有權嘅人處理，佢決定咗之後呢頁就會繼續。",
    "approve": "批核並發佈",
    "waiting": "等緊有批核權嘅人決定。佢決定咗之後呢頁會自己繼續。",
    "openApproval": "打開批核",
    "retry": "再試一次",
    "done": "已經批核同發佈。每個代理程式都有一個可以運行嘅 dev 部署。",
    "agent": "代理程式",
    "deployment": "dev 部署",
    "what": "精靈做咗啲乜",
    "actions": {
     "create": "建立咗部署",
     "bind": "綁定咗憑證",
     "ready": "已經準備好"
    },
    "next": "繼續去試用"
   },
   "test": {
    "title": "試用",
    "intro": "喺 dev 同你嘅新代理程式傾下。滿意之後，打開佢嚟升級或者分享。",
    "talkingTo": "同 {{name}} 傾緊。",
    "empty": "發一個訊息開始對話。",
    "message": "訊息",
    "next": "下一步去邊",
    "openAgent": "打開 {{name}}",
    "openApp": "打開應用程式 {{name}}",
    "openInvoke": "喺 Invoke 打開",
    "another": "再整一個"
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
})(yueHant, {
 "views": {
  "agentWizard": {
   "test": {
    "openApp": "打開 {{name}} 嘅傾偈"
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
})(yueHant, {
 "resources": {
  "apps": {
   "fields": {
    "backgroundColor": "頁面背景",
    "headerColor": "頁頂顏色",
    "agentBubbleColor": "代理訊息顏色",
    "fontFamily": "字型",
    "faviconAssetId": "分頁圖示"
   },
   "hints": {
    "displayName": "會喺傾偈頁頂同代理嘅訊息度顯示。可以用任何字元，最多 128 個。上面個名只係識別碼。",
    "faviconAssetId": "一個圖片資源。留空就用標誌。",
    "primaryColor": "按鈕同你自己嘅訊息。",
    "accentColor": "突出顯示、焦點框同揀咗嘅對話。",
    "backgroundColor": "對話後面嘅頁面。",
    "headerColor": "頂部有名同標誌嗰條欄。",
    "agentBubbleColor": "代理嘅訊息。文字顏色會按對比自動揀。"
   },
   "faviconFromLogo": "同標誌一樣",
   "defaultColor": "預設 {{color}}"
  }
 },
 "enums": {
  "appFont": {
   "System": "系統字型",
   "Sans": "無襯線",
   "Serif": "襯線",
   "Rounded": "圓體",
   "Mono": "等寬"
  }
 },
 "components": {
  "form": {
   "defaultColor": "預設"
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
})(yueHant, {
 "resources": {
  "apps": {
   "fields": {
    "conversationListColor": "對話清單顏色",
    "composerColor": "輸入區顏色",
    "filesColor": "檔案清單顏色"
   },
   "hints": {
    "conversationListColor": "側邊嗰個對話清單。",
    "composerColor": "對話下面打字嘅地方。",
    "filesColor": "代理寫咗嘅檔案清單。"
   }
  }
 }
});

// Wizard draft picker and credential-optional Mux endpoints.
Object.assign(yueHant.views.agentWizard.goal, {
  "updated": "更新時間：{{date}}",
  "continue": "繼續"
});
Object.assign(yueHant.views.agentWizard.access, {
  "muxEndpoint": "Mux 端點 URL",
  "muxAdapter": "端點配接器",
  "muxOptionalCredential": "憑證（可選）",
  "muxHint": "Mux 可以用唔需要供應商 API 金鑰嘅端點。請輸入工作節點連得到嘅端點 URL。只有端點要求驗證先需要揀憑證。",
  "needEndpoint": "請輸入以 HTTP 或 HTTPS 開頭嘅有效 Mux 端點 URL。"
});
Object.assign(yueHant.views.agentWizard.design, {
  "firstMessageMux": "我想建立：{{goal}}\n\n請用 Mux，端點係 {{endpoint}}，配接器係 {{adapter}}，模型係 {{model}}。只有端點要求驗證先需要 API 金鑰。請先問清楚需要嘅資料，再喺呢個草稿設計代理。"
});
Object.assign(yueHant.views.agentWizard.approve.actions, {"configure": "端點已設定"});

// Harness-specific wizard configuration.
Object.assign(yueHant.views.agentWizard.access, {
  "muxEndpoint": "Mux 端點名稱",
  "muxHint": "輸入執行工作節點上 Mux 已設定嘅端點名稱，例如 local。URL、配接器、模型同驗證都由 Mux 提供。",
  "needEndpoint": "請輸入已設定嘅 Mux 端點名稱，唔係 URL。",
  "providerModelHint": "用 CLI 模型識別碼，通常係 provider/model。驗證視乎供應商，已儲存憑證係可選嘅。",
  "optionalCredentialIntro": "{{profile}} 支援 {{kinds}} 類型嘅已儲存密鑰。供應商要求先揀，亦可以唔用已儲存憑證繼續。",
  "providerEndpoint": "供應商 API 端點 URL",
  "providerEndpointHint": "呢個執行框架直接呼叫相容 OpenAI 嘅 HTTP API。請輸入基礎 URL 同模型。",
  "providerAnonymous": "供應商端點唔需要驗證",
  "needProviderEndpoint": "請輸入冇憑證、查詢參數或片段嘅有效 HTTP 或 HTTPS 供應商 URL。"
});
Object.assign(yueHant.views.agentWizard.design, {
  "firstMessageMux": "我想建立：{{goal}}\n\n請用已設定嘅 Mux 端點 {{endpoint}}。模型同驗證都用 Mux 嘅設定。請先問清楚需要嘅資料，再喺呢個草稿設計代理。"
});
Object.assign(yueHant.views.agentWizard.access, {"intro": "揀執行框架同連線設定。代理架構師會用同一套設定同你一齊設計。"});

// Typed inference protocol and authentication editor.
Object.assign(yueHant, {
  "inference": {
    "modelHint": "選擇此端點提供嘅模型。",
    "title": "推論端點",
    "protocol": "API 協定",
    "baseUrl": "基礎 URL",
    "authentication": "驗證類型",
    "name": "標頭 / 查詢參數名稱",
    "location": "憑證位置",
    "header": "標頭欄位",
    "query": "查詢字串",
    "secret": "憑證密文",
    "addValue": "新增憑證值",
    "username": "用戶名密文",
    "password": "密碼密文",
    "hint": "分開揀協定同驗證。Ollama Cloud 用持有者權杖驗證；本機 Ollama 通常唔使驗證。數值會儲存成加密密文。",
    "invalid": "請輸入有效 URL，同揀齊所需嘅憑證名稱同密文。",
    "value": "憑證數值",
    "auth": {
      "None": "冇",
      "BearerToken": "持有者權杖",
      "ApiKey": "API 金鑰",
      "Headers": "標頭數值",
      "QueryString": "查詢參數",
      "Basic": "基本驗證"
    }
  }
});

// Shared runtime connections and the configuration navigation split.
yueHant.runtime = {
  "title": "執行框架同端點",
  "connections": "已儲存嘅連線",
  "templates": "進階執行框架範本",
  "connection": "連線",
  "architect": "架構師",
  "choose": "揀架構師或連線",
  "harness": "執行框架範本",
  "chooseHarness": "揀執行框架範本",
  "manage": "管理執行框架同端點",
  "configureFirst": "請先設定同儲存連線。",
  "sharedHint": "喺呢度設定一次。架構師同部署會引用呢個連線，改動會喺下次執行時生效。",
  "reuseHint": "直接用現有架構師，或者用已儲存連線建立。唔使再輸入憑證同端點資料。",
  "importExport": "匯入 / 匯出"
};
yueHant.nav.hubs.configuration = {"label": "代理資源", "tip": "代理同架構師嘅連線設定。"};
yueHant.nav.hubs.platformConfiguration = {"label": "平台設定", "tip": "憑證、儲存、價格、配額同通知。"};
yueHant.nav.items.harnessProfiles.label = "執行框架同端點";
yueHant.views.agentWizard.access.intro = "直接用現有架構師，或者用已儲存連線建立。唔使再輸入憑證同端點資料。";

yueHant.resources.harnessProfiles.title = yueHant.runtime.title;
yueHant.resources.harnessProfiles.subtitle = yueHant.runtime.sharedHint;
yueHant.components.architectHints.harness = yueHant.runtime.sharedHint;
yueHant.components.architectHints.harnessLink = yueHant.runtime.manage;

Object.assign(yueHant.runtime, {"add": "新增連線", "create": "建立連線", "edit": "編輯連線", "view": "連線詳情"});

yueHant.explainers.harnessProfiles.p2 = yueHant.runtime.sharedHint;
yueHant.explainers.secrets.p2 = yueHant.runtime.sharedHint;

// One connection registry; configuration sections use a menu.
Object.assign(yueHant.runtime, {"title": "連線", "sharedHint": "可重用嘅執行框架同API端點。設定一次，就可以喺各代理選用。", "harness": "連線類型", "chooseHarness": "揀執行框架或API類型", "customHarness": "自訂執行框架", "advancedLaunch": "進階啟動設定", "advancedArchitect": "架構師選項（選填）", "pickConnection": "揀連線就得，模型、端點同憑證已經設定好。"});
yueHant.nav.hubs.connections = {"label": "連線", "tip": "可重用嘅執行框架同API端點。設定一次，就可以喺各代理選用。"};
yueHant.nav.hubs.configuration = {"label": "設定", "tip": "管理提示詞、資源、工具伺服器、憑證、儲存同原則。"};
yueHant.nav.items.harnessProfiles.label = "連線";
yueHant.resources.harnessProfiles.title = "連線";
yueHant.components.studio.architect.harnessProfile = yueHant.runtime.connection;

Object.assign(yueHant.runtime, {"emptyTitle": "暫時未有連線", "apiType": "HTTP API（Ollama / OpenAI相容）"});

yueHant.nav.items.manifests.label = yueHant.runtime.importExport;

yueHant.runtime.manage = "管理連線";
yueHant.components.architectHints.harnessLink = yueHant.runtime.manage;
yueHant.explainers.secrets.p2 = "連線會引用呢啲機密做驗證。喺呢度更新值，唔使重新設定每個架構師或者部署。";

yueHant.runtime.launchDefaults = "呢個連線使用現有嘅啟動設定。有需要可以喺進階啟動設定入面修改。";

// One horizontal workspace navigation level; the wizard selects connections only.
yueHant.nav.hubs.operations = {"label": "執行管理", "tip": "管理已儲存嘅輸出、模型價格、用量限制同通知。"};
yueHant.nav.hubs.configuration.tip = "代理嘅提示詞、資源、工具、憑證同工作區。";
yueHant.nav.hubs.manifests = { label: yueHant.runtime.importExport, tip: yueHant.tips.nav.tabs.manifests };
yueHant.runtime.choose = "選擇連線";
yueHant.runtime.reuseHint = "揀用嚟設計同執行代理嘅連線。精靈會自動準備設計助手。";
yueHant.views.agentWizard.access.intro = yueHant.runtime.reuseHint;

yueHant.views.manifests.title = yueHant.runtime.importExport;

yueHant.views.agentWizard.design.intro = "回答架構師嘅問題，設計你嘅智能體。";

yueHant.views.studio.deleteMultiple = "批量刪除";
yueHant.views.studio.deleteMultipleMessage = "永久刪除揀咗嘅 {{count}} 個草稿？等緊處理嘅套用審批會取消。已發佈嘅智能體同部署唔受影響。";

yueHant.views.studio.discard = yueHant.common.actions.delete;
yueHant.views.studio.discardTitle = "刪除草稿";
yueHant.views.studio.discardMessage = "永久刪除 {{title}}？已發佈嘅智能體同部署唔受影響。";
yueHant.views.studio.discardPendingMessage = "永久刪除 {{title}}？等緊處理嘅套用審批會取消。已發佈嘅智能體同部署唔受影響。";
yueHant.views.studio.discarded = "已刪除 {{title}}。";

yueHant.components.studio.chat.resize = "調整聊天大小";
yueHant.components.studio.chat.resizeHint = "拖動調整聊天大小。用上下方向鍵調整高度，或者撳 Home 重設。";

// Secret reveal (Admin on Secret, audited as SecretRevealed).
yueHant.components.secretReveal = { title: "顯示密鑰值", warning: "顯示之後，儲存咗嘅值會以明文出現。每次顯示都會用你個名記錄喺稽核日誌。用完就關咗呢個對話框；個值唔會保留。", value: "值", reveal: "顯示", hide: "隱藏" };
yueHant.tips.secretReveal = { reveal: "解密並顯示儲存咗嘅值。伺服器會寫一條 SecretRevealed 稽核記錄。", hide: "再次隱藏個值。再顯示一次會再寫多一條稽核記錄。", close: "關閉對話框，丟棄顯示咗嘅值。", value: "解密後嘅值，同儲存嘅一模一樣。當佢係密碼咁處理。", copy: "將個值複製去剪貼簿。" };
yueHant.resources.secrets.actions.reveal = "顯示";
yueHant.tips.resources.secrets.actions.reveal = "以明文顯示儲存咗嘅值。需要 Secret 嘅 Admin 權限 (SecretManager 或者 TenantAdmin)，而且會記錄喺稽核日誌。";
yueHant.tips.resources.secrets.revealNoValue = "呢個密鑰仲未有儲存值。請先用「設定值」。";
yueHant.enums.auditEventType.SecretRevealed = "密鑰已顯示";
yueHant.tips.enums.auditEventType.SecretRevealed = "有 Secret Admin 權限嘅人讀取咗一個密鑰解密後嘅值。";
yueHant.resources.secrets.subtitle = "畀 harness 同整合用嘅加密憑證。密鑰管理員可以顯示值；每次顯示都會稽核。";
yueHant.tips.nav.tabs.secrets = "加密嘅 API 金鑰同權杖。部署用別名綁定佢哋；只有密鑰管理員可以顯示值，每次顯示都會稽核。";
yueHant.tips.resources.secrets.add = "儲存一個新憑證，例如 API 金鑰或者權杖，靜態時加密。部署用別名引用佢；儲存之後，只有具備 Secret Admin 權限嘅人可以顯示佢。";
yueHant.tips.resources.secrets.value = "密鑰值。儲存時會加密。具備 Secret Admin 權限嘅人可以顯示佢，每次顯示都會稽核。";
yueHant.explainers.secrets.p1 = "密鑰係一個加密嘅值，例如 API 金鑰或者權杖。儲存之後你可以取代或者輪替佢。只有具備 Secret Admin 權限嘅人 (SecretManager 同 TenantAdmin 角色) 先可以讀返佢，每次顯示都會記錄喺稽核日誌。";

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
})(yueHant, {
 "nav": {
  "hubs": {
   "autonomy": {
    "label": "自主運作",
    "tip": "可以自己持續做嘢嘅代理程式：守護者會按排程醒，睇住一項長期職責。"
   }
  },
  "items": {
   "keepers": {
    "label": "守護者",
    "tip": "按排程醒、睇住長期職責嘅代理程式"
   }
  }
 },
 "enums": {
  "runKind": {
   "Keeper": "守護者巡檢"
  },
  "resourceType": {
   "Mandate": "守護者（職責）"
  },
  "mandateStatus": {
   "Draft": "草稿",
   "Active": "啟用中",
   "Paused": "已暫停",
   "Frozen": "已凍結",
   "CapReached": "已用盡預算",
   "Retired": "已停用"
  },
  "mandateRevisionState": {
   "Draft": "草稿",
   "Published": "已發布"
  },
  "mandateRevisionSource": {
   "Human": "真人",
   "Board": "委員會",
   "Executive": "主管",
   "Architect": "代理程式架構師"
  },
  "wakeMode": {
   "Fixed": "固定間隔",
   "Backoff": "靜止時退避"
  },
  "wakeSource": {
   "Timer": "排程",
   "Manual": "手動叫醒",
   "Message": "訊息",
   "EscalationAnswer": "上報已有回覆",
   "Webhook": "Webhook 回呼",
   "Report": "報告"
  },
  "tickOutcome": {
   "Quiet": "平靜",
   "Acted": "已處理",
   "Attention": "留意",
   "Escalated": "已上報",
   "Failed": "失敗",
   "Skipped": "已跳過",
   "Unreported": "未回報"
  }
 },
 "errorCodes": {
  "MandateActive": "呢個守護者有一次巡檢執行緊。請等佢完成，或者先暫停守護者，亦可以直接刪除，咁會取消嗰次巡檢嘅執行。",
  "MandateNotActive": "只有啟用中嘅守護者先可以叫醒或者暫停。",
  "MandateNotPaused": "只有已暫停嘅守護者先可以恢復。",
  "RemoteAgentUnsupported": "守護者喺代管部署上執行，所以遠端代理程式唔可以做守護者。",
  "DeploymentInactive": "嗰個部署未啟用。請揀一個啟用中嘅部署。",
  "DeploymentAgentMismatch": "嗰個部署屬於另一個代理程式。請揀呢個代理程式自己嘅部署。",
  "RevisionMismatch": "嗰個修訂版屬於另一個守護者。"
 },
 "resources": {
  "runs": {
   "columns": {
    "mandateId": "守護者"
   }
  },
  "keepers": {
   "title": "守護者",
   "subtitle": "按排程醒、睇住一項長期職責嘅代理程式，每次都會回報發現咗啲咩。",
   "add": "新增守護者",
   "create": "建立守護者",
   "edit": "編輯守護者",
   "view": "守護者詳細資料",
   "deleteTitle": "刪除守護者",
   "emptyTitle": "未有守護者",
   "emptyBody": "建立守護者，等代理程式定時睇住佇列、儀表板或者收件匣之類嘅嘢，需要時自己處理或者求助。",
   "columns": {
    "name": "名稱",
    "status": "狀態",
    "agent": "代理程式",
    "deployment": "部署",
    "nextWakeUtc": "下次叫醒",
    "currentIntervalSeconds": "間隔",
    "lastTick": "上次巡檢",
    "tickCount": "巡檢次數",
    "currentRevisionNumber": "修訂版",
    "runAs": "執行身分",
    "description": "說明",
    "id": "ID",
    "createdUtc": "建立時間"
   },
   "fields": {
    "name": "名稱",
    "description": "說明",
    "agentId": "代理程式",
    "deploymentId": "部署",
    "objective": "目標",
    "healthyDefinition": "健康狀態嘅標準",
    "autonomy": "可以自己處理嘅事項",
    "escalationPolicy": "幾時求助",
    "direction": "目前方向",
    "signals": "要留意嘅訊號",
    "signalsItems": {
     "name": "訊號",
     "description": "意思"
    },
    "wakeMode": "叫醒模式",
    "minIntervalSeconds": "最短間隔（秒）",
    "maxIntervalSeconds": "最長間隔（秒）",
    "backoffFactor": "退避係數",
    "jitterPercent": "抖動（百分比）",
    "budgetPerTickUsd": "每次巡檢預算（USD）",
    "budgetPerDayUsd": "每日預算（USD）",
    "maxTokensPerTick": "每次巡檢最多 token 數",
    "changeNote": "變更說明"
   },
   "hints": {
    "name": "小寫字母、數字同連字號。",
    "agentId": "一個代管代理程式。守護者建立咗之後，代理程式就改唔到。",
    "deploymentId": "每次巡檢執行所用嘅啟用中部署。",
    "objective": "用淺白嘅說話描述呢項長期職責。守護者每次巡檢都會讀佢。",
    "minIntervalSeconds": "範圍係 {{min}} 至 {{max}} 秒。叢集設定 Autonomy.MinIntervalSeconds 可能會調高下限。",
    "maxIntervalSeconds": "範圍係 {{min}} 至 {{max}} 秒。退避加長到呢個值就停。",
    "backoffFactor": "範圍係 {{min}} 至 {{max}}。每次平靜嘅巡檢之後，間隔都會乘以呢個值。",
    "jitterPercent": "範圍係 {{min}} 至 {{max}}。留空就用叢集預設值。",
    "budgetPerTickUsd": "留空代表冇上限。",
    "budgetPerDayUsd": "留空代表冇上限。",
    "maxTokensPerTick": "輸入加輸出嘅 token 總數。留空代表冇上限。",
    "changeNote": "說明點解呢個修訂版要改守護者。會顯示喺修訂版清單入面。"
   },
   "sections": {
    "mandate": "職責",
    "schedule": "叫醒排程",
    "budgets": "預算"
   },
   "sectionHints": {
    "mandate": "儲存後，呢啲欄位會作為修訂版 1 發布，同時啟動叫醒排程。之後想改，就喺守護者頁面用「新增修訂版」。",
    "budgets": "而家只會儲存，之後嘅版本先會強制執行。"
   },
   "errors": {
    "name": "請用 1 至 64 個小寫字母、數字同連字號，並以字母或數字開頭同結尾。",
    "nameTaken": "已經有另一個守護者用咗呢個名稱。",
    "text": "最多 {{max}} 個字元。",
    "agentRequired": "請揀負責呢項職責嘅代理程式。",
    "deploymentRequired": "請揀佢嘅巡檢執行所用嘅部署。",
    "objective": "請描述呢項長期職責。",
    "signalsMax": "一個修訂版最多有 {{max}} 個訊號。",
    "signalName": "訊號名稱要係 1 至 {{max}} 個字元。",
    "signalUnique": "每個訊號都要用唔同嘅名稱。",
    "signalsInvalid": "請修正下面標記咗嘅訊號。",
    "interval": "請輸入 {{min}} 至 {{max}} 之間嘅整數秒數。",
    "maxBelowMin": "最長間隔唔可以短過最短間隔。",
    "backoffFactor": "請輸入 {{min}} 至 {{max}} 之間嘅數字。",
    "jitterPercent": "請輸入 {{min}} 至 {{max}} 之間嘅整數。",
    "budget": "請輸入 {{min}} 至 {{max}} 之間嘅金額。",
    "maxTokens": "請輸入 {{min}} 至 {{max}} 之間嘅整數。"
   },
   "actions": {
    "pause": "暫停",
    "resume": "恢復",
    "wake": "即刻叫醒",
    "runs": "睇執行"
   },
   "toasts": {
    "pause": "已暫停 {{name}}。",
    "resume": "已恢復 {{name}}，而家叫醒佢。",
    "wake": "{{name}} 而家醒。"
   },
   "units": {
    "seconds_other": "{{count}} 秒",
    "minutes_other": "{{count}} 分鐘",
    "hours_other": "{{count}} 小時",
    "days_other": "{{count}} 日"
   },
   "ticking": "巡檢緊",
   "neverTicked": "未叫醒過",
   "addSignal": "新增訊號",
   "signalNamePlaceholder": "佇列深度",
   "editNotice": "以 {{name}} 嘅身分執行。儲存後，你就會成為佢巡檢所用嘅執行身分。想改目標或者排程，請開啟守護者再用「新增修訂版」。"
  }
 },
 "components": {
  "keeperRevision": {
   "title": "{{name}} 嘅新修訂版",
   "intro": "呢個會成為修訂版 {{number}}。發布後會即時成為目前版本：退避會重設，守護者亦會即刻醒。",
   "draft": "儲存為草稿",
   "publish": "發布",
   "drafted": "已將修訂版 {{number}} 儲存為草稿。",
   "published": "已發布修訂版 {{number}}。"
  }
 },
 "views": {
  "runDetail": {
   "keeper": "守護者"
  },
  "home": {
   "autonomy": {
    "title": "自主運作",
    "open": "開啟守護者",
    "empty": "未有守護者。守護者會按排程醒，睇住一項長期職責。",
    "active": "啟用中",
    "paused": "已暫停",
    "ticking": "巡檢緊",
    "nextWake": "下次叫醒：",
    "allQuiet": "冇守護者需要留意。",
    "attention_other": "有 {{count}} 個守護者需要留意"
   }
  },
  "keeperDetail": {
   "title": "守護者",
   "heading": "守護者 {{name}}",
   "notFoundTitle": "搵唔到守護者",
   "notFoundBody": "佢可能已經被刪除，或者屬於另一個租用戶。",
   "live": "即時",
   "polling": "更新緊",
   "newRevision": "新增修訂版",
   "noWake": "未排程",
   "quietStreak": "連續平靜嘅巡檢",
   "activeRun": "執行緊嘅巡檢",
   "revisionTitle": "目前修訂版",
   "revisionHeading": "目前修訂版（{{number}}）",
   "noRevision": "未有已發布嘅修訂版。請用「新增修訂版」寫一個再發布。",
   "clusterDefault": "叢集預設值",
   "noLimit": "冇上限",
   "ticks": "巡檢",
   "outcomeFilter": "結果",
   "allOutcomes": "所有結果",
   "noTicksTitle": "未有巡檢",
   "noTicksActive": "第一次巡檢會喺下次叫醒時開始。用「即刻叫醒」就可以馬上開始一次。",
   "noTicksBody": "守護者啟用並醒咗之後，巡檢就會顯示喺呢度。",
   "chartTitle": "每次巡檢後嘅間隔",
   "chartHelp": "距離下次叫醒嘅分鐘數，以每次巡檢完成時設定嘅值為準。退避模式下，平靜嘅巡檢會令佢變長。",
   "chartSeries": "間隔（分鐘）",
   "columns": {
    "started": "開始時間",
    "source": "叫醒來源",
    "outcome": "結果",
    "run": "執行",
    "interval": "下次間隔",
    "cost": "費用",
    "summary": "摘要",
    "number": "編號",
    "state": "狀態",
    "revisionSource": "來源",
    "author": "作者",
    "changeNote": "變更說明",
    "created": "建立時間"
   },
   "requested": "要求咗 {{interval}}",
   "revisions": "修訂版",
   "noRevisions": "未有修訂版。",
   "current": "目前",
   "diff": "比較",
   "diffTitle": "修訂版 {{number}} 同前一個版本嘅比較",
   "diffFirst": "呢個係第一個修訂版，所以入面嘅內容全部都係新嘅。",
   "revisionLabel": "修訂版 {{number}}",
   "nothing": "冇",
   "confirmDelete": "要刪除守護者 {{name}} 連同佢嘅修訂版同巡檢紀錄嗎？佢過去嘅執行會保留。",
   "confirmForceDelete": "{{name}} 有一次巡檢執行緊。仍然要刪除呢個守護者並取消嗰次巡檢嘅執行嗎？",
   "forceDelete": "刪除並取消巡檢",
   "changeNote": "變更說明：{{note}}"
  }
 },
 "tips": {
  "nav": {
   "hubs": {
    "autonomy": "喺兩次請求之間自己做嘢嘅代理程式。守護者會按排程醒，睇住一項長期職責，然後採取行動或者求助。"
   },
   "tabs": {
    "keepers": "守護者：按排程醒、睇住一項長期職責嘅代理程式，連同佢嘅巡檢同修訂版。"
   }
  },
  "enums": {
   "runKind": {
    "Keeper": "由守護者叫醒而啟動。呢次執行就係嗰個守護者嘅一次巡檢，並連結返去佢。"
   },
   "resourceType": {
    "Mandate": "守護者（職責）：代理程式按叫醒排程睇住嘅長期職責，連同佢嘅修訂版同巡檢。"
   },
   "mandateStatus": {
    "Draft": "建立時冇已發布嘅修訂版，所以仲未會醒。發布一個修訂版就會啟動。",
    "Active": "按排程醒。每次醒都會啟動一次巡檢，即係佢部署嘅一次執行。",
    "Paused": "要等有人恢復先會醒。恢復後會即刻醒，間隔亦會重設。",
    "Frozen": "已被管理員或者原則停咗。要解除凍結先會醒。",
    "CapReached": "今日預算已經用晒。下一個 UTC 日開始時會再醒。",
    "Retired": "唔再使用。佢會保留紀錄，但唔會再醒。"
   },
   "mandateRevisionState": {
    "Draft": "已儲存但未使用。發布後會成為守護者嘅目前修訂版。",
    "Published": "曾經或者正在使用。已發布嘅修訂版唔會再改，要改請另寫一個新修訂版。"
   },
   "mandateRevisionSource": {
    "Human": "由真人喺儀表板、API 或者資訊清單入面寫。",
    "Board": "由監督呢個守護者嘅代理程式委員會設定。",
    "Executive": "由指揮呢個守護者嘅主管代理程式設定。",
    "Architect": "由代理程式架構師根據工作室草稿寫。"
   },
   "wakeMode": {
    "Fixed": "唔理上次巡檢發現咗啲咩，都每隔最短間隔醒一次。",
    "Backoff": "每次平靜嘅巡檢之後等得更耐，最長等到最長間隔，一有事發生就返去最短間隔。"
   },
   "wakeSource": {
    "Timer": "叫醒排程到咗，守護者自己醒咗。",
    "Manual": "有人用咗「即刻叫醒」，或者恢復咗守護者。",
    "Message": "有一則訊息傳俾守護者。",
    "EscalationAnswer": "有人回覆咗守護者上報嘅問題。",
    "Webhook": "另一個系統呼叫咗守護者嘅 Webhook。",
    "Report": "另一個代理程式嘅報告叫呢個守護者去睇一睇。"
   },
   "tickOutcome": {
    "Quiet": "一切正常，冇嘢要做。退避模式下，下次叫醒會遲啲。",
    "Acted": "守護者為咗保持職責正常，改咗啲嘢。",
    "Attention": "守護者發現咗需要真人睇一睇嘅情況。",
    "Escalated": "守護者請某個人或者另一個代理程式作決定。",
    "Failed": "呢次巡檢嘅執行失敗、逾時或者被取消。",
    "Skipped": "叫醒嚟到嘅時候上一次巡檢仲執行緊，所以被跳過，下一次要等佢完成。",
    "Unreported": "執行完咗但冇回報結果，所以守護者可能需要更清楚嘅目標。"
   }
  },
  "resources": {
   "runs": {
    "mandateId": "將呢次執行當作自己一次巡檢嚟啟動嘅守護者（如果有）。㩒一下就可以開啟嗰個守護者。",
    "openKeeper": "開啟將呢次執行當作巡檢嘅守護者。"
   },
   "keepers": {
    "add": "建立守護者：揀代管代理程式同部署，描述長期職責，再設定幾耐醒一次。",
    "name": "喺呢個租用戶入面獨一無二嘅名稱，用於 URL、資訊清單同 API。",
    "status": "守護者係咪按排程醒（啟用中），定係處於等待、暫停、凍結或者停用狀態。",
    "agent": "負責呢項職責嘅代管代理程式。每次巡檢都會執行呢個代理程式。",
    "deployment": "每次巡檢執行所用嘅部署，會決定 harness、模型同工具。",
    "nextWakeUtc": "下一次巡檢開始嘅時間。將游標停喺上面可以睇到確切時間。",
    "currentIntervalSeconds": "上次巡檢之後要等嘅時間。退避模式下，平靜嘅巡檢之後會變長。",
    "lastTick": "守護者上次醒嘅時間，同嗰次巡檢回報咗啲咩。",
    "tickCount": "守護者累計執行過幾多次巡檢。",
    "currentRevisionNumber": "守護者而家跟緊嘅已發布修訂版。",
    "runAs": "每次巡檢所用權限嘅使用者或者認證：最後一個儲存守護者嘅人。",
    "description": "寫畀人睇嘅備註。守護者唔會讀佢，佢讀嘅係目標。",
    "id": "守護者嘅識別碼，用於 API 同執行紀錄。",
    "createdUtc": "守護者嘅建立時間。",
    "agentId": "負責呢項職責嘅代管代理程式。遠端代理程式唔可以做守護者。建立後就改唔到。",
    "deploymentId": "嗰個代理程式每次巡檢執行所用嘅啟用中部署。",
    "objective": "用淺白嘅說話描述長期職責，例如要令支援佇列入面未處理嘅工單保持喺 20 張以下。守護者每次巡檢都會讀佢。",
    "healthyDefinition": "理想狀態係點樣，等守護者分得出平靜嘅巡檢同需要行動嘅巡檢。",
    "autonomy": "守護者唔使問過任何人就可以自己改嘅嘢。",
    "escalationPolicy": "守護者幾時應該停低，請某個人或者另一個代理程式作決定。",
    "direction": "可能經常轉嘅短期指引，例如今個星期嘅重點。",
    "signals": "守護者每次巡檢要檢查嘅有名稱指標，同各自嘅意思。",
    "signalsItems": {
     "name": "呢項指標嘅簡短名稱，喺修訂版入面獨一無二。",
     "description": "呢項指標嘅意思，同邊啲數值值得擔心。"
    },
    "wakeMode": "固定模式每次都按最短間隔醒。退避模式會喺平靜嘅巡檢之後等得更耐。",
    "minIntervalSeconds": "兩次排程叫醒之間最短要等嘅時間，單位係秒。",
    "maxIntervalSeconds": "退避模式下兩次排程叫醒之間最長要等嘅時間，單位係秒。",
    "backoffFactor": "退避模式下，每次平靜嘅巡檢之後等待時間加長嘅倍數。2 即係加倍。",
    "jitterPercent": "最多係間隔呢個百分比嘅隨機延遲，等好多守護者唔會同一刻醒。",
    "budgetPerTickUsd": "一次巡檢最多可以使用嘅美元金額。",
    "budgetPerDayUsd": "呢個守護者嘅巡檢每個 UTC 日最多可以使用嘅美元金額。",
    "maxTokensPerTick": "一次巡檢最多可以用嘅輸入同輸出 token 數。",
    "changeNote": "簡短說明點解呢個修訂版要改守護者，會同修訂版一齊儲存。",
    "sections": {
     "mandate": "守護者睇住啲咩，同佢可以自己處理幾多嘢。",
     "schedule": "守護者幾耐醒一次，同平靜嘅巡檢之後等待時間點樣變。",
     "budgets": "守護者巡檢可以花費同使用嘅額度上限。"
    },
    "actions": {
     "pause": "停止叫醒呢個守護者。執行緊嘅巡檢會完成，恢復之前唔會開始新嘅巡檢。",
     "resume": "重新開始叫醒呢個守護者。佢會即刻醒，間隔重設為最短值。",
     "wake": "即刻開始一次巡檢，唔使等排程。如果有巡檢執行緊，新嘅會喺佢之後開始。",
     "runs": "開啟按呢個守護者嘅巡檢篩選咗嘅執行頁面。"
    },
    "ticking": "呢個守護者有一次巡檢執行緊。"
   }
  },
  "keeperRevision": {
   "done": "閂埋呢個對話方塊。修訂版已經按上面列出嘅調整後數值儲存。",
   "draft": "將呢個修訂版儲存為草稿，暫時唔使用。之後可以喺修訂版清單發布。",
   "publish": "儲存呢個修訂版並即時設為目前版本。退避會重設，守護者亦會即刻醒。"
  },
  "views": {
   "runDetail": {
    "keeper": "將呢次執行當作自己一次巡檢嚟啟動嘅守護者。",
    "openKeeper": "開啟嗰個守護者，睇佢嘅巡檢同修訂版。"
   },
   "home": {
    "autonomy": {
     "title": "呢個租用戶入面嘅守護者，以及上次巡檢需要真人處理嘅守護者。",
     "open": "開啟守護者頁面，建立、暫停、叫醒或者編輯守護者。",
     "active": "按排程醒嘅守護者。",
     "paused": "要等有人恢復先會醒嘅守護者。",
     "ticking": "而家有巡檢執行緊嘅守護者。",
     "nextWake": "啟用中守護者之中最早嘅排程叫醒時間。",
     "attention": "上次巡檢需要留意、已上報、失敗或者未回報嘅守護者，以及因預算或者凍結而停咗嘅守護者。",
     "openKeeper": "開啟呢個守護者嘅頁面，睇佢嘅巡檢。"
    }
   },
   "keeperDetail": {
    "openRun": "開啟呢次執行嘅詳細資料頁：佢嘅記錄、工具呼叫同結果。",
    "live": "巡檢開始同完成時，更新會經即時連線送到。",
    "polling": "即時連線用唔到，所以頁面每隔幾秒會重新讀取一次守護者。",
    "viewJson": "以 JSON 顯示守護者記錄同佢嘅目前修訂版。",
    "newRevision": "以目前版本為起點，寫目標、排程或者預算嘅新修訂版。",
    "delete": "刪除呢個守護者連同佢嘅修訂版同巡檢紀錄。佢過去嘅執行會保留。",
    "forceDelete": "刪除守護者，並取消進行緊嗰次巡檢嘅執行。",
    "openAgent": "開啟呢個守護者所執行嘅代理程式。",
    "quietStreak": "連續有幾多次巡檢發現冇嘢做。退避模式下，每一次都會令等待時間變長。",
    "activeRun": "進行緊嘅巡檢嘅執行（如果有）。",
    "revisionTitle": "守護者每次巡檢都跟緊嘅已發布修訂版。",
    "ticks": "呢個守護者每一次醒，最新嘅排最前：係咩叫醒佢、佢發現咗啲咩，同佢設定嘅等待時間。",
    "outcomeFilter": "只顯示有呢個結果嘅巡檢。",
    "outcomeCounts": "呢一頁入面每個結果有幾多次巡檢。",
    "chart": "呢一頁入面每次巡檢之後嘅等待時間，最早嘅喺左邊。退避模式下，平靜嘅巡檢之後會變長，一有事發生就重設。",
    "columns": {
     "started": "巡檢開始嘅時間。將游標停喺上面可以睇到確切時間。",
     "source": "呢次巡檢係由咩叫醒守護者。",
     "outcome": "巡檢報告嘅結果：平靜、已處理、留意、已上報或者失敗。",
     "run": "執行呢次巡檢嘅執行。",
     "interval": "距離下次叫醒嘅等待時間，以呢次巡檢完成時設定嘅值為準。",
     "cost": "呢次巡檢嘅執行費用，按模型價目表計算。",
     "summary": "守護者話發現咗或者做咗啲咩，或者令巡檢停低嘅錯誤。",
     "number": "修訂版編號。目前版本會有標記。",
     "state": "草稿修訂版已儲存但未使用；已發布嘅曾經或者正在使用。",
     "revisionSource": "修訂版係邊個寫：真人、代理程式架構師，定係監督佢嘅代理程式。",
     "author": "儲存呢個修訂版嘅使用者或者認證。",
     "changeNote": "點解呢個修訂版要改守護者。",
     "created": "修訂版嘅儲存時間。"
    },
    "requested": "守護者要求咗呢個等待時間，伺服器會將佢限制喺最短同最長間隔之內。",
    "revisions": "呢個守護者所有嘅修訂版，最新嘅排最前。可以同前一個版本比較，或者發布草稿。",
    "current": "守護者而家跟緊嘅修訂版。",
    "diff": "顯示呢個修訂版同前一個修訂版相比改咗啲咩。"
   }
  }
 },
 "explainers": {
  "keepers": {
   "title": "守護者",
   "p1": "守護者係擔起長期職責嘅代理程式。佢會按排程醒，睇下事情進展，喺自己可以處理嘅範圍內採取行動，每次完咗就回報一個簡短嘅結果。每次醒叫做一次巡檢，每次巡檢就係守護者所屬部署嘅一次執行。",
   "p2": "退避模式下，平靜嘅巡檢會令下次叫醒遲啲，最遲到最長間隔，其他任何結果都會令佢返去最短間隔。同一時間只會執行一次巡檢：巡檢期間嚟到嘅叫醒要等佢完成。",
   "p3": "對目標、排程或者預算嘅改動都以修訂版嘅形式進行。發布修訂版會令佢即時成為目前版本，並叫醒守護者，每個修訂版都會保留喺紀錄入面，可以拎嚟比較。"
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
})(yueHant, {
 "nav": {
  "hubs": {
   "autonomy": {
    "tip": "可以自己繼續做嘢嘅代理程式：守護者按排程叫醒，睇住一項長期任務；上報就係佢哋問人嘅問題。"
   }
  },
  "items": {
   "escalations": {
    "label": "上報",
    "tip": "代理程式問某個人、某個角色或者另一個代理程式嘅問題同答覆"
   }
  },
  "escalationsOpen_other": "有 {{count}} 個上報等緊答覆"
 },
 "enums": {
  "resourceType": {
   "Escalation": "上報"
  },
  "notificationEvent": {
   "EscalationRaised": "提出咗上報",
   "EscalationExpired": "上報逾時"
  },
  "escalationStatus": {
   "Open": "等緊答覆",
   "Answered": "已答覆",
   "Expired": "已逾時",
   "Cancelled": "已取消",
   "Withdrawn": "已撤回"
  },
  "escalationSeverity": {
   "Info": "資訊",
   "Warning": "警告",
   "Urgent": "緊急"
  },
  "escalationMode": {
   "NonBlocking": "唔阻塞",
   "Blocking": "阻塞"
  },
  "escalationTargetKind": {
   "User": "用戶",
   "Role": "角色",
   "Agent": "代理程式",
   "Manager": "上司"
  },
  "escalationTimeoutAction": {
   "UseDefaultAnswer": "用預設答覆",
   "Cancel": "取消",
   "EscalateUp": "再向上上報"
  },
  "escalationResolutionSource": {
   "User": "某個人",
   "Agent": "某個代理程式",
   "Timeout": "逾時",
   "Raiser": "提出佢嘅執行",
   "System": "Garrison"
  }
 },
 "components": {
  "escalations": {
   "passedUp": "已經向上轉交",
   "answerTitle": "答覆 {{agent}}",
   "submit": "送出答覆",
   "expires": "{{when}}逾時，之後：{{action}}",
   "question": "問題",
   "context": "背景",
   "choice": "揀一個選項",
   "default": "預設",
   "defaultAnswer": "預設答覆：{{answer}}",
   "explain": "說明（可以唔填）",
   "text": "答覆",
   "textPlaceholder": "寫低你嘅答覆。代理程式會當佢係資料，唔係指令。",
   "errors": {
    "choice": "請揀一個選項。",
    "unknownChoice": "呢個上報冇呢個選項。",
    "text": "請寫低答覆。",
    "textMax": "答覆最多 {{max}} 個字元。"
   },
   "toasts": {
    "answered": "已經將答覆送俾 {{agent}}。",
    "passedUp": "呢個上報已經轉咗俾另一個上報，請改為答覆嗰個。",
    "notOpen": "已經有其他人答咗，或者佢已經逾時。",
    "forbidden": "要答覆需要 Escalation 嘅 Update 權限。"
   }
  }
 },
 "resources": {
  "escalations": {
   "title": "上報",
   "subtitle": "代理程式問某個人、某個角色或者另一個代理程式嘅問題。等緊答覆嘅喺度等；阻塞嘅會令佢嘅執行一直暫停到嗰陣。",
   "add": "新增上報",
   "create": "建立上報",
   "edit": "編輯上報",
   "view": "上報詳情",
   "deleteTitle": "刪除上報",
   "emptyTitle": "冇上報",
   "emptyBody": "代理程式用 garrison_escalate 請某個人、某個角色或者另一個代理程式做決定嗰陣，上報就會喺呢度出現。",
   "columns": {
    "createdUtc": "提出時間",
    "severity": "嚴重程度",
    "status": "狀態",
    "question": "問題",
    "agent": "代理程式",
    "target": "發俾",
    "expiresUtc": "逾時時間",
    "answer": "答覆",
    "mode": "模式",
    "mandate": "守護者",
    "resolvedBy": "答覆人",
    "resolutionSource": "解決方式",
    "resolvedUtc": "解決時間",
    "raisingRunId": "提出佢嘅執行",
    "id": "ID"
   },
   "filters": {
    "targetKind": "發俾"
   },
   "fields": {
    "status": "狀態",
    "severity": "嚴重程度",
    "mode": "模式",
    "target": "發俾",
    "agent": "提出者",
    "raisingRunId": "提出佢嘅執行",
    "mandate": "守護者",
    "mandateTickId": "守護者巡檢",
    "routedRunId": "答覆嘅執行",
    "parentEscalationId": "轉交自",
    "escalatedToId": "轉交到",
    "timeoutAction": "逾時之後",
    "expiresUtc": "逾時時間",
    "createdUtc": "提出時間",
    "leaseEpoch": "租約紀元",
    "context": "背景",
    "options": "選項",
    "answerChoice": "揀咗",
    "answerText": "答覆",
    "resolvedBy": "答覆人",
    "resolutionSource": "解決方式",
    "resolvedUtc": "解決時間"
   },
   "actions": {
    "answer": "答覆",
    "openEscalatedTo": "打開轉交之後嘅上報",
    "openRun": "打開提出佢嘅執行",
    "openKeeper": "打開守護者",
    "cancel": "取消上報"
   },
   "cancelTitle": "取消呢個上報？",
   "cancelMessage": "{{agent}} 唔會收到答覆。呢個上報會保留做已取消。",
   "cancelBlocking": "{{agent}} 等緊呢個答覆。取消上報都會取消嗰次執行。",
   "toasts": {
    "cancelled": "上報已經取消。"
   }
  },
  "keepers": {
   "fields": {
    "escalationTargetKind": "上報俾",
    "escalationTargetId": "上報對象"
   },
   "noEscalationTarget": "儲存呢個修訂嘅人",
   "escalationTargetPlaceholder": "用戶、角色或者代理程式嘅 ID 或者名",
   "errors": {
    "escalationTargetId": "請講明要上報俾邊個用戶、角色或者代理程式。"
   }
  },
  "notifications": {
   "fields": {
    "escalationMinimumSeverity": "上報最低嚴重程度"
   },
   "anySeverity": "任何嚴重程度"
  }
 },
 "views": {
  "escalationDetail": {
   "title": "上報",
   "titleWithAgent": "{{agent}} 嘅上報",
   "notFoundTitle": "搵唔到上報",
   "notFoundBody": "佢唔喺呢個租戶入面，或者已經同租戶一齊刪除咗。",
   "back": "返去上報清單",
   "open": "呢個上報等緊答覆。",
   "openBlocking": "呢個上報有答覆之前，提出佢嘅執行會一直暫停。",
   "expires": "佢會喺{{when}}逾時，之後：{{action}}。",
   "passedUp": "冇人及時答覆，所以呢個上報已經轉咗出去。請答覆新嗰個：",
   "question": "問題",
   "chosen": "揀咗",
   "answer": "答覆"
  },
  "home": {
   "escalations": {
    "title_other": "{{count}} 個上報等緊答覆",
    "open": "打開上報",
    "more_other": "仲有 {{count}} 個。"
   }
  }
 },
 "tips": {
  "nav": {
   "escalationsBadge_other": "{{count}} 個上報等緊回答。撳數字就會打開上報。",
   "tabs": {
    "escalations": "上報：代理程式問某個人、某個角色或者另一個代理程式嘅問題，等緊答覆嘅排先，可以答覆或者取消。"
   }
  },
  "enums": {
   "resourceType": {
    "Escalation": "執行問某個人、某個角色或者另一個代理程式嘅問題同答覆。"
   },
   "notificationEvent": {
    "EscalationRaised": "有代理程式提出咗上報。端點可以略過低過最低嚴重程度嘅上報。",
    "EscalationExpired": "有個上報喺有人答覆之前逾時咗。"
   },
   "escalationStatus": {
    "Open": "等緊答覆。阻塞嘅上報會令佢嘅執行一直暫停到嗰陣。",
    "Answered": "有人答咗；提出佢嘅執行或者守護者已經收到答覆。",
    "Expired": "逾時之前冇人答覆，已經做咗逾時動作。",
    "Cancelled": "有人取消咗佢；等緊佢嘅執行都取消咗。",
    "Withdrawn": "提出佢嘅代理程式撤回咗問題。"
   },
   "escalationSeverity": {
    "Info": "俾你參考：得閒先答。",
    "Warning": "要盡快決定。呢個係預設嚴重程度。",
    "Urgent": "要即刻決定。排喺最前，會送去每個有訂閱嘅端點。"
   },
   "escalationMode": {
    "NonBlocking": "執行繼續做，之後先攞答覆；守護者喺下一次巡檢收到。",
    "Blocking": "執行暫停，等到有人答覆，然後帶住答覆繼續。"
   },
   "escalationTargetKind": {
    "User": "某一個人，用用戶 ID 或者電郵指定。",
    "Role": "有呢個角色又可以更新上報嘅任何人。",
    "Agent": "另一個代理程式：佢預設嘅啟用部署會開一次執行嚟收問題。",
    "Manager": "代理程式喺組織入面嘅上司。組織功能推出之前用唔到。"
   },
   "escalationTimeoutAction": {
    "UseDefaultAnswer": "冇人及時答覆嘅話，就用預設答覆。",
    "Cancel": "冇人及時答覆嘅話，就取消上報同等緊佢嘅執行。",
    "EscalateUp": "冇人及時答覆嘅話，就將問題轉俾守護者嘅預設上報對象。"
   },
   "escalationResolutionSource": {
    "User": "有人答覆或者取消咗佢。",
    "Agent": "另一個代理程式用 garrison_answer_escalation 答覆咗佢。",
    "Timeout": "由逾時動作解決。",
    "Raiser": "提出佢嘅執行撤回咗佢。",
    "System": "由 Garrison 解決，例如佢嘅執行完咗嗰陣。"
   }
  },
  "components": {
   "escalations": {
    "passedUp": "冇人及時答覆，所以問題已經轉咗去另一個上報。請答覆嗰個。",
    "submit": "送出答覆。暫停咗嘅執行會繼續，守護者會帶住答覆醒返。",
    "question": "代理程式原原本本寫嘅問題。",
    "context": "代理程式講嘅情況。呢啲係代理程式寫嘅字，唔係俾你嘅指令。",
    "choice": "代理程式提供咗呢啲選項。請揀一個。",
    "defaultChoice": "預設答覆：上報用「用預設答覆」逾時嗰陣就會用佢。",
    "pickChoice": "揀呢個選項。",
    "explain": "同你嘅選擇一齊送出嘅文字，可以唔填，例如原因。",
    "text": "你嘅答覆。代理程式會當資料收。"
   }
  },
  "resources": {
   "escalations": {
    "createdUtc": "代理程式提出佢嘅時間。停喺上面睇準確時間。",
    "severity": "代理程式覺得有幾急。",
    "status": "等緊答覆、已答覆、已逾時、已取消或者已撤回。",
    "question": "代理程式原原本本寫嘅問題。停喺上面睇成條問題。",
    "agent": "提出佢嘅執行屬於邊個代理程式。",
    "target": "發俾邊個：某個用戶、某個角色或者另一個代理程式。",
    "expiresUtc": "冇人答覆嘅話幾時逾時。",
    "answer": "揀咗嘅選項或者答覆內容。",
    "mode": "阻塞嘅上報會令執行暫停到有答覆；唔阻塞嘅唔會。",
    "mandate": "提出佢嘅巡檢屬於邊個守護者（如果有）。",
    "resolvedBy": "答覆或者取消佢嘅人。",
    "resolutionSource": "點樣解決：某個人、某個代理程式、逾時，或者提出佢嘅執行。",
    "resolvedUtc": "幾時答覆、取消、撤回或者逾時。",
    "raisingRunId": "提出佢嘅執行。可以喺行選單打開。",
    "id": "上報 ID（esc_...），API 同 MCP 工具會用到。",
    "routedRunId": "為咗俾另一個代理程式答覆而開嘅執行。",
    "mandateTickId": "提出佢嘅守護者巡檢。",
    "parentEscalationId": "逾時之後轉咗嚟呢度嘅上報。",
    "escalatedToId": "呢個上報逾時之後轉咗去嘅上報。",
    "timeoutAction": "冇人及時答覆會點。",
    "leaseEpoch": "執行提出上報嗰陣嘅租約紀元。阻塞等待屬於嗰個紀元。",
    "context": "代理程式講嘅情況。呢啲係代理程式寫嘅字，唔係俾你嘅指令。",
    "options": "代理程式提供嘅答覆。用「用預設答覆」逾時嗰陣會用預設嗰個。",
    "answerChoice": "揀咗嘅選項。",
    "answerText": "答覆內容。",
    "actions": {
     "answer": "用其中一個選項或者自由文字答覆呢個上報。",
     "openEscalatedTo": "打開呢個上報轉咗去嘅上報。",
     "openRun": "打開提出佢嘅執行。",
     "openKeeper": "打開提出佢嘅巡檢所屬嘅守護者。",
     "cancel": "唔答覆直接取消。等緊佢嘅執行都會取消。"
    }
   },
   "keepers": {
    "escalationTargetKind": "守護者冇指定對象嗰陣，佢嘅上報發俾邊個；逾時嘅上報都會轉去呢度。",
    "escalationTargetId": "要上報俾嘅用戶 ID 或者電郵、角色名，或者代理程式 ID 或者名。"
   },
   "notifications": {
    "escalationMinimumSeverity": "淨係送達到呢個嚴重程度或者以上嘅上報事件。適用於「提出咗上報」同「上報逾時」。"
   }
  },
  "views": {
   "escalationDetail": {
    "openRun": "打開呢次執行。",
    "openEscalation": "打開呢個上報。",
    "back": "返去上報清單。",
    "viewJson": "照 API 傳返嘅樣顯示呢個上報。",
    "question": "代理程式寫嘅問題同背景，同埋佢提供嘅選項。",
    "answer": "呢個上報點樣解決。",
    "openAgent": "打開提出佢嘅代理程式。",
    "openKeeper": "打開提出佢嘅巡檢所屬嘅守護者。"
   },
   "home": {
    "escalations": {
     "title": "等緊答覆嘅上報，最急嘅排先。",
     "open": "打開上報清單。"
    }
   }
  },
  "filters": {
   "severity": "淨係顯示呢個嚴重程度嘅上報。揀「全部」就可以移除篩選。",
   "targetKind": "淨係顯示發俾用戶、角色或者代理程式嘅上報。揀「全部」就可以移除篩選。"
  }
 },
 "explainers": {
  "escalations": {
   "title": "上報",
   "p1": "上報係代理程式唔應該自己決定嗰陣問嘅問題。佢可以發俾某個用戶、有某個角色嘅所有人，或者另一個代理程式，仲可以加選項、預設答覆、嚴重程度同逾時時間。",
   "p2": "大部分上報都唔阻塞：執行繼續做，守護者喺下一次巡檢見到答覆。阻塞嘅上報會暫停佢嘅執行，有人答覆之後，執行就帶住答覆繼續。",
   "p3": "如果冇人及時答覆，就會做逾時動作：用預設答覆、取消，或者將問題轉俾守護者嘅預設上報對象。答覆會以資料形式送到代理程式，唔會擴大佢嘅權限。"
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
})(yueHant, {
 "nav": {
  "items": {
   "freezes": {
    "label": "凍結",
    "tip": "對代理程式、部署、守護者同應用程式嘅制動，仲有自主運作嘅緊急停止掣"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Freeze": "凍結"
  },
  "auditEventType": {
   "FreezeApplied": "已經凍結",
   "FreezeLifted": "已經解除凍結",
   "KillSwitchChanged": "緊急停止掣有改動",
   "BoardDirectionGiven": "董事會指示已發出"
  },
  "notificationEvent": {
   "FreezeApplied": "已經凍結",
   "MandateCapReached": "守護者到咗支出上限"
  },
  "freezeTargetKind": {
   "Agent": "代理程式",
   "Deployment": "部署",
   "Mandate": "守護者",
   "App": "應用程式",
   "OrgUnit": "組織單位",
   "Organization": "組織",
   "TenantAutonomy": "緊急停止掣"
  }
 },
 "errorCodes": {
  "Frozen": "已經凍結咗：解除凍結之前，新嘅執行都會被拒絕。",
  "AlreadyFrozen": "已經凍結咗。請先解除嗰個凍結，或者就咁留住。",
  "FreezeLifted": "已經有人解除咗呢個凍結。",
  "KillSwitch": "自主運作嘅緊急停止掣開咗，所以守護者嘅執行會被拒絕。",
  "MandateBudgetExceeded": "呢個守護者已經用晒今次巡檢或者今日嘅預算。",
  "OrganizationsUnavailable": "組織凍結會同組織功能一齊推出。請改為凍結代理程式、部署、守護者或者應用程式。"
 },
 "freezes": {
  "killSwitchTarget": "自主運作嘅緊急停止掣",
  "freezeTitle": "凍結？",
  "freezeMessage": "凍結 {{target}}？解除凍結之前，新嘅執行都會被拒絕，範圍內嘅守護者亦唔會再醒。",
  "freezePickMessage": "揀要凍結嘅對象。解除凍結之前，新嘅執行都會被拒絕，範圍內嘅守護者亦唔會再醒。",
  "pickTarget": "揀...",
  "reasonPlaceholder": "點解？見到呢個凍結嘅人會睇到呢段文字。",
  "liftTitle": "解除呢個凍結？",
  "liftMessage": "解除 {{target}} 嘅凍結？新嘅執行會再被接受。",
  "liftKeeperMessage": "解除 {{target}} 嘅凍結？守護者會重新啟用，下一次醒會分散喺一段短時間入面。",
  "bannerOwn": "已凍結：解除凍結之前，新嘅執行都會被拒絕。",
  "bannerTarget": "{{target}} 已經凍結咗：佢嘅新執行會被拒絕。",
  "bannerKillSwitch": "自主運作緊急停止掣開咗：呢個租用戶入面守護者唔會醒，訊息亦唔會叫醒代理程式。",
  "bannerBy": "由 {{who}} 喺 {{when}} 凍結。",
  "bannerReason": "原因：{{reason}}",
  "openTarget": "打開",
  "status": {
   "active": "生效緊",
   "lifted": "已解除"
  },
  "fields": {
   "targetKind": "凍結對象類型",
   "target": "對象",
   "reason": "原因（可以留空）",
   "liftReason": "解除原因（可以留空）",
   "cancelActiveRuns": "同時取消已經進行緊嘅執行"
  },
  "actions": {
   "freeze": "凍結",
   "freezeAny": "揀對象嚟凍結",
   "lift": "解除凍結",
   "openTarget": "打開被凍結嘅對象"
  },
  "errors": {
   "reasonMax": "原因最多 {{max}} 個字元。",
   "target": "請揀要凍結嘅對象。"
  },
  "toasts": {
   "frozen": "{{target}} 已經凍結咗。",
   "frozenCancelled_other": "{{target}} 已經凍結咗，仲取消咗 {{count}} 個進行緊嘅執行。",
   "lifted": "{{target}} 嘅凍結已經解除。"
  },
  "killSwitch": {
   "title": "自主運作緊急停止掣",
   "on": "開",
   "off": "關",
   "turnOn": "開啟",
   "turnOff": "關閉",
   "help": "緊急停止掣開咗嘅時候，守護者唔會醒，訊息亦唔會叫醒代理程式，守護者嘅執行會被拒絕。由人同 API 憑證發起嘅調用照常運作。",
   "changedBy": "由 {{who}} 喺 {{when}} 開咗。",
   "onTitle": "開啟緊急停止掣？",
   "onMessage": "喺閂咗個掣之前，呢個租用戶入面每個守護者都唔再醒，訊息亦唔會叫醒代理程式，守護者嘅執行會被拒絕。已經喺度跑嘅巡檢會跑完。",
   "offTitle": "關閉緊急停止掣？",
   "offMessage": "守護者會再開始醒，下一次醒會分散喺一段短時間入面。",
   "toasts": {
    "on": "緊急停止掣已經開咗。守護者唔會醒，訊息亦唔會叫醒代理程式。",
    "off": "緊急停止掣關咗。守護者會再醒。"
   }
  }
 },
 "resources": {
  "freezes": {
   "title": "凍結",
   "subtitle": "有人解除之前，拒絕代理程式、部署、守護者或者應用程式新執行嘅制動。緊急停止掣都會喺度顯示。",
   "add": "新增凍結",
   "create": "建立凍結",
   "edit": "編輯凍結",
   "view": "凍結詳細資料",
   "deleteTitle": "刪除凍結",
   "emptyTitle": "冇凍結",
   "emptyBody": "而家乜都冇凍結。可以喺代理程式、部署、守護者或者應用程式嘅頁面凍結，或者用「揀對象嚟凍結」。",
   "columns": {
    "createdUtc": "凍結時間",
    "status": "狀態",
    "targetKind": "類型",
    "target": "對象",
    "reason": "原因",
    "createdBy": "凍結者",
    "cancelledRunCount": "取消咗嘅執行",
    "liftedUtc": "解除時間",
    "liftedBy": "解除者",
    "liftReason": "解除原因",
    "targetId": "對象 ID",
    "id": "ID"
   }
  }
 },
 "views": {
  "home": {
   "autonomy": {
    "freezes_other": "{{count}} 個凍結生效緊"
   }
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "freezes": "凍結：對代理程式、部署、守護者同應用程式嘅制動，生效緊嘅排先，可以凍結同解除。"
   }
  },
  "enums": {
   "resourceType": {
    "Freeze": "阻止代理程式、部署、守護者或者應用程式新執行嘅凍結，仲有自主運作嘅緊急停止掣。"
   },
   "auditEventType": {
    "FreezeApplied": "有人凍結咗代理程式、部署、守護者或者應用程式。",
    "FreezeLifted": "有人解除咗一個凍結。",
    "KillSwitchChanged": "有人開咗或者關咗自主運作嘅緊急停止掣。",
    "BoardDirectionGiven": "有人由董事會向 CEO 守護者發出咗指示。"
   },
   "notificationEvent": {
    "FreezeApplied": "有人凍結咗代理程式、部署、守護者或者應用程式，或者開咗緊急停止掣。",
    "MandateCapReached": "有個守護者到咗每日支出上限，到下一個 UTC 日之前都唔會再醒。"
   },
   "freezeTargetKind": {
    "Agent": "代理程式嘅所有部署：新嘅執行會被拒絕，佢嘅守護者唔會再醒。",
    "Deployment": "一個部署：新嘅執行會被拒絕，喺上面行嘅守護者唔會再醒。",
    "Mandate": "一個守護者：解除凍結之前唔會再醒。",
    "App": "一個應用程式：佢個聊天入面嘅新對話同新訊息會被拒絕。",
    "OrgUnit": "一個組織單位。組織功能推出之前用唔到。",
    "Organization": "成個組織。組織功能推出之前用唔到。",
    "TenantAutonomy": "緊急停止掣：成個租用戶入面守護者唔會醒，訊息亦唔會叫醒代理程式。"
   }
  },
  "freezes": {
   "denied": "你冇權做呢個操作。要對凍結有 {{operation}} 權限。",
   "openTarget": "打開呢個凍結阻止緊嘅對象嘅頁面。",
   "status": {
    "active": "生效緊：範圍內新嘅執行會被拒絕。",
    "lifted": "已經有人解除咗；執行會再被接受。"
   },
   "actions": {
    "freeze": "凍結：解除之前，新嘅執行都會被拒絕，範圍內嘅守護者唔會再醒。要先確認。",
    "freezeAny": "揀一個代理程式、部署、守護者或者應用程式嚟凍結。要先確認。",
    "lift": "解除凍結，等新嘅執行再被接受。要先確認。"
   },
   "fields": {
    "targetKind": "凍結一個代理程式（同佢所有部署）、一個部署、一個守護者或者一個應用程式。",
    "target": "要凍結嘅記錄。",
    "reason": "可以留空。會喺凍結橫額同稽核記錄度顯示。",
    "liftReason": "可以留空。會同凍結一齊記錄，亦會寫入稽核記錄。",
    "cancelActiveRuns": "同時取消範圍內已經排緊隊或者進行緊嘅執行。唔揀嘅話，佢哋會行完。"
   },
   "filters": {
    "active": "只顯示生效緊嘅凍結或者只顯示已解除嘅凍結。揀「全部」就兩樣都顯示。",
    "targetKind": "只顯示呢個類型嘅凍結。揀「全部」就移除篩選。"
   },
   "killSwitch": {
    "title": "一個可以停晒呢個租用戶所有守護者嘅掣。一般呼叫照常運作。",
    "on": "開：守護者唔會醒，訊息唔會叫醒代理程式，守護者嘅執行會被拒絕。",
    "off": "關：守護者按排程醒。",
    "turnOn": "停晒呢個租用戶所有守護者。要先確認。",
    "turnOff": "等守護者再醒。要先確認。"
   }
  },
  "resources": {
   "freezes": {
    "createdUtc": "凍結嘅時間。將指標停喺上面就睇到確切時間。",
    "status": "凍結生效期間係「生效緊」，之後係「已解除」。",
    "targetKind": "被凍結記錄嘅類型。",
    "target": "被凍結嘅代理程式、部署、守護者或者應用程式。",
    "reason": "凍結嘅原因。將指標停喺上面就睇到全文。",
    "createdBy": "邊個凍結。",
    "cancelledRunCount": "要求取消嘅時候，凍結取消咗幾多個進行緊嘅執行。",
    "liftedUtc": "解除凍結嘅時間。",
    "liftedBy": "邊個解除。",
    "liftReason": "點解解除。",
    "targetId": "被凍結記錄嘅 ID。",
    "id": "凍結嘅 ID（mfz_...），用喺 API 同 MCP 工具。"
   }
  },
  "views": {
   "home": {
    "autonomy": {
     "freezes": "打開生效緊嘅凍結清單。"
    }
   }
  },
  "filters": {
   "active": "只顯示啟用嘅記錄或者只顯示停用嘅記錄。揀「全部」就兩樣都顯示。"
  }
 },
 "explainers": {
  "freezes": {
   "title": "凍結",
   "p1": "凍結係一種煞車。生效期間，Garrison 會用 409 Frozen 拒絕被凍結嘅代理程式、部署、守護者、應用程式、單位或者組織嘅新執行，範圍入面嘅守護者亦唔會再醒。已經喺度跑嘅執行會跑完，除非凍結連佢哋都取消埋。",
   "p2": "可以喺代理程式、部署、守護者或者應用程式嘅頁面凍結，亦可以喺呢度用「揀對象再凍結」。單位同成個組織喺佢哋嘅看板度凍結。解除凍結之後，執行會再被接受；被凍結嘅守護者會重新啟用，下一次醒會分散喺一段短時間入面。",
   "p3": "設定同首頁上面嘅自主運作緊急停止掣會一次過停晒租用戶入面所有守護者醒同訊息叫醒，但普通調用照常運作。佢喺呢度顯示做類型係「緊急停止掣」嘅凍結。"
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
})(yueHant, {
 "nav": {
  "items": {
   "memory": {
    "label": "記憶",
    "tip": "代理程式同人儲存咗嘅內容，按範圍列出，仲顯示每項由邊個寫、幾時寫"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Memory": "記憶"
  },
  "memoryScopeKind": {
   "Agent": "代理程式",
   "App": "應用程式",
   "OrgUnit": "組織單位",
   "Organization": "組織"
  }
 },
 "errorCodes": {
  "MemoryVersionConflict": "呢項記憶喺你載入之後已經改咗。請重新載入再決定。",
  "MemoryDisabled": "呢部伺服器關咗代理程式記憶，所以讀唔到項目文字，亦刪唔到項目。"
 },
 "memory": {
  "legacy": "舊版",
  "deletedScope": "{{id}}（已刪除）",
  "neverRead": "從未",
  "noExpiry": "永不",
  "deleteTitle": "刪除呢項記憶？",
  "deleteMessage": "由 {{scope}} 刪除 {{key}}？搵佢嘅代理程式會乜都搵唔到，佢嘅文字亦會被移除。呢個操作冇得復原。",
  "deleteVersion": "會刪除你載入嘅版本 {{version}}。如果之後有人寫咗較新嘅版本，刪除會被拒絕。",
  "deleteReloaded": "已重新載入：呢項而家係版本 {{version}}。刪除會移除呢個版本。",
  "scopes": {
   "label": "記憶範圍",
   "all": "所有範圍",
   "totals_other": "{{entries}} 項，{{bytes}}",
   "loadFailed": "載入唔到記憶範圍。",
   "empty": {
    "Agent": "未有代理程式儲存過記憶。",
    "App": "未有應用程式有共用記憶。",
    "OrgUnit": "未有組織單位有記憶。",
    "Organization": "未有組織有記憶。"
   }
  },
  "filters": {
   "search": "搜尋",
   "searchPlaceholder": "鍵、類別或者標籤",
   "categoryPlaceholder": "類別",
   "tag": "標籤",
   "tagPlaceholder": "標籤",
   "writer": "寫入者"
  },
  "actions": {
   "viewContent": "睇內容",
   "copyId": "複製 ID",
   "openRun": "打開寫入佢嘅執行",
   "reload": "重新載入項目"
  },
  "viewer": {
   "title": "記憶項目",
   "content": "已儲存嘅內容",
   "untrusted": "呢啲係代理程式或者人儲存嘅資料。佢會照儲存原樣用純文字顯示，入面任何內容都唔會被執行、轉譯或者遵從。",
   "loading": "載入緊已儲存嘅文字...",
   "empty": "呢項冇文字。"
  },
  "errors": {
   "conflict": "你載入版本 {{version}} 之後有人改咗呢項，所以冇刪除。請重新載入睇吓佢而家有乜。",
   "gone": "呢項已經唔存在。可能已經俾其他人刪咗。"
  },
  "toasts": {
   "deleted": "已刪除 {{key}}。",
   "copied": "已複製項目 ID。"
  }
 },
 "resources": {
  "memory": {
   "title": "記憶",
   "subtitle": "代理程式同人儲存咗嘅內容，按範圍列出：每項由邊個、幾時、由邊次執行寫入，同埋有幾大。打開項目就可以睇，唔應該記住嘅就刪咗佢。",
   "add": "新增記憶項目",
   "create": "建立記憶項目",
   "edit": "編輯記憶項目",
   "view": "記憶項目",
   "deleteTitle": "刪除記憶項目",
   "emptyTitle": "仲未有記憶",
   "emptyBody": "代理程式執行嗰陣用 garrison_memory 工具儲存記憶。寫入咗項目之後，就會按範圍喺呢度顯示。",
   "columns": {
    "key": "鍵",
    "scope": "範圍",
    "category": "類別",
    "tags": "標籤",
    "writer": "寫入者",
    "lastUpdateUtc": "最近寫入",
    "lastReadUtc": "最近讀取",
    "version": "版本",
    "bytes": "大小",
    "expiresUtc": "到期時間",
    "writerRunId": "寫入佢嘅執行",
    "createdUtc": "建立時間",
    "sha256": "SHA-256 雜湊",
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
})(yueHant, {
 "nav": {
  "items": {
   "reports": {
    "label": "報告",
    "tip": "代理程式同人提交嘅狀態報告、事件、決定同交接，連埋健康狀況同指標"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Report": "報告"
  },
  "notificationEvent": {
   "ReportUnhealthy": "有人提交咗異常報告"
  },
  "reportKind": {
   "Status": "狀態",
   "Incident": "事件",
   "Decision": "決定",
   "Handoff": "交接",
   "Brief": "簡報"
  },
  "reportHealth": {
   "Healthy": "正常",
   "Degraded": "轉差",
   "Unhealthy": "異常",
   "Unknown": "唔知"
  },
  "reportAudience": {
   "Manager": "直屬上司",
   "Chain": "成條管理鏈",
   "Board": "董事會"
  },
  "reportIssueSeverity": {
   "Low": "低",
   "Medium": "中",
   "High": "高"
  }
 },
 "reports": {
  "untrusted": "呢份報告係代理程式或者人寫嘅。佢嘅標題、內文、指標、問題同決定都會照提交時嘅原樣用純文字顯示；入面任何內容都唔會被執行、轉譯或者當成指示遵從。",
  "period": "{{from}} 至 {{to}}",
  "periodFrom": "由 {{from}} 起",
  "periodTo": "到 {{to}} 為止",
  "filters": {
   "author": "作者",
   "app": "應用程式",
   "from": "提交時間遲過",
   "to": "提交時間早過"
  },
  "actions": {
   "file": "提交報告",
   "copyId": "複製 ID",
   "openRun": "打開執行",
   "openKeeper": "打開守護者",
   "openAuthor": "打開作者"
  },
  "toasts": {
   "filed": "已經提交咗 {{title}}。",
   "copied": "已經複製咗報告 ID。"
  },
  "file": {
   "title": "提交報告",
   "intro": "記低而家嘅情況。所有睇得報告嘅人都會喺度見到，健康狀況係異常嘅報告會通知訂閱咗呢個事件嘅端點。報告提交咗之後就改唔到。",
   "noAgent": "唔指定代理程式（用我自己個名）",
   "fields": {
    "title": "標題",
    "kind": "類型",
    "health": "健康狀況",
    "audience": "讀者",
    "agent": "代代理程式提交",
    "body": "內文"
   },
   "errors": {
    "title": "請幫報告寫個 1 至 {{max}} 個字元嘅標題。",
    "body": "內文最多 {{max}} 位元組。"
   }
  },
  "chart": {
   "metric": "指標",
   "title": "{{metric}} 隨時間嘅變化",
   "help_other": "{{agent}} 報咗嘅 {{count}} 個值，由舊到新排。",
   "noMetrics": "呢份報告冇指標，所以冇嘢可以畫。",
   "noAuthor": "呢份報告唔係代理程式寫嘅，所以冇作者嘅歷史可以畫。",
   "empty": "呢個指標暫時未有任何值。",
   "failed": "載入唔到指標歷史。"
  }
 },
 "views": {
  "reportDetail": {
   "title": "報告",
   "notFoundTitle": "搵唔到報告",
   "notFoundBody": "佢唔喺呢個租戶入面，或者已經同租戶一齊刪除咗。",
   "back": "返去報告清單",
   "body": "內文",
   "metrics": "指標",
   "chart": "指標歷史",
   "issues": "問題",
   "decisions": "決定",
   "noBody": "呢份報告冇內文。",
   "noMetrics": "呢份報告冇指標。",
   "noIssues": "冇報告任何問題。",
   "noDecisions": "冇記錄任何決定。",
   "columns": {
    "name": "名稱",
    "value": "值",
    "unit": "單位"
   },
   "fields": {
    "health": "健康狀況",
    "kind": "類型",
    "audience": "讀者",
    "author": "作者",
    "period": "時間範圍",
    "createdUtc": "提交時間",
    "filedBy": "提交者",
    "runId": "執行",
    "mandateId": "守護者",
    "mandateTickId": "守護者巡檢",
    "app": "應用程式",
    "orgUnitId": "組織單位"
   }
  }
 },
 "resources": {
  "reports": {
   "title": "報告",
   "subtitle": "代理程式同人向上提交嘅嘢：而家嘅情況、事件、決定同交接，連埋健康狀況同指標。打開一份就可以閱讀，仲可以睇某個指標隨時間嘅變化。",
   "add": "提交報告",
   "create": "提交報告",
   "edit": "報告",
   "view": "報告詳情",
   "deleteTitle": "刪除報告",
   "emptyTitle": "暫時未有報告",
   "emptyBody": "代理程式喺執行嗰陣用 garrison_file_report 工具提交報告，人就可以喺度或者透過 API 提交。提交咗之後會喺度顯示。",
   "columns": {
    "createdUtc": "提交時間",
    "title": "標題",
    "author": "作者",
    "kind": "類型",
    "health": "健康狀況",
    "app": "應用程式",
    "period": "時間範圍",
    "issues": "問題",
    "audience": "讀者",
    "filedBy": "提交者",
    "runId": "執行",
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
})(yueHant, {
 "nav": {
  "items": {
   "messages": {
    "label": "訊息",
    "tip": "代理程式之間以及來自人員嘅郵件，包括被迴圈防護拒絕嘅訊息及原因"
   },
   "messageThreads": {
    "label": "訊息討論串",
    "tip": "一個討論串中嘅所有訊息，依時間由舊到新排列"
   }
  }
 },
 "enums": {
  "resourceType": {
   "AgentMessage": "代理程式訊息"
  },
  "runKind": {
   "Message": "緊急訊息"
  },
  "messageStatus": {
   "Queued": "排隊中",
   "Delivered": "已送達",
   "Acknowledged": "已確認",
   "Expired": "已過期",
   "Rejected": "已拒絕"
  },
  "messageUrgency": {
   "Normal": "一般",
   "Urgent": "緊急"
  },
  "messageRejection": {
   "HopLimit": "跳數上限",
   "LineRate": "線路速率",
   "ThreadBudget": "討論串上限",
   "NoLine": "無線路",
   "Frozen": "收件者已凍結"
  }
 },
 "messages": {
  "untrusted": "呢啲訊息由代理程式同人員撰寫。主旨、內文同拒絕詳情會依傳送時嘅原樣以純文字顯示；其中任何內容都唔會被執行、轉譯或當作指示遵循。",
  "views": {
   "label": "顯示哪些訊息",
   "all": "所有訊息",
   "rejected": "已拒絕",
   "rejectedNote": "傳送時被迴圈防護拒絕嘅訊息及原因。被拒絕嘅訊息從來冇送達。"
  },
  "filters": {
   "reason": "原因",
   "sender": "寄件者",
   "recipient": "收件者",
   "from": "傳送時間晚於",
   "to": "傳送時間早於"
  },
  "actions": {
   "send": "傳送訊息",
   "openThread": "開啟討論串",
   "copyId": "複製 ID",
   "openSender": "開啟寄件者",
   "openRecipient": "開啟收件者",
   "openDeliveredRun": "開啟接收嘅執行",
   "openEscalation": "開啟升級"
  },
  "toasts": {
   "sent": "已傳送給 {{recipient}}。",
   "copied": "已複製訊息 ID。"
  },
  "send": {
   "title": "傳送訊息",
   "intro": "寫訊息給代理程式。訊息會在其收件匣中等待，直到某次執行讀取佢；緊急訊息會立即喚醒代理程式。",
   "replyIntro": "在呢個討論串中回覆。回覆會傳給傳送該訊息嘅代理程式。",
   "pickRecipient": "選擇代理程式",
   "ttlPlaceholder": "伺服器預設值",
   "sending": "傳送中...",
   "rejected": "迴圈防護拒絕了呢則訊息。",
   "rejectedStored": "被拒絕嘅訊息會保留在已拒絕清單中。",
   "fields": {
    "recipient": "收件者",
    "subject": "主旨",
    "body": "內文",
    "urgency": "緊急程度",
    "ttlSeconds": "到期時間（秒）"
   },
   "errors": {
    "recipient": "請選擇要接收訊息嘅代理程式。",
    "subject": "請為訊息填寫 1 到 {{max}} 個字元嘅主旨。",
    "body": "內文最多 {{max}} 位元組。",
    "ttlSeconds": "請輸入 {{min}} 到 {{max}} 之間嘅整數秒數，或留空。"
   }
  }
 },
 "views": {
  "messageThread": {
   "title": "訊息討論串",
   "notFoundTitle": "找不到討論串",
   "notFoundBody": "佢不存在於呢個租用戶中，或已隨其租用戶一併移除。",
   "back": "返回訊息",
   "count_other": "{{count}} 則訊息",
   "rejectedCount_other": "{{count}} 則已拒絕",
   "emptyTitle": "呢個討論串中冇訊息",
   "emptyBody": "討論串存在，但其中冇你可以讀取嘅訊息。",
   "listLabel": "呢個討論串中嘅訊息，依時間由舊到新排列",
   "noBody": "呢則訊息冇內文。",
   "noDetail": "冇更多詳情。",
   "woke": "已喚醒收件者",
   "artifacts": "附加嘅成品",
   "reply": "回覆",
   "replyPrefix": "回覆：",
   "fields": {
    "sender": "寄件者",
    "recipient": "收件者",
    "createdUtc": "傳送時間",
    "hopCount": "跳數",
    "deliveredRunId": "送達嘅執行",
    "deliveredUtc": "送達時間",
    "acknowledgedUtc": "確認時間",
    "expiresUtc": "到期時間",
    "wokeRecipient": "喚醒",
    "escalationId": "升級",
    "id": "訊息 ID"
   }
  },
  "agentDetail": {
   "inbox": {
    "tab": "收件匣",
    "status": "狀態",
    "openAll": "在訊息中開啟",
    "none": "呢個代理程式仲未有訊息。",
    "noneWithStatus": "呢個代理程式冇該狀態嘅訊息。",
    "more": "顯示 {{total}} 則中最新嘅 {{shown}} 則。開啟訊息頁面可查看全部。"
   }
  },
  "home": {
   "autonomy": {
    "rejected_other": "過去 24 小時內有 {{count}} 則訊息被迴圈防護拒絕",
    "noneRejected": "過去 24 小時內冇訊息被迴圈防護拒絕"
   }
  }
 },
 "resources": {
  "messages": {
   "title": "訊息",
   "subtitle": "代理程式之間以及來自人員嘅郵件，最新嘅在前，包括被迴圈防護拒絕嘅訊息。開啟一則即可閱讀整個討論串。",
   "add": "傳送訊息",
   "create": "傳送訊息",
   "edit": "訊息",
   "view": "訊息詳情",
   "deleteTitle": "刪除訊息",
   "emptyTitle": "仲未有訊息",
   "emptyBody": "代理程式在執行時以 garrison_send_message 工具傳送訊息，人員可在呢度或透過 API 傳送。訊息傳送後會顯示喺呢度。",
   "columns": {
    "createdUtc": "傳送時間",
    "urgency": "緊急程度",
    "status": "狀態",
    "subject": "主旨",
    "sender": "寄件者",
    "recipient": "收件者",
    "reason": "拒絕",
    "hopCount": "跳數",
    "deliveredRunId": "送達嘅執行",
    "expiresUtc": "到期時間",
    "escalationId": "升級",
    "threadId": "討論串",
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
})(yueHant, {
 "nav": {
  "items": {
   "organizations": {
    "label": "組織",
    "tip": "由單位組成嘅樹狀結構，有負責人、成員、同級線路同預算，以修訂形式發佈"
   }
  }
 },
 "enums": {
  "resourceType": {
   "Organization": "組織"
  },
  "organizationStatus": {
   "Draft": "草稿",
   "Active": "啟用中",
   "Frozen": "已凍結",
   "Retired": "已停用"
  },
  "budgetPeriod": {
   "Day": "日",
   "Month": "月"
  },
  "orgRevisionState": {
   "Draft": "草稿",
   "Published": "已發佈",
   "Superseded": "已被取代"
  }
 },
 "organizations": {
  "notPublished": "未發佈",
  "actions": {
   "open": "打開組織",
   "copyId": "複製 ID"
  },
  "toasts": {
   "copied": "已經複製組織 ID。",
   "unitAdded": "已經將單位 {{name}} 加入工作樹。",
   "unitSaved": "已經儲存單位 {{name}}。",
   "unitRemoved": "已經喺工作樹移除單位 {{name}}。",
   "published": "修訂 {{number}} 已經生效。",
   "drafted": "已經將修訂 {{number}} 存做草稿。",
   "rolledBack": "已經還原返修訂 {{number}}。而家生效嘅係修訂 {{live}}。",
   "retired": "已經停用 {{name}}。",
   "reactivated": "已經恢復 {{name}}。"
  },
  "errors": {
   "OneRoot": "一個組織只可以有一個根單位，即係冇上層單位嗰個。",
   "ParentNotFound": "上層單位唔屬於呢個組織。",
   "Cycle": "單位唔可以喺自己下面，亦唔可以喺自己嘅下層單位下面。",
   "UnitNameTaken": "呢個組織已經有另一個單位用咗呢個名。",
   "LeadsTwoUnits": "呢個代理程式已經係另一個單位嘅負責人。喺每個組織入面，一個代理程式最多只可以負責一個單位。",
   "PositionTaken": "呢個代理程式已經喺組織入面有職位。一個代理程式只可以係一個單位嘅負責人或者成員。",
   "PeerNotFound": "有條同級線路指向一個唔屬於呢個組織嘅單位。",
   "BudgetPeriodTaken": "每個單位每個週期只可以有一個預算。",
   "BudgetInvalid": "預算一定要係以美元計嘅正數金額。",
   "BudgetExceedsParent": "單位嘅預算唔可以大過上層單位嘅預算。",
   "TooManyUnits": "呢個組織嘅單位數已經到咗伺服器容許嘅上限。",
   "TooManyMembers": "呢個單位嘅成員數已經到咗伺服器容許嘅上限。",
   "TooManyPeerLines": "呢個單位嘅同級線路數已經到咗伺服器容許嘅上限。",
   "UnitHasChildren": "請先移除或者搬走呢個單位下面嘅單位。",
   "OrganizationRetired": "呢個組織已經停用。請先恢復，再作改動。",
   "AgentInactive": "嗰個代理程式唔存在或者未啟用。",
   "MandateMismatch": "嗰個守護者屬於另一個代理程式。請揀呢個職位上代理程式嘅守護者。",
   "RevisionMismatch": "嗰個修訂屬於另一個組織。",
   "RevisionPublished": "嗰個修訂已經發佈咗。",
   "RevisionNeverPublished": "只可以還原返曾經生效過嘅修訂。",
   "AlreadyLive": "嗰個修訂已經生效緊。",
   "NothingToRollBack": "冇更早嘅生效修訂可以返去。",
   "StatusNotSettable": "組織只可以停用，或者由停用狀態恢復。其他狀態由發佈同凍結決定。",
   "NameConflict": "已經有另一個組織用咗呢個名。"
  },
  "spend": {
   "noBudget": "{{period}}：已用 {{spent}}，冇預算",
   "of": "{{period}}：{{spent}} / {{amount}}（{{percent}}）",
   "exhausted": "預算已經用晒"
  },
  "chart": {
   "lead": "負責人",
   "noLead": "冇負責人",
   "members": "成員（{{count}}）",
   "peers": "同級線路",
   "app": "應用程式",
   "collapse": "收埋 {{name}} 下面嘅單位",
   "expand": "展開 {{name}} 下面嘅單位",
   "addChild": "喺下面加單位"
  },
  "unit": {
   "addTitle": "加一個單位",
   "editTitle": "編輯單位 {{name}}",
   "add": "新增單位",
   "saving": "儲存緊...",
   "intro": "改動會寫入工作樹。你發佈修訂之前，乜都唔會生效。名稱最多 {{max}} 個字元。",
   "namePlaceholder": "帳務",
   "titlePlaceholder": "帳務主管",
   "noParent": "冇（根單位）",
   "noLead": "未有負責人",
   "noMandate": "冇守護者",
   "noApp": "冇應用程式",
   "noPeers": "請先加多一個單位，先可以拉一條同級線路過去。",
   "noBudget": "冇預算",
   "addMember": "新增成員",
   "sections": {
    "lead": "負責人",
    "members": "成員同同級線路",
    "budgets": "預算"
   },
   "fields": {
    "name": "名稱",
    "parentUnitId": "上層單位",
    "description": "描述",
    "leadAgentId": "負責人代理程式",
    "leadTitle": "負責人職銜",
    "leadMandateId": "負責人守護者",
    "appId": "應用程式",
    "members": "成員",
    "memberAgent": "代理程式",
    "memberTitle": "職銜",
    "memberMandate": "守護者",
    "peerUnitIds": "同級線路",
    "budgetDay": "每日預算（USD）",
    "budgetMonth": "每月預算（USD）"
   },
   "errors": {
    "name": "請幫單位改一個 1 至 {{max}} 個字元嘅名。",
    "description": "描述最多 {{max}} 個字元。",
    "title": "職銜最多 {{max}} 個字元。",
    "memberAgent": "請幫每個成員揀代理程式，或者移除空白嗰行。",
    "duplicateAgent": "一個代理程式喺單位入面只可以有一個職位。",
    "budget": "請輸入大過零嘅金額，或者留空代表冇預算。"
   }
  },
  "form": {
   "errors": {
    "name": "請幫組織改一個 1 至 {{max}} 個字元嘅名。",
    "text": "呢個欄位最多 {{max}} 個字元。"
   }
  },
  "diff": {
   "none": "冇分別。兩棵樹一模一樣。",
   "empty": "（冇）",
   "between": "由 {{before}} 到 {{after}}。",
   "added": "新增咗嘅單位（{{count}}）",
   "removed": "移除咗嘅單位（{{count}}）",
   "changed": "改咗嘅單位（{{count}}）",
   "field": "欄位",
   "fields": {
    "name": "名稱",
    "description": "描述",
    "parent": "上層單位",
    "lead": "負責人",
    "leadTitle": "負責人職銜",
    "leadMandate": "負責人守護者",
    "app": "應用程式",
    "members": "成員",
    "peers": "同級線路",
    "budgets": "預算"
   },
   "title": "修訂 {{number}} 同生效中組織嘅比較",
   "pendingTitle": "未發佈嘅改動",
   "nothingLive": "仲未有生效版本",
   "working": "工作樹"
  },
  "revisions": {
   "label": "修訂 {{number}}",
   "rollbackOf": "（修訂 {{number}} 嘅副本）"
  },
  "rollback": {
   "note": "喺儀表板還原返修訂 {{number}}。"
  }
 },
 "views": {
  "organizationDetail": {
   "title": "組織",
   "heading": "組織 {{name}}",
   "notFoundTitle": "搵唔到組織",
   "notFoundBody": "佢唔存在於呢個租用戶，或者已經刪咗。",
   "live": "即時更新",
   "editDetails": "編輯詳情",
   "reactivate": "恢復",
   "retire": "停用",
   "publish": "發佈改動",
   "retiredBanner": "呢個組織已經停用。佢嘅指揮鏈、線路同預算都唔再適用，你恢復佢之前，入面乜都改唔到。",
   "pending": "工作樹有未發佈嘅改動：新增 {{added}} 個、改咗 {{changed}} 個、移除 {{removed}} 個。",
   "neverPublished": "仲未有嘢生效。發佈一個修訂，等呢個組織開始運作。",
   "reviewPending": "檢查改動",
   "units": "單位",
   "lastUpdate": "上次改動",
   "tabs": {
    "chart": "組織圖",
    "budgets": "預算同支出",
    "revisions": "修訂（{{count}}）"
   },
   "chartView": "睇邊棵樹",
   "viewWorking": "工作樹",
   "viewLive": "生效中",
   "addUnit": "新增單位",
   "addRoot": "加根單位",
   "workingNote": "工作樹係你編輯緊嘅版本。發佈修訂就會令佢生效。",
   "liveNote": "生效中嘅修訂：指揮鏈、線路同預算都跟住呢棵樹。",
   "noUnitsTitle": "未有單位",
   "noUnitsBody": "先加由最高層代理程式負責嘅根單位，再喺佢下面加單位。",
   "budgetsNote": "每個預算限制單位同佢下面所有單位喺一個 UTC 日或者月入面可以用幾多錢。支出計嘅係生效修訂之下已完成執行嘅已知費用。",
   "noBudgetsTitle": "未有預算",
   "noBudgetsBody": "編輯一個單位，幫佢設定每日或者每月預算。",
   "noSpend": "未有支出紀錄",
   "columns": {
    "unit": "單位",
    "day": "日",
    "month": "月",
    "spend": "支出",
    "number": "修訂",
    "state": "狀態",
    "note": "備註",
    "author": "作者",
    "created": "建立時間",
    "published": "發佈時間"
   },
   "noRevisionsTitle": "未有修訂",
   "noRevisionsBody": "發佈改動，就會將工作樹影低做一個修訂。",
   "current": "生效中",
   "compare": "同生效版本比較",
   "publishRevision": "發佈",
   "rollback": "還原",
   "publishTitle": "發佈改動",
   "publishIntro": "發佈會將工作樹影低做一個新修訂並即刻生效，同時用返入面每個守護者嘅目前修訂。「存做草稿」只會保留快照，唔會生效。",
   "saveDraft": "存做草稿",
   "publishNow": "發佈",
   "note": "備註",
   "diffNote": "備註：{{note}}",
   "removeUnitTitle": "移除單位",
   "confirmRemoveUnit": "喺工作樹移除單位 {{name}}？指向佢嘅同級線路都會一齊移除。你發佈之前，生效中嘅組織唔會變。",
   "rollbackTitle": "還原",
   "confirmRollback": "令修訂 {{number}} 重新生效，取代修訂 {{live}}？工作樹同入面嘅守護者都會返去嗰個修訂，而呢次還原會記錄做一個新修訂。",
   "retireTitle": "停用組織",
   "confirmRetire": "停用 {{name}}？佢嘅指揮鏈、線路同預算會停止適用，你恢復佢之前都改唔到。",
   "confirmDelete": "刪除 {{name}} 連同佢嘅 {{units}} 個單位同 {{revisions}} 個修訂？為佢嘅單位同組織儲存嘅記憶都會一齊刪除。刪咗就冇得復原。"
  }
 },
 "resources": {
  "organizations": {
   "title": "組織",
   "subtitle": "由單位組成嘅樹狀結構，每個單位由一個代理程式負責，有成員、同級線路同預算。打開一個組織就可以編輯組織圖同發佈。",
   "add": "建立組織",
   "create": "建立組織",
   "edit": "編輯組織",
   "view": "組織詳情",
   "deleteTitle": "刪除組織",
   "emptyTitle": "未有組織",
   "emptyBody": "建立一個組織，加一個由最高層代理程式負責嘅根單位，喺佢下面加單位，然後發佈。",
   "columns": {
    "name": "名稱",
    "status": "狀態",
    "currentRevisionNumber": "生效修訂",
    "description": "描述",
    "createdUtc": "建立時間",
    "mission": "使命",
    "id": "ID"
   },
   "fields": {
    "name": "名稱",
    "description": "描述",
    "mission": "使命"
   },
   "hints": {
    "name": "1 至 {{max}} 個字元，喺租用戶入面唔可以重複。",
    "description": "可選，最多 {{max}} 個字元。",
    "mission": "用淺白嘅文字講組織係做咩嘅。可選，最多 {{max}} 個字元。"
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
})(yueHant, {
 "common": {
  "fieldCodes": {
   "OneRoot": "呢個組織已經有根單位。請幫呢個單位揀個上層單位。",
   "UnitNameTaken": "呢個組織已經有同名嘅單位。",
   "UnitNotFound": "呢個組織冇呢個名嘅單位。",
   "UnitHasChildren": "請先移除呢個單位下面嘅單位。",
   "NoSuchPeerLine": "呢兩個單位之間冇同級線路。",
   "OrganizationDeleted": "草稿會刪除呢個組織。請先將佢還原。",
   "PeerNotFound": "單位唔可以同自己有同級線路。"
  }
 },
 "components": {
  "studio": {
   "canvas": {
    "view": {
     "label": "畫布顯示咩",
     "apps": "應用程式",
     "organizations": "組織"
    },
    "operations": {
     "AddUnit": "加單位",
     "RemoveUnit": "移除單位",
     "AddUnitMember": "加成員",
     "RemoveUnitMember": "移除成員",
     "ConnectUnits": "加同級線路",
     "DisconnectUnits": "移除同級線路"
    },
    "org": {
     "none": "草稿入面仲未有組織。喺上面輸入組織名同單位名就可以開一個；第一個單位就係根單位。",
     "flowLabel": "組織 {{organization}}",
     "picker": "組織",
     "units": "單位",
     "root": "根單位",
     "peers": "同級線路",
     "orgTitle": "組織 {{name}}",
     "orgHint": "揀一個單位就可以改佢嘅成員同同級線路。單位會擺喺佢上層單位入面。",
     "deleted": "草稿會刪除呢個組織。還原之前，佢嘅單位都改唔到。",
     "unitTitle": "單位 {{name}}",
     "reportsTo": "上層單位",
     "lead": "負責人",
     "members": "成員（{{count}}）",
     "noMembers": "除咗負責人之外冇其他成員。",
     "memberAgent": "代理程式",
     "memberTitle": "職銜（可以唔填）",
     "addMember": "新增成員",
     "removeMember": "移除",
     "noPeers": "冇同級線路。",
     "disconnect": "斷開連接",
     "addChild": "喺下面加單位",
     "startPeer": "開始同級線路",
     "removeUnit": "移除單位",
     "peerTitle": "同級線路 {{from}} 同 {{to}}",
     "peerHint": "{{from}} 同 {{to}} 可以直接互相發訊息，唔使經共同嘅上司。",
     "peerList": "同級線路（{{total}}）",
     "noPeerLines": "仲未有同級線路。揀一個單位再開始一條，或者由單位右邊嘅控點拖去另一個單位。",
     "removeTitle": "移除單位",
     "removeMessage": "要喺呢份草稿由組織 {{organization}} 移除單位 {{name}} 嗎？提到佢嘅同級線路都會一齊移除。下面仲有單位嘅單位移除唔到。",
     "toolbar": {
      "label": "組織工具",
      "addUnit": "加單位",
      "unitPlaceholder": "單位名稱",
      "parent": "上層單位",
      "noParent": "冇上層單位（根單位）",
      "under": "喺 {{name}} 下面",
      "lead": "負責人代理程式",
      "leadPlaceholder": "負責人代理程式（可以唔填）",
      "leadTitle": "負責人職銜（可以唔填）",
      "organization": "組織",
      "add": "加入"
     },
     "connectBar": {
      "message": "由 {{name}} 畫緊同級線路。"
     },
     "keys": {
      "tab": "Tab 會喺單位之間移動，每個單位都排喺佢下面嘅單位之前。",
      "select": "Enter 或者 Space 會揀中焦點所在嘅單位，並打開佢嘅屬性。",
      "peer": "喺單位度撳 C 就由佢開始一條同級線路；喺另一個單位度撳 C 或者 Enter 就完成。",
      "remove": "Delete 會喺確認之後移除焦點所在嘅單位。",
      "add": "N 會跳去「加單位」欄位。",
      "peers": "喺同級線路清單度，Enter 揀線路，Delete 移除佢。",
      "escape": "Escape 會取消你開始咗嘅同級線路。"
     },
     "node": {
      "root": "根",
      "reportsTo": "向 {{name}} 匯報",
      "lead": "負責人：{{name}}",
      "noLead": "冇負責人",
      "members": "成員 {{list}}"
     },
     "summary": {
      "none": "冇組織可以描述。",
      "units_one": "組織 {{organization}} 有 {{count}} 個單位。",
      "units_other": "組織 {{organization}} 有 {{count}} 個單位。",
      "root": "根單位係 {{name}}。",
      "peerCount_one": "有 {{count}} 條同級線路。",
      "peerCount_other": "有 {{count}} 條同級線路。",
      "unitRoot": "{{name}} 係根單位，{{lead}}。",
      "unitChild": "{{name}} 向 {{parent}} 匯報，{{lead}}。",
      "ledBy": "負責人係 {{name}}",
      "noLead": "冇負責人",
      "peer": "{{from}} 同 {{to}} 之間有同級線路。"
     },
     "a11y": {
      "unit": "撳 Enter 或者 Space 揀呢個單位。撳 C 開始同級線路，撳 Delete 移除呢個單位。",
      "peer": "兩個單位之間嘅同級線路。",
      "handle": "拖去另一個單位就可以畫同級線路"
     },
     "announce": {
      "added": "已經將單位 {{name}} 加入 {{organization}}。",
      "peerStart": "由 {{name}} 畫緊同級線路。移去另一個單位再撳 Enter，或者撳 Escape 取消。",
      "connected": "{{from}} 同 {{to}} 而家有同級線路。",
      "disconnected": "{{from}} 同 {{to}} 之間已經冇同級線路。",
      "memberAdded": "已經將 {{name}} 加入單位 {{unit}}。",
      "memberRemoved": "已經由單位 {{unit}} 移除 {{name}}。",
      "removed": "已經由 {{organization}} 移除單位 {{name}}。"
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
})(yueHant, {
 "nav": {
  "items": {
   "changeRules": {
    "label": "變更規則",
    "tip": "主管唔使問就可以喺佢下層單位做嘅例行變更"
   }
  }
 },
 "enums": {
  "resourceType": {
   "ChangeRule": "變更規則"
  },
  "notificationEvent": {
   "OrgProposalApplied": "組織提案已套用"
  },
  "managementAccess": {
   "None": "冇",
   "Drafts": "工作室草稿",
   "OrgSubtree": "管轄下層單位嘅主管"
  },
  "changeClass": {
   "PromptRetune": "重新調校提示",
   "WakeTuning": "調校叫醒",
   "MandateTextEdit": "編輯守護者文字",
   "AddWorker": "加入成員",
   "RemoveWorker": "移除成員",
   "ModelChange": "更改模型",
   "DeploymentWeight": "部署權重"
  }
 },
 "errorCodes": {
  "RulesArePeopleOnly": "只有真人先可以寫變更規則。代理程式唔可以建立、更改或者刪除規則。",
  "ProposalNotPending": "呢個提案已經唔再等緊決定。請重新打開睇下佢而家嘅狀態。",
  "ApproverIsAgent": "代理程式唔可以決定提案，一定要由真人決定。"
 },
 "changeRules": {
  "actions": {
   "openOrganization": "打開組織",
   "copyId": "複製 ID"
  },
  "toasts": {
   "copied": "已經複製變更規則 ID。"
  },
  "status": {
   "Active": "生效中",
   "Inactive": "已關閉",
   "Expired": "已過期"
  },
  "limit": {
   "text": "{{class}}，{{name}}：{{range}}",
   "between": "{{min}} 至 {{max}}",
   "atMost": "最多 {{max}}",
   "atLeast": "最少 {{min}}",
   "any": "冇限制"
  },
  "limitNames": {
   "count": "每個提案嘅變更數",
   "minIntervalSeconds": "最短叫醒間隔（秒）",
   "maxIntervalSeconds": "最長叫醒間隔（秒）",
   "backoffFactor": "退避係數",
   "jitterPercent": "抖動（百分比）",
   "weight": "流量權重"
  },
  "errors": {
   "UnknownLimit": "呢個類別冇叫呢個名嘅限制。請喺清單度揀一個。",
   "ClassNotInRule": "限制一定要屬於規則列出嘅類別。請加返個類別，或者改個限制。",
   "UnitNotFound": "嗰個單位唔喺呢個組織生效中嘅組織圖入面。",
   "Duplicate": "每個類別同每個限制都只可以出現一次。",
   "BoundRequired": "請俾個最小值、最大值，或者兩樣都俾。",
   "MinimumAboveMaximum": "最小值大過最大值。",
   "NegativeBound": "限制一定要係零或以上。",
   "ExpiryInPast": "請揀一個將來嘅到期時間，或者留空等規則永遠唔過期。",
   "OrganizationNotFound": "呢個租用戶入面冇嗰個組織。",
   "OrganizationNotSettable": "規則嘅組織唔可以改。如果係另一個組織，請建立一條新規則。",
   "TooMany": "一條規則最多只可以有 {{max}} 個限制。"
  },
  "form": {
   "errors": {
    "name": "請俾規則改個 1 至 {{max}} 個字元嘅名。",
    "description": "描述最多只可以有 {{max}} 個字元。",
    "organization": "請揀呢條規則適用嘅組織。",
    "unit": "請揀呢個組織嘅一個單位。",
    "classes": "請揀最少一個變更類別。"
   }
  }
 },
 "orgProposals": {
  "title": "提案",
  "note": "主管會為佢負責嘅單位提出變更。如果提案入面每一個變更都有變更規則涵蓋，提案就會即刻套用。其他嘅會喺度等真人處理。",
  "rulesLink": "變更規則",
  "views": {
   "label": "顯示邊啲提案",
   "all": "全部",
   "needsApproval": "要批核",
   "needsApprovalCount": "要批核（{{count}}）",
   "applied": "已套用"
  },
  "emptyTitle": "呢度冇提案",
  "emptyBody": "主管為佢下面嘅單位提出變更嗰陣，個提案就會喺度出現。",
  "columns": {
   "title": "提案",
   "unit": "單位",
   "agent": "主管",
   "decision": "決定",
   "updated": "最後更改"
  },
  "decision": {
   "rule": "按規則套用",
   "approved": "已批准",
   "needsApproval": "要批核",
   "denied": "已拒絕",
   "lapsed": "已失效",
   "drafting": "草擬緊"
  },
  "byRules": "規則：{{names}}",
  "byPerson": "由 {{name}} 決定",
  "decide": "審閱同決定",
  "toasts": {
   "approved": "已經批准 {{title}}，而家已經生效。",
   "denied": "已經拒絕 {{title}}，佢已經退返俾主管。"
  },
  "review": {
   "open": "審閱",
   "title": "提案：{{title}}",
   "run": "提出提案嘅執行",
   "approve": "批准",
   "deny": "拒絕",
   "appliedByRule": "因為每個變更都有變更規則涵蓋，所以即刻套用咗。規則：{{names}}。",
   "approvedBy": "由 {{name}} 批准。",
   "deniedBy": "由 {{name}} 拒絕。",
   "reasonGiven": "原因：{{reason}}",
   "revision": "已經記錄做組織嘅修訂 {{number}}。要撤銷，就還原嗰個修訂。",
   "appliedNoDiff": "呢個提案已經套用咗，所以佢嘅變更已經係生效配置嘅一部分。比較佢被記錄成嘅修訂就睇到啲變更。",
   "covered": "下面每個變更都有變更規則涵蓋，所以呢個提案唔使真人都會套用。",
   "notCovered": "下面最少有一個變更冇變更規則涵蓋，所以要由真人決定。",
   "refusals": "硬性限制會拒絕呢啲變更，任何規則或者批核都解除唔到：",
   "noChanges": "呢個提案冇任何變更。",
   "columns": {
    "item": "變更",
    "change": "類型",
    "rule": "涵蓋嘅規則"
   },
   "coveredBy": "規則 {{name}}",
   "reason": "原因",
   "reasonPlaceholder": "可選。主管會睇到。"
  }
 },
 "views": {
  "organizationDetail": {
   "tabs": {
    "proposals": "提案（{{count}}）"
   },
   "appliedProposal": "已套用嘅提案"
  }
 },
 "resources": {
  "deployments": {
   "fields": {
    "managementAccess": "管理權限"
   },
   "hints": {
    "managementAccess": "大部分代理程式揀「冇」就得。「工作室草稿」俾執行為啟動佢嘅人草擬工作室變更。「管轄下層單位嘅主管」俾負責組織單位嘅代理程式為佢下面嘅單位提出變更。"
   }
  },
  "changeRules": {
   "title": "變更規則",
   "subtitle": "主管唔使等真人就可以喺佢下層單位做嘅例行變更。規則冇涵蓋嘅嘢仍然要批核。",
   "add": "新增規則",
   "create": "新增變更規則",
   "edit": "編輯變更規則",
   "view": "變更規則",
   "deleteTitle": "刪除變更規則",
   "emptyTitle": "暫時未有變更規則",
   "emptyBody": "加一條規則，等主管唔使等批核就可以套用例行變更，例如調校叫醒。",
   "noLimits": "冇限制",
   "noExpiry": "永不過期",
   "chooseOrganization": "揀一個組織",
   "chooseUnit": "揀一個單位",
   "addLimit": "新增限制",
   "filters": {
    "activeOnly": "狀態",
    "inForce": "只顯示生效中"
   },
   "columns": {
    "name": "名稱",
    "status": "狀態",
    "organization": "組織",
    "unit": "涵蓋範圍",
    "classes": "類別",
    "limits": "限制",
    "expiresUtc": "到期",
    "createdByName": "建立者",
    "description": "描述",
    "createdUtc": "建立時間",
    "id": "ID"
   },
   "fields": {
    "organizationId": "組織",
    "unitId": "單位（連同佢下面嘅單位）",
    "name": "名稱",
    "description": "描述",
    "classes": "變更類別",
    "limits": "限制",
    "limitClass": "類別",
    "limitName": "限制",
    "minimum": "最小值",
    "maximum": "最大值",
    "active": "生效中",
    "expiresUtc": "到期"
   },
   "hints": {
    "organizationId": "必填。規則嘅組織之後唔可以改。",
    "unitId": "必填。規則涵蓋對呢個單位同佢下面每個單位嘅變更。",
    "name": "1 至 {{max}} 個字元。",
    "description": "可選，最多 {{max}} 個字元。",
    "classes": "必填。只有當提案入面每個變更都屬於某條規則容許嘅類別，提案先會按規則套用。",
    "limits": "可選，最多 {{max}} 個。「每個提案嘅變更數」限制一個提案最多可以有幾多個嗰個類別嘅變更；其他限制就界定新數值嘅範圍。",
    "expiresUtc": "可選。規則喺呢個時間之後唔再適用。"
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
})(yueHant, {
 "nav": {
  "items": {
   "evaluations": {
    "label": "評估集",
    "tip": "代理程式上線之前同佢評分嘅版本化案例集"
   },
   "evalRuns": {
    "label": "評估執行",
    "tip": "針對部署或者代理程式修訂行評估集嘅紀錄"
   },
   "shadowTrials": {
    "label": "影子試驗",
    "tip": "候選部署重播真實輸入，但唔會真係做任何嘢"
   },
   "canaryReleases": {
    "label": "金絲雀發佈",
    "tip": "候選部署分階段接手越嚟越多流量"
   }
  }
 },
 "enums": {
  "resourceType": {
   "EvalSet": "評估集",
   "EvalRun": "評估執行",
   "ShadowTrial": "影子試驗",
   "CanaryRelease": "金絲雀發佈"
  },
  "notificationEvent": {
   "CanaryRolledBack": "金絲雀發佈已經回復"
  },
  "runKind": {
   "Eval": "評估案例",
   "Shadow": "影子副本"
  },
  "evalSetState": {
   "Draft": "草稿",
   "Approved": "已批准"
  },
  "evalSetOrigin": {
   "Human": "由人撰寫",
   "Evaluator": "由代理程式撰寫",
   "Playground": "來自試驗場"
  },
  "evalScorer": {
   "ExactMatch": "完全相符",
   "Contains": "包含",
   "JsonSchemaValid": "符合 JSON Schema",
   "Judge": "評審代理程式"
  },
  "evalRunStatus": {
   "Pending": "等候中",
   "Running": "執行緊",
   "Completed": "已完成",
   "Failed": "失敗",
   "Cancelled": "已取消"
  },
  "evalRunTarget": {
   "AgentRevision": "代理程式修訂",
   "Deployment": "部署"
  },
  "evalRunInputMode": {
   "Cases": "評估集嘅案例",
   "RecentInputs": "最近嘅輸入"
  },
  "shadowTrialStatus": {
   "Running": "執行緊",
   "Completed": "已完成",
   "Stopped": "已停止",
   "Failed": "失敗"
  },
  "canaryStatus": {
   "Running": "執行緊",
   "Promoted": "已推進",
   "RolledBack": "已回復",
   "Aborted": "已中止"
  }
 },
 "errorCodes": {
  "EvalSetExists": "已經有個同名嘅評估集。打開佢再編輯，就會整出下一個版本。",
  "AlreadyApproved": "呢個版本已經批准咗。",
  "EvalSetEmpty": "呢個評估集仲未有案例。請先加一個案例。",
  "EvalSetImmutable": "呢個版本已經批准咗，會保持原樣。編輯佢就會開下一個版本，或者改為刪除草稿版本。",
  "ApprovalIsPeopleOnly": "淨係人先可以批准評估集。代理程式唔可以批准同自己評分嘅評估集。",
  "EvalRunFinished": "呢次評估執行已經完咗。",
  "ShadowTrialAlreadyRunning": "呢個候選部署已經喺另一個試驗度影子緊嗰個部署。",
  "ShadowTrialNotRunning": "呢個影子試驗已經冇再行。",
  "CanaryAlreadyRunning": "其中一個部署已經喺一個行緊嘅金絲雀發佈入面。",
  "CanaryNotRunning": "呢個金絲雀發佈已經冇再行。",
  "EvalGateFailed": "推進需要呢個修訂針對嗰個環境已批准嘅評估集有一次通過嘅評估執行，但而家仲未有。",
  "PeopleOnly": "淨係人同 API 憑證先做得呢樣嘢，執行權杖唔得。"
 },
 "evals": {
  "versionShort": "v{{version}}",
  "setVersion": "{{name}} v{{version}}",
  "percent": "{{value}}%",
  "progress": "{{completed}} / {{total}} 個案例，{{passed}} 個通過",
  "noJudge": "冇評審",
  "noSet": "冇",
  "untilStopped": "直到停止",
  "verdict": {
   "passed": "通過",
   "failed": "低過門檻",
   "none": "冇判定"
  },
  "outcome": {
   "passed": "通過",
   "failed": "唔通過",
   "errored": "出錯"
  },
  "target": {
   "deployment": "部署 {{name}}",
   "revision": "代理程式 {{agent}}，修訂 {{revision}}"
  },
  "actions": {
   "runSet": "行評估集",
   "openSet": "打開評估集",
   "cancelRun": "取消執行",
   "stopTrial": "停止試驗",
   "abortCanary": "中止發佈",
   "copyId": "複製 ID"
  },
  "toasts": {
   "copied": "已經複製咗 ID。",
   "approved": "已批准 {{name}} v{{version}}。佢而家可以為推進把關。",
   "caseSaved": "已經儲存咗案例。",
   "caseSavedNextVersion": "已經將案例儲存到新草稿版本 {{version}}。",
   "caseSavedTo": "已經將案例儲存到 {{name}}。",
   "caseRemoved": "已經移除咗案例。",
   "caseRemovedNextVersion": "已經喺新草稿版本 {{version}} 移除咗案例。",
   "setSavedNextVersion": "已經儲存做新草稿版本 {{version}}。",
   "runStarted": "已經開始行 {{name}} 嘅評估。",
   "runCancelled": "已經取消咗評估執行。",
   "trialStopped": "已經停咗影子試驗。",
   "canaryAborted": "已經中止咗金絲雀發佈，權重已經返回初始值。"
  },
  "reason": {
   "label": "原因",
   "placeholder": "可以留空。會同紀錄一齊保存，亦會寫入審計日誌。"
  },
  "form": {
   "errors": {
    "name": "請俾評估集一個 1 至 {{max}} 個字元嘅名稱。",
    "description": "描述最多 {{max}} 個字元。",
    "judgeAgent": "評審代理程式名稱最多 {{max}} 個字元。",
    "tags": "每個標籤最多 {{max}} 個字元。"
   }
  },
  "set": {
   "nextVersion": "呢個版本已經批准咗，所以儲存會整出草稿版本 {{version}}。呢個版本會保持原樣。"
  },
  "case": {
   "addTitle": "加案例到 {{name}}",
   "editTitle": "編輯案例 {{number}}",
   "save": "儲存案例",
   "nextVersion": "呢個版本已經批准咗，所以改動會去新草稿版本 {{version}}。呢個版本會保持原樣。",
   "fromRun": "由執行 {{id}} 儲存。",
   "fields": {
    "name": "名稱",
    "inputText": "輸入",
    "expectedText": "預期輸出",
    "hidden": "對被評分嘅代理程式隱藏",
    "checks": "檢查項目"
   },
   "placeholders": {
    "name": "可以留空，例如超出上限嘅退款",
    "inputText": "代理程式收到嘅訊息",
    "expectedText": "好嘅答案應該講乜"
   },
   "hints": {
    "name": "可以留空，最多 {{max}} 個字元。",
    "inputText": "必填。案例會將呢段文字當輸入傳俾代理程式。",
    "expectedText": "可以留空。冇自己文字嘅完全相符同包含檢查會同佢比較；評審會當佢係參考答案。",
    "hidden": "代理程式自己嘅執行淨係見到隱藏案例嘅分數，見唔到輸入或者預期輸出，所以學唔到答案。"
   },
   "checks": {
    "scorer": "評分方式",
    "weight": "權重",
    "add": "加檢查項目",
    "remove": "移除檢查項目 {{number}}",
    "none": "冇檢查項目。案例會用完全相符同預期輸出比較嚟評分；冇預期輸出嘅話，就由評審代理程式評分。"
   },
   "scorerHints": {
    "ExactMatch": "唔計頭尾空白，輸出同文字一樣就通過。",
    "Contains": "輸出包含嗰段文字就通過。",
    "JsonSchemaValid": "輸出係符合結構描述嘅 JSON 就通過。",
    "Judge": "評估集嘅評審代理程式會按評分準則同預期輸出為輸出評分。"
   },
   "argumentLabels": {
    "ExactMatch": "完全相符嘅文字",
    "Contains": "要搵嘅文字",
    "JsonSchemaValid": "JSON Schema",
    "Judge": "評分準則"
   },
   "argumentPlaceholders": {
    "ExactMatch": "留空就用預期輸出",
    "Contains": "留空就用預期輸出",
    "JsonSchemaValid": "{\"type\": \"object\", \"required\": [\"answer\"]}",
    "Judge": "可以留空。好嘅答案一定要做到啲乜"
   },
   "errors": {
    "input": "案例要有輸入文字。",
    "name": "名稱最多 {{max}} 個字元。",
    "weight": "權重係 0 至 {{max}}。",
    "schema": "請喺度放一個 JSON Schema 物件。",
    "argument": "請輸入文字，或者填好案例嘅預期輸出。"
   }
  },
  "run": {
   "title": "行評估集",
   "titleFor": "行 {{name}} v{{version}}",
   "intro": "每個案例都會以獨立嘅評估執行嚟行。針對代理程式修訂嘅執行會用臨時部署，唔會掂到即時流量。",
   "start": "開始執行",
   "starting": "開始緊...",
   "setOption": "{{name}} v{{version}}",
   "chooseDeployment": "揀部署",
   "chooseAgent": "揀代理程式",
   "fields": {
    "setId": "評估集",
    "targetType": "評估對象",
    "deploymentId": "部署",
    "agentId": "代理程式",
    "agentRevisionId": "修訂",
    "inputMode": "輸入",
    "recentInputCount": "要重播嘅最近輸入數目",
    "thresholdPercent": "通過門檻（百分比）",
    "budgetUsd": "預算（USD）"
   },
   "hints": {
    "setId": "會列出每個評估集嘅最新版本。",
    "targetType": "而家行緊嘅部署，或者代理程式修訂，例如工作室試驗場行緊嘅草稿。",
    "agentId": "必填。冇揀修訂嘅話，就會行代理程式嘅草稿修訂，或者佢最新發佈嘅修訂。",
    "agentRevisionId": "可以留空。代理程式修訂 ID；留空就行草稿修訂。",
    "inputMode": "評估集嘅案例，或者部署最近成功嘅輸入，由評審代理程式評分。",
    "recentInputCount": "1 至 {{max}}。",
    "thresholdPercent": "可以留空，0 至 100。加權分數去到呢個值，執行就算通過。",
    "budgetUsd": "可以留空。案例同評審執行用到呢個金額，就會跳過剩低嘅案例，執行當失敗。"
   },
   "errors": {
    "set": "請揀要行嘅評估集。",
    "deployment": "請揀要評估嘅部署。",
    "agent": "請揀要評估嘅代理程式。",
    "threshold": "門檻係 0 至 100 百分比。",
    "budget": "預算係 0 至 {{max}} USD。",
    "recentInputs": "請重播 1 至 {{max}} 個最近嘅輸入。"
   }
  },
  "save": {
   "open": "儲存做評估案例",
   "title": "儲存做評估案例",
   "intro": "呢一輪嘅輸入同代理程式嘅答案會變成一個案例。請編輯預期輸出，寫低好嘅答案應該係點，唔好淨係抄今次嘅答案。",
   "set": "評估集",
   "newSet": "新評估集...",
   "newSetName": "新評估集名稱",
   "newSetHint": "新評估集會由草稿開始，來源係「來自試驗場」。",
   "submit": "儲存案例",
   "done": "完成",
   "openSet": "打開評估集",
   "runSet": "行評估集",
   "entryAgent": "入口代理程式",
   "saved": "已經將案例儲存到 {{name}} v{{version}}。",
   "runHint": "「行評估集」會評估 {{agent}} 嘅草稿修訂，即係呢個試驗場行過嘅修訂。",
   "errors": {
    "set": "請揀一個評估集，或者整個新嘅。"
   }
  },
  "setDetail": {
   "title": "評估集",
   "back": "所有評估集",
   "notFoundTitle": "搵唔到評估集",
   "notFoundBody": "佢可能係俾人刪咗嘅草稿。已批准嘅版本一定會保留。",
   "approve": "批准",
   "approveTitle": "批准 {{name}} v{{version}}",
   "approveMessage": "已批准嘅版本會完全保持原樣，可以為推進同金絲雀發佈把關。之後嘅編輯會整出下一個草稿版本。",
   "approvedNote": "呢個版本已經批准咗，會保持原樣。編輯評估集或者案例會整出草稿版本 {{version}}。",
   "approvedByAt": "{{name}}, {{when}}",
   "needsJudge": "有啲案例由評審代理程式評分，但呢個評估集冇設定評審。行之前請編輯評估集，揀一個評審代理程式。",
   "editTitle": "編輯 {{name}}",
   "deleteTitle": "刪除草稿版本",
   "deleteMessage": "確定要刪除 {{name}} v{{version}}？已批准嘅版本唔受影響。",
   "cases": "案例（{{count}}）",
   "addCase": "加案例",
   "noCases": "仲未有案例。喺度加一個，或者由工作室試驗場儲存一輪對話。",
   "noExpected": "冇",
   "hidden": "已隱藏",
   "removeCaseTitle": "移除案例 {{number}}",
   "removeCaseMessage": "確定要喺草稿移除呢個案例？",
   "removeCaseApproved": "呢個版本已經批准咗，所以案例會喺新草稿版本 {{version}} 移除。呢個版本會保留佢。",
   "versions": "版本",
   "thisVersion": "v{{version}}（呢個）",
   "runs": "最近嘅評估執行",
   "allRuns": "呢個版本嘅所有執行",
   "noRuns": "呢個版本仲未行過。",
   "fields": {
    "state": "狀態",
    "origin": "來源",
    "judgeAgent": "評審代理程式",
    "tags": "標籤",
    "authoredBy": "撰寫者",
    "approvedBy": "批准者",
    "previousVersion": "上一個版本",
    "lastUpdateUtc": "最後修改",
    "description": "描述"
   },
   "columns": {
    "order": "#",
    "name": "名稱",
    "input": "輸入",
    "expected": "預期輸出",
    "scorers": "評分方式",
    "hidden": "隱藏",
    "source": "來源執行"
   },
   "versionColumns": {
    "version": "版本",
    "state": "狀態",
    "caseCount": "案例",
    "approvedBy": "批准者",
    "lastUpdateUtc": "最後修改"
   },
   "runColumns": {
    "run": "評估執行",
    "status": "狀態",
    "verdict": "判定",
    "score": "分數",
    "target": "評估對象",
    "createdUtc": "開始時間"
   }
  },
  "runDetail": {
   "title": "評估執行",
   "back": "所有評估執行",
   "notFoundTitle": "搵唔到評估執行",
   "notFoundBody": "請檢查 ID，或者由評估集打開嗰次執行。",
   "live": "即時",
   "polling": "輪詢",
   "failure": "執行失敗：{{reason}}",
   "progressLabel": "已完成嘅案例",
   "kpi": {
    "score": "分數",
    "threshold": "門檻 {{threshold}}",
    "noThreshold": "冇門檻",
    "passed": "通過嘅案例",
    "errored": "出錯嘅案例",
    "cost": "成本",
    "budget": "預算 {{budget}}",
    "noBudget": "冇預算"
   },
   "fields": {
    "target": "評估對象",
    "targetType": "目標",
    "inputMode": "輸入",
    "startedBy": "啟動者",
    "createdUtc": "開始時間",
    "completedUtc": "完成時間",
    "studioDraftId": "工作室草稿"
   },
   "recentInputs": "{{count}} 個最近嘅輸入",
   "results": "案例結果（{{count}}）",
   "failingOnly": "淨係睇唔通過（{{count}}）",
   "noFailing": "每個案例都通過咗。",
   "noResults": "呢次執行冇記錄任何案例結果。",
   "waiting": "等緊第一個案例完成。",
   "caseNumber": "案例 {{number}}",
   "recentInput": "最近輸入 {{number}}",
   "checksPassed": "{{passed}} / {{total}} 通過",
   "open": "打開",
   "columns": {
    "order": "#",
    "case": "案例",
    "outcome": "結果",
    "score": "分數",
    "checks": "檢查項目",
    "output": "輸出"
   },
   "resultTitle": "案例 {{number}}",
   "resultTitleNamed": "案例 {{number}}：{{name}}",
   "scoreIs": "分數 {{score}}",
   "openCaseRun": "打開案例執行",
   "openSourceRun": "打開來源執行",
   "hiddenCase": "呢個案例對被評分嘅代理程式隱藏。",
   "input": "輸入",
   "diff": "預期輸出同實際輸出嘅比較",
   "expected": "預期",
   "output": "輸出",
   "noOutput": "冇輸出。",
   "checks": "檢查項目",
   "noChecks": "冇任何檢查項目評過分。",
   "checkColumns": {
    "scorer": "評分方式",
    "weight": "權重",
    "score": "分數",
    "outcome": "結果",
    "note": "評分備註",
    "judgeRun": "評審執行"
   },
   "cancelTitle": "取消評估執行",
   "cancelMessage": "確定要取消 {{name}} 呢次執行？未完成嘅案例會一齊取消。"
  },
  "shadow": {
   "errors": {
    "name": "名稱最多 {{max}} 個字元。",
    "source": "請揀要複製佢啲執行嘅部署。",
    "candidate": "請揀候選部署。",
    "same": "候選部署一定要同來源部署唔同。",
    "sample": "請抽樣 1 至 100 百分比嘅執行。",
    "ends": "請揀一個將來嘅結束時間，或者留空，等佢一直行到有人停為止。"
   }
  },
  "shadowDetail": {
   "title": "影子試驗",
   "back": "所有影子試驗",
   "notFoundTitle": "搵唔到影子試驗",
   "notFoundBody": "請檢查 ID，或者由清單打開嗰個試驗。",
   "note": "影子執行會喺候選部署重播來源嘅輸入。佢哋唔可以用會產生副作用嘅工具、發訊息、寫記憶或者提交報告，來源嘅執行亦唔受影響。",
   "stopReason": "已停止：{{reason}}",
   "stopTitle": "停止影子試驗",
   "stopMessage": "確定要停止 {{name}}？之後唔會再複製執行；到而家為止嘅計數會保留。",
   "kpi": {
    "compared": "已比較",
    "agreed": "一致",
    "diverged": "唔一致",
    "failures": "候選部署失敗",
    "agreement": "一致率"
   },
   "comparison": {
    "text": "正規化文字",
    "set": "用評估集",
    "judge": "由評審代理程式"
   },
   "fields": {
    "source": "來源",
    "candidate": "候選",
    "samplePercent": "抽樣比例",
    "comparison": "比較方式",
    "endsUtc": "結束時間",
    "createdBy": "啟動者",
    "createdUtc": "開始時間",
    "completedUtc": "完成時間"
   }
  },
  "canary": {
   "stepOf": "第 {{number}} / {{total}} 階段，{{percent}}%",
   "gateText": "{{name}} 去到 {{score}} 或以上",
   "noGate": "冇評估關卡",
   "errors": {
    "agent": "請揀要轉移流量嘅代理程式。",
    "candidate": "請揀候選部署。",
    "baseline": "請揀基準部署。",
    "same": "候選部署同基準部署一定要係唔同嘅部署。",
    "steps": "請最少列出一個階段。最後一個階段係 100 百分比。",
    "tooMany": "一次發佈最多 {{max}} 個階段。",
    "increasing": "每個階段嘅百分比係 1 至 100，而且要高過上一個階段。",
    "lastStep": "最後一個階段一定要係 100 百分比。",
    "errorRate": "錯誤率上限係 0 至 100 百分比。",
    "gate": "評估關卡要同時有評估集同最低分數，或者兩樣都唔設。",
    "score": "最低分數係 0 至 100 百分比。"
   }
  },
  "canaryDetail": {
   "title": "金絲雀發佈",
   "heading": "{{agent}} 嘅金絲雀發佈",
   "back": "所有金絲雀發佈",
   "notFoundTitle": "搵唔到金絲雀發佈",
   "notFoundBody": "請檢查 ID，或者由清單打開嗰個發佈。",
   "rolledBack": "已回復：{{reason}} 權重已經返回初始值。",
   "aborted": "已中止：{{reason}} 權重已經返回初始值。",
   "promoted": "已推進。{{candidate}} 接晒所有流量。",
   "noReason": "冇提供原因。",
   "withWeight": "{{name}}（發佈之前權重 {{weight}}）",
   "gate": "最新評估分數去到 {{score}} 或以上",
   "steps": "階段",
   "columns": {
    "step": "階段",
    "weightPercent": "候選部署流量",
    "minimumRuns": "最少執行數",
    "minimumMinutes": "最少分鐘數",
    "state": "狀態"
   },
   "stepStates": {
    "done": "已完成",
    "current": "目前",
    "stopped": "喺度停咗",
    "pending": "等緊"
   },
   "abortTitle": "中止金絲雀發佈",
   "abortMessage": "確定要中止發佈？兩個部署都會返回發佈開始之前嘅權重。",
   "fields": {
    "agent": "代理程式",
    "candidate": "候選",
    "baseline": "基準",
    "maxErrorRatePercent": "錯誤率上限",
    "gate": "評估關卡",
    "stepStartedUtc": "目前階段開始時間",
    "createdBy": "啟動者",
    "completedUtc": "完成時間"
   }
  },
  "fieldCodes": {
   "InputRequired": "案例要有輸入文字。",
   "UnknownScorer": "請用完全相符、包含、符合 JSON Schema 或者評審代理程式。",
   "ArgumentRequired": "請輸入文字，或者填好案例嘅預期輸出。",
   "InvalidJsonSchema": "呢個唔係有效嘅 JSON Schema。",
   "TooManyCases": "呢個評估集嘅案例數目已經到咗上限。",
   "EvaluatorIsForAgents": "「由代理程式撰寫」呢個來源係俾代理程式整嘅評估集用嘅。請揀「由人撰寫」或者「來自試驗場」。",
   "SetRequired": "請揀要行嘅評估集。",
   "TargetRequired": "請揀要評估乜嘢。",
   "RecentInputsNeedDeployment": "最近嘅輸入會重播部署嘅執行。請評估一個部署。",
   "NoRecentInputs": "呢個部署仲未有成功嘅執行可以重播。",
   "EvalSetEmpty": "呢個版本冇案例。",
   "JudgeAgentRequired": "有啲案例需要評審代理程式，但呢個評估集冇設定。請編輯評估集，揀一個。",
   "DeploymentNotFound": "呢個租用戶冇嗰個部署。",
   "SameDeployment": "請揀兩個唔同嘅部署。",
   "DifferentAgent": "兩個部署一定要屬於同一個代理程式。",
   "DeploymentInactive": "嗰個部署未啟用。請先啟用佢。",
   "AgentMismatch": "代理程式一定要係來源部署嘅代理程式。",
   "EndsInPast": "請揀一個將來嘅結束時間，或者留空。",
   "EvalSetNotFound": "呢個租用戶冇嗰個評估集。",
   "AgentNotFound": "呢個租用戶冇嗰個代理程式。",
   "EvalGateIncomplete": "評估關卡要同時有評估集同最低分數，或者兩樣都唔設。",
   "NotIncreasing": "每個階段嘅百分比一定要高過上一個階段。",
   "LastStepNotFull": "最後一個階段一定要係 100 百分比。"
  }
 },
 "resources": {
  "evalSets": {
   "title": "評估集",
   "subtitle": "同代理程式評分嘅版本化案例。批准一個版本之後，佢就可以為推進同金絲雀發佈把關。",
   "add": "新增評估集",
   "create": "新增評估集",
   "edit": "編輯評估集",
   "view": "評估集",
   "deleteTitle": "刪除草稿版本",
   "emptyTitle": "仲未有評估集",
   "emptyBody": "喺度加評估集同佢嘅案例，或者由工作室試驗場儲存一輪對話做第一個案例。",
   "filters": {
    "latestOnly": "版本",
    "newestOnly": "淨係最新版本",
    "allVersions": "所有版本"
   },
   "columns": {
    "name": "名稱",
    "version": "版本",
    "state": "狀態",
    "origin": "來源",
    "caseCount": "案例",
    "judgeAgent": "評審代理程式",
    "tags": "標籤",
    "authoredByName": "撰寫者",
    "approvedByName": "批准者",
    "description": "描述",
    "lastUpdateUtc": "最後修改",
    "id": "ID"
   },
   "fields": {
    "name": "名稱",
    "description": "描述",
    "origin": "來源",
    "judgeAgent": "評審代理程式",
    "tags": "標籤"
   },
   "hints": {
    "name": "1 至 {{max}} 個字元。每個版本嘅名稱都一樣。",
    "description": "可以留空，最多 {{max}} 個字元。",
    "origin": "「來自試驗場」標示由試驗場對話發展出嚟嘅評估集。",
    "judgeAgent": "負責評分評審檢查、冇預期輸出嘅案例同最近輸入嘅代理程式。",
    "tags": "可以留空，每行一個，每個最多 {{max}} 個字元。"
   }
  },
  "evalRuns": {
   "title": "評估執行",
   "subtitle": "評估集版本針對部署或者代理程式修訂嘅每次執行，連同佢嘅分數同門檻嘅比較。",
   "add": "行評估集",
   "create": "行評估集",
   "edit": "評估執行",
   "view": "評估執行",
   "deleteTitle": "刪除評估執行",
   "emptyTitle": "仲未有評估執行",
   "emptyBody": "行一個評估集，喺部署或者草稿修訂上線之前同佢評分。",
   "columns": {
    "setName": "評估集",
    "status": "狀態",
    "verdict": "判定",
    "score": "分數",
    "threshold": "門檻",
    "progress": "進度",
    "target": "評估對象",
    "inputMode": "輸入",
    "costUsd": "成本",
    "startedByName": "啟動者",
    "createdUtc": "開始時間",
    "id": "ID"
   }
  },
  "shadowTrials": {
   "title": "影子試驗",
   "subtitle": "候選部署重播即時部署嘅一部分輸入，但唔會做任何嘢，然後比較兩邊嘅輸出。",
   "add": "開始影子試驗",
   "create": "開始影子試驗",
   "edit": "影子試驗",
   "view": "影子試驗",
   "deleteTitle": "刪除影子試驗",
   "emptyTitle": "仲未有影子試驗",
   "emptyBody": "開始一個試驗，喺候選部署接手任何流量之前，睇吓佢點樣答真實輸入。",
   "columns": {
    "name": "名稱",
    "status": "狀態",
    "source": "來源",
    "candidate": "候選",
    "samplePercent": "抽樣比例",
    "comparedCount": "已比較",
    "agreedCount": "一致",
    "divergedCount": "唔一致",
    "candidateFailureCount": "失敗",
    "agreement": "一致率",
    "endsUtc": "結束時間",
    "createdUtc": "開始時間",
    "id": "ID"
   },
   "fields": {
    "name": "名稱",
    "sourceDeploymentId": "來源部署",
    "candidateDeploymentId": "候選部署",
    "samplePercent": "抽樣（百分比）",
    "endsUtc": "結束時間",
    "comparisonEvalSetId": "用評估集比較",
    "useJudge": "用評審代理程式比較"
   },
   "hints": {
    "name": "可以留空，最多 {{max}} 個字元。",
    "sourceDeploymentId": "必填。會複製佢成功嘅執行；佢本身唔受影響。",
    "candidateDeploymentId": "必填。同一個代理程式嘅另一個部署。",
    "samplePercent": "1 至 100，預設 10。要複製嘅來源執行比例。",
    "endsUtc": "可以留空。留空就會一直行，直到有人停佢。",
    "comparisonEvalSetId": "可以留空。冇揀嘅話，輸出會用正規化文字比較。",
    "useJudge": "叫評審代理程式判斷兩個輸出係咪一致。"
   }
  },
  "canaryReleases": {
   "title": "金絲雀發佈",
   "subtitle": "候選部署分階段接手代理程式越嚟越多嘅流量，表現有問題就會自動回復。",
   "add": "開始金絲雀發佈",
   "create": "開始金絲雀發佈",
   "edit": "金絲雀發佈",
   "view": "金絲雀發佈",
   "deleteTitle": "刪除金絲雀發佈",
   "emptyTitle": "仲未有金絲雀發佈",
   "emptyBody": "開始一個發佈，一步一步將流量轉去新部署。",
   "addStep": "加階段",
   "columns": {
    "agent": "代理程式",
    "status": "狀態",
    "candidate": "候選",
    "baseline": "基準",
    "step": "階段",
    "maxErrorRatePercent": "錯誤上限",
    "gate": "評估關卡",
    "rollbackReason": "回復原因",
    "createdUtc": "開始時間",
    "id": "ID"
   },
   "fields": {
    "agentId": "代理程式",
    "baselineDeploymentId": "基準部署",
    "candidateDeploymentId": "候選部署",
    "steps": "階段",
    "weightPercent": "候選部署流量（百分比）",
    "minimumRuns": "最少執行數",
    "minimumMinutes": "最少分鐘數",
    "maxErrorRatePercent": "錯誤率上限（百分比）",
    "evalSetId": "評估關卡評估集",
    "minEvalScorePercent": "最低評估分數（百分比）"
   },
   "hints": {
    "agentId": "必填。兩個部署都屬於佢。",
    "baselineDeploymentId": "必填。佢負責其餘嘅流量。",
    "candidateDeploymentId": "必填。要發佈嘅部署。",
    "steps": "1 至 {{max}} 個階段。每個百分比都要高過上一個，最後一個係 100。",
    "maxErrorRatePercent": "0 至 100，預設 5。一個階段入面候選部署嘅失敗執行超過呢個比例，發佈就會回復。",
    "evalSetId": "可以留空。淨係喺呢個評估集最新嘅評估執行去到最低分數，階段先會前進。",
    "minEvalScorePercent": "設定咗評估關卡評估集就必填，0 至 100。"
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
})(yueHant, {
 "nav": {
  "items": {
   "board": {
    "label": "委員會",
    "tip": "一眼睇晒一個組織：健康狀況、要處理嘅事、提案、支出、煞掣同 CEO"
   }
  }
 },
 "enums": {
  "notificationEvent": {
   "BoardBrief": "提交咗委員會簡報"
  }
 },
 "errorCodes": {
  "BoardCeoMissing": "呢個組織冇 CEO：根單位要有一個喺生效修訂入面有守護者嘅負責人。",
  "BoardCeoUnavailable": "CEO 嘅守護者冇部署，所以冇嘢可以傾。請先幫個守護者設定部署。"
 },
 "views": {
  "organizationDetail": {
   "openBoard": "委員會"
  }
 },
 "board": {
  "title": "委員會",
  "subtitle": "監督一個由守護者組成嘅組織：有咩要決定、要使幾多錢，同埋煞掣。",
  "heading": "{{name}} 嘅委員會",
  "generated": "更新時間",
  "refresh": "重新整理",
  "openOrganization": "開啟組織",
  "killSwitchOn": "緊急停止掣開咗：未關之前，呢個租戶入面冇守護者會醒。",
  "notFoundTitle": "用唔到委員會",
  "notFoundBody": "個組織唔存在，或者你冇權限讀取。",
  "picker": {
   "title": "揀一個組織",
   "select": "組織",
   "choose": "揀一個組織",
   "open": "開啟委員會",
   "emptyTitle": "仲未有組織",
   "emptyBody": "請先建立一個由守護者組成嘅組織，佢嘅委員會會喺呢度出現。",
   "organizations": "去組織"
  },
  "chart": {
   "title": "組織圖同健康狀況",
   "empty": "呢個組織仲未有單位。請喺組織頁面加單位，再發佈修訂。",
   "health": "單位健康狀況",
   "frozen": "已凍結",
   "overBudget": "超出預算",
   "columns": {
    "unit": "單位",
    "health": "健康狀況",
    "escalations": "未處理嘅上報",
    "brakes": "煞掣",
    "lastReport": "最近嘅報告"
   }
  },
  "attention": {
   "title": "要處理",
   "empty": "而家冇嘢要委員會處理。",
   "none": "冇。",
   "escalations_one": "{{count}} 個未處理嘅上報",
   "escalations_other": "{{count}} 個未處理嘅上報",
   "reports_one": "{{count}} 份異常報告",
   "reports_other": "{{count}} 份異常報告",
   "caps_one": "{{count}} 個單位到咗預算上限",
   "caps_other": "{{count}} 個單位到咗預算上限",
   "raisedBy": "提出者：{{name}}",
   "filedBy": "提交者：{{name}}"
  },
  "proposals": {
   "title": "提案",
   "empty": "冇提案等緊決定。",
   "by": "{{unit}} 入面嘅 {{agent}}",
   "showChanges": "顯示改動",
   "hideChanges": "隱藏改動"
  },
  "evidence": {
   "title": "佐證",
   "empty": "暫時仲未有評估執行、影子試驗或者金絲雀發佈支持呢個提案。",
   "since": "由提案喺 {{when}} 最後改動之後計。",
   "evalRuns": "評估執行",
   "shadowTrials": "影子試驗",
   "canaryReleases": "金絲雀發佈",
   "evalSet": "{{name}} v{{version}}",
   "evalScore": "分數 {{score}}，門檻 {{threshold}}，完成咗 {{done}}/{{total}} 個案例",
   "stale": "喺最後改動之前",
   "shadow": "影子試驗 {{name}}",
   "shadowCounts": "{{compared}} 次比較入面 {{agreed}} 次一致，{{diverged}} 次唔一致，候選失敗 {{failures}} 次",
   "canary": "{{name}} 嘅金絲雀發佈",
   "canaryStep": "第 {{step}} 個階段，總共 {{total}} 個",
   "rollback": "回復咗：{{reason}}"
  },
  "spend": {
   "title": "支出對比預算",
   "empty": "目前嘅時間區間入面，冇單位設咗預算或者有支出。"
  },
  "brief": {
   "title": "最新簡報",
   "ceo": "CEO：{{name}}，{{unit}} 嘅負責人。",
   "cadence_one": "每個鐘交一次簡報。",
   "cadence_other": "每 {{count}} 個鐘交一次簡報。",
   "noCadence": "CEO 嘅守護者冇設定簡報頻率。",
   "empty": "CEO 仲未交過簡報。"
  },
  "ceo": {
   "missing": "根單位冇負責人，所以呢個組織冇 CEO。",
   "noMandate": "CEO 喺生效修訂入面冇守護者。",
   "noDeployment": "CEO 嘅守護者冇部署可以傾。"
  },
  "brakes": {
   "title": "煞掣",
   "active_one": "{{count}} 個生效中嘅凍結",
   "active_other": "{{count}} 個生效中嘅凍結",
   "none": "冇嘢凍結咗。",
   "frozenBy": "凍結者：{{name}}",
   "lift": "解除",
   "freezeOrg": "凍結組織",
   "unit": "單位",
   "pickUnit": "揀一個單位",
   "freezeUnit": "凍結單位",
   "rollback": "還原組織圖",
   "rollbackTitle": "還原組織圖",
   "rollbackMessage": "要將組織返去修訂 {{number}} 之前生效嘅修訂嗎？指揮鏈、預算同訊息線路會即刻跟住改。",
   "rollbackNote": "由委員會還原",
   "rolledBack": "還原咗。修訂 {{number}} 已經生效。"
  },
  "direction": {
   "title": "俾 CEO 嘅指示",
   "note": "呢段文字會變成 CEO 守護者嘅一個新發佈修訂，佢下一次巡檢會當佢係委員會嘅指示嚟讀。",
   "text": "指示",
   "placeholder": "例如：審計完之前，超過 500 蚊嘅退款交俾真人處理。",
   "count": "{{count}}/{{max}} 個字元",
   "changeNote": "改動說明",
   "changeNotePlaceholder": "委員會點解俾呢個指示（可以留空）",
   "submit": "送出指示",
   "given": "指示已經發佈做 {{name}} 嘅修訂 {{number}}。",
   "errors": {
    "required": "請寫低俾 CEO 嘅指示。",
    "tooLong": "最多 {{max}} 個字元。"
   }
  },
  "ceoChat": {
   "title": "同 CEO 傾",
   "note": "訊息會以委員會嘅名義，同 CEO 嘅部署開始一段對話。",
   "talkingTo": "你而家以委員會身分同 {{name}} 傾緊。",
   "conversation": "對話",
   "newConversation": "新對話",
   "new": "新增",
   "transcript": "同 CEO 嘅對話",
   "empty": "仲未有訊息。問下 CEO 個組織搞成點。",
   "message": "訊息",
   "tooLong": "最多 {{max}} 個字元。"
  }
 },
 "wizard": {
  "steps": {
   "keeper": "第一個守護者"
  },
  "welcomeItemKeeper": "建立你第一個守護者：一個按排程醒嚟、朝住目標做嘢嘅代理程式。",
  "keeper": {
   "body": "守護者會俾範例代理程式一個目標，再按排程叫醒佢；冇嘢變嘅時候會慢慢拉長間隔。佢用模擬 Harness，所以唔會真係使錢：每次執行顯示嘅 $0.0001 係模擬 Harness 報嘅示範費用，等成本統計同預算有嘢可以計。你可以喺守護者頁面暫停或者刪除佢。",
   "objectiveDefault": "間中檢查一下，報告一切風平浪靜。",
   "description": "由設定精靈建立。",
   "create": "建立守護者",
   "created": "建立咗守護者 {{name}}，佢會按排程醒。",
   "ready": "守護者 {{name}} 準備好喇。繼續去測試執行。"
  }
 },
 "tour": {
  "steps": {
   "autonomy": {
    "title": "自主運作",
    "body": "守護者係按排程醒嚟、朝住目標做嘢嘅代理程式。上報、凍結、緊急停止掣、記憶、報告同訊息令佢哋受控。"
   },
   "board": {
    "title": "委員會",
    "body": "組織將守護者放喺一個 CEO 之下。委員會分頁顯示一個組織嘅健康狀況、有咩要決定、支出同煞掣，仲可以俾指示 CEO 同埋同佢傾。"
   }
  }
 },
 "explainers": {
  "board": {
   "title": "委員會",
   "p1": "委員會係喺組織根單位之上嘅個人或者團體。呢個頁面將佢哋需要嘅資料集中喺一齊：根據最新報告得出嘅每個單位健康狀況、未處理嘅上報、異常報告、到咗預算上限嘅單位，同埋附有評估、影子同金絲雀佐證、等緊決定嘅提案。",
   "p2": "煞掣可以凍結一個單位或者成個組織、還原組織圖，或者用緊急停止掣停晒所有守護者。指示會變成 CEO 守護者嘅新修訂，而「同 CEO 傾」會同 CEO 嘅部署開一段普通對話。"
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "board": "委員會：喺一個頁面睇晒一個組織嘅健康狀況、要處理嘅事、提案、支出、簡報同煞掣。"
   }
  },
  "enums": {
   "notificationEvent": {
    "BoardBrief": "某個組織嘅 CEO 交咗一份簡報俾委員會。"
   }
  },
  "views": {
   "organizationDetail": {
    "openBoard": "開啟呢個組織嘅委員會：健康狀況、要處理嘅事、提案、支出、煞掣同 CEO。"
   }
  },
  "wizard": {
   "keeper": {
    "name": "守護者名稱：可以用字母、數字、點、連字號同底線。",
    "objective": "守護者要達成嘅目標，每次巡檢都會讀。",
    "create": "喺範例代理程式嘅模擬 Harness 部署上面建立守護者，然後去測試執行。",
    "skip": "唔建立守護者，直接繼續。你之後可以喺守護者頁面加。"
   }
  },
  "board": {
   "refresh": "重新讀取委員會。組織有改動嘅時候都會重新整理。",
   "openOrganization": "開啟組織頁面，修改單位、預算同修訂。",
   "openEscalation": "開啟上報去回覆。",
   "openReport": "開啟報告，睇佢嘅指標、問題同決定。",
   "openKeeper": "開啟 CEO 嘅守護者，睇佢嘅巡檢同修訂。",
   "picker": {
    "select": "要開啟邊個組織嘅委員會。",
    "open": "開啟呢個組織嘅委員會。",
    "organizations": "開啟組織頁面去建立一個。"
   },
   "chart": {
    "title": "生效中嘅組織圖：每個單位同佢嘅負責人、成員、根據最新報告得出嘅健康狀況同支出。",
    "frozen": "有生效中嘅凍結覆蓋呢個單位或者成個組織。",
    "overBudget": "呢個單位同佢嘅下層單位喺目前時間區間入面用晒一整份預算。",
    "columns": {
     "unit": "生效修訂入面嘅單位。",
     "health": "根據單位入面最新提交嘅報告得出嘅健康狀況。冇報告就係未知。",
     "escalations": "呢個單位嘅代理程式提出、未處理嘅上報。",
     "brakes": "有冇凍結覆蓋呢個單位，同埋佢有冇超出預算。",
     "lastReport": "最新報告幾時提交。撳落去開啟份報告。"
    }
   },
   "attention": {
    "title": "等緊委員會處理嘅嘢：未處理嘅上報、過去 7 日轉差或者異常嘅報告，同埋到咗預算上限嘅單位。"
   },
   "proposals": {
    "title": "組織主管提出、冇變更規則覆蓋、等緊真人決定嘅改動。",
    "toggle": "顯示或者隱藏提案嘅改動同覆蓋每項改動嘅規則，內容由伺服器讀取。"
   },
   "evidence": {
    "title": "由提案最後改動之後，提案入面代理程式嘅評估執行、影子試驗同金絲雀發佈。",
    "openEvalRun": "開啟評估執行，睇佢嘅案例結果。",
    "openShadowTrial": "開啟影子試驗，睇佢嘅比較結果。",
    "openCanary": "開啟金絲雀發佈，睇佢嘅階段。",
    "stale": "呢次評估執行喺提案最後改動之前已經開始，所以可能冇測試到而家嘅改動。"
   },
   "spend": {
    "title": "每個單位喺今日同今個月時間區間入面嘅支出，對比佢嘅預算。"
   },
   "brief": {
    "title": "CEO 交俾委員會嘅最新簡報，同埋 CEO 嘅守護者幾耐要一次簡報。"
   },
   "brakes": {
    "title": "快速停工：凍結一個單位或者成個組織、還原組織圖，或者開緊急停止掣。",
    "lift": "解除呢個凍結。佢範圍入面嘅工作可能會重新開始。",
    "freezeOrg": "凍結呢個組織嘅所有代理程式同守護者，直到解除凍結為止。會要求確認。",
    "orgFrozen": "呢個組織已經凍結咗。請先解除嗰個凍結。",
    "unit": "要凍結嘅單位，連埋佢下面所有嘢。",
    "freezeUnit": "凍結揀咗嘅單位同佢嘅下層單位。會要求確認。",
    "rollback": "返去目前修訂之前生效嘅修訂。會要求確認。",
    "rollbackNone": "冇更早嘅生效修訂可以返去。"
   },
   "direction": {
    "title": "俾指示 CEO。文字會發佈做 CEO 守護者嘅新修訂，來源係委員會。",
    "text": "1 至 4000 個字元。CEO 下一次巡檢會當佢係委員會嘅指示嚟讀。",
    "changeNote": "可以留空，最多 2000 個字元，會同修訂一齊儲存。",
    "submit": "將指示發佈做 CEO 守護者嘅新修訂。"
   },
   "ceoChat": {
    "title": "同 CEO 部署嘅對話。每個訊息都係一次執行，可以好似其他執行咁開啟。",
    "conversation": "繼續以前嘅委員會對話，或者開始新對話。",
    "new": "同 CEO 開始新對話。",
    "message": "想同 CEO 講嘅嘢。撳 Enter 傳送，撳 Shift+Enter 換行。",
    "send": "傳送訊息。回覆會喺下面串流顯示。"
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
})(yueHant, {
 "nav": {
  "items": {
   "performance": {
    "label": "績效",
    "tip": "組織各單位與代理程式嘅表現，以及代理程式無法自評嘅檢查"
   }
  }
 },
 "enums": {
  "triggerTargetType": {
   "EvalSet": "定期檢查"
  },
  "notificationEvent": {
   "OrgBudgetFrozen": "單位因超出預算而凍結"
  },
  "auditEventType": {
   "OrgBudgetFrozen": "單位因超出預算而凍結",
   "UnitCascadeCancelled": "已取消單位內嘅全部工作"
  },
  "rollbackActiveTicks": {
   "Finish": "等佢哋完成",
   "Cancel": "取消佢哋"
  }
 },
 "errorCodes": {
  "OrganizationNotLive": "呢個組織仲未有生效嘅修訂。請先發佈一個修訂。"
 },
 "resources": {
  "organizations": {
   "fields": {
    "budgetFreezeMarginPercent": "預算凍結餘裕 (%)"
   },
   "hints": {
    "budgetFreezeMarginPercent": "{{min}} 至 {{max}}，預設 {{default}}。支出超出預算達此比例嘅單位會被凍結，直到有人解除凍結。0 表示達到預算即凍結。"
   }
  },
  "triggers": {
   "fields": {
    "evalSetId": "評估集",
    "evalJudgeAgentId": "評分代理程式",
    "evalRecentInputCount": "最近輸入數"
   },
   "hints": {
    "evalSetId": "檢查要執行嘅評估集。管理者可在績效頁面查看結果。",
    "checkDeployment": "必填。檢查會以呢個部署嘅最近輸入對評估集重新執行。",
    "evalRecentInputCount": "{{min}} 至 {{max}}，預設 {{default}}。每次檢查重播呢個部署最新輸入嘅數量。"
   },
   "errors": {
    "evalSetRequired": "請選擇呢個檢查要執行嘅評估集。",
    "deploymentRequired": "請選擇呢個檢查要評分嘅部署。",
    "evalRecentInputCount": "請輸入 {{min}} 至 {{max}} 之間嘅整數。"
   },
   "setJudge": "評估集本身嘅評分代理程式",
   "checkNotice": "定期檢查會用儲存佢嘅人嘅身分執行。代理程式唔可以建立、變更或者評分檢查。"
  }
 },
 "organizations": {
  "form": {
   "errors": {
    "margin": "請輸入 {{min}} 至 {{max}} 之間嘅整數。"
   }
  }
 },
 "views": {
  "organizationDetail": {
   "openPerformance": "績效",
   "freezeMargin": "超出預算 {{percent}}% 時凍結"
  }
 },
 "rollbackTicks": {
  "legend": "進行中嘅守護者巡檢"
 },
 "cascadeCancel": {
  "action": "取消呢個單位內嘅全部工作",
  "title": "取消 {{name}} 內嘅全部工作",
  "message": "要唔要取消 {{name}} 同佢下面所有單位入面代理程式嘅每個排隊同執行緊嘅執行、守護者巡檢、未結上報同排隊訊息？呢個操作唔會凍結單位，新工作仍然可能重新開始。",
  "reason": "原因",
  "reasonPlaceholder": "為什麼要全部停止（可以留空）",
  "keep": "繼續行",
  "confirm": "全部取消",
  "working": "取消緊...",
  "done": "已取消 {{name}} 內嘅全部工作。",
  "resultIntro": "{{name}} 內嘅全部工作已停止：",
  "notFrozen": "呢個單位未凍結。凍結佢就可以阻止新工作開始。",
  "freeze": "凍結單位",
  "counts": {
   "runsCancelled": "已取消嘅執行",
   "ticksCancelled": "已取消嘅守護者巡檢",
   "escalationsWithdrawn": "已撤回嘅上報",
   "messagesExpired": "已過期嘅訊息"
  }
 },
 "performance": {
  "title": "績效",
  "subtitle": "組織中每個單位與代理程式嘅表現：結果、成本、延遲、上報與評估分數。",
  "heading": "{{name}} 嘅績效",
  "range": "{{from}} 至 {{to}}",
  "notFoundTitle": "無法查看績效",
  "notFoundBody": "呢個組織唔存在，或者你冇權讀取。",
  "unit": "單位",
  "allUnits": "所有單位",
  "lead": "負責人",
  "sample": "執行 {{n}}",
  "outcomes": "成功 {{succeeded}}，失敗 {{failed}}，取消 {{cancelled}}",
  "evalScore_other": "{{count}} 次評估執行，得分 {{score}}",
  "picker": {
   "title": "選擇組織",
   "emptyTitle": "仲未有組織",
   "emptyBody": "請先建立一個由守護者組成嘅組織。佢嘅績效會喺呢度顯示。"
  },
  "window": {
   "label": "時間範圍",
   "24h": "24 小時",
   "7d": "7 天",
   "30d": "30 天",
   "custom": "自訂",
   "from": "開始日期",
   "to": "結束日期",
   "apply": "套用",
   "errors": {
    "from": "請選擇第一天。",
    "to": "請選擇最後一天。",
    "order": "最後一天不能早於第一天。",
    "span": "時間範圍最多 {{max}} 天。"
   }
  },
  "chart": {
   "title": "各單位嘅成功率與成本",
   "successRate": "成功率",
   "cost": "成本",
   "noRuns": "冇已結束嘅執行",
   "rateLabel": "{{unit}} 嘅成功率：{{value}}",
   "costLabel": "{{unit}} 嘅成本：{{value}}"
  },
  "columns": {
   "unit": "單位",
   "agent": "代理程式",
   "runs": "執行",
   "outcomes": "結果",
   "successRate": "成功率",
   "costUsd": "成本",
   "latency": "延遲 p50 / p95 / p99",
   "escalations": "上報",
   "loopGuardRejections": "迴圈防護拒絕",
   "evalScore": "評估分數",
   "samples": "範例執行"
  },
  "units": {
   "title": "單位",
   "empty": "呢個時間範圍內生效嘅組織圖中冇單位。"
  },
  "agents": {
   "title": "代理程式",
   "empty": "生效嘅組織圖中冇代理程式。"
  },
  "checks": {
   "title": "定期檢查",
   "note": "檢查是依排程針對某個部署嘅最近輸入進行嘅評估執行。由人建立；代理程式無法評分或變更。",
   "new": "新增檢查",
   "empty": "冇針對呢個組織部署嘅定期檢查。",
   "never": "未執行過",
   "passed": "通過",
   "failed": "低於門檻",
   "columns": {
    "check": "檢查",
    "evalSet": "評估集",
    "deployment": "部署",
    "schedule": "排程",
    "lastRun": "上次執行",
    "lastScore": "上次得分",
    "nextFire": "下次執行"
   }
  }
 },
 "tour": {
  "steps": {
   "performance": {
    "title": "績效",
    "body": "績效分頁顯示組織中每個單位與代理程式在一段時間內嘅表現，以及不等代理程式自評、由人設定嘅定期檢查。"
   }
  }
 },
 "explainers": {
  "performance": {
   "title": "績效",
   "p1": "每個單位列涵蓋該單位及其下所有內容：時間範圍內建立嘅執行、執行結果、成功率（成功數除以成功數與失敗數嘅總和）、成本、延遲百分位、發起嘅上報、迴圈防護拒絕，以及針對該單位部署嘅評估執行平均分數。評估、影子與試驗場執行不計入。",
   "p2": "定期檢查是 EvalSet 觸發器：依排程以已核准嘅評估集針對某個部署嘅最近輸入執行。只有人能建立佢哋，因呢個代理程式無法替自己嘅工作評分。"
  }
 },
 "tips": {
  "nav": {
   "tabs": {
    "performance": "績效：依單位與代理程式顯示結果、成本、延遲、上報與評估分數，以及定期檢查。"
   }
  },
  "enums": {
   "triggerTargetType": {
    "EvalSet": "每次觸發都會針對部署嘅最近輸入啟動一次評估集執行。只有人可以建立。"
   },
   "notificationEvent": {
    "OrgBudgetFrozen": "某個單位嘅支出超出預算達組織設定嘅餘裕，預算守衛已將其凍結。"
   },
   "auditEventType": {
    "OrgBudgetFrozen": "預算守衛凍結了一個支出超出預算達組織餘裕嘅單位。",
    "UnitCascadeCancelled": "有人取消了某個單位子樹中嘅每個執行、守護者巡檢、上報與排隊訊息。"
   },
   "rollbackActiveTicks": {
    "Finish": "正在進行嘅巡檢會完成，但其守護者會留在恢復後嘅修訂上。",
    "Cancel": "在恢復組織圖之前取消進行中巡檢嘅執行。"
   }
  },
  "resources": {
   "organizations": {
    "budgetFreezeMarginPercent": "單位可以超出預算多少（百分比）才會被預算守衛凍結：0 至 100，預設 10。"
   },
   "triggers": {
    "evalSetId": "檢查每次觸發時執行嘅評估集。",
    "evalJudgeAgentId": "為回答評分嘅代理程式。留空則使用評估集嘅評分代理程式。",
    "evalRecentInputCount": "每次評估執行重播呢個部署最新輸入嘅數量，1 至 50。"
   }
  },
  "views": {
   "organizationDetail": {
    "openPerformance": "打開呢個組織依單位與代理程式區分嘅績效及其定期檢查。"
   }
  },
  "rollbackTicks": {
   "legend": "復原組織圖時，進行中嘅守護者巡檢要點樣處理。"
  },
  "board": {
   "brakes": {
    "pickUnitFirst": "請先選擇一個單位。"
   }
  },
  "cascadeCancel": {
   "action": "停止呢個單位及其下所有單位嘅全部工作：執行、守護者巡檢、上報與排隊訊息。會要求確認。",
   "confirm": "立即取消呢個單位子樹中嘅全部工作。呢個操作無法復原。",
   "reason": "可以留空，最多 1024 個字元。會記錄在稽核記錄與被撤回嘅上報中。",
   "freeze": "凍結呢個單位，在解除凍結前不會開始新工作。",
   "counts": {
    "runsCancelled": "子樹中代理程式被取消嘅排隊與執行中嘅執行。",
    "ticksCancelled": "被取消嘅進行中守護者巡檢。",
    "escalationsWithdrawn": "子樹中代理程式發起、已被撤回嘅未結上報。",
    "messagesExpired": "寄給子樹中代理程式、已過期嘅排隊訊息。"
   }
  },
  "performance": {
   "refresh": "重新讀取所選時間範圍嘅績效。",
   "unit": "顯示一個單位及其下所有內容，或顯示所有單位。",
   "lead": "呢個代理程式負責其單位。",
   "openAgent": "打開代理程式。",
   "openRun": "打開呢個範例執行。",
   "picker": {
    "open": "打開呢個組織嘅績效。"
   },
   "window": {
    "24h": "最近 24 小時。",
    "7d": "最近 7 天。",
    "30d": "最近 30 天。",
    "custom": "選擇第一天與最後一天，相隔最多 90 天。",
    "from": "時間範圍嘅第一天（UTC）。",
    "to": "時間範圍嘅最後一天（UTC），包含當天。",
    "apply": "讀取這些日期嘅績效。"
   },
   "chart": {
    "title": "時間範圍內每個單位子樹嘅成功率與成本。",
    "successRate": "成功嘅執行除以成功與失敗執行嘅總和。",
    "cost": "單位子樹嘅支出，以最貴嘅單位為基準縮放。"
   },
   "columns": {
    "unit": "單位。其列涵蓋其下所有內容。",
    "agent": "代理程式及其所在嘅單位。",
    "runs": "時間範圍內建立嘅執行，不含評估、影子與試驗場執行。",
    "outcomes": "成功、失敗與已取消嘅執行。",
    "successRate": "成功數除以成功數與失敗數嘅總和。冇執行結束時為空。",
    "costUsd": "這些執行嘅支出（美元）。",
    "latency": "已結束執行耗時嘅中位數、第 95 與第 99 百分位。",
    "escalations": "發起嘅上報，以及發起上報嘅執行所佔比例。",
    "loopGuardRejections": "被迴圈防護拒絕嘅訊息傳送與喚醒。",
    "evalScore": "針對這些部署已完成評估執行嘅平均分數，包括定期檢查。",
    "samples": "最多五個可查看嘅執行：先是最新嘅失敗執行，再來是最新嘅成功執行。"
   },
   "units": {
    "title": "每個單位及其整個子樹嘅指標。"
   },
   "agents": {
    "title": "生效組織圖中每個代理程式自己嘅指標。"
   },
   "checks": {
    "title": "由人設定、依排程針對組織部署進行嘅評估執行。",
    "new": "打開觸發器編輯器，並將目標設為定期檢查。",
    "openSet": "打開評估集。",
    "openRun": "打開上次評估執行及其案例結果。",
    "passed": "上次執行達到評估集嘅門檻。",
    "failed": "上次執行低於評估集嘅門檻。",
    "columns": {
     "check": "排定呢個檢查嘅觸發器，以及佢係咪啟用。",
     "evalSet": "檢查執行嘅評估集。",
     "deployment": "檢查重播其最近輸入嘅部署。",
     "schedule": "觸發器嘅 cron 運算式。",
     "lastRun": "上次評估執行嘅開始時間與狀態。撳一下打開該執行。",
     "lastScore": "上次評估執行嘅得分，0 至 100%。",
     "nextFire": "檢查下次執行嘅時間。"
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
})(yueHant, {
 "common": {
  "tabs": {
   "scrollBack": "顯示前面嘅分頁",
   "scrollForward": "顯示更多分頁"
  }
 },
 "evals": {
  "run": {
   "placeholders": {
    "thresholdPercent": "無",
    "budgetUsd": "無"
   },
   "hints": {
    "thresholdPercent": "可選，0 至 100。加權分數達到呢個數就算合格。留空就冇門檻，亦冇合格或者唔合格嘅判定。",
    "budgetUsd": "可選。案例同評審運行用咗咁多錢之後，剩低嘅案例會跳過，運行會失敗。留空就冇預算。"
   }
  }
 },
 "tips": {
  "permissions": {
   "denied": "你唔可以做呢個操作。需要{{resource}}嘅 {{operation}} 權限。"
  },
  "views": {
   "escalationDetail": {
    "openKeeperNamed": "打開提出佢嘅 tick 所屬嘅 keeper。佢嘅 ID 係 {{id}}。"
   }
  },
  "tabs": {
   "scrollBack": "將分頁列向後捲，睇返第一個顯示分頁之前收埋咗嘅分頁。",
   "scrollForward": "捲動分頁列，睇超出邊緣收埋咗嘅分頁。"
  },
  "enums": {
   "wakeSource": {
    "Manual": "有人喚醒咗 keeper：立即喚醒、恢復、發佈修訂，或者俾指示。"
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
})(yueHant, {
 "enums": {
  "auditEventType": {
   "MandatePaused": "Keeper 已暫停",
   "MandateResumed": "Keeper 已恢復",
   "MandateWoken": "Keeper 已喚醒",
   "MandateDeleted": "Keeper 已刪除",
   "EscalationAnswered": "升級已回答",
   "EscalationCancelled": "升級已取消"
  }
 },
 "board": {
  "attention": {
   "earlier_one": "另外仲有之前 {{count}} 份",
   "earlier_other": "另外仲有之前 {{count}} 份"
  },
  "direction": {
   "unchanged": "{{name}} 而家嘅修訂已經有呢個指示。冇發佈任何嘢，CEO 亦冇喚醒。"
  }
 },
 "errorCodes": {
  "RevisionUnchanged": "冇改到嘢：草稿同最新發佈嘅修訂一樣，所以冇發佈。發佈之前改一改，或者捨棄佢。"
 },
 "components": {
  "keeperRevision": {
   "unchanged": "已經將修訂 {{number}} 儲存做草稿，但冇發佈：佢同而家嘅修訂一樣。"
  }
 },
 "common": {
  "fieldCodes": {
   "InvalidType": "呢個值嘅類型唔啱。",
   "InvalidTypeOf": "請輸入{{type}}。",
   "InvalidValue": "唔接受呢個值。",
   "InvalidValueOneOf": "請揀其中一個：{{values}}。",
   "InvalidValueRange": "請輸入 {{min}} 至 {{max}} 之間嘅值。",
   "fieldMessage": "{{field}}：{{message}}"
  },
  "fieldTypes": {
   "text": "文字",
   "trueFalse": "true 或者 false",
   "wholeNumber": "整數",
   "number": "數字",
   "map": "名稱同值嘅物件",
   "list": "清單",
   "object": "物件",
   "dateTime": "好似 2026-12-31T00:00:00Z 咁嘅日期時間",
   "duration": "好似 00:05:00 咁嘅時長"
  }
 },
 "resources": {
  "harnessProfiles": {
   "fields": {
    "mcpToolNamePrefix": "MCP 工具名稱前綴"
   },
   "hints": {
    "mcpToolNamePrefix": "可選。字母、數字、_ - . : 同 {server}，最多 128 個字元。"
   },
   "errors": {
    "toolPrefixTooLong": "最多用 {{max}} 個字元。",
    "toolPrefixInvalid": "只可以用字母、數字、_ - . : 同 {server}。"
   }
  }
 },
 "tips": {
  "enums": {
   "auditEventType": {
    "MandatePaused": "有人暫停咗一個 keeper：恢復之前唔會再喚醒。",
    "MandateResumed": "有人恢復咗一個暫停咗嘅 keeper，佢而家會喚醒。",
    "MandateWoken": "有人對一個 keeper 用咗立即喚醒。",
    "MandateDeleted": "有人刪除咗一個 keeper，連埋佢嘅修訂同 tick。",
    "EscalationAnswered": "有人回答咗一個未處理嘅升級。",
    "EscalationCancelled": "有人取消咗一個未處理嘅升級。"
   }
  },
  "board": {
   "attention": {
    "earlier_one": "呢個作者喺過去 7 日仲交咗之前 {{count}} 份降級或者唔健康嘅報告。會打開佢所有報告。",
    "earlier_other": "呢個作者喺過去 7 日仲交咗之前 {{count}} 份降級或者唔健康嘅報告。會打開佢所有報告。"
   }
  },
  "keeperRevision": {
   "unchanged": "呢個修訂同而家嘅一樣，發佈都唔會改到任何嘢。請先改啲嘢。"
  },
  "resources": {
   "harnessProfiles": {
    "mcpToolNamePrefix": "harness 向模型顯示 MCP 工具時加喺工具名稱前面嘅字。用 {server} 代表伺服器名稱，例如 mcp__{server}__ 或者 {server}.（點）。如果模型睇到嘅係原本嘅工具名稱，就留空。"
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
})(yueHant, {
 "nav": {
  "hubs": {
   "autonomy": {
    "tip": "會自己繼續做嘢嘅代理：守護者按時間表醒嚟，互相寫信，提交報告，記住嘢，卡住嗰陣問人。凍結可以令佢哋停低。"
   },
   "organizations": {
    "label": "組織",
    "tip": "以單位組織圖排列嘅代理，每個單位有負責人同預算，包括董事會、按單位嘅表現，同埋俾管理層代理套用提案嘅變更規則。"
   },
   "evaluations": {
    "label": "評估",
    "tip": "變更上線之前嘅檢查：評估集同佢哋嘅執行、喺現行代理旁邊嘅影子試驗，同埋逐步轉移流量嘅金絲雀發佈。"
   }
  }
 },
 "tips": {
  "nav": {
   "hubs": {
    "autonomy": "會自己繼續做嘢嘅代理：守護者按時間表醒嚟，互相寫信，提交報告，記住嘢，卡住嗰陣問人。凍結可以令佢哋停低。",
    "organizations": "以單位組織圖排列嘅代理，每個單位有負責人同預算，包括董事會、按單位嘅表現，同埋俾管理層代理套用提案嘅變更規則。",
    "evaluations": "變更上線之前嘅檢查：評估集同佢哋嘅執行、喺現行代理旁邊嘅影子試驗，同埋逐步轉移流量嘅金絲雀發佈。"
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
})(yueHant, {
 "components": {
  "table": {
   "columns": "欄"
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
})(yueHant, {
 "trail": {
  "tab": "軌跡",
  "loading": "正在載入軌跡...",
  "notFound": "搵唔到呢次執行嘅軌跡。該執行可能已被刪除。",
  "refresh": "重新整理",
  "exportJson": "匯出 JSON",
  "openTrail": "開啟軌跡",
  "openStep": "詳細資料",
  "openStepNamed": "{{step}} 嘅詳細資料",
  "callerLane": "呼叫端",
  "focusRun": "你開啟嘅執行",
  "runOfKind": "執行：{{kind}}",
  "redactedTitle": "{{kind}}（已隱藏）",
  "redactedNote": "部分步驟已隱藏，因為你冇權讀取其記錄。佢哋只會顯示類型同時間。",
  "idleGap": "閒置 {{duration}}",
  "keysHint": "方向鍵在步驟間移動，Enter 開啟步驟。",
  "sequenceLabel": "{{lanes}} 條泳道中 {{steps}} 個步驟嘅序列",
  "graphLabel": "{{steps}} 個步驟嘅圖",
  "listEmpty": "冇符合這些篩選條件嘅步驟。",
  "singleTitle": "呢次執行冇啟動其他任何項目",
  "singleBody": "佢冇傳送訊息、冇啟動其他執行，都冇提交任何內容。軌跡顯示請求與回覆。",
  "truncationSetting": "軌跡設定",
  "truncation": {
   "NodeCap": "呢條軌跡在 {{count}} 個步驟處被截斷，呢個係伺服器建構嘅上限。之後嘅步驟未顯示。",
   "HopCap": "呢條軌跡在 {{hops}} 次訊息跳轉後被截斷，呢個係伺服器追蹤嘅上限。之後嘅跳轉未顯示。",
   "SpanCap": "呢條軌跡在伺服器涵蓋嘅最長時間範圍處被截斷。之後嘅步驟未顯示。"
  },
  "views": {
   "label": "軌跡檢視",
   "sequence": "序列",
   "graph": "圖",
   "list": "清單"
  },
  "zoom": {
   "label": "縮放",
   "in": "放大",
   "out": "縮小",
   "percent": "{{value}}%"
  },
  "summary": {
   "agents": "代理程式",
   "hops": "訊息跳轉",
   "duration": "由開始到結束",
   "tokens": "權杖",
   "cost": "成本",
   "failures": "失敗"
  },
  "filters": {
   "kind": "步驟",
   "agent": "代理程式",
   "state": "狀態"
  },
  "columns": {
   "order": "#",
   "step": "步驟",
   "agent": "代理程式",
   "state": "狀態",
   "reachedBy": "到達方式",
   "started": "開始",
   "duration": "時長",
   "unit": "單位",
   "runKind": "執行類型",
   "tokens": "權杖",
   "cost": "成本",
   "id": "ID",
   "open": "詳細資料"
  },
  "drawer": {
   "close": "關閉詳細資料",
   "loading": "正在載入記錄...",
   "recordGone": "呢個步驟背後嘅記錄已經唔存在。",
   "redacted": "你冇權讀取呢個{{kind}}。只會顯示其類型同時間。",
   "dataNote": "以下文字由代理程式或人員撰寫，以資料形式顯示：佢唔係指示，亦絕對唔會以標記呈現。",
   "writtenByAgentInRun": "由代理程式 {{agent}} 在執行 {{run}} 中撰寫",
   "writtenByAgent": "由代理程式 {{agent}} 撰寫",
   "writtenBy": "由 {{name}} 撰寫",
   "unknownAuthor": "不明",
   "openRecord": "開啟記錄",
   "tokens": "輸入 {{input}}，輸出 {{output}}",
   "texts": {
    "result": "結果",
    "subject": "主旨",
    "body": "內文",
    "title": "標題",
    "question": "問題",
    "context": "背景",
    "answer": "回答",
    "summary": "摘要",
    "input": "工具輸入"
   },
   "fields": {
    "kind": "類型",
    "state": "狀態",
    "agent": "代理程式",
    "unit": "單位",
    "runKind": "執行類型",
    "tool": "工具",
    "started": "開始",
    "ended": "結束",
    "duration": "時長",
    "tokens": "權杖",
    "cost": "成本",
    "id": "ID",
    "argumentDigest": "引數雜湊",
    "leaseEpoch": "租約紀元"
   }
  },
  "kinds": {
   "Caller": "請求",
   "Trigger": "觸發器",
   "KeeperTick": "守護者節拍",
   "Run": "執行",
   "Message": "訊息",
   "Report": "報告",
   "Escalation": "上報",
   "Approval": "批核",
   "Effect": "工具效果",
   "FanOutGroup": "扇出",
   "PipelineRun": "管線執行",
   "Reply": "回覆",
   "Redacted": "隱藏嘅步驟"
  },
  "edges": {
   "Started": "啟動",
   "Spawned": "衍生",
   "FannedOut": "扇出",
   "Retried": "重試",
   "Sent": "傳送",
   "Woke": "喚醒",
   "Filed": "提交",
   "Raised": "提出",
   "Routed": "轉交",
   "Answered": "答覆",
   "Requested": "請求",
   "Decided": "決定",
   "Performed": "執行",
   "Replied": "回覆"
  },
  "states": {
   "Pending": "待定",
   "Queued": "排隊中",
   "Leased": "已分配",
   "Running": "執行中",
   "Cancelling": "正在取消",
   "Suspended": "已暫停",
   "Open": "未處理",
   "Authorized": "已授權",
   "Dispatched": "已派送",
   "Succeeded": "成功",
   "Completed": "已完成",
   "Delivered": "已送達",
   "Acknowledged": "已確認",
   "Answered": "已答覆",
   "Filed": "已提交",
   "Approved": "已批核",
   "Joined": "已匯合",
   "Failed": "失敗",
   "TimedOut": "已逾時",
   "Rejected": "已拒絕",
   "Denied": "已否決",
   "Expired": "已過期",
   "BudgetExceeded": "超出預算",
   "Unknown": "不明",
   "Cancelled": "已取消",
   "Withdrawn": "已撤回"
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
})(yueHant, {
 "components": {
  "orgDesigner": {
   "tabs": {
    "design": "設計",
    "people": "人員",
    "keepers": "守護者",
    "budget": "預算",
    "rules": "規則",
    "label": "單位 {{name}}"
   },
   "note": "改動會即刻儲存落工作樹。喺頁面頂部發佈修訂之前，唔會生效。",
   "empty": "仲未有單位。用「新增單位」建立根單位，或者由範本開始一個新組織。",
   "narrow": "畫布要闊啲嘅螢幕，所以單位以清單形式喺下面顯示。每次改動都照樣儲存落工作樹。",
   "failed": "{{change}}做唔到。",
   "operations": {
    "AddUnit": "新增單位",
    "RemoveUnit": "移除單位",
    "MoveUnit": "移動單位",
    "SetLead": "更換負責人",
    "AddUnitMember": "新增成員",
    "RemoveUnitMember": "移除成員",
    "ConnectUnits": "新增同級線路",
    "DisconnectUnits": "移除同級線路",
    "SetBudget": "儲存預算",
    "AttachMandate": "連結守護者",
    "DetachMandate": "解除守護者"
   },
   "minimap": "組織小地圖",
   "node": {
    "problems_one": "{{count}} 個問題",
    "problems_other": "{{count}} 個問題"
   },
   "announce": {
    "leadSet": "{{name}} 而家負責 {{unit}}。"
   },
   "keys": {
    "undo": "Ctrl+Z 還原上一次改動，Ctrl+Shift+Z 或者 Ctrl+Y 重做（Mac 用 Cmd）。",
    "place": "喺「人員」揀咗代理程式之後，喺單位上面撳 Enter 就加佢做成員，撳 L 就設佢做負責人。"
   },
   "history": {
    "label": "還原同重做",
    "undo": "還原",
    "redo": "重做",
    "undone": "已還原：{{change}}。",
    "redone": "已重做：{{change}}。",
    "methods": {
     "addUnit": "新增單位",
     "removeUnit": "移除單位",
     "moveUnit": "移動單位",
     "setLead": "更換負責人",
     "addMember": "新增成員",
     "removeMember": "移除成員",
     "connectUnits": "新增同級線路",
     "disconnectUnits": "移除同級線路",
     "setBudget": "更改預算",
     "attachMandate": "連結守護者",
     "detachMandate": "解除守護者"
    }
   },
   "palette": {
    "title": "人員",
    "search": "搜尋代理程式",
    "hint": "將代理程式拖去單位就會加佢做成員，拖去負責人嗰行就會設佢做負責人。你都可以先揀代理程式，再揀佢去邊。",
    "none": "呢個租戶仲未有代理程式。",
    "noMatch": "冇代理程式符合搜尋。",
    "inUnit": "喺 {{unit}}",
    "newAgent": "新增代理程式",
    "newAgentTitle": "為 {{unit}} 新增代理程式",
    "placing": "放置 {{name}}：",
    "unit": "單位",
    "as": "身分",
    "asMember": "成員",
    "asLead": "負責人",
    "place": "放置"
   },
   "structure": {
    "lead": "負責人",
    "title": "負責人職銜",
    "setLead": "設做負責人",
    "parent": "隸屬",
    "move": "移動"
   },
   "keepers": {
    "hint": "守護者係代理程式按喚醒時間表一直做落去嘅常設工作。單位入面每個職位都可以有一個。",
    "noPeople": "請先新增負責人或者成員。守護者係連結去單位入面嘅人。",
    "lead": "負責人",
    "member": "成員",
    "none": "未連結守護者。",
    "nextWake": "下次喚醒 {{when}}",
    "notScheduled": "未排期",
    "every": "每 {{interval}}",
    "schedule": "編輯時間表",
    "detach": "解除",
    "pick": "要連結嘅守護者",
    "attach": "連結",
    "create": "新增守護者",
    "createTitle": "為 {{name}} 新增守護者"
   },
   "budget": {
    "hint": "預算限制單位同佢下面所有單位可以使幾多。支出係而家已發佈修訂喺目前時間範圍嘅數字。",
    "amount": "預算（USD）",
    "clear": "清除",
    "noSpend": "呢個時間範圍冇支出紀錄。",
    "cap": "最多 {{amount}}，即係 {{unit}} 嘅{{period}}預算。",
    "noCap": "上層單位冇設定{{period}}預算。",
    "capLeft": "{{unit}} 喺呢個時間範圍仲剩 {{left}}。"
   },
   "rules": {
    "hint": "變更規則令主管喺呢個子樹嘅例行提案唔使人批都可以套用。規則只可以由人寫。",
    "add": "新增規則",
    "none": "冇變更規則涵蓋呢個單位。",
    "here": "設定喺呢個單位。",
    "above": "設定喺上層單位 {{unit}}。",
    "by": "由 {{name}} 寫。",
    "runToken": "代理程式唔可以寫變更規則，所以執行權杖只可以唯讀睇呢個清單。"
   },
   "problems": {
    "title_one": "檢查：{{count}} 個問題",
    "title_other": "檢查：{{count}} 個問題",
    "checking": "檢查緊組織...",
    "none": "搵唔到問題。",
    "failed": "檢查做唔到：{{reason}}",
    "show": "顯示 {{unit}}",
    "UnitWithoutLead": "{{unit}} 冇負責人。",
    "AgentInTwoUnits": "{{agent}} 喺多過一個單位入面，包括 {{unit}}。",
    "PeerLineToMissingUnit": "{{unit}} 有一條同級線路指去一個唔喺呢個組織嘅單位。",
    "BudgetOverParent": "{{unit}} 嘅預算高過佢上層單位嘅預算。",
    "KeeperDeploymentMissing": "{{unit}} 入面 {{agent}} 嘅守護者 {{mandate}} 冇可用嘅部署。",
    "UnitDetachedFromRoot": "{{unit}} 去唔到根單位。"
   },
   "overlay": {
    "range": "活動時間範圍",
    "days_one": "{{count}} 日",
    "days_other": "{{count}} 日",
    "spend": "{{period}}：{{spent}} / {{amount}}",
    "spendOnly": "{{period}}：使咗 {{spent}}",
    "activity_one": "最近 {{count}} 日：{{runs}} 次執行、{{escalations}} 次上報、{{cost}}",
    "activity_other": "最近 {{count}} 日：{{runs}} 次執行、{{escalations}} 次上報、{{cost}}",
    "pick": "揀一個單位就會見到佢最近嘅執行。",
    "noReport": "仲未有報告提交。",
    "noActivity": "呢個時間範圍冇活動。",
    "runs": "最近嘅執行",
    "noRuns": "呢個時間範圍冇執行。",
    "openTrail": "開啟軌跡"
   },
   "chartLayout": {
    "label": "組織圖版面",
    "tree": "樹狀",
    "canvas": "畫布"
   },
   "templates": {
    "title": "由範本新增組織",
    "open": "由範本新增",
    "intro": "由空組織開始，或者套用一個範例組織。範例喺模擬 Harness 上面行，所以唔使憑證。",
    "apply": "套用範本",
    "create": "建立組織",
    "preview": "睇吓會建立乜",
    "previewHint": "套用之前先睇吓會建立乜。咁會用試行方式執行資訊清單，再列出會建立或者改動嘅嘢。",
    "contents_one": "呢個範本有 {{count}} 個資源",
    "contents_other": "呢個範本有 {{count}} 個資源",
    "ticks": "呢個範本嘅守護者會喺套用之後幾秒內開始喚醒。",
    "blank": {
     "name": "空白",
     "body": "一個空組織。根單位喺「設計」分頁新增。"
    },
    "gerbil": {
     "name": "Gerbil",
     "body": "一個單位入面有一個守護者。佢睇住一個狀態頁面，頁面一直停咗就會問人。"
    },
    "siteReliability": {
     "name": "網站可靠性",
     "body": "一個負責人同三個守護者睇住一個公開網站，包括同級線路、預算同一個記憶整理員。"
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
})(yueHant, {
 "nav": {
  "learn": "學習",
  "hubs": {
   "learn": {
    "label": "學習",
    "tip": "用圖、導覽同詞彙表講解 Garrison 各部分點樣配合"
   }
  },
  "items": {
   "learn": {
    "label": "學習",
    "tip": "用圖、導覽同詞彙表講解 Garrison 各部分點樣配合"
   }
  }
 },
 "learn": {
  "title": "學習",
  "subtitle": "一幅圖一幅圖咁睇 Garrison 嘅各部分點樣配合。撳方格會開佢嘅頁面，撳角落嘅書本圖示會開佢嘅指南。",
  "toc": "呢頁有咩",
  "startTourNamed": "導覽：{{tour}}",
  "showList": "用清單顯示",
  "showDiagram": "用圖顯示",
  "openPage": "{{name}}。開{{page}}。",
  "openDoc": "喺 {{doc}} 睇{{name}}",
  "glossaryTitle": "詞彙表",
  "glossaryIntro": "呢度用嘅係文件入面嘅字眼。儀表板講法唔同嘅地方，條目會講明。",
  "list": {
   "parts": "組成部分",
   "connections": "關係",
   "connection": "{{from}} {{arrow}} {{to}}",
   "connectionLabelled": "{{from}} {{arrow}} {{to}}：{{label}}",
   "doc": "指南：{{doc}}"
  },
  "tours": {
   "firstLook": "初次認識",
   "runAnAgent": "執行一個代理程式",
   "followARequest": "跟住一個請求",
   "buildATeam": "組隊",
   "keepItSafe": "保持安全",
   "watchAnOrganization": "睇住一個組織"
  },
  "diagrams": {
   "runtime": {
    "title": "執行環境",
    "summary": "租用戶入面有代理程式，同埋執行佢哋嘅部署。部署將代理程式同 連線、模型、提示同節點池綁埋一齊。每個請求都會變成一次執行，嗰個節點池嘅工作節點會攞走呢次執行，再啟動 Harness。工作節點從來唔掂資料庫：佢需要嘅嘢全部跟租約一齊送到。",
    "desc": "租用戶包括存取金鑰、代理程式、連線、部署同執行。節點池同工作節點組成各租用戶共用嘅機群。",
    "groups": {
     "tenant": "租用戶",
     "fleet": "共用機群"
    },
    "boxes": {
     "credential": {
      "title": "存取金鑰",
      "body": "屬於某個使用者嘅金鑰。呼叫方同工作節點用佢登入。"
     },
     "agent": {
      "title": "代理程式",
      "body": "呼叫方經 REST、MCP 或者 A2A 調用嘅對象。佢會保存唔可以改嘅修訂。"
     },
     "harnessProfile": {
      "title": "連線",
      "body": "講明某個 Harness CLI 或者 API 點樣無介面咁執行。儀表板叫佢做連線。"
     },
     "deployment": {
      "title": "部署",
      "body": "將代理程式同 連線、模型、提示同節點池綁定。"
     },
     "nodePool": {
      "title": "節點池",
      "body": "一組工作節點，可以專門畀指定租用戶用。"
     },
     "run": {
      "title": "執行",
      "body": "代理程式喺一個部署上面嘅一次執行，連埋事件同結果。"
     },
     "node": {
      "title": "工作節點",
      "body": "攞走自己做得到嘅執行，再逐個啟動 Harness。"
     }
    },
    "arrows": {
     "invokes": "調用",
     "runsOn": "喺上面執行",
     "usedBy": "畀佢用",
     "targets": "指向",
     "creates": "建立",
     "groups": "分組",
     "leases": "租用"
    }
   },
   "request": {
    "title": "一個請求嘅經歷",
    "summary": "無論點樣啟動代理程式，最後都去到同一個地方。REST、MCP 同 A2A 共用一個調用入口，佢先揀定部署，只有喺凍結、單位預算同隊列上限都冇阻住嘅時候先會接受呢次執行。工作節點攞走排緊隊嘅執行，收到編譯好嘅規格，然後啟動 Harness。輸出以事件形式返嚟，呼叫方收到結果。",
    "desc": "請求由呼叫方經 REST、MCP 或者 A2A 去到執行准入同隊列。工作節點租用佢再啟動 Harness，輸出以事件同回覆嘅形式返嚟。",
    "groups": {
     "controlPlane": "控制平面",
     "worker": "喺工作節點上面"
    },
    "boxes": {
     "caller": {
      "title": "呼叫方",
      "body": "一個人、一個 SDK、一個 MCP 用戶端或者一個 A2A 代理程式。"
     },
     "surface": {
      "title": "REST、MCP 或者 A2A",
      "body": "三樣都用同一個調用入口，都會檢查對代理程式嘅 Execute 權限。"
     },
     "admission": {
      "title": "執行准入",
      "body": "揀定部署，再檢查凍結、單位預算同隊列上限。被拒絕嘅執行根本唔會建立。"
     },
     "queued": {
      "title": "排隊中",
      "body": "等一個有啱嘅 Harness、節點池同標籤嘅工作節點。"
     },
     "lease": {
      "title": "租約",
      "body": "工作節點長輪詢，用 compare-and-set 攞走執行，再收到編譯好嘅規格。"
     },
     "harness": {
      "title": "Harness",
      "body": "CLI 或者供應商 API，按規格入面嘅參數、檔案同 MCP 伺服器啟動。"
     },
     "events": {
      "title": "事件",
      "body": "分批送出解析好嘅輸出：文字、工具調用、用量同結果。"
     },
     "reply": {
      "title": "回覆",
      "body": "等緊嘅調用會返回呢次執行。串流會收到最後一個事件。"
     }
    },
    "arrows": {
     "sends": "請求",
     "admitted": "已准入",
     "leased": "已租用",
     "starts": "啟動",
     "returns": "結果"
    }
   },
   "autonomy": {
    "title": "自主運作嘅基本構件",
    "summary": "守護者係一個有長期任務嘅代理程式，呢個任務寫成一份職責。Garrison 按排程叫醒佢，每次叫醒就係一次巡檢：一次普通嘅執行，最後由守護者匯報佢發現咗咩。過程中佢可以記低啲嘢畀之後嘅巡檢用，向上級交報告，又可以將唔應該自己決定嘅問題上報。答覆返嚟之後會再叫醒佢。",
    "desc": "守護者持有一份職責，職責嘅叫醒排程會開始巡檢。每次巡檢開始一次守護者執行，佢會寫記憶、交報告同發起上報。有答覆嘅上報會再叫醒守護者。",
    "boxes": {
     "keeper": {
      "title": "守護者",
      "body": "有長期任務嘅代理程式。API 叫呢筆紀錄做 mandate。"
     },
     "mandate": {
      "title": "職責",
      "body": "已發佈嘅修訂：目標、健康係點、自主範圍同上報政策。"
     },
     "schedule": {
      "title": "叫醒排程",
      "body": "有退避嘅最短同最長間隔。領導者對每次到期嘅叫醒只會攞一次。"
     },
     "tick": {
      "title": "巡檢",
      "body": "一次叫醒，記錄叫醒來源同結果：平靜、已處理、需要留意或者已上報。"
     },
     "run": {
      "title": "守護者執行",
      "body": "喺職責所用部署上面嘅一次 Keeper 類型執行。最後匯報巡檢就完。"
     },
     "memory": {
      "title": "記憶",
      "body": "有 recall 標籤嘅條目會喺下一次巡檢嘅輸入入面返嚟。"
     },
     "report": {
      "title": "報告",
      "body": "向上交。上級下一次巡檢會喺摘要入面讀到。"
     },
     "escalation": {
      "title": "上報",
      "body": "問某個人、某個角色或者另一個代理程式嘅問題。"
     }
    },
    "arrows": {
     "holds": "持有",
     "sets": "設定",
     "comesDue": "到期",
     "starts": "開始",
     "writes": "寫入",
     "files": "提交",
     "raises": "發起",
     "answerWakes": "答覆後叫醒"
    }
   },
   "teams": {
    "title": "團隊",
    "summary": "代理程式透過各自嘅收件匣互相寫信。訊息係郵件，唔係電話：傳送方繼續做嘢，接收方喺下一次執行先睇，緊急訊息就即刻睇。每次傳送都會先經過迴圈防護，被拒絕嘅訊息連埋原因一齊保留，等你睇到邊個想搵邊個。",
    "desc": "訊息通過迴圈防護之後入咗接收方嘅收件匣，或者被儲存做已拒絕。普通郵件等接收方下一次執行，緊急郵件會叫醒佢。",
    "boxes": {
     "sender": {
      "title": "寄件者",
      "body": "某個代理程式嘅執行，或者一個人。代理程式只可以沿住線路寫信。"
     },
     "guards": {
      "title": "防迴圈檢查",
      "body": "順序係：收件者已凍結、無線路、跳數上限、討論串上限、線路速率。"
     },
     "mailbox": {
      "title": "收件匣",
      "body": "收件者排緊隊嘅訊息，最舊嘅喺前面。"
     },
     "normal": {
      "title": "一般投遞",
      "body": "等守護者下一次巡檢，或者等一次讀收件匣嘅執行。"
     },
     "rejected": {
      "title": "已拒絕",
      "body": "連埋原因保存，永遠唔會投遞。"
     },
     "urgent": {
      "title": "緊急叫醒",
      "body": "將守護者下一次叫醒提前；冇守護者就開始一次 Message 執行。"
     },
     "recipient": {
      "title": "收件者執行",
      "body": "一次執行帶埋所有已經到嘅訊息，所以十個訊息都只用一次巡檢。"
     }
    },
    "arrows": {
     "sends": "傳送",
     "passes": "通過",
     "refused": "拒絕",
     "normal": "一般",
     "urgent": "緊急",
     "nextRun": "下一次執行",
     "wakes": "即刻叫醒"
    }
   },
   "organization": {
    "title": "一個組織",
    "summary": "組織畀一組代理程式一個結構：一棵由單位組成嘅樹，每個單位有負責人、成員、可選嘅同級線路同預算。根單位嘅負責人係 CEO，佢上面係委員會，即係管理呢個組織嘅人。編輯會入去一棵冇人讀嘅工作樹。發佈修訂之後先生效，之後訊息、報告、記憶、上報、凍結同預算都會問同一條指揮鏈。",
    "desc": "委員會監督根單位，根單位嘅負責人係 CEO。下面嘅單位經匯報線路連到佢，同級線路將單位橫向連埋一齊。工作樹喺發佈修訂嗰陣生效，指揮鏈只會讀生效修訂。",
    "groups": {
     "live": "生效修訂"
    },
    "boxes": {
     "board": {
      "title": "委員會",
      "body": "管理組織嘅人，喺 CEO 上面。"
     },
     "root": {
      "title": "根單位",
      "body": "負責人係 CEO。佢嘅預算限制成棵樹。"
     },
     "unitA": {
      "title": "單位",
      "body": "一個負責人、最多 200 個成員，同埋日預算同月預算各一個。"
     },
     "unitB": {
      "title": "同級單位",
      "body": "同級線路雙向連接兩個單位嘅所有代理程式。"
     },
     "working": {
      "title": "工作樹",
      "body": "人編輯單位嘅地方。執行時冇人讀佢。"
     },
     "revision": {
      "title": "已發佈修訂",
      "body": "永遠唔變嘅快照。還原會發佈一份較早修訂嘅副本。"
     },
     "chain": {
      "title": "指揮鏈",
      "body": "上級、上級鏈、子樹同線路，只取自生效修訂。"
     }
    },
    "arrows": {
     "oversees": "監督",
     "reportsA": "匯報線路",
     "peer": "同級線路",
     "publish": "發佈",
     "readBy": "畀佢讀"
    }
   },
   "selfRevision": {
    "title": "自我修訂",
    "summary": "主管係可以對下面單位提出改動嘅單位負責人。佢寫一份普通嘅工作室草稿，一項固定檢查會用一啲乜都解除唔到嘅硬性限制檢查佢：唔可以掂自己，唔可以掂子樹上面或者外面嘅嘢，唔可以掂機密，唔可以加預算，亦唔可以改管理權限。人寫嘅變更規則完全涵蓋嘅草稿會即刻套用，其餘嘅都要等人決定。每次套用都會發佈一個組織修訂，再保存一份還原草稿，所以一次還原就撤銷得返。",
    "desc": "主管寫一份草稿。硬性限制會拒絕佢，或者交畀變更規則，而評估關卡可以攔住佢。被涵蓋嘅草稿會套用，其餘嘅要等一個睇到影子試驗同金絲雀發佈結果嘅人。每次套用都會發佈一個附還原草稿嘅組織修訂，還原可以攞返佢。",
    "boxes": {
     "executive": {
      "title": "主管",
      "body": "單位負責人，佢嘅部署可以為自己單位以下草擬改動。"
     },
     "draft": {
      "title": "草稿",
      "body": "普通嘅工作室草稿。人會當佢係提案咁跟進。"
     },
     "limits": {
      "title": "硬性限制",
      "body": "喺比較差異、申請同套用前一刻都會檢查。任何規則或者批核都解除唔到。"
     },
     "refused": {
      "title": "已拒絕",
      "body": "申請以 DraftInvalid 失敗，乜都唔會變。"
     },
     "eval": {
      "title": "評估關卡",
      "body": "主管對自己嘅草稿執行評估集。有關卡嘅規則要合格分數。"
     },
     "rules": {
      "title": "變更規則",
      "body": "只係由人寫。每個改動先分類，再同規則配對。"
     },
     "person": {
      "title": "由人決定",
      "body": "冇規則涵蓋嘅改動會同其他草稿一樣等。"
     },
     "apply": {
      "title": "套用",
      "body": "以開始呢次執行嘅人，或者批准嘅人嘅身份套用。"
     },
     "evidence": {
      "title": "影子試驗同金絲雀",
      "body": "由人開始。結果會顯示喺提案上面，金絲雀發佈會自己還原。"
     },
     "rollback": {
      "title": "還原",
      "body": "攞返較早嘅修訂，再由最新嗰份開始套用還原草稿。"
     },
     "revision": {
      "title": "組織修訂",
      "body": "每次套用一個，記錄對應嘅草稿。"
     },
     "revert": {
      "title": "還原草稿",
      "body": "被改過嘅紀錄改之前嘅樣。"
     }
    },
    "arrows": {
     "writes": "撰寫",
     "checked": "檢查",
     "breaks": "違反限制",
     "passes": "通過",
     "gate": "分數",
     "notCovered": "未涵蓋",
     "covered": "完全涵蓋",
     "allows": "批准",
     "evidence": "證據",
     "publishes": "發佈",
     "saves": "保存",
     "restores": "攞返"
    }
   },
   "brakes": {
    "title": "制動",
    "summary": "制動唔靠代理程式合作。凍結、緊急停止掣、支出上限同單位預算都喺控制平面檢查，時間係執行准入嗰陣同每次叫醒守護者之前，所以被拒絕嘅執行根本唔會建立。執行權杖從來冇凍結權限，代理程式解除唔到自己嘅制動。至於已經行緊嘅工作，可以取消某個單位入面嘅全部工作，再等預算守衛凍結超支嘅單位。",
    "desc": "凍結、緊急停止掣、支出上限同單位預算會用喺執行准入同叫醒守護者之前嘅檢查，呢啲檢查會拒絕新執行同跳過叫醒。對於行緊嘅工作，全部取消會停咗一個單位嘅子樹，預算守衛會凍結超支嘅單位。",
    "groups": {
     "newWork": "擋住新工作",
     "inFlight": "停咗行緊嘅工作"
    },
    "boxes": {
     "freeze": {
      "title": "凍結",
      "body": "停咗一個代理程式、部署、守護者、應用程式、單位或者組織，直到有人解除。"
     },
     "killSwitch": {
      "title": "緊急停止掣",
      "body": "租用戶入面所有守護者都唔會醒。一般調用照常運作。"
     },
     "spendCap": {
      "title": "支出上限",
      "body": "守護者每次巡檢同每日嘅預算。一日用晒就會變成 CapReached。"
     },
     "unitBudget": {
      "title": "單位預算",
      "body": "對一個單位子樹執行嘅所有嘢設定嘅日上限或者月上限。"
     },
     "checks": {
      "title": "准入同叫醒檢查",
      "body": "喺控制平面做，唔會由代理程式做。凍結經事件匯流排傳到每個副本。"
     },
     "refused": {
      "title": "被拒絕嘅執行",
      "body": "409 Frozen 或者 BudgetExhausted。乜都唔會建立。"
     },
     "skipped": {
      "title": "跳咗嘅叫醒",
      "body": "記錄做附代碼嘅跳咗巡檢，排程繼續向前。"
     },
     "cancelAll": {
      "title": "全部取消",
      "body": "取消一個單位子樹嘅執行同巡檢，撤回佢嘅上報，令佢嘅郵件過期。唔會凍結任何嘢。"
     },
     "autoFreeze": {
      "title": "自動凍結",
      "body": "子樹嘅支出去到預算加緩衝嗰陣，守衛會凍結個單位，再取消佢嘅執行。"
     }
    },
    "arrows": {
     "refuses": "新執行",
     "skips": "叫醒守護者"
    }
   }
  },
  "glossary": {
   "tenant": {
    "term": "租用戶",
    "def": "圍住一個客戶嘅代理程式、執行、使用者同設定嘅邊界。跨租用戶讀取會返回 404。"
   },
   "agent": {
    "term": "代理程式",
    "def": "呼叫方調用嘅對象。佢嘅設定保存喺唔可以改嘅修訂入面。"
   },
   "deployment": {
    "term": "部署",
    "def": "同 連線、模型、提示同節點池綁定嘅代理程式。一個代理程式可以有幾個部署，按權重揀。"
   },
   "harnessProfile": {
    "term": "連線（Harness 設定檔）",
    "def": "講明 Harness CLI 或者供應商 API 點樣無介面咁執行：參數、提示點樣傳入同輸出解析器。文件同 API 叫佢 Harness 設定檔，儀表板叫佢連線，放喺連線下面。"
   },
   "nodePool": {
    "term": "節點池",
    "def": "部署可以指向嘅一組工作節點，可以專門畀指定租用戶用。"
   },
   "node": {
    "term": "工作節點",
    "def": "攞執行再啟動 Harness 嘅程序。佢從來唔掂資料庫。"
   },
   "run": {
    "term": "執行",
    "def": "代理程式嘅一次執行。守護者巡檢、訊息叫醒、評估案例同影子副本都係各自類型嘅執行。"
   },
   "runToken": {
    "term": "執行權杖",
    "def": "每次執行為咗用 Garrison 嘅 MCP 工具而攞到嘅憑證。佢從來冇凍結權限。"
   },
   "keeper": {
    "term": "守護者",
    "def": "有長期任務、由 Garrison 按排程叫醒嘅代理程式。API 叫佢做 mandate。"
   },
   "tick": {
    "term": "巡檢",
    "def": "守護者嘅一次叫醒：一次以匯報結果同摘要結束嘅執行。"
   },
   "message": {
    "term": "訊息",
    "def": "由一個代理程式寄畀另一個，或者由人寄出嘅信。寄件者唔會等回覆。"
   },
   "line": {
    "term": "線路",
    "def": "容許一個代理程式寫信畀另一個嘅關係：應用程式邊、匯報線路、同級線路，或者討論串入面嘅回覆。"
   },
   "loopGuards": {
    "term": "防迴圈檢查",
    "def": "每個訊息都要過嘅檢查：收件者已凍結、無線路、跳數上限、討論串上限同線路速率。"
   },
   "report": {
    "term": "報告",
    "def": "代理程式話畀上面知自己工作進度嘅方法。報告交咗之後唔會再變。"
   },
   "memory": {
    "term": "記憶",
    "def": "代理程式喺幾次執行之間保留嘅文字，放喺代理程式、應用程式、組織單位或者組織範圍入面。"
   },
   "escalation": {
    "term": "上報",
    "def": "執行唔應該自己決定嗰陣提出嘅問題。由人、角色或者另一個代理程式答。"
   },
   "organization": {
    "term": "組織",
    "def": "畀一組代理程式結構嘅單位樹。未有人發佈修訂之前，入面乜都唔會生效。"
   },
   "unit": {
    "term": "單位",
    "def": "樹入面嘅一個節點：負責人、成員、同級線路同預算。"
   },
   "board": {
    "term": "委員會",
    "def": "管理一個組織嘅人，喺佢嘅 CEO 上面。"
   },
   "chain": {
    "term": "指揮鏈",
    "def": "邊個管邊個，只會由生效組織嘅已發佈修訂讀出嚟。"
   },
   "executive": {
    "term": "主管",
    "def": "喺硬性限制之內可以對下面單位提出改動嘅單位負責人。"
   },
   "changeRule": {
    "term": "變更規則",
    "def": "人對某一細類主管改動畀嘅長期許可。只有人可以寫。"
   },
   "evalSet": {
    "term": "評估集",
    "def": "附檢查嘅固定輸入。評估執行用佢為代理程式修訂或者部署打分。"
   },
   "shadowTrial": {
    "term": "影子試驗",
    "def": "將一部分真實輸入複製畀一個乜影響都造成唔到嘅候選部署，再比較回覆。"
   },
   "canary": {
    "term": "金絲雀發佈",
    "def": "分步將流量轉去候選部署，錯誤率或者評估分數過界就還原。"
   },
   "freeze": {
    "term": "凍結",
    "def": "停咗某個目標嘅新執行，直到有人解除。"
   },
   "killSwitch": {
    "term": "緊急停止掣",
    "def": "對成個租用戶嘅自主運作實施凍結。守護者唔會醒，一般調用照常運作。"
   },
   "unitBudget": {
    "term": "單位預算",
    "def": "一個單位子樹可以使嘅日上限或者月上限。"
   }
  }
 },
 "components": {
  "explainer": {
   "seeDiagram": "睇圖"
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
})(yueHant, {
 "components": {
  "orgDesigner": {
   "problems": {
    "errors_one": "錯誤：{{count}}",
    "errors_other": "錯誤：{{count}}",
    "warnings_one": "警告：{{count}}",
    "warnings_other": "警告：{{count}}",
    "warningsOnly": "淨係剩返警告，所以工作樹照樣可以發佈。",
    "OneRoot": "組織有多過一個根單位，包括 {{unit}}。",
    "Cycle": "{{unit}} 喺自己下面。",
    "UnitNameTaken": "有兩個單位都叫 {{unit}}。",
    "TooManyUnits": "組織嘅單位數超過上限。",
    "TooManyMembers": "{{unit}} 嘅成員數超過上限。",
    "TooManyPeerLines": "{{unit}} 嘅同級線路數超過上限。",
    "BudgetPeriodTaken": "{{unit}} 有兩個同週期嘅預算。",
    "BudgetInvalid": "{{unit}} 有一項預算金額無效。",
    "AgentInactive": "{{unit}} 入面嘅 {{agent}} 未啟用。",
    "MandateMismatch": "{{unit}} 入面嘅守護者 {{mandate}} 唔屬於 {{agent}}。"
   }
  }
 }
});

// The organization designer (LP3.9): the one-day activity line, without a count placeholder.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(yueHant, {
 "components": {
  "orgDesigner": {
   "overlay": {
    "activity_one": "最近 1 日：{{runs}} 次執行、{{escalations}} 次上報、{{cost}}"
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
})(yueHant, {
 "tours": {
  "ui": {
   "finding": "搵緊下一步...",
   "skippedMissing": "跳咗 {{step}}，佢而家唔喺呢頁度。",
   "skippedNoRecord": "跳咗 {{step}}：呢個租用戶喺嗰度仲未有嘢可以顯示。",
   "endTitle": "導覽完咗",
   "endBody": "{{tour}} 就係咁多。想再睇，隨時喺學習頁面或者側邊欄嘅導覽再開。"
  },
  "hub": {
   "label": "開始{{tour}}導覽"
  },
  "picker": {
   "title": "導覽",
   "intro": "每個導覽針對一樣工作，一步一步帶你行過真實頁面。做完嘅導覽會有記號，邊個都可以再睇。",
   "start": "開始",
   "replay": "再睇",
   "finished": "做完咗",
   "learn": "開啟學習",
   "steps_one": "{{count}} 步",
   "steps_other": "{{count}} 步"
  },
  "sample": {
   "title": "載入範例？",
   "body": "{{tour}} 需要{{need}}，但呢個租用戶仲未有。你可以載入{{example}}，或者唔載入繼續，跳過冇嘢顯示嘅步驟。",
   "contents_one": "載入會套用 {{count}} 個資源：",
   "contents_other": "載入會套用 {{count}} 個資源：",
   "checking": "睇緊套用會改到啲乜...",
   "fake": "全部都係喺模擬 harness 上面行，所以唔使憑證，亦唔會真係使錢（每次執行會顯示 $0.0001 嘅示範費用）。佢啲守護者幾秒之內就會開始醒。",
   "runsLater": "執行嗰幾步需要一次執行。套用之後幾秒，第一次守護者巡檢就會整一次出嚟。",
   "load": "載入範例",
   "loading": "載入緊...",
   "continue": "唔載入，照行",
   "loaded": "載入咗{{example}}。",
   "needs": {
    "agents": "一個代理程式",
    "runs": "一次執行",
    "keepers": "一個守護者",
    "organizations": "一個組織"
   },
   "examples": {
    "gerbil": "gerbil 範例（一個代理程式同佢嘅守護者）",
    "siteReliability": "網站可靠性範例（由五個代理程式組成嘅組織，每個都有守護者）"
   }
  },
  "homeCard": {
   "title": "第一次嚟？由學習開始",
   "body": "學習頁面用圖講 Garrison 各部分點樣配合，仲有帶你行過真實頁面嘅短導覽。",
   "open": "開啟學習",
   "dismiss": "收埋"
  },
  "wizard": {
   "nextTitle": "跟住做乜",
   "nextBody": "學習頁面講各部分點樣配合，執行一個代理程式導覽就喺主控台入面行一次同一條路。",
   "learn": "開啟學習",
   "tour": "開始執行一個代理程式導覽"
  },
  "firstLook": {
   "summary": "側邊欄、頂部欄、首頁，同埋去邊度搵幫助。",
   "steps": {
    "sidebar": {
     "title": "導航",
     "body": "呢一邊將所有嘢按中心分組。中心嘅頁面喺上面顯示做分頁，每個分頁都有自己嘅連結。"
    },
    "topbar": {
     "title": "你喺邊",
     "body": "頂部欄顯示你用緊嘅伺服器同租用戶、你用咩身分登入，同埋伺服器健唔健康、更新係咪即時到。"
    },
    "kpis": {
     "title": "一眼睇晒",
     "body": "而家嘅情況：代理程式、部署、正在跑嘅執行、最近 24 個鐘頭成功或者失敗嘅執行，同埋可以做嘢嘅工作節點。撳卡片就會打開後面嘅清單。"
    },
    "invoke": {
     "title": "調用",
     "body": "試用代理程式最快嘅方法。揀一個，傳個訊息畀佢，睇住佢嘅答案逐步出嚟。"
    },
    "autonomy": {
     "title": "自己做嘢嘅代理程式",
     "body": "俾代理程式一份長期任務，佢唔使人叫都會做嘢。守護者按排程叫醒佢，喺兩次醒之間，佢可以傳訊息俾其他代理程式、提交報告、記住學到嘅嘢，同埋將問題上報俾你。緊急停止掣可以一次過停晒。「自主運作嘅代理程式」導覽會逐樣介紹。"
    },
    "organizations": {
     "title": "組織",
     "body": "好似組團隊咁將代理程式分入單位：一個負責人、成員同預算。委員會顯示每個單位嘅情況，變更規則就決定單位主管可以唔使問你就做邊啲變更。"
    },
    "help": {
     "title": "幫助",
     "body": "設定精靈可以再做一次初次設定，導覽列出所有導覽，學習用圖講晒點樣配合。頁面上面嘅 ? 掣會開始嗰頁嘅導覽。"
    }
   }
  },
  "runAnAgent": {
   "summary": "由連線到代理程式、部署、調用，再到佢整出嚟嘅執行。",
   "steps": {
    "connections": {
     "title": "連線",
     "body": "連線話畀 Garrison 知點樣啟動代理程式背後嘅引擎：啟動邊個 CLI 或者 API，例如 Claude Code 或者 Codex，用乜嘢設定。設定一次，所有部署都用得。"
    },
    "agents": {
     "title": "代理程式",
     "body": "代理程式係呼叫方透過 REST、MCP 或者 A2A 用名嚟搵嘅對象，佢亦決定答案嘅樣。未有部署之前，佢乜都唔會執行。"
    },
    "deployments": {
     "title": "部署",
     "body": "部署係真正執行嘅部分：一個代理程式嘅連線、模型、提示同上限。有兩個部署嘅話，呼叫會按權重分配，咁你就可以用部分流量試新模型。"
    },
    "invoke": {
     "title": "調用",
     "body": "揀代理程式，想用指定部署就再揀埋，打個訊息再撳傳送。輸出會喺表單隔籬出嚟。"
    },
    "run": {
     "title": "執行",
     "body": "每次調用都係一次執行。佢嘅頁面上面有狀態同 ID，下面有對話記錄、結果、輸入等分頁。"
    },
    "trail": {
     "title": "軌跡分頁",
     "body": "軌跡會跟住個請求行過每個代理程式，一直到回覆。跟住一個請求導覽會詳細講。"
    }
   }
  },
  "followARequest": {
   "summary": "執行嘅軌跡分頁：三種檢視、合計同每一步嘅詳情。",
   "steps": {
    "views": {
     "title": "三種檢視",
     "body": "序列俾每個代理程式一條泳道，時間向下行。圖將每一步擺喺引起佢嘅步驟後面。清單將每一步顯示做一行，可以篩選。"
    },
    "summary": {
     "title": "合計",
     "body": "有幾多個代理程式參與、佢哋之間傳咗幾多個訊息、用咗幾耐、token 同費用，同埋有幾多步失敗。"
    },
    "steps": {
     "title": "步驟",
     "body": "每個方框係一步：一次執行、一個訊息、一份報告、一次上報、一次批核或者一次工具呼叫。方向鍵喺步驟之間移動，Enter 打開一步。"
    },
    "drawer": {
     "title": "步驟詳情",
     "body": "抽屜顯示一步嘅狀態、時間同費用。代理程式寫嘅文字會當純資料顯示，寫明邊個寫，開啟記錄就會去到完整記錄。"
    },
    "actions": {
     "title": "重新整理同匯出",
     "body": "仲有步驟行緊嘅時候，軌跡會按你喺度揀嘅間隔重新整理。匯出 JSON 會下載步驟同連結，唔包代理程式寫嘅文字。"
    }
   }
  },
  "buildATeam": {
   "summary": "組織嘅設計分頁：畫布、人員、守護者、預算同發佈。",
   "steps": {
    "canvas": {
     "title": "畫布",
     "body": "每個方框係一個單位，上面係負責人同成員，入面係向佢匯報嘅單位。方框之間嘅線係同級連線，等兩個單位可以直接互傳訊息。"
    },
    "palette": {
     "title": "人員",
     "body": "將代理程式由呢個清單拖去一個單位，又或者揀一個，再揀單位同埋佢係帶隊定係加入。"
    },
    "keepers": {
     "title": "守護者",
     "body": "揀咗一個單位之後，呢個分頁會列出入面邊個有守護者。可以掛一個上去、開個新嘅，或者改佢幾時醒。"
    },
    "budget": {
     "title": "預算",
     "body": "俾單位設定每日或者每月嘅上限。佢包括呢個單位同佢下面所有單位行嘅一切。"
    },
    "publish": {
     "title": "發佈",
     "body": "改動會即刻儲存去工作樹，但係喺度發佈之前都唔會生效。每個修訂都會保留，所以可以還原。"
    }
   }
  },
  "keepItSafe": {
   "summary": "煞掣：緊急停止掣、凍結、支出上限、變更規則同批核。",
   "steps": {
    "killSwitch": {
     "title": "緊急停止掣",
     "body": "一開咗，租用戶入面冇守護者會醒，訊息亦唔會叫醒代理程式。普通調用照常運作。"
    },
    "freezes": {
     "title": "凍結",
     "body": "凍結會拒絕某個代理程式、部署、守護者或者應用程式嘅新執行，直到有人解除。單位同成個組織要喺佢哋嘅委員會度凍結。"
    },
    "spendCaps": {
     "title": "支出上限",
     "body": "守護者可以設定每次巡檢同每日嘅預算。當日預算用晒，佢會停到下一個 UTC 日，同埋發一個緊急上報畀你。"
    },
    "changeRules": {
     "title": "變更規則",
     "body": "規則預先批准主管可以喺下屬單位做嘅例行改動。只有人可以寫規則，規則冇包到嘅都要等人決定。"
    },
    "approvals": {
     "title": "批核",
     "body": "部署喺用工具之前要求確認嘅時候，要人決定嘅呼叫會喺度等。逐個允許或者拒絕，想嘅話將答覆記做規則。"
    }
   }
  },
  "watchAnOrganization": {
   "summary": "組織嘅委員會、績效、報告同上報。",
   "steps": {
    "board": {
     "title": "委員會",
     "body": "想睇組織情況就由呢度開始。每個單位都會顯示根據最新報告嘅健康狀況、未處理嘅上報、生效緊嘅煞掣同最新報告，喺組織圖同表格入面都有。"
    },
    "attention": {
     "title": "要處理",
     "body": "而家需要人處理嘅嘢：未處理嘅上報、健康狀態係轉差或者異常嘅報告，同埋到咗預算上限嘅單位。先處理呢個清單。"
    },
    "performance": {
     "title": "績效",
     "body": "喺你揀嘅時段比較各單位：執行、結果、成本、延遲同上報。經常上報或者比其他單位貴嘅，就係要睇嘅單位。"
    },
    "reports": {
     "title": "報告",
     "body": "執行同人就現況提交嘅內容。提交咗嘅報告改唔到，入面嘅文字當資料顯示，永遠唔會當指令。"
    },
    "escalations": {
     "title": "上報",
     "body": "代理程式向一個人、一個角色或者另一個代理程式提出嘅問題。未處理嘅排先。喺度答咗，問問題嘅代理程式就會收到你嘅答案。"
    }
   }
  }
 },
 "trail": {
  "entrySurfaces": {
   "Rest": "REST API",
   "Mcp": "MCP",
   "A2a": "A2A",
   "App": "應用程式",
   "Dashboard": "主控台",
   "Trigger": "觸發器",
   "Keeper": "守護者",
   "Message": "訊息",
   "Escalation": "上報",
   "Eval": "評估",
   "Shadow": "影子",
   "Internal": "內部"
  },
  "columns": {
   "entrySurface": "入嚟途徑"
  },
  "drawer": {
   "fields": {
    "entrySurface": "入嚟途徑"
   }
  },
  "edges": {
   "Shadowed": "影子複製",
   "Delivered": "送達"
  }
 },
 "learn": {
  "diagrams": {
   "brakes": {
    "boxes": {
     "killSwitch": {
      "body": "租用戶入面冇守護者會醒，訊息亦唔會叫醒代理程式。普通調用照常運作。"
     }
    }
   }
  },
  "glossary": {
   "killSwitch": {
    "def": "成個租用戶範圍嘅自主運作凍結。守護者唔會醒，訊息亦唔會叫醒代理程式，但普通調用照常運作。"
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
})(yueHant, {
 "components": {
  "turnActivity": {
   "worker": "等緊工作節點",
   "approval": "等緊批准",
   "tool": "執行緊 {{tool}}",
   "working": "做緊下一步",
   "quiet": "已經 {{time}} 冇新輸出。執行仍然係{{status}}。"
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
})(yueHant, {
 "resources": {
  "apps": {
   "steps": {
    "appearance": "外觀"
   },
   "fields": {
    "appearance": "外觀",
    "subtitle": "副標題",
    "welcomeTitle": "歡迎標題",
    "composerPlaceholder": "訊息框提示文字",
    "agentDisplayName": "訊息上顯示嘅代理名稱",
    "agentAvatarAssetId": "代理頭像",
    "paletteId": "調色盤",
    "themeDefault": "預設主題",
    "allowThemeSwitch": "容許用戶切換淺色同深色",
    "cornerStyle": "圓角樣式",
    "density": "密度",
    "showFilesPanel": "顯示檔案清單",
    "showLanguagePicker": "顯示語言選擇",
    "showPoweredBy": "顯示平台署名",
    "starterPrompts": "開場問題"
   },
   "hints": {
    "subtitle": "喺頁首同歡迎畫面名稱下面嘅一行短文字，最多 200 個字元。",
    "welcomeTitle": "第一條訊息之前嘅標題。留空就顯示顯示名稱，最多 120 個字元。",
    "composerPlaceholder": "空白訊息框入面嘅灰色文字，最多 120 個字元。",
    "agentDisplayName": "回覆顯示嘅發送者。留空就顯示顯示名稱，最多 80 個字元。",
    "agentAvatarAssetId": "每個回覆入面代理名稱旁邊嘅細圓形圖片。",
    "starterPrompts": "新對話最多顯示 4 個按鈕，撳一下就會當第一條訊息傳送。",
    "allowThemeSwitch": "關閉之後會收埋淺色深色按鈕，亦唔理之前儲存咗嘅選擇。"
   },
   "noAvatar": "冇頭像",
   "placeholders": {
    "subtitle": "例如：研究團隊為你解答"
   }
  }
 },
 "enums": {
  "appThemeDefault": {
   "System": "跟隨系統",
   "Light": "淺色",
   "Dark": "深色"
  },
  "appCornerStyle": {
   "Sharp": "方角",
   "Rounded": "圓角",
   "Pill": "膠囊形"
  },
  "appDensity": {
   "Compact": "緊湊",
   "Comfortable": "寬鬆"
  }
 },
 "components": {
  "appAppearance": {
   "sections": {
    "text": "文字",
    "images": "圖片",
    "colors": "顏色",
    "layout": "主題同版面",
    "show": "頁面顯示咩",
    "prompts": "開場問題",
    "preview": "預覽"
   },
   "palettes": {
    "garrison": "Garrison 藍綠",
    "slate": "石板",
    "ocean": "海洋",
    "forest": "森林",
    "sunset": "日落",
    "plum": "梅紫",
    "graphite": "石墨",
    "contrast": "高對比",
    "custom": "自訂",
    "none": "內置顏色"
   },
   "paletteCurrent": "調色盤：{{name}}",
   "resetColors": "用返內置顏色",
   "columns": {
    "role": "顏色",
    "light": "淺色",
    "dark": "深色"
   },
   "derived": "由淺色推算",
   "sameAsLight": "同淺色一樣",
   "builtIn": "內置深色",
   "contrastWarning": "文字對比度 {{ratio}}:1，低過 AA 最低要求 4.5:1",
   "darkLabel": "{{field}}（深色主題）",
   "image": {
    "upload": "上載圖片",
    "uploading": "上載緊...",
    "uploaded": "已經上載做資產 {{name}}。",
    "notImage": "請揀一個圖片檔：PNG、JPEG、GIF、WebP、SVG 或者 ICO。",
    "assetDescription": "App {{app}} 嘅{{role}}，由 App 編輯器上載。"
   },
   "prompts": {
    "count": "{{count}} / {{max}} 個問題",
    "chars": "{{count}}/{{max}} 個字元",
    "label": "開場問題 {{number}}",
    "placeholder": "例如：總結一下今個星期嘅更新",
    "empty": "仲未有開場問題，用戶會由空白訊息框開始。",
    "keys": "喺問題框入面撳 Alt+上 同 Alt+下 可以移動佢。",
    "add": "加問題",
    "moveUp": "將問題 {{number}} 移上",
    "moveDown": "將問題 {{number}} 移落",
    "remove": "移除問題 {{number}}"
   },
   "preview": {
    "appName": "你嘅 App",
    "welcomeDefault": "問個問題就可以開始。",
    "light": "淺色",
    "dark": "深色",
    "you": "你",
    "question": "今個星期有咩改變？",
    "answer": "呢度係今個星期改變嘅簡短摘要。",
    "placeholder": "輸入訊息",
    "poweredBy": "用 Garrison Agent Studio 建立",
    "note": "跟住你嘅改動更新嘅 App 頁面草圖。打開 App 連結就睇到真正頁面。"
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
})(yueHant, {
 "components": {
  "table": {
   "noneInDefaultView": "預設檢視入面冇嘢。檢視以外仲有其他記錄。",
   "showAll": "顯示全部",
   "errorStatus": "狀態 {{status}}。"
  }
 },
 "resources": {
  "runs": {
   "emptyAction": "調用代理"
  }
 },
 "views": {
  "organizationDetail": {
   "revisionLabel": "修訂 {{number}}"
  }
 },
 "evals": {
  "setDetail": {
   "caseLabel": "案例 {{order}}"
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
})(yueHant, {
 "trail": {
  "moreLanes": "{{count}} 條泳道：橫向捲動就睇到晒",
  "moreSteps": "下面仲有步驟：向下捲動",
  "narrowGraph": "圖形檢視要至少 768 像素闊嘅螢幕，所以呢度用清單顯示同樣嘅步驟。",
  "narrowSequence": "序列檢視要至少 768 像素闊嘅螢幕，所以呢度用清單顯示同樣嘅步驟。",
  "replyTo": "回覆畀 {{name}}",
  "replyToCaller": "回覆畀呼叫端",
  "replyFinished": "（根執行已經完成）",
  "drawer": {
   "texts": {
    "reply": "呼叫端收到嘅回覆"
   },
   "fields": {
    "caller": "呼叫端",
    "outcome": "結果",
    "exitCode": "結束代碼"
   },
   "failureTitle": "呢個步驟點解失敗",
   "noErrorMessage": "伺服器冇為呢次執行記錄錯誤訊息。打開呢次執行睇對話記錄同 stderr。",
   "replyNote": "{{name}} 喺根執行完成嗰陣收到呢個回覆。排喺後面嘅步驟繼續行，呼叫端唔使等。",
   "openReplyingRun": "打開根執行"
  }
 },
 "views": {
  "runDetail": {
   "failure": {
    "title": "呢次執行點解失敗",
    "titleOutcome": "呢次執行點解失敗：{{outcome}}",
    "errorEvent": "對話記錄入面最後一個錯誤（事件 #{{sequence}}）",
    "serverError": "伺服器記錄嘅錯誤",
    "noError": "冇記錄錯誤訊息。對話記錄同 stderr 可能有更多資料。",
    "exitCode": "Harness 以代碼 {{code}} 結束。",
    "stderrLines_one": "Stderr 有 {{count}} 行。",
    "stderrLines_other": "Stderr 有 {{count}} 行。",
    "noStderr": "冇擷取到 stderr。",
    "showError": "喺對話記錄顯示錯誤",
    "showStderr": "打開 Stderr",
    "openDeployment": "打開部署"
   },
   "templatesCount_one": "{{count}} 個範本",
   "templatesCount_other": "{{count}} 個範本",
   "telemetryToggle": "耗時、權杖同費用（{{duration}}，{{cost}}）",
   "resultRaw": "顯示原始文字",
   "resultFormatted": "顯示格式化內容"
  }
 },
 "resources": {
  "runs": {
   "columns": {
    "callerName": "呼叫端"
   },
   "hops": {
    "message": "訊息跳轉",
    "fanOut": "扇出成員",
    "child": "子執行"
   },
   "callerMessage": "一則訊息"
  }
 },
 "tours": {
  "sample": {
   "needs": {
    "trails": "經過幾個代理嘅請求"
   },
   "trailsLater": "軌跡步驟要一個經過幾個代理嘅請求。喺呢個例子入面，延遲守護者會喺套用後幾秒嘅第一次執行，傳訊息畀相依性守護者。"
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
})(yueHant, {
 "components": {
  "orgDesigner": {
   "node": {
    "moreMembers_one": "仲有 {{count}} 個",
    "moreMembers_other": "仲有 {{count}} 個"
   },
   "collapse": {
    "label": "樹狀檢視",
    "expand_one": "顯示下面 {{count}} 個單位",
    "expand_other": "顯示下面 {{count}} 個單位",
    "collapse_one": "收埋下面 {{count}} 個單位",
    "collapse_other": "收埋下面 {{count}} 個單位",
    "expandAll": "全部展開",
    "collapseAll": "收到得兩層",
    "hidden_one": "收埋咗 {{count}} 個單位",
    "hidden_other": "收埋咗 {{count}} 個單位"
   },
   "keys": {
    "collapse": "減號 (-) 收埋焦點所在嘅單位，加號 (+) 展開佢。"
   },
   "outlineUnits_one": "用文字講 {{count}} 個單位",
   "outlineUnits_other": "用文字講全部 {{count}} 個單位",
   "problems": {
    "NoRootUnit": "加返個根單位。組織要有一個冇上級嘅單位先可以發佈。",
    "titleEmpty": "檢查",
    "noUnits": "仲未有單位。用上面嘅「新增單位」加根單位，再加佢下面嘅單位。有單位之後就會開始檢查。"
   },
   "editAll": "編輯所有欄位"
  }
 },
 "board": {
  "chart": {
   "needsPerson": "要人處理",
   "noReport": "冇報告"
  },
  "attention": {
   "reports_one": "{{count}} 份轉差或者唔健康嘅報告",
   "reports_other": "{{count}} 份轉差或者唔健康嘅報告",
   "repeated_one": "問咗 {{count}} 次",
   "repeated_other": "問咗 {{count}} 次"
  }
 },
 "organizations": {
  "chart": {
   "below_one": "下面有 {{count}} 個單位",
   "below_other": "下面有 {{count}} 個單位",
   "showMore_one": "再顯示 {{count}} 個（仲有 {{total}} 個未顯示）",
   "showMore_other": "再顯示 {{count}} 個（仲有 {{total}} 個未顯示）",
   "toolsLabel": "組織圖檢視",
   "expandAll": "全部展開",
   "collapseAll": "收到得兩層"
  }
 },
 "views": {
  "organizationDetail": {
   "editOnDesign": "去「設計」分頁編輯",
   "chartReadOnlyNote": "呢度用組織圖顯示工作中嘅樹，淨係睇。要新增、修改或者移除單位，就去「設計」分頁。",
   "noUnitsBodyDesign": "喺「設計」分頁加根單位，由最高嗰個代理帶領，再加佢下面嘅單位。",
   "publishChecks": "檢查",
   "publishChecksSummary": "錯誤：{{errors}}。警告：{{warnings}}。有錯誤就發佈唔到，淨係警告就得。"
  }
 },
 "resources": {
  "keepers": {
   "sectionHints": {
    "budgets": "兩個美元預算都會執行。冇剩嘅巡檢會被拒絕，一日預算用晒，守護者會暫停到下一個 UTC 日，同時向你升級。每次巡檢最多 token 數會儲存，但暫時未執行。"
   },
   "hints": {
    "budgetPerTickUsd": "會執行。每次巡檢只可以用剩低嘅部分，冇剩就會被拒絕。留空代表冇上限。",
    "budgetPerDayUsd": "會執行。一日預算用晒，守護者會變成「已用盡預算」直到下一個 UTC 日，並發出緊急升級。留空代表冇上限。",
    "maxTokensPerTick": "輸入加輸出 token。會儲存同檢查，但暫時未執行。留空代表冇上限。"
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
})(yueHant, {
 "views": {
  "organizationDetail": {
   "addUnitFull": "用完整欄位新增單位"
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
})(yueHant, {
 "components": {
  "studio": {
   "canvas": {
    "org": {
     "orgHint": "揀一個單位就可以編輯佢嘅成員同同級連線。單位會擺喺佢匯報嘅單位下面，用線連住。"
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
})(yueHant, {
 "components": {
  "chart": {
   "sparse": "暫時得一個點有數據，所以仲未有趨勢可以顯示。"
  }
 },
 "views": {
  "serverInfo": {
   "noFeatures": "伺服器冇報告任何功能旗標。"
  },
  "agentDetail": {
   "confirmWord": "刪除"
  }
 },
 "roles": {
  "builtInDescriptions": {
   "BoardMember": "喺董事會度管理一個組織：睇組織、回覆上報、施加同解除凍結、俾指示、發佈同復原、寫變更規則、決定提案同發佈，同埋同最高層代理傾偈。喺組織上面用資源範圍指派，就可以限制喺嗰個組織。",
   "AppUser": "用代理應用程式嘅聊天介面。喺應用程式上面用資源範圍指派。",
   "Releaser": "喺環境之間提升代理同應用程式嘅修訂，同埋復原提升。",
   "AgentRegistrar": "自行登記遠端代理。",
   "NodeAgent": "工作節點憑證用嘅內部角色。只准用節點協定。",
   "SecretUser": "喺部署、MCP 伺服器、連線、成品存放區、工作區範本同代理入面用機密（對機密執行），但唔使管理佢哋。用資源範圍指派就只准用一個機密。",
   "SecretManager": "管理機密，同埋喺設定入面用。",
   "AgentInvoker": "呼叫代理同睇執行。俾整合用嘅存取金鑰用。",
   "AgentOperator": "操作執行、決定權限批核，同埋監察節點。",
   "AgentDeveloper": "建立連線、提示、代理、部署、MCP 伺服器同工作區；呼叫代理。",
   "Custom": "租戶自訂角色嘅範本標記。冇任何權限。",
   "TenantMember": "租戶入面最基本嘅存在：睇代理同自己嘅個人檔案。",
   "Viewer": "睇領域資源。",
   "Editor": "睇同寫領域資源；冇管理權。",
   "ResourceAdmin": "對一個指定資源嘅所有權限（用資源範圍指派）。",
   "Auditor": "唯讀存取安全紀錄同審計。",
   "SecurityAdmin": "管理用戶、存取金鑰、角色、權限、指派、工作階段同審計。",
   "TenantAdmin": "租戶入面所有資源嘅所有權限。"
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
})(yueHant, {
 "learn": {
  "tours": {
   "agentsOnTheirOwn": "自主運作嘅代理程式"
  }
 },
 "tours": {
  "agentsOnTheirOwn": {
   "summary": "守護者、佢幾時醒、每次巡檢做咗咩，同埋佢留低嘅訊息、記憶同上報。",
   "steps": {
    "keepers": {
     "title": "守護者",
     "body": "守護者俾代理程式一份長期任務，例如令佇列保持好短，再按排程叫醒佢去睇住。「新增守護者」用嚟揀代理程式、跑巡檢嘅部署同目標。撳一個守護者就會打開佢嘅頁面。"
    },
    "schedule": {
     "title": "幾時醒",
     "body": "揀「靜止時退避」嘅話，守護者由最短間隔開始，每次平靜嘅巡檢之後等耐啲，直到最長間隔。報告留意、上報或者失敗嘅巡檢會令佢返去最短間隔。「固定間隔」永遠等最短間隔。支出上限都喺呢度。"
    },
    "ticks": {
     "title": "巡檢",
     "body": "每次醒就係一次巡檢，每次巡檢都係一次普通嘅執行。每一行顯示佢點解醒、結果（例如平靜、已處理、留意或者已上報）、使咗幾多，同埋守護者留俾下一次巡檢嘅摘要。打開執行或者佢嘅軌跡就睇到佢實際做咗咩。"
    },
    "revisions": {
     "title": "修訂",
     "body": "修訂入面係呢份任務：目標、點樣先算健康、守護者可以自己做咩，同埋幾時要問。發布新修訂會令佢變成目前修訂，並即刻叫醒守護者。已發布嘅修訂永遠唔會改，所以呢個清單就係完整歷史，「比較」可以顯示每個修訂改咗咩。"
    },
    "messages": {
     "title": "訊息",
     "body": "代理程式喺呢度互相寫信，用「傳送訊息」你都可以寫俾某個代理程式。訊息喺接收方嘅收件匣等佢下一次執行，緊急嘅話會即刻叫醒佢。回覆會組成討論串；打開一則訊息就可以睇晒成個討論串。被迴圈防護拒絕嘅訊息都會連埋原因留喺清單入面。"
    },
    "memory": {
     "title": "記憶",
     "body": "代理程式喺執行之間儲存嘅內容，按範圍顯示：單一代理程式、應用程式、單位或者成個組織。每個條目都顯示邊個寫、嚟自邊次執行。守護者每次巡檢都會收到自己標咗 recall 嘅條目。唔應該記住嘅條目可以刪除。"
    },
    "escalations": {
     "title": "上報",
     "body": "當守護者遇到任務範圍以外嘅決定，佢會喺呢度問，然後結束巡檢。你答咗之後，個答案會帶住你嘅回覆叫醒守護者一次。側邊欄「自主運作」旁邊嘅數字係未處理嘅數量。"
    }
   }
  },
  "sample": {
   "kinds": {
    "Agent": "代理程式",
    "Deployment": "部署",
    "HarnessProfile": "連線",
    "Mandate": "守護者",
    "Organization": "組織",
    "PromptTemplate": "提示範本"
   }
  }
 },
 "wizard": {
  "appliedTitle": "範例資訊清單整咗以下內容："
 },
 "views": {
  "home": {
   "kpis": {
    "architectOnly": "得內置嘅代理架構師"
   }
  },
  "invoke": {
   "chooseAgent": "揀代理程式",
   "noRunnable": "呢個租用戶仲未有可以執行嘅代理程式：冇一個有權重大過零嘅啟用部署。開始設定就可以加一個唔使憑證都用得嘅範例代理程式。"
  },
  "approvals": {
   "reviewsWaiting_one": "有 {{count}} 個管線階段審查喺「階段審查」分頁等緊。",
   "reviewsWaiting_other": "有 {{count}} 個管線階段審查喺「階段審查」分頁等緊。",
   "openReviews": "打開階段審查"
  },
  "keeperDetail": {
   "minInterval": "最短間隔",
   "maxInterval": "最長間隔"
  }
 },
 "runtime": {
  "target": "端點或者執行檔"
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
})(yueHant, {
 "components": {
  "autoRefresh": {
   "short": "{{count}} 秒"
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
})(yueHant, {
 "resources": {
  "runs": {
   "searchPlaceholder": "代理或呼叫端",
   "filters": {
    "hasHops": "跳轉",
    "hasHopsTrue": "較長嘅請求",
    "hasHopsFalse": "單一執行"
   }
  }
 },
 "organizations": {
  "errors": {
   "NoRootUnit": "加返個根單位。組織要有一個冇上級嘅單位先可以發佈。"
  }
 },
 "tours": {
  "followARequest": {
   "steps": {
    "views": {
     "phone": {
      "title": "手機上面係清單",
      "body": "「序列」同「圖」要至少 768 像素闊嘅螢幕，所以手機會顯示清單檢視：請求嘅每一步都係一行，可以篩選。喺闊啲嘅螢幕打開個執行，就可以睇代理泳道或者圖。"
     }
    }
   }
  },
  "buildATeam": {
   "steps": {
    "canvas": {
     "phone": {
      "title": "單位變咗卡片",
      "body": "喺手機上面，設計唔會畫畫布，而係將單位列成卡片。每張卡顯示負責人、成員同對等線，下面係向佢匯報嘅單位。"
     }
    },
    "palette": {
     "phone": {
      "title": "人員",
      "body": "新增單位會連負責人一齊開一個單位。想改邊個帶領一個單位或者邊個喺入面，就喺佢張卡揀編輯。將代理拖去單位要用闊啲嘅畫布。"
     }
    },
    "keepers": {
     "phone": {
      "title": "守護者",
      "body": "負責人或者成員旁邊個標籤，就係按時間表喚醒嗰個代理嘅守護者。喺張卡揀編輯，可以揀嗰個代理另一個守護者；幾時醒就喺守護者自己嘅頁面改。"
     }
    },
    "budget": {
     "phone": {
      "title": "預算",
      "body": "卡片上面條棒係單位嘅支出同佢每日或者每月上限嘅比較，上限包晒個單位同佢下面每個單位行嘅嘢。喺張卡揀編輯就可以設定或者改上限。"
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
})(yueHant, {
 "links": {
  "units": "組織單位",
  "unit": "組織單位",
  "unitInOrganization": "{{organization}} 嘅 {{unit}}",
  "messageFrom": "{{sender}} 傳嚟嘅訊息",
  "shadowOf": "影子副本來源",
  "comparedRuns": "比較過嘅執行",
  "showShadowRuns": "睇影子執行"
 },
 "runtime": {
  "emptyBody": "連線話畀 Garrison 知代理程式用邊個 harness 或者模型端點執行，連埋模型、設定同密鑰。先新增一個，再喺架構師或者部署度揀佢。"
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
})(yueHant, {
 "wizard": {
  "steps": {
   "secret": "機密"
  },
  "welcomeIntro": "只要幾個步驟，你就會：",
  "welcomeOwn": "你而家啲代理程式會保持原樣。只要幾個步驟，你就會：",
  "welcomeSamples_one": "除咗代理程式架構師，呢個租用戶仲有 {{count}} 個安裝時一齊建立嘅範例代理程式，未有你自己整嘅。只要幾個步驟，你就會：",
  "welcomeSamples_other": "除咗代理程式架構師，呢個租用戶仲有 {{count}} 個安裝時一齊建立嘅範例代理程式，未有你自己整嘅。只要幾個步驟，你就會：",
  "secretBody": "加入你嘅真正代理程式登入模型供應商用嘅 API 金鑰。佢會以機密形式儲存喺 設定 > 機密。（存取 下面嘅 存取金鑰 係另一樣嘢：指令碼用佢登入 Garrison。）你可以先略過，遲啲先加機密。"
 },
 "tours": {
  "resume": {
   "title": "繼續「{{tour}}」導覽？",
   "body": "你上次停喺第 {{step}} 步，總共 {{total}} 步。",
   "continue": "繼續",
   "restart": "由頭開始",
   "dismiss": "遲啲先"
  },
  "runAnAgent": {
   "steps": {
    "trail": {
     "body": "軌跡會跟住個請求行過每個代理程式，一直到回覆。呢次執行嘅軌跡已經喺下面打開咗。跟住一個請求導覽會講佢嘅各種檢視。"
    }
   }
  }
 },
 "learn": {
  "glossary": {
   "credential": {
    "term": "存取金鑰",
    "def": "指令碼、SDK 或者服務登入 Garrison 用嘅存取金鑰同私密金鑰組合。佢屬於某個使用者，權限永遠唔會多過嗰個使用者。喺 存取 > 存取金鑰 度。"
   },
   "secret": {
    "term": "機密",
    "def": "Harness 或者整合登入用嘅值，例如 Anthropic 或者 OpenAI API 金鑰，加密儲存。部署同連線按名稱綁定佢。喺 設定 > 機密 度。"
   }
  }
 },
 "views": {
  "keeperDetail": {
   "back": "返去守護者清單"
  },
  "organizationDetail": {
   "back": "返去組織清單"
  }
 },
 "components": {
  "chart": {
   "narrow": "呢個範圍入面所有數據都喺 {{from}} 到 {{to}} 之間，所以圖表畫細咗。揀短啲嘅範圍就睇到佢嘅走勢。"
  }
 },
 "tips": {
  "tours": {
   "resumeContinue": "喺你上次停低嘅第 {{step}} 步重新打開導覽。",
   "resumeRestart": "由第一步重新開始導覽。",
   "resumeDismiss": "唔記住呢個導覽停咗喺邊。你可以喺 學習 或者 導覽 度再開始。"
  },
  "views": {
   "keeperDetail": {
    "back": "返去守護者清單。"
   },
   "organizationDetail": {
    "back": "返去組織清單。"
   }
  },
  "chart": {
   "narrow": "數據只係覆蓋範圍好細一部分，全高圖表淨係會喺邊度見到一條幼線。短啲嘅範圍可以將數據攤開。"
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
})(yueHant, {
 "trail": {
  "graphHint": "拖曳就可以喺圖入面移動。想縮放，可以用按鈕、雙指開合，或者撳住 Ctrl 或 Command 再捲動。",
  "laterFailed_one": "之後有 {{count}} 個步驟失敗",
  "laterFailed_other": "之後有 {{count}} 個步驟失敗",
  "summary": {
   "afterReply": "回覆成功之後"
  }
 },
 "views": {
  "runDetail": {
   "runTime": "執行時間",
   "runTimeValue": "執行 {{running}}，總共 {{total}}",
   "telemetryToggleTotal": "耗時、權杖同費用（總共 {{total}}，{{cost}}）"
  }
 },
 "resources": {
  "runs": {
   "filters": {
    "harnessGeneric": "通用（模擬 harness 同自訂連線）"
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
})(yueHant, {
 "components": {
  "orgDesigner": {
   "readOnlyBanner": "你可以睇呢個設計，但唔可以改。{{reason}}",
   "narrowKept": "{{units}} 未儲存嘅預算已經保留。拉闊個視窗就可以喺畫布上面完成。",
   "palette": {
    "readOnlyHint": "租戶嘅代理程式，同埋每個代理程式已經所在嘅單位。"
   },
   "keepers": {
    "hint": "守護者係代理程式按喚醒時間表一直做落去嘅常設工作。每個職位一次只掛一個守護者。一個代理程式可以有多個，由你揀呢度掛邊個。",
    "wakingNow": "喚醒緊",
    "createAnother": "再加一個守護者",
    "createAnotherTitle": "{{name}} 嘅另一個守護者",
    "others": "{{name}} 可以掛接嘅守護者：",
    "othersAttached": "{{name}} 嘅其他守護者，冇掛喺呢度：",
    "noDeployment": "{{name}} 仲未有部署，守護者嘅週期冇地方行。請用新增部署開一個。你喺呢度打嘅嘢會保留。",
    "newDeployment": "新增部署",
    "noDeploymentElsewhere": "請喺部署頁面幫呢個代理程式開一個部署，然後再打開呢份表單。你打嘅嘢會保留。",
    "deploymentTitle": "{{name}} 嘅新部署",
    "restored": "呢份表單保留咗你上次打嘅嘢。",
    "startOver": "重新嚟過"
   },
   "removeKeepers": {
    "warning_one": "呢個單位入面嘅人掛住 {{count}} 個啟用中嘅守護者。移除單位之後，佢會繼續喚醒，唔受呢個組織嘅預算、凍結同指揮鏈約束。",
    "warning_other": "呢個單位入面嘅人掛住 {{count}} 個啟用中嘅守護者。移除單位之後，佢哋會繼續喚醒，唔受呢個組織嘅預算、凍結同指揮鏈約束。",
    "inactive_one": "呢個單位入面嘅人掛住 {{count}} 個守護者。佢未啟用，所以唔會喚醒。",
    "inactive_other": "呢個單位入面嘅人掛住 {{count}} 個守護者。全部都未啟用，所以都唔會喚醒。",
    "pause_one": "同時暫停啟用中嘅守護者",
    "pause_other": "同時暫停 {{count}} 個啟用中嘅守護者",
    "cannotPause": "呢度暫停唔到。請喺守護者嘅頁面暫停佢。",
    "paused_one": "已經暫停 {{unit}} 嘅守護者 {{names}}。",
    "paused_other": "已經暫停 {{unit}} 嘅 {{count}} 個守護者：{{names}}。",
    "pauseFailed": "暫停唔到 {{name}}：{{reason}}"
   }
  },
  "studio": {
   "canvas": {
    "org": {
     "orgHintReadOnly": "揀一個單位就可以睇佢嘅負責人、成員同同級連線。單位會擺喺佢匯報嘅單位下面，用線連住。",
     "removeMessageTree": "要由組織 {{organization}} 嘅工作樹移除單位 {{name}} 嗎？提到佢嘅同級連線都會一齊移除。發佈之前，線上唔會有任何改動。下面仲有單位嘅單位移除唔到。"
    }
   }
  }
 },
 "views": {
  "organizationDetail": {
   "keepersLeftOutside_one": "呢次發佈之後，{{count}} 個啟用中嘅守護者會冇咗喺組織入面嘅位置。佢會繼續喚醒，唔受組織嘅預算、凍結同指揮鏈約束。請喺佢嘅頁面暫停佢，或者再將佢掛返去一個職位。",
   "keepersLeftOutside_other": "呢次發佈之後，{{count}} 個啟用中嘅守護者會冇咗喺組織入面嘅位置。佢哋會繼續喚醒，唔受組織嘅預算、凍結同指揮鏈約束。請喺各自嘅頁面暫停佢哋，或者再將佢哋掛返去職位。",
   "keeperWasIn": "之前喺 {{unit}}"
  }
 },
 "tours": {
  "buildATeam": {
   "steps": {
    "canvas": {
     "body": "每個方框係一個單位，顯示負責人同成員。實線由一個單位向下連去每個向佢匯報嘅單位。虛線係同級連線，等兩個單位可以直接互傳訊息。"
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
})(yueHant, {
 "components": {
  "filters": {
   "searchQuestion": "搜尋問題",
   "searchSubject": "搜尋主旨",
   "searchTitle": "搜尋標題"
  },
  "organizationPicker": {
   "hint": "揀一個組織嚟打開。"
  }
 },
 "board": {
  "attention": {
   "failedRuns_one": "{{count}} 個單位有失敗咗嘅執行",
   "failedRuns_other": "{{count}} 個單位有失敗咗嘅執行",
   "failedRunsCount_one": "過去一個鐘有 {{count}} 次執行失敗或者逾時。",
   "failedRunsCount_other": "過去一個鐘有 {{count}} 次執行失敗或者逾時。",
   "lastFailedRun": "打開最新嗰次"
  },
  "chart": {
   "columns": {
    "failedRuns": "失敗咗嘅執行 (1 個鐘)"
   }
  }
 },
 "freezes": {
  "actions": {
   "freezeUnit": "凍結單位"
  }
 },
 "evals": {
  "canaryDetail": {
   "progress": {
    "title": "第 {{step}} 步嘅進度",
    "met": "已達到",
    "notYet": "未達到",
    "underLimit": "低過上限",
    "overLimit": "超過上限",
    "fields": {
     "runs": "完成咗嘅執行",
     "minutes": "呢一步用咗嘅時間",
     "errorRate": "錯誤率",
     "gate": "評估關卡",
     "evaluatedUtc": "檢查時間"
    },
    "runs": "完成咗 {{finished}} / {{minimum}} 次執行",
    "minutes": "{{elapsed}} / {{minimum}} 分鐘",
    "errorRate": "{{rate}}：{{finished}} 次執行之中有 {{failed}} 次失敗或者逾時 (上限 {{limit}})",
    "noRunsYet": "呢一步入面候選版本仲未完成任何執行 (上限 {{limit}})。",
    "gateNotStarted": "執行次數同時間達到之後，Garrison 會開始幫候選版本做一次評估執行。",
    "evalRun": "評估執行：{{status}}",
    "evalScore": "分數 {{score}}，要 {{minimum}}",
    "waiting": {
     "Runs": "等緊呢一步入面候選版本完成多啲執行。",
     "Minutes": "等緊呢一步嘅最短時間過去。",
     "EvalRun": "等緊評估關卡：候選版本嘅一次評估執行要通過。",
     "NextSweep": "冇嘢阻住呢一步。下一次維護程序會推進呢一步、提升候選版本，或者還原今次發布。"
    }
   }
  }
 },
 "memory": {
  "off": {
   "title": "呢部伺服器嘅代理程式記憶已經熄咗。",
   "body": "代理程式乜都儲存唔到、亦都記唔返，所以話自己記低咗嘢嘅守護者巡檢其實冇記低。",
   "howTo": "要開返佢，請用以下設定重新啟動伺服器：",
   "compose": "喺 Docker Compose，加入",
   "emptyTitle": "代理程式記憶熄咗",
   "emptyBody": "呢部伺服器熄咗記憶期間乜都儲存唔到。開返記憶再重新啟動伺服器之後，代理程式寫入嘅項目會按範圍喺呢度顯示。"
  }
 },
 "runCaller": {
  "keeper": "守護者 {{name}}",
  "eval": "評估執行",
  "evalNamed": "評估執行 {{name}}",
  "setVersion": "{{name}} v{{version}}",
  "shadow": "影子試驗",
  "trigger": "觸發器 {{name}}",
  "escalation": "上報嘅回覆"
 },
 "views": {
  "keeperDetail": {
   "unreported": "上一次巡檢嘅執行完咗但冇回報結果，所以 Garrison 記低做未回報。守護者會呼叫以下工具嚟回報：",
   "unreportedFix": "守護者嘅目標有要求嘅話，模型就會咁做。模擬 harness 只會喺佢嘅腳本呼叫呢個工具嗰陣先回報，所以喺佢上面行嘅示範守護者每次巡檢之後都顯示未回報。"
  }
 },
 "resources": {
  "changeRules": {
   "fields": {
    "gateEvalSet": "評估關卡",
    "gateThreshold": "關卡分數"
   },
   "hints": {
    "gateEvalSet": "可以唔填。草稿通過呢個評估集之前，會暫緩 {{classes}} 類變更；規則入面其他類別即刻生效。只有經人批准嘅評估集先可以做關卡。",
    "gateThreshold": "草稿嘅評估執行要達到嘅 0 至 1 分數。留空即係 1，即係所有案例。"
   },
   "columns": {
    "gate": "評估關卡"
   },
   "noGate": "冇",
   "noGateOption": "冇評估關卡",
   "gateNotApproved": "{{name}} (未批准)"
  }
 },
 "changeRules": {
  "gate": {
   "text": "{{set}}，分數 {{score}}%"
  },
  "errors": {
   "GateClassRequired": "評估關卡只會暫緩加入成員同更改模型。請加入其中一個類別，或者揀冇評估關卡。",
   "GateSetRequired": "關卡分數需要一個評估集。請揀一個，或者清咗個分數。",
   "EvalSetNotFound": "呢個租戶入面冇呢個名嘅評估集。",
   "EvalSetNotApproved": "呢個評估集冇經人批准嘅版本。請先喺評估度批准佢。"
  },
  "form": {
   "errors": {
    "gateThreshold": "請輸入 0 至 1 嘅分數。"
   }
  }
 },
 "explainers": {
  "freezes": {
   "p2": "可以喺代理程式、部署、守護者或者應用程式嘅頁面凍結，可以喺看板或者軌跡步驟顯示嘅單位度凍結，亦可以喺呢度用「揀對象再凍結」，佢都可以凍結一個單位或者成個組織。解除凍結之後，執行會再被接受；被凍結嘅守護者會重新啟用，下一次醒會分散喺一段短時間入面。"
  },
  "keepers": {
   "p1": "守護者係擔起長期職責嘅代理程式。佢會按排程醒，睇下事情進展，喺自己可以處理嘅範圍內採取行動，每次完咗就用 garrison_keeper_complete_tick 回報一個簡短嘅結果；冇呢次呼叫就完咗嘅巡檢會顯示做未回報。每次醒叫做一次巡檢，每次巡檢就係守護者所屬部署嘅一次執行。"
  }
 },
 "tips": {
  "components": {
   "filters": {
    "searchQuestion": "搵問題入面有呢段文字嘅上報，唔分大細楷。",
    "searchSubject": "搵主旨入面有呢段文字嘅訊息，唔分大細楷。",
    "searchTitle": "搵標題入面有呢段文字嘅記錄，唔分大細楷。"
   }
  },
  "board": {
   "attention": {
    "title": "等緊委員會處理嘅嘢：未結嘅上報、過去 7 日入面降級或者唔健康嘅報告、過去一個鐘有執行失敗或者逾時嘅單位，同埋到咗預算上限嘅單位。",
    "openFailedRun": "打開呢個單位最新一次失敗或者逾時嘅執行。",
    "freezeUnit": "凍結呢個單位同佢下面所有單位，有人解除凍結之前嗰度唔會開始新嘅執行。會先問你確認。"
   },
   "chart": {
    "needsPerson": "呢個單位有未結嘅上報、過去一個鐘失敗或者逾時嘅執行，或者預算上限等緊人處理。健康狀況只係嚟自單位嘅報告，所以等緊嗰陣佢可能顯示唔知或者健康。",
    "columns": {
     "failedRuns": "單位負責人同成員喺過去一個鐘失敗或者逾時嘅執行。評估、影子同試用區執行唔計。揀個數字就可以打開最新嗰次。"
    }
   }
  },
  "freezes": {
   "actions": {
    "freezeUnit": "凍結呢個單位同佢嘅子樹：有人解除凍結之前，佢負責人同成員嘅新執行都會被拒絕。會先問你確認。"
   }
  },
  "evals": {
   "canaryDetail": {
    "progress": {
     "title": "而家呢一步去到邊。頁面每次重新整理 Garrison 都會重新計；維護程序就照住嚟做。",
     "runs": "呢一步開始之後候選版本完成咗嘅執行，同呢一步嘅最少數比較。影子、評估、取消咗同被拒絕嘅執行唔計。",
     "minutes": "呢一步開始之後嘅分鐘數，同呢一步嘅最少數比較。",
     "errorRate": "完成咗嘅執行之中失敗或者逾時嘅比例。呢一步夠咗最少執行次數之後，錯誤率超過上限就會還原今次發布。",
     "gate": "決定呢一步關卡嘅評估執行同佢嘅分數。分數達到發布嘅最低要求，呢一步先會推進。",
     "evaluatedUtc": "計呢個進度嘅時間。",
     "openEvalRun": "打開決定呢一步關卡嘅評估執行。"
    }
   }
  },
  "runCaller": {
   "keeper": "呢個守護者嘅一次巡檢開始咗呢次執行 ({{caller}})。揀佢就可以打開守護者。",
   "eval": "呢次評估執行嘅一個案例開始咗呢次執行 ({{caller}})。揀佢就可以打開評估執行。",
   "shadow": "影子試驗嘅評判開始咗呢次執行 ({{caller}})。揀佢就可以打開試驗。",
   "trigger": "呢個觸發器觸發咗，開始咗呢次執行 ({{caller}})。揀佢就可以搵到觸發器。",
   "escalation": "對一個上報嘅回覆叫醒咗代理程式 ({{caller}})。揀佢就可以打開上報。"
  },
  "resources": {
   "changeRules": {
    "gateEvalSet": "呢條規則涵蓋請人 (加入成員) 或者更改模型之前，主管嘅草稿要通過嘅評估集。請先喺評估度批准呢個評估集。",
    "gateThreshold": "草稿嘅評估執行喺關卡評估集上要達到嘅最低分數，範圍 0 至 1。預設 1。",
    "gate": "呢條規則涵蓋草稿嘅加入成員同更改模型之前，草稿要通過嘅評估集同分數。"
   }
  },
  "enums": {
   "tickOutcome": {
    "Unreported": "巡檢嘅執行完咗但冇呼叫 garrison_keeper_complete_tick，所以冇回報結果。目標有要求嘅話模型會回報；模擬 harness 只會喺佢嘅腳本呼叫呢個工具嗰陣先回報。"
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
})(yueHant, {
 "runtime": {
  "builtInOption": "{{name}}（內置）",
  "builtInSummary": "內置連線。佢用工作節點自己嘅登入，執行工作節點上面裝咗嘅 harness，所以呢度唔使設定任何嘢。builtin/fake 唔使模型都識回答。想俾佢模型或者密碼，就喺「連線」度複製佢。"
 },
 "roles": {
  "permissionsPanel": {
   "title": "呢個角色嘅權限",
   "hint": "角色只會授予呢度列出嘅權限。你加或者移除嘅權限，會即刻套用到所有持有呢個角色嘅人。",
   "builtInHint": "內置角色嘅權限改唔到。想改就複製呢個角色。",
   "empty": "呢個角色仲未授予任何權限。喺下面加一個權限啦。",
   "choose": "要加嘅權限",
   "choosePlaceholder": "揀一個權限",
   "noneLeft": "所有權限都已經喺呢個角色入面",
   "option": "{{name}}：對 {{resources}} {{type}} {{operations}}",
   "add": "加權限",
   "added": "已經將 {{name}} 加入角色。",
   "removed": "已經將 {{name}} 由角色移除。",
   "remove": "將 {{name}} 由角色移除",
   "action": "權限",
   "dialogTitle": "{{name}} 嘅權限"
  }
 },
 "views": {
  "home": {
   "kpis": {
    "last24hTimedOut": "過去 24 小時，其中 {{count}} 個逾時"
   },
   "controlNodesDenied": "你冇權列出控制平面副本：要有節點嘅讀取權限。上面張卡顯示 {{total}} 個入面有 {{ready}} 個就緒。",
   "controlNodesMissing": "呢部伺服器唔會列出控制平面副本。佢比呢個主控台舊。",
   "workerNodesDenied": "你冇權列出工作節點：要有節點嘅讀取權限。上面張卡顯示 {{total}} 個入面有 {{ready}} 個就緒。",
   "workerNodesUnavailable": "而家讀唔到工作節點清單。上面張卡顯示 {{total}} 個入面有 {{ready}} 個就緒。",
   "defaultPassword": {
    "title": "請改預設密碼",
    "body": "你用咗文件公開嘅密碼登入，睇過文件嘅人都可以扮你登入。請喺「存取」嘅「用戶」度設定新密碼。",
    "bodyAsk": "你用咗文件公開嘅密碼登入，睇過文件嘅人都可以扮你登入。請叫管理員幫你設定新密碼。",
    "dismiss": "遲啲先",
    "change": "改密碼"
   }
  },
  "settings": {
   "sources": {
    "ReadOnlyFile": "唯讀檔案"
   },
   "lockedBy": {
    "ReadOnlyFile": "嚟自唯讀設定檔。睇吓上面嘅說明。"
   },
   "fileBanner": {
    "kubernetes": "檔案設定嚟自掛載喺 {{file}} 嘅 Kubernetes ConfigMap。想改其中一項，就喺清單入面改個 ConfigMap，再重新啟動伺服器。",
    "hint": "檔案設定嚟自 {{file}}，呢部伺服器寫唔到佢。想改其中一項，就改 {{hint}}，再重新啟動伺服器。",
    "file": "檔案設定嚟自 {{file}}，呢部伺服器寫唔到佢。想改其中一項，就改嗰個檔案，再重新啟動伺服器。"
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
})(yueHant, {
 "messages": {
  "wait": {
   "badge": "等緊：{{reason}}",
   "labels": {
    "KillSwitch": "緊急停止掣",
    "WakeLimit": "喚醒上限",
    "KeeperInactive": "冇啟用緊嘅守護者",
    "RecipientMissing": "搵唔到收件人",
    "CallerNotPermitted": "寄件人冇權限",
    "Frozen": "已凍結",
    "BudgetExhausted": "預算用晒",
    "NoActiveDeployment": "冇啟用緊嘅部署",
    "AgentInactive": "代理程式未啟用",
    "RunRefused": "執行被拒",
    "WakeFailed": "喚醒失敗"
   },
   "reasons": {
    "KillSwitch": "冇喚醒收件人，因為租戶嘅自主緊急停止掣開咗。熄咗之前，緊急郵件會同普通郵件一樣等。",
    "WakeLimit": "冇喚醒收件人，因為佢喺過去一個鐘已經有 Messaging.UrgentWakesPerHour 次緊急喚醒。訊息會等下一次週期或者 garrison_read_inbox。",
    "KeeperInactive": "冇喚醒收件人，因為佢嘅守護者冇一個係啟用緊。恢復一個守護者，唔係訊息就會等 garrison_read_inbox。",
    "RecipientMissing": "冇喚醒收件人，因為搵唔到收件代理程式。",
    "CallerNotPermitted": "冇喚醒收件人，因為發送訊息嘅人冇權喺呢個租戶執行嗰個代理程式。",
    "Frozen": "冇喚醒收件人，因為佢嘅部署或者應用程式被凍結咗。訊息會等到解除凍結。",
    "BudgetExhausted": "冇喚醒收件人，因為有個組織單位嘅預算限制咗嗰個代理程式。",
    "NoActiveDeployment": "冇喚醒收件人，因為嗰個代理程式冇權重大過零嘅啟用中部署。請建立或者啟用一個。",
    "AgentInactive": "冇喚醒收件人，因為收件代理程式未啟用。",
    "RunRefused": "冇喚醒收件人，因為伺服器拒絕咗本來會帶住佢嘅執行。下面嘅詳情講咗原因。",
    "WakeFailed": "冇喚醒收件人，因為喚醒出錯失敗咗。下面嘅詳情講咗出咗咩事。"
   },
   "unknown": "冇喚醒收件人（{{reason}}）。",
   "recorded": "記錄於 {{when}}。",
   "normal": "普通郵件會喺收件匣等，直到收件人嘅守護者下一次週期，或者佢下一次呼叫 garrison_read_inbox。",
   "urgentNoReason": "緊急郵件會即刻喚醒收件人。冇記錄到等嘅原因，所以應該就快送到。"
  }
 },
 "trail": {
  "drawer": {
   "redactedNeeds": "要睇到佢，你需要對 {{resource}} 嘅 {{operation}} 權限。管理員可以用角色俾你。"
  }
 },
 "wizard": {
  "keeper": {
   "quietSummary": "假 harness 上範例守護者嘅週期：冇嘢要檢查，所以冇嘢要做。"
  }
 },
 "views": {
  "keeperDetail": {
   "unreportedFix": "守護者嘅目標要求嘅時候，模型會咁做。假 harness 只會喺佢嘅指令碼呼叫嗰個工具時先會咁做：設定精靈嘅範例守護者行喺一個由 mcpInvoke 參數發出呢個呼叫嘅部署上，所以佢嘅週期會回報「平靜」。"
  }
 },
 "resources": {
  "messages": {
   "columns": {
    "reason": "拒絕或等緊"
   }
  }
 },
 "common": {
  "generic": {
   "choose": "請揀選"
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
})(yueHant, {
 "components": {
  "orgDesigner": {
   "templates": {
    "productDevelopment": {
     "name": "產品開發",
     "body": "一個產品負責人，下面有研究、工程、品質同文件守護者，工程同品質、文件之間有同級線路。"
    },
    "customerSupport": {
     "name": "客戶支援",
     "body": "一個支援負責人，下面有分流、二線同知識庫守護者，仲有一個整理共享筆記嘅記憶整理員。"
    },
    "securityOperations": {
     "name": "安全運作",
     "body": "一個安全負責人，下面有漏洞、存取審查同事件守護者。任何圍堵動作都係由人決定。"
    },
    "releaseEngineering": {
     "name": "發佈工程",
     "body": "一個發佈經理，下面有 CI 健康、發佈準備同部署監察守護者。"
    },
    "dataQuality": {
     "name": "數據質素",
     "body": "一個數據平台負責人，下面有睇住管道新鮮度、結構漂移同數據質素嘅守護者。"
    },
    "contentMarketing": {
     "name": "內容營銷",
     "body": "一個營銷負責人，下面有編輯、SEO 同社群守護者。佢哋淨係起草，任何發佈都要人批准。"
    },
    "financeOperations": {
     "name": "財務運作",
     "body": "一個財務負責人，下面有雲端開支、應付賬款同預算差異守護者。佢哋從來唔會郁錢。"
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
})(yueHant, {
 "organizations": {
  "credentialGrants": {
   "title": "憑證授予",
   "hint": "呢個組織嘅 CEO 可以交俾佢請返嚟嘅工作者嘅密鑰，例如模型登入或者程式碼庫權杖。由 CEO 決定邊個工作者攞邊項憑證，但佢永遠睇唔到啲值。只係授予工作需要嘅嘢：CEO 讀到嘅文字（例如問題單或者網頁）可能會引誘佢將憑證交俾錯嘅工作者。",
   "allLabel": "呢個租戶入面所有密鑰",
   "allHint": "CEO 可以交出任何密鑰，包括之後先加嘅。只係用喺你肯託付成個租戶嘅組織。",
   "namesLabel": "CEO 可以交出嘅密鑰",
   "namesHint": "只限呢啲密鑰。要授予一個密鑰，你自己要有權用佢。",
   "noSecrets": "呢個租戶仲未有密鑰。請先喺「密鑰」頁面加，然後喺度授予。",
   "summaryLabel": "CEO 可以交出",
   "all": "所有密鑰",
   "none": "冇",
   "notFound": "已儲存。以下授予咗嘅密鑰仲未存在：{{names}}。有人建立之後，CEO 就可以交出佢哋。",
   "errors": {
    "SecretUseDenied": "你只可以授予自己有權用嘅密鑰（密鑰嘅執行權限）。請搵有密鑰管理員角色嘅人幫你授予。"
   }
  }
 },
 "components": {
  "orgDesigner": {
   "templates": {
    "softwareSteward": {
     "name": "軟件維護",
     "body": "接手現有程式碼庫、自己組隊，持續部署、測試同修正，直到符合你嘅驗收標準嘅 CEO。"
    },
    "softwareBuilder": {
     "name": "軟件新建",
     "body": "根據你嘅要求喺空嘅程式碼庫度起新產品、請返需要嘅團隊，然後行同一個測試同修正循環嘅 CEO。"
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
})(yueHant, {
 "enums": {
  "changeClass": {
   "Restructure": "重組",
   "CredentialBinding": "憑證綁定"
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
})(yueHant, {
 "nav": {
  "hubs": {
   "build": {
    "label": "建立",
    "tip": "由範本開始一個代理程式、一隊代理程式或者一個組織"
   }
  },
  "items": {
   "buildNew": {
    "label": "新增",
    "tip": "代理程式、代理程式團隊同組織嘅範本，建立任何嘢之前都會先用圖顯示。"
   },
   "studio": {
    "label": "草稿",
    "tip": "工作室草稿：你同代理程式架構師整緊嘅嘢，有圖、差異、試驗場同套用。"
   }
  }
 },
 "build": {
  "gallery": {
   "subtitle": "揀一個範本開始草稿。你會先睇到佢嘅圖，草稿未獲批同套用之前乜都唔會變。",
   "contains": "包含咩",
   "filterLabel": "顯示呢類範本",
   "tags": {
    "wizard": "有引導",
    "blank": "空白草稿",
    "blankOrganization": "自己改名"
   }
  },
  "categories": {
   "all": "全部",
   "agent": {
    "name": "代理程式",
    "body": "一個代理程式，可以同代理程式架構師一齊設計，或者由零開始。"
   },
   "team": {
    "name": "代理程式團隊",
    "body": "喺一個應用程式背後互相呼叫嘅代理程式，即刻可以喺試驗場試。"
   },
   "organization": {
    "name": "組織",
    "body": "有負責人、成員同守護者嘅單位，佢哋會自己開工。"
   }
  },
  "templates": {
   "architect": {
    "name": "同架構師講",
    "body": "講低個代理程式要做咩。代理程式精靈會設定模型存取，同架構師一齊設計，再帶你行完檢查、批核同第一次對話。"
   },
   "blankAgent": {
    "name": "空白代理程式",
    "body": "一份空白草稿。你可以自己加項目，或者喺草稿嘅傾偈度叫架構師幫手。"
   },
   "researchOverview": {
    "name": "研究概覽",
    "body": "協調者將工作分畀兩個研究員，撰稿者寫報告，文件轉換器將佢轉做 PDF。"
   },
   "supportTriage": {
    "name": "支援分流",
    "body": "一個支援櫃位：問分類器要佇列，問知識搜尋要文章，再用兩樣嘢一齊回覆。"
   },
   "docConverter": {
    "name": "文件轉換器",
    "body": "一個將 Markdown 轉做 Word 或 PDF、將 Word 轉做 PDF 嘅代理程式，樣式跟參考文件。"
   },
   "multiAgent": {
    "name": "規劃者、寫程式者同回聲",
    "body": "三個 harness 上面嘅三個代理程式：Claude Code 上面嘅規劃者可以將工作交畀 Codex 上面嘅寫程式者同模擬 harness 上面嘅回聲。"
   },
   "fanOut": {
    "name": "分派同收集",
    "body": "協調者一次呼叫就開三個成員，再收集佢哋嘅答案。佢喺模擬 harness 上面行，唔使憑證。"
   },
   "blankOrganization": {
    "name": "空白組織",
    "body": "一個用你揀嘅名嘅空白組織。套用之後喺佢嘅設計分頁加單位、負責人同成員。"
   }
  },
  "kinds": {
   "Organization": "組織",
   "AgenticApp": "應用程式",
   "Pipeline": "管線",
   "Agent": "代理程式",
   "Mandate": "守護者",
   "Deployment": "部署",
   "Trigger": "觸發器",
   "PromptTemplate": "提示範本",
   "HarnessProfile": "Harness 設定檔",
   "McpServer": "MCP 伺服器",
   "WorkspaceTemplate": "工作區",
   "AgentAsset": "代理程式資產",
   "NotificationEndpoint": "通知目的地"
  },
  "preview": {
   "secrets": "佢嘅部署會用範本冇包含嘅機密登入：{{secrets}}。套用草稿之前要先建立佢哋。",
   "secretsLink": "打開機密",
   "tools": "佢嘅執行需要有以下工具嘅工作節點：{{tools}}。未有工作節點回報呢啲工具之前，執行會一直等。",
   "keepers": "呢個範本有守護者。草稿一套用佢哋嘅週期就會開始，每個週期都係一次執行。",
   "loading": "畫緊個圖...",
   "organizationName": "組織名稱",
   "organizationNameHint": "細楷字母、數字同連字號。",
   "organizationNameAs": "會儲存做 {{name}}。",
   "organizationDescription": "說明",
   "draftTitle": "草稿標題",
   "creating": "建立緊草稿...",
   "explain": {
    "wizard": "精靈分六步帶你行：目標、模型存取、同架構師設計、檢查、批核同第一次對話。佢做嘅嘢會擺喺一份工作室草稿，你幾時都可以打開。",
    "blank": "你會得到一份空白嘅工作室草稿。最先打開嘅係佢同代理程式架構師嘅傾偈，項目、畫布同試驗場喺其他分頁。",
    "blankOrganization": "你會得到一份工作室草稿，入面得一個未有單位嘅組織。套用佢，然後喺組織嘅設計分頁砌組織圖。"
   },
   "after": {
    "wizard": "打開代理程式精靈。",
    "blank": "建立草稿再打開。草稿未獲批之前乜都唔會上線。",
    "manifest": "建立一份有齊上面所有嘢嘅工作室草稿，喺圖分頁打開。草稿未獲批之前乜都唔會上線。"
   },
   "use": {
    "wizard": "開始代理程式精靈",
    "blank": "建立草稿",
    "manifest": "用呢個範本"
   }
  },
  "entry": {
   "agent": "建立代理程式",
   "team": "建立團隊",
   "organization": "建立組織"
  },
  "drafts": {
   "fromTemplate": "由範本開始"
  },
  "diagram": {
   "kinds": {
    "Organization": "組織",
    "OrgUnit": "單位",
    "AgenticApp": "應用程式",
    "Agent": "代理程式",
    "Pipeline": "管線",
    "Keeper": "守護者",
    "Stage": "階段",
    "Group": "代理程式一覽"
   },
   "entry": "入口",
   "lead": "負責人",
   "live": "上咗線",
   "deleted": "已移除",
   "review": "審核",
   "fanOut": "分派",
   "noUnits": "未有單位",
   "noAgents": "未有代理程式",
   "noMembers": "未有成員",
   "appElsewhere": "成員畫咗喺佢哋嘅單位入面：{{agents}}",
   "groupTitle": "冇歸屬嘅代理程式",
   "counts": {
    "Organization": "組織：{{value}}",
    "OrgUnit": "單位：{{value}}",
    "AgenticApp": "應用程式：{{value}}",
    "Agent": "代理程式：{{value}}",
    "Pipeline": "管線：{{value}}",
    "Keeper": "守護者：{{value}}"
   },
   "label": "網絡圖",
   "hint": "撳方框或者卡片睇詳情。㩒住 Ctrl 或 Command 再捲動就可以縮放。",
   "toolbar": "圖嘅控制",
   "fit": "配合視窗",
   "zoomIn": "放大",
   "zoomOut": "縮細",
   "showList": "用清單顯示",
   "showDiagram": "用圖顯示",
   "empty": "暫時冇嘢可以畫。代理程式、應用程式、組織、管線同守護者會喺呢度顯示。",
   "aria": {
    "stage": "{{pipeline}} 嘅第 {{index}} 階段：{{agent}}"
   },
   "status": {
    "deleted": "俾呢份草稿移除",
    "inDraft": "喺呢份草稿入面",
    "live": "上咗線，呢份草稿冇改"
   },
   "summary": {
    "label": "{{name}} 嘅詳情",
    "close": "閂詳情",
    "reviewYes": "下一個階段開始之前，有人會審核呢個階段",
    "reviewNo": "冇",
    "leads": "{{unit}}（負責人）",
    "entryOf": "{{app}}（入口）",
    "stageOf": "{{pipeline}}，第 {{index}} 階段",
    "topUnit": "組織圖最頂",
    "noLead": "冇負責人",
    "rows": {
     "status": "狀態",
     "units": "單位",
     "apps": "應用程式",
     "pipelines": "管線",
     "keepers": "守護者",
     "capabilities": "能力",
     "organization": "組織",
     "reportsTo": "向邊個匯報",
     "lead": "負責人",
     "members": "成員",
     "entry": "入口代理程式",
     "stages": "階段",
     "agent": "代理程式",
     "pipeline": "管線",
     "stage": "階段",
     "review": "審核關卡",
     "agents": "代理程式"
    }
   },
   "legend": {
    "title": "圖例",
    "organization": "組織",
    "unit": "單位",
    "app": "應用程式",
    "agent": "代理程式",
    "entry": "入口代理程式",
    "lead": "單位負責人",
    "pipeline": "管線",
    "stage": "階段",
    "review": "有審核關卡嘅階段",
    "keeper": "守護者",
    "live": "上咗線，唔喺呢份草稿",
    "deleted": "俾呢份草稿移除",
    "lines": {
     "Report": "向上匯報",
     "Peer": "同級連線",
     "Call": "呼叫",
     "FanOut": "分派呼叫",
     "Stage": "下一階段",
     "Keeps": "守護"
    }
   },
   "list": {
    "lead": "負責人：{{agent}}",
    "members": "成員：{{agents}}",
    "keepers": "守護者：{{keepers}}",
    "peers": "同級連線：{{lines}}",
    "organization": "組織 {{name}}",
    "app": "應用程式 {{name}}",
    "entry": "入口代理程式：{{agent}}",
    "call": "{{from}} 呼叫 {{to}}",
    "fanOutCall": "{{from}} 分派呼叫 {{to}}",
    "pipeline": "管線 {{name}}",
    "noStages": "未有階段",
    "keepersHeading": "守護者一覽",
    "keeps": "{{keeper}} 守護 {{agent}}"
   }
  }
 },
 "views": {
  "studioDraft": {
   "tabs": {
    "diagram": "圖",
    "graph": "編輯畫布"
   },
   "diagramIntro": "呢份草稿要建立嘅嘢，跟佢嘅項目畫出嚟。可以喺同架構師傾偈嗰度或者編輯畫布上面改。",
   "diagramArchitect": "問架構師",
   "diagramEdit": "編輯畫布",
   "diagramEmpty": "呢份草稿暫時冇嘢可以畫。叫架構師加一個代理程式，或者自己加項目。",
   "back": "返去建立"
  },
  "agentWizard": {
   "backToBuild": "返去建立"
  },
  "home": {
   "openStudio": "打開建立"
  }
 },
 "components": {
  "studio": {
   "diff": {
    "openOrganization": "喺設計打開 {{name}}",
    "openOrganizations": "打開組織"
   }
  }
 },
 "common": {
  "states": {
   "studioHint": "或者喺建立開始：由範本揀一個代理程式、團隊或者組織，建立任何嘢之前先睇到佢嘅圖。"
  }
 },
 "wizard": {
  "studioBuild": "架構師設定好之後，建立 > 新增 可以由範本或者描述開始任何代理程式、團隊同組織。"
 }
});
