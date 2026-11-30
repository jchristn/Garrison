// Cantonese (Traditional) tooltip (tips.*) and relationship explainer (explainers.*) text. Merged into yue-Hant.js. Mirrors en.tips.js key for key.
// Tooltips say what a control is and how it is used, never just the label again (D-030).

const TELEMETRY = {
  approvalWaitMs: '批核等候：呢個執行等權限批核（由人或者逾時決定）嘅總時間。由規則或者部署預設即刻決定嘅呼叫唔會加時間。由伺服器量度；個執行從來冇等過就顯示 n/a。',
  delegationWaitMs: '委派等候時間：呢個執行等佢經 Garrison 開嘅子執行（即係佢委派咗嘅其他代理程式）等咗幾耐，用嗰啲子執行嘅伺服器時間戳記計。如果執行冇委派過任何嘢，就係零或者不適用。',
  timeToFirstTokenExcludingDelegationMs: '第一個 Token 時間（唔計委派）：第一個 Token 時間減去執行喺第一個輸出之前等委派執行嘅時間。可以用嚟公平噉比較會委派同唔會委派嘅代理程式。用伺服器時間戳記計，永遠唔會係負數。',
  timeToFirstTokenMs: '第一個 Token 時間：由工作節點啟動 Harness 程序開始，計到模型產生第一個輸出（文字或思考）為止。呢個時間包埋 Harness 啟動，所以 CLI 啟動得慢都會喺度反映出嚟。由工作節點用單調時鐘量度。',
  streamingMs: '串流時間：由模型第一個輸出計到最後一個輸出。即係模型實際用咗幾耐嚟產生輸出。由工作節點用單調時鐘量度。',
  executionMs: '執行時間：由 Harness 程序啟動到程序結束，由工作節點量度。舊版伺服器如果冇回報呢個數，就會改用開始同完成嘅時間戳記。',
  queueMs: '排隊時間：執行由入隊到畀工作節點租用之間等咗幾耐。數值高即係所有合資格嘅節點都忙緊，或者冇一個符合排程放置規則。由伺服器量度。',
  totalMs: '總時間：由入隊到完成，即係排隊時間加執行時間再加回報結果嘅時間。由伺服器量度。',
  outputTokensPerSecond: '每秒輸出 Token：輸出 Token 除以串流時間。只會喺串流最少維持咗 100 ms 先顯示，因為時間太短計出嚟嘅速率冇意義。',
  inputTokens: 'Harness 為成個執行回報嘅輸入 Token，包括系統提示、工具結果同埋跨回合嘅對話記錄。',
  outputTokens: '模型喺呢個執行每個回合產生嘅輸出 Token，數字由 Harness 解析器回報。',
  cachedTokens: '由供應商提示快取提供嘅輸入 Token。快取 Token 通常收費較平，所以呢度佔比高可以慳成本。',
  reasoningTokens: '推理或思考 Token，前提係 Harness 有分開回報（例如 Codex 嘅推理輸出）。如果 Harness 冇拆開計，就會係零。',
  toolCallCount: '執行入面工具呼叫事件嘅數量：MCP 工具、Harness 內置工具，同埋對其他 Garrison 代理程式嘅呼叫。由工作節點喺事件串流度計。',
  costUsd: 'Harness 回報嘅成本，以美元計。如果係 Garrison 由 Token 數目計出嚟，而唔係 Harness 回報，就會標示為估算。',
  firstTokenUtc: '執行入面第一個模型輸出事件嘅實際時間（UTC，以你嘅時區顯示）。',
  lastTokenUtc: '執行入面最後一個模型輸出事件嘅實際時間（UTC，以你嘅時區顯示）。'
};

const FILE_ITEMS = {
  baseDirectory: '路徑係相對於邊個目錄：執行設定目錄、工作區，定係執行嘅 HOME 目錄。',
  pathTemplate: '啟動之前要寫入嘅檔案相對路徑。可以用範本，例如 settings/{{run.id}}.json。',
  contentTemplate: '渲染成檔案內容嘅範本。可以引用變數，亦可以用 {{secret.alias}} 引用已綁定嘅機密。',
  condition: '範本表達式；如果渲染出嚟係空白或者 false，就唔會寫入呢個檔案。',
  mode: '八進制嘅 Unix 檔案權限，例如存放憑證嘅檔案用 0600。',
  isSecret: '將渲染出嚟嘅內容當係機密處理：永遠唔會記錄落日誌，喺編譯預覽入面亦會遮蓋。'
};

const tips = {
  fieldWarnings: { dismiss: '收埋呢個提示。記錄已經用呢度列出嘅值儲存咗。' },
  approvals: {
    awaiting_one: 'Harness 喺工具呼叫之前問咗一聲，而家等緊有人處理。打開「批核」分頁去允許或者拒絕（{{count}} 個等緊）。',
    awaiting_other: 'Harness 喺工具呼叫之前問咗一聲，而家等緊有人處理。打開「批核」分頁去允許或者拒絕（{{count}} 個等緊）。',
    decide: {
      decision: '揀 Harness 可唔可以做呢個工具呼叫。你一提交，個執行就會即刻繼續。',
      allow: '畀 Harness 做呢個工具呼叫。個執行會連同呢個呼叫繼續落去。',
      deny: '拒絕呢個工具呼叫。Harness 會收到拒絕訊息，然後唔用呢個呼叫繼續落去。',
      reason: '可選嘅備註，會同決定一齊儲存，並寫入審計記錄。拒絕嘅話，備註會傳畀代理程式。',
      remember: '同時喺呢個批核所屬嘅部署加一條規則，咁下次同類嘅呼叫就會自動決定。',
      rulePattern: '要加嘅規則，用 Claude Code 規則語法。一開始係建議規則；儲存之前可以放闊或者收窄。',
      submitAllow: '即刻允許呢個工具呼叫。決定係最終嘅，之後唔可以再改。',
      submitDeny: '即刻拒絕呢個工具呼叫。決定係最終嘅，之後唔可以再改。'
    }
  },
  approvalCheck: {
    toolName: 'Harness 報告嘅工具名稱，例如 Bash、Edit、WebFetch，或者 mcp__github__create_issue 呢類 MCP 工具。',
    inputs: {
      command: '要測試嘅 Shell 指令，例如 npm run build && npm test。每個子指令都一定要允許。',
      url: '工具會擷取嘅 URL。WebFetch 規則會按佢嘅網域比對。',
      query: '工具會傳送嘅搜尋查詢，用嚟比對同呢個查詢有關嘅規則。',
      file_path: '工具會讀取或者更改嘅檔案路徑，可以係相對於工作區嘅路徑或者絕對路徑。',
      notebook_path: '工具會更改嘅筆記本路徑，用嚟比對同呢本筆記本有關嘅規則。',
      pattern: '工具會用嘅 glob 或者搜尋模式，用嚟比對同呢個模式有關嘅規則。'
    },
    run: '用部署已儲存嘅規則評估呢個工具呼叫，再顯示結果。唔會記錄任何嘢，亦唔會影響任何執行。',
    suggestedRule: '「記住」會為呢個呼叫加嘅規則。將佢複製去上面嘅規則，就可以涵蓋類似嘅呼叫。'
  },
  ids: { deleted: '呢條記錄已經刪咗。ID {{id}}。複製掣會複製呢個 ID。', named: 'ID {{id}}。撳複製掣就可以複製呢個 ID，畀 API、SDK 或者支援要求用。' },
  markdown: {
    column: '代理程式輸出入面表格嘅 {{name}} 欄。闊嘅表格可以喺框入面打橫捲動。',
    showRaw: '顯示代理程式傳返嚟嘅原始文字，唔套用 Markdown 格式，方便你檢查或者複製。',
    showRendered: '再用 Markdown 格式顯示文字，包括表格、清單、程式碼區塊同連結。',
    copy: '將原始結果文字（包括 Markdown 語法）複製去剪貼簿。',
    link: '喺新分頁開啟 {{href}}。呢條連結係嚟自代理程式嘅輸出，信佢之前請先核對網址。'
  },
  common: {
    fields: {
      name: '呢筆記錄喺租用戶入面嘅唯一名稱。其他記錄同清單都係用呢個名嚟引用佢。',
      description: '畀人睇嘅自由文字備註，用嚟講明呢筆記錄嘅用途，執行時唔會用到。',
      active: '停用咗嘅記錄會保留，但會被忽略。想暫停某樣嘢又唔想刪除，就熄咗佢。',
      id: '系統產生、帶類型前綴嘅識別碼。喺 API 呼叫同腳本入面用佢；佢永遠唔會變。',
      createdUtc: '呢筆記錄幾時建立。將滑鼠停喺數值上面可以睇到準確日期同時間。',
      lastUpdateUtc: '呢筆記錄最後一次修改嘅時間。',
      isBuiltIn: '內置記錄隨 Garrison 提供，只可以讀取。自訂記錄係喺呢個租用戶度建立，可以編輯。',
      expiresUtc: '過咗呢個時間，記錄就唔再生效。留空即係永不過期。'
    }
  },
  explainer: {
    reopen: '再顯示 {{topic}} 嘅說明：呢頁管理啲乜，同 Garrison 其他部分有咩關係。',
    dismiss: '收埋呢段說明。原位會留低一個細細嘅「關於」按鈕，你隨時可以撳返出嚟。'
  },
  nav: {
    approvalsBadge_one: '有 {{count}} 個工具呼叫等緊有人允許或者拒絕。打開「批核」去決定。',
    approvalsBadge_other: '有 {{count}} 個工具呼叫等緊有人允許或者拒絕。打開「批核」去決定。',
    hubs: {
      approvals: '批核收件匣：代理程式要求做、等緊有人處理嘅工具呼叫，同埋由規則、預設、人手或者逾時做嘅每個決定嘅歷史。',
      home: '由呢度開始：代理程式、執行同工作節點嘅即時數目、API 流量、最近嘅失敗，仲有常用工作嘅捷徑。',
      invoke: '喺瀏覽器直接發訊息畀代理程式，睇住對話記錄串流出嚟，唔使寫任何程式。',
      runs: '每一次代理程式調用、佢嘅對話記錄、結果同遙測數據，仲有等緊節點嘅工作隊列。',
      analytics: '執行速度、Token 用量、成本、結果同工具呼叫隨時間變化嘅圖表，可以按代理程式、Harness 同部署篩選。',
      agents: '呼叫方用名稱調用嘅代理程式，同埋決定每個代理程式實際點樣執行嘅部署。',
      configuration: '部署用到嘅基本組件：Harness 設定檔、提示範本、MCP 伺服器、機密、工作區、成品存放區同清單。',
      fleet: '提供 API 同排程執行嘅控制平面副本、負責執行工作嘅工作節點，同埋將工作節點分組用嚟排程放置嘅節點池。',
      access: '邊個可以登入、可以做啲乜：租用戶、用戶、存取金鑰、角色同角色指派。',
      monitoring: '調查發生過咩事：擷取咗嘅 API 請求、保安審計記錄，同埋即時 API 探索器。',
      system: '伺服器設定，同埋你連接緊嗰部伺服器嘅端點、版本同身份。'
    },
    tabs: {
      runs: '搜尋、篩選同檢查個別執行。打開一個就可以睇佢嘅對話記錄、結果同遙測數據，或者取消同重試。',
      queue: '等緊節點、已被租用或者而家執行緊嘅執行，按代理程式同 Harness 分組。',
      agents: '呼叫方透過 REST、MCP 或 A2A 調用嘅具名代理程式。代理程式係身份；佢嘅部署決定佢點樣執行。',
      deployments: '每個代理程式點樣執行：連線、模型、提示、MCP 伺服器、機密、工作區、排程放置、限制同流量權重。',
      harnessProfiles: '以無介面模式啟動 CLI Harness 嘅配方：執行檔、參數、環境變數、檔案同輸出解析。',
      promptTemplates: 'Garrison 傳畀 Harness 嘅每個提示同產生嘅設定檔，有版本控制同即時預覽。',
      mcpServers: '代理程式可以用嘅工具伺服器。喺度登記，然後綁定到部署。',
      secrets: '加密咗嘅 API 金鑰同權杖。部署用別名綁定佢哋；數值之後唔會再顯示。',
      workspaces: '執行工作目錄嘅範本：空白、由 Git 複製，或者預先放好檔案。',
      agentAssets: '代理修訂釘選嘅、有版本嘅系統提示、技能、參考檔案同文件範本，喺度可以上載同睇歷史。',
      artifactStores: '執行產生、你想喺執行完之後保留嘅檔案嘅存放目的地。',
      modelPrices: "執行器冇報告費用時，用操作員設定嘅美元費率估算。已報告費用（包括零）優先。",
      usageQuotas: "租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。",
      manifests: '將成個租用戶嘅配置以 YAML 套用或者匯出，咁就可以放入原始碼控制。',
      nodes: '拉取執行並且運行 Harness 嘅工作機器或 Pod。喺度可以封鎖、清空或者檢查佢哋。',
      controlNodes: '提供 REST、MCP 同 A2A，並且排程執行嘅伺服器副本（控制節點）。其中一個係領導者，負責叢集維護。呢度只係顯示狀態、版本同活動，唔可以改。',
      nodePools: '具名嘅節點群組，可以選擇保留畀指定租用戶。部署可以要求用某個節點池。',
      tenants: '呢部伺服器上面互相隔離嘅組織，各自有自己嘅用戶、代理程式、機密同執行。',
      users: '用電郵同密碼登入嘅人。每個用戶都可以擁有存取金鑰。',
      credentials: '畀腳本、SDK 同服務用嘅存取金鑰。每條金鑰屬於一個用戶，權限同嗰個用戶一樣或者更少。',
      roles: '具名嘅權限組合，同埋權限本身。指派角色就可以授予存取權。',
      assignments: '將角色連接到用戶或存取金鑰嘅授權，範圍可以係成個租用戶或者單一資源。',
      requests: '呢部伺服器擷取咗嘅 API 請求，包括標頭、內容、時間同狀態，方便除錯整合。',
      audit: '保安同配置事件：登入、拒絕存取、機密變更、清單套用同節點變更。',
      explorer: '喺伺服器嘅 OpenAPI 文件度揀任何 API 操作，填好參數，即時執行。',
      settings: '伺服器同叢集設定，顯示佢哋嘅來源，同埋改咗之後係即時生效定係要重新啟動。',
      serverInfo: 'REST、MCP 同 A2A 地址、伺服器同控制台版本，同埋你登入緊嘅身份。',
      conversations: '與代理程式嘅多輪對話：每一輪都係一次執行，會恢復上一輪嘅工作階段。打開一個對話就可以閱讀各輪並傳送下一則訊息。'
    },
    subtabs: {
      roles: '角色將權限歸入一個名稱之下，例如 Operator 或 Invoker。指派一個角色畀人，佢就會得到角色入面所有權限。',
      permissions: '允許或拒絕對資源類型進行操作嘅個別規則。角色由呢啲規則組成；拒絕永遠優先。',
      userAssignments: '將角色授予用電郵同密碼登入嘅人。',
      credentialAssignments: '將角色授予自動化用嘅存取金鑰。金鑰嘅權限應該比佢嘅擁有者更窄。'
    },
    setup: '打開設定精靈：儲存一個 Harness 憑證、套用一個範例代理程式，再執行一次確認一切正常。',
    tour: '重播簡短嘅導覽，介紹導覽列、上下文，同埋配置喺邊度。',
    skipToContent: '跳過導覽列，直接去呢頁嘅主要內容。主要方便用鍵盤嘅用戶。'
  },
  topbar: {
    toggleSidebar: '收埋或者展開導覽側欄。喺細螢幕上，佢會以覆蓋層形式打開導覽。',
    server: '呢個控制台連接緊嘅 Garrison 伺服器：{{url}}。圓點顯示佢嘅健康檢查有冇通過。',
    health: {
      healthy: '伺服器喺過去 30 秒內有回應健康檢查。',
      unhealthy: '伺服器冇回應健康檢查。由呢頁發出嘅請求好可能會失敗。',
      unknown: '等緊伺服器第一個健康檢查結果。'
    },
    copyServer: '複製伺服器 URL，例如用嚟設定 SDK 或者 curl 指令。',
    switchTenant: '系統管理員可以睇任何租用戶。每一頁都會顯示所揀租用戶嘅資料。',
    tenant: '你而家喺租用戶 {{tenant}} 度工作。你睇到嘅每筆記錄同每個執行都屬於佢。',
    principal: '你以 {{name}} 嘅身份登入咗。你做嘅操作都會記錄喺呢個身份之下。',
    role: '你喺呢個租用戶嘅最高存取級別。佢決定你可以用邊啲頁面同操作。',
    liveOn: '已經透過 WebSocket 連接到伺服器，所以執行同節點嘅變化會即時出現。',
    liveOff: '冇即時連線。頁面會改為按自己嘅計時器重新整理，所以變更可能要幾秒先會顯示。',
    github: '喺新分頁打開 GitHub 上面嘅 Garrison 原始碼儲存庫，睇文件同問題回報。',
    themeLight: '轉去淺色主題。呢個瀏覽器會記住你嘅選擇。',
    themeDark: '轉去深色主題。呢個瀏覽器會記住你嘅選擇。',
    logout: '登出並撤銷呢個瀏覽器工作階段。之後你要再登入。',
    language: '更改顯示語言。日期同數字格式都會跟住語言改，系統會記住你嘅選擇。'
  },
  login: {
    passwordTab: '以個人身份，用租用戶、電郵同密碼登入。',
    keyTab: '用存取金鑰同密鑰登入，即係腳本同 SDK 用嘅同一對金鑰。',
    serverUrl: '另一部 Garrison 伺服器嘅基本地址，例如 127.0.0.1:9700。要儀表板允許佢嘅來源 (GARRISON_CSP_CONNECT_SRC)，瀏覽器先連得到。',
    useDifferentServer: '登入一部唔係呢個控制台部署時所用嘅伺服器。佢嘅來源一定要喺 GARRISON_CSP_CONNECT_SRC 度允許咗。',
    useDefaultServer: '收埋伺服器 URL 欄，登入呢個控制台部署時所用嘅伺服器。',
    serverInUse: '呢個控制台登入嘅 Garrison 伺服器：有設定 GARRISON_API_URL 就用佢，冇就用呢個頁面自己嘅來源，由佢代理 API。',
    tenantId: '你個帳戶所屬嘅租用戶。本機預設租用戶叫做 default。',
    email: '你喺呢個租用戶嘅用戶帳戶電郵地址。',
    password: '你嘅帳戶密碼。佢只會傳送一次嚟攞工作階段權杖，瀏覽器應用程式永遠唔會儲存佢。',
    accessKey: '存取金鑰嘅公開部分，以 access_ 開頭。喺「存取」>「存取金鑰」度建立金鑰。',
    secretKey: '存取金鑰嘅私密部分。佢只喺建立或輪換金鑰嗰陣顯示過一次。',
    submit: '向伺服器核對憑證，然後打開你租用戶嘅控制台。'
  },
  table: {
    selectAll: '揀選或者清除呢頁每一行，例如想一齊刪除佢哋。',
    selectRow: '揀呢一行嚟做批次操作，例如刪除。',
    sortServer: '{{tip}} 撳一下就會按呢欄排序成個列表；再撳一下就會倒轉次序。',
    sortPageOnly: '{{tip}} 撳一下只會排序呢頁嘅行；伺服器唔可以按呢欄排序。',
    clearSelection: '取消揀選所有已揀嘅行，乜都唔會改。',
    pageSize: '每頁載入幾多行。頁面越大，載入就越耐。每個表格都會記住你嘅選擇。',
    first: '去結果嘅第一頁。',
    prev: '返去結果嘅上一頁。',
    jump: '輸入 1 至 {{total}} 之間嘅頁數，再撳 Enter 直接跳過去。',
    next: '去結果嘅下一頁。',
    last: '去結果嘅最後一頁。',
    refresh: '即刻由伺服器重新載入呢個列表，保留你嘅頁數、篩選同排序。',
    autoRefresh: '按計時器自動重新載入呢啲資料。熄咗就會保持唔郁，方便你閱讀。',
    selectColumns: '揀表格要顯示邊啲欄。呢個瀏覽器會按表格記住你嘅選擇。',
    columnPinned: '{{column}} 會一直顯示，因為冇咗佢就分辨唔到每一行。',
    columnToggle: '顯示或者隱藏 {{column}} 欄。{{tip}}',
    actionsFor: '打開 {{name}} 嘅操作：檢視、編輯、複製一份、檢視 JSON、刪除，同埋呢類記錄專屬嘅操作。',
    actionsMenu: '打開呢一行可以用嘅操作。',
    actionsColumn: '每行嘅操作。撳三點圖示就可以檢視、編輯、複製一份、檢查 JSON 或者刪除。',
    search: '輸入部分名稱嚟收窄列表。你停低唔打字之後，伺服器就會執行搜尋。',
    clearFilters: '清除搜尋文字同所有篩選，再顯示完整列表。',
    bulkDelete: '刪除所有已揀嘅行。系統會先叫你確認。'
  },
  filters: {
    decisionSource: '只顯示用某種方式決定嘅批核：由規則、部署預設、人手、逾時或者已停止嘅執行決定。',
    runId: '只顯示某一個執行嘅批核。貼上執行 ID，例如 run_...；你停低唔打字，清單就會更新。',
    status: '只顯示處於呢個狀態嘅記錄。揀「全部」就會移除篩選。',
    harnessType: '只顯示某一個 Harness 嘅記錄，例如 Claude Code 或 Codex。',
    kind: '只顯示某一種類嘅記錄。揀「全部」就會移除篩選。',
    eventType: '只顯示某一類型嘅審計事件，例如登入失敗或者機密變更。',
    fromUtc: '只顯示喺呢個時間或之後建立嘅記錄（以你本地時區計）。',
    toUtc: '只顯示喺呢個時間之前建立嘅記錄（以你本地時區計）。',
    method: '只顯示用咗呢個 HTTP 方法嘅請求。',
    statusCode: '只顯示返回呢個 HTTP 狀態碼嘅請求，例如 404 或 500。',
    pathContains: '只顯示路徑包含呢段文字嘅請求，例如 /agents。',
    tenantId: '只顯示喺呢個租用戶發出嘅請求。留空就係所有租用戶。',
    apply: '用上面嘅篩選值執行搜尋。',
    clear: '將上面所有篩選重設為空白，再搜尋一次。',
    agentId: '只顯示屬於某個代理程式嘅紀錄。選擇「全部」可移除呢個篩選。'
  },
  form: {
    option: '將 {{option}} 加入 {{field}}。剔咗嘅選項會儲存；冇剔嘅就唔會包括。',
    reveal: '以純文字顯示你輸入嘅數值，方便你儲存之前檢查。',
    hide: '再次遮蓋數值，等睇住你螢幕嘅人睇唔到。',
    key: '{{field}} 呢個項目嘅鍵。列表入面嘅鍵必須唯一。',
    value: '{{field}} 呢個項目嘅值。有註明嘅地方可以用範本同機密引用。',
    removeRow: '將呢個項目由列表移除。撳「儲存」之前乜都唔會儲存。',
    addRow: '喺 {{field}} 加一個空白嘅鍵值項目。',
    moveUp: '將呢個項目向前移一位。呢度次序係有影響嘅，例如參數列表。',
    moveDown: '將呢個項目向後移一位。呢度次序係有影響嘅，例如參數列表。',
    removeItem: '將呢個項目由列表移除。撳「儲存」之前乜都唔會儲存。',
    addItem: '喺 {{field}} 加一個新嘅空白項目，再填好佢嘅欄位。'
  },
  actions: {
    openDetail: '打開呢筆記錄嘅完整詳細資料頁。',
    view: '以唯讀方式打開呢筆記錄，睇晒所有欄位都唔怕改錯嘢。',
    edit: '喺表單入面打開呢筆記錄嚟修改。撳「儲存」先會套用變更。',
    duplicate: '用呢筆記錄嘅數值同一個 -copy 名稱開一筆新記錄。儲存之前唔會建立任何嘢。',
    viewJson: '顯示 API 返回嘅原始 JSON，方便除錯或者複製入腳本。',
    delete: '永久刪除呢筆記錄。系統會叫你確認，而且冇得復原。',
    add: '用表單建立一筆呢個類型嘅新記錄。',
    switchToEdit: '將呢個唯讀檢視轉做可以編輯嘅表單。',
    retryLoad: '再試一次由伺服器載入呢啲資料。'
  },
  modal: {
    close: '關閉呢個視窗。伺服器上面乜都唔會改。',
    dismiss: '唔儲存就關閉呢個視窗。你亦可以撳 Escape。',
    cancelForm: '關閉表單，放棄未儲存嘅變更。',
    back: '返去表單上一步。你輸入咗嘅數值會保留。',
    next: '去表單下一步。撳「儲存」之前乜都唔會儲存。',
    saveEdit: '儲存你對呢筆記錄嘅變更。伺服器會驗證，並且話你知邊個欄位要處理。',
    saveCreate: '用呢啲數值建立記錄。伺服器會驗證，並且話你知邊個欄位要處理。',
    saveValue: '將數值傳送去伺服器。佢一到就會加密，之後唔會再顯示。'
  },
  confirm: {
    delete: '係，永久刪除呢筆記錄。',
    bulkDelete: '係，永久刪除所有已揀嘅記錄。',
    cancel: '乜都唔做，返回。',
    danger: '執行呢個破壞性操作。冇得復原。',
    confirm: '執行上面所講嘅操作。'
  },
  copy: {
    id: '將記錄 ID 複製去剪貼簿，畀 REST API、SDK 或者篩選器用。',
    value: '將呢個數值複製到剪貼簿。',
    block: '將成段內容複製到剪貼簿，可以直接貼入終端機或者檔案。',
    done: '已經複製到剪貼簿。'
  },
  chart: {
    ranges: {
      hour: '顯示過去 60 分鐘，每一分鐘一格。',
      day: '顯示過去 24 小時。每格嘅大小會自動調整，等圖表易睇。',
      week: '顯示過去 7 日。每格嘅大小會自動調整，等圖表易睇。',
      month: '顯示過去 30 日。每格嘅大小會自動調整，等圖表易睇。',
      custom: '自己揀開始同結束時間。範圍太長嘅話伺服器會拒絕。'
    },
    refresh: '即刻由伺服器重新載入圖表資料。',
    tenant: '顯示某一個租用戶，或者伺服器上所有租用戶嘅請求活動。'
  },
  badges: {
    approvalsOn_one: '批核開咗：Harness 會喺工具呼叫之前問，而 {{count}} 條規則會自動決定其中一部分。',
    approvalsOn_other: '批核開咗：Harness 會喺工具呼叫之前問，而 {{count}} 條規則會自動決定其中一部分。',
    approvalsOff: '批核關咗：Harness 會跟自己嘅權限設定做工具呼叫，唔會問任何人。',
    active: '啟用：呢筆記錄使用緊。',
    inactive: '停用：呢筆記錄會保留，但喺重新啟用之前會被忽略。',
    builtIn: '內置：隨 Garrison 提供，只可以讀取。複製一份就可以得到你可以編輯嘅版本。',
    custom: '自訂：喺呢個租用戶度建立，所以可以編輯同刪除。',
    systemAdmin: '系統管理員：可以管理所有租用戶，並且會略過授權檢查。',
    tenantAdmin: '租用戶管理員：可以管理呢個租用戶入面所有嘢。',
    user: '一般用戶：存取權只會嚟自角色指派。',
    role: '呢個指派會授予 {{role}} 角色，同埋角色入面每一項權限。',
    deploymentActive: '啟用：呢個部署會收到佢應得嘅代理程式流量份額。',
    deploymentInactive: '停用：呢個部署唔會收到流量，但調用時仍然可以明確指名用佢。'
  },
  permissions: {
    source: '呢項授權嚟自嘅角色。想修正存取權，就改嗰個角色或者授予佢嘅指派。',
    type: '「允許」會准許呢啲操作；「拒絕」會封鎖佢哋，就算有其他角色允許都一樣。',
    resources: '呢項授權涵蓋嘅記錄類型，例如 Agent 或 Run。',
    operations: '可以對嗰啲記錄做嘅事，例如 Read、Create 或 Execute。',
    scope: '「租用戶」範圍涵蓋呢個類型所有記錄；「資源」範圍只涵蓋一筆指定記錄。'
  },
  compilePreview: {
    input: '用嚟編譯嘅範例呼叫方訊息。佢會變成任務範本入面嘅 {{input.message}}。',
    compile: '完全按照執行嘅方式編譯呢個部署，但唔會真係開始執行，然後顯示指令行、檔案同環境變數。'
  },
  secretOnce: {
    accessKey: '公開存取金鑰。佢用嚟識別呢個憑證，可以安全咁儲存喺配置入面。',
    secretKey: '密鑰。呢度係唯一一次顯示佢；即刻複製去你嘅密碼管理器或者機密儲存庫。',
    done: '關閉呢個視窗。密鑰之後攞唔返，只可以輪換。'
  },
  wizard: {
    skip: '關閉精靈，呢個租用戶以後都唔會再彈出。你可以喺側欄重新打開佢。',
    back: '返去精靈上一步。',
    start: '開始設定：加入憑證、套用範例代理程式，再測試佢。',
    saveSecret: '將憑證加密儲存喺呢個租用戶，然後去下一步。',
    skipStep: '唔加憑證繼續。範例代理程式唔需要憑證。',
    apply: '用上面顯示嘅清單建立範例代理程式同部署。',
    invoke: '用你嘅訊息開始執行範例代理程式，然後打開佢嘅詳細資料頁。',
    secretName: '已儲存憑證嘅名稱。部署綁定佢嗰陣就係用呢個名嚟引用。',
    manifest: 'YAML 格式嘅範例清單。套用之前你可以修改，例如幫代理程式改名。',
    message: '要傳送畀範例代理程式嘅訊息。模擬 Harness 會原樣回傳。'
  },
  tour: {
    skip: '即刻結束導覽。你可以喺側欄重播。',
    back: '顯示導覽上一站。',
    next: '去導覽下一站。',
    done: '完成導覽。你可以喺側欄重播。'
  },
  telemetry: {
    ...TELEMETRY,
    panel: '呢個執行每個階段用咗幾耐、消耗咗啲乜。時長嚟自工作節點同伺服器嘅時鐘，每個欄位都有說明。',
    phases: '執行嘅時間花咗喺邊度，由左至右：喺隊列等候、Harness 啟動到第一個 Token、串流輸出，同埋其餘執行時間。',
    phase: {
      delegation: '喺模型第一個輸出之前，執行等佢委派咗嘅子執行嘅時間。呢段唔係 Harness 啟動時間。',
      queue: '喺隊列等工作節點租用呢個執行。',
      startup: '由程序啟動到模型第一個輸出，包括 Harness 啟動同第一個模型請求。',
      streaming: '由模型第一個輸出到最後一個輸出。',
      tail: '模型最後一個輸出之後嘅執行：工具呼叫、結果處理同程序結束。'
    }
  },
  blocked: {
    panel: '點解呢個執行仲排緊隊，同埋要改啲乜嘢先可以畀工作節點接手。',
    openFleet: '打開機群頁面，睇吓邊啲工作節點就緒、每個節點報咗邊啲 Harness，同埋探測詳情。',
    openAgent: '打開呢個執行嘅代理程式，檢查佢嘅部署，包括每個部署嘅節點池同節點選取器。',
    homeBanner: '而家冇就緒工作節點做到嘅排隊執行。佢哋會一直排隊，等到有工作節點做到為止；如果設定咗 Runtime.FailBlockedAfterSeconds，過咗時間就會失敗。',
    showRuns: '打開篩選咗排隊執行嘅執行頁面。塞住咗嘅執行會有一個警告徽章講明原因。',
    queueColumn: '呢個群組入面而家冇就緒工作節點做到嘅排隊執行。將游標停喺徽章上面就睇到原因同處理方法。'
  },
  enums: {
    approvalStatus: {
      Pending: '等緊有人允許或者拒絕。喺嗰之前，Harness 會卡喺呢個呼叫度。',
      Approved: '呢個工具呼叫已經允許咗，由規則、部署預設、人手或者逾時決定。',
      Denied: '呢個工具呼叫俾人拒絕咗。Harness 收到拒絕訊息，冇用呢個呼叫繼續落去。',
      Expired: '批核到期之前冇人及時決定，所以套用咗部署嘅逾時決定。',
      Cancelled: '批核仲等緊嘅時候個執行停咗，所以冇做決定就直接關閉咗。'
    },
    approvalDecision: {
      Allow: '允許：Harness 獲准做呢個工具呼叫，個執行會連同佢繼續。',
      Deny: '拒絕：Harness 嘅工具呼叫俾人拒絕咗，並且畀人話知點解。'
    },
    approvalSource: {
      DurableResume: "由上一個持久檢查點沿用嘅一次性人工核准，只適用於相符嘅恢復後工具要求。",
      Rule: '由部署上面嘅規則即刻決定。符合嘅規則會喺旁邊顯示。',
      Default: '呢個工具呼叫冇符合任何規則，所以由部署嘅預設動作決定。',
      User: '有人喺儀表板、經 API 或者經 MCP 決定咗。',
      Timeout: '批核到期之前都冇人做決定，所以套用咗部署嘅逾時決定。',
      Cancelled: '呢個批核仲等緊嘅時候，個執行停咗，所以冇做到決定。'
    },
    approvalRuleAction: {
      Allow: '允許：符合呢條規則嘅工具呼叫會直接進行，唔使問任何人。',
      Deny: '拒絕：符合嘅工具呼叫會直接俾人拒絕，唔使問任何人。拒絕凌駕其他所有規則。',
      Ask: '問人：符合呢條規則嘅工具呼叫會喺批核收件匣度等人決定。'
    },
    approvalKind: {
      Tool: 'Claude Code 為任何工具（包括 MCP 工具）彈出嘅權限提示。',
      Command: 'Codex app-server 執行想行嘅 Shell 指令。規則會當佢係 Bash 咁評估。',
      FileChange: 'Codex app-server 執行想做嘅檔案變更。規則會當佢係 Edit 咁評估。'
    },
    runBlockedReason: {
      NoReadyWorker: '塞住咗：冇任何工作節點係就緒狀態，所以冇節點可以接呢個執行。請啟動或者註冊一個工作節點，再喺機群頁面睇吓邊啲節點失聯、離線、清空緊或者已封鎖。',
      NoCapableWorker: '塞住咗：有就緒嘅工作節點，但係冇一個話呢個執行嘅 Harness 用得。請啟動或者註冊一個裝咗嗰個 Harness 嘅工作節點，或者喺機群頁面睇吓佢嘅憑證同探測結果。',
      NoMatchingPool: '塞住咗：有就緒嘅工作節點做到呢個 Harness，但係冇一個啱部署嘅節點池、節點池嘅租用戶限制或者節點選取器。請檢查部署嘅排程放置，或者喺嗰個節點池加工作節點。'
    },
    runStatus: {
      Pending: '等候中：執行已經接受咗，入隊之前準備緊。',
      Queued: '排隊中：等緊一個 Harness 同排程放置都符合嘅工作節點嚟租用。',
      Leased: '已租用：有工作節點認領咗呢個執行，準備緊工作區。',
      Running: '執行中：Harness 程序喺工作節點上面運行緊。',
      Cancelling: '取消緊：有人要求停止，工作節點而家關緊 Harness。',
      Succeeded: '成功：Harness 完成咗，並且產生咗有效結果。',
      Failed: '失敗：執行以錯誤結束。結果欄會講原因。',
      Cancelled: '已取消：有人喺執行完成之前停止咗佢。',
      TimedOut: '逾時：執行到咗期限，被停止咗。',
      Rejected: '已拒絕：執行開始唔到，例如因為冇啟用嘅部署。'
    },
    runOutcome: {
      None: '執行未完成，所以未有結果。',
      Succeeded: 'Harness 完成咗，而且結果通過咗驗證。',
      HarnessFailed: 'Harness 回報失敗，或者結束咗但冇可用結果。睇吓 stderr 同對話記錄。',
      NotInstalled: '喺工作節點上面搵唔到 Harness 執行檔。',
      NotCredentialed: 'Harness 冇可用嘅憑證。將一個機密綁定到部署。',
      McpPreflightFailed: '工作節點喺啟動前檢查嗰陣，連唔到一個必需嘅 MCP 伺服器或工具。',
      NodeLost: '工作節點持有呢個執行期間停止咗發送心跳。',
      OutputLimitExceeded: '個執行產生咗太多輸出：回答超過咗部署嘅最大助理字元數（一種執行防護），或者 Harness 寫出嘅內容多過 連線容許嘅量。到而家為止嘅輸出會保留。',
      SchemaValidationFailed: '結果唔符合代理程式嘅輸出 JSON Schema：修復過一次之後，或者 Harness 冇辦法恢復工作階段嗰陣即刻失敗。',
      TimedOut: '執行到咗期限。',
      Cancelled: '執行應要求被取消咗。',
      StaleLease: '工作節點失去租約之後先回報，所以佢嘅結果被忽略咗。',
      CompileFailed: '部署編譯唔到，例如因為缺少範本變數。',
      WorkspaceFailed: '工作區準備唔到，例如因為 Git 複製失敗。',
      Rejected: '請求喺執行開始之前已經被拒絕。',
      InternalError: 'Garrison 遇到內部錯誤。詳情睇伺服器日誌。',
      NoCapableWorker: '呢個執行喺隊列等嘅時間超過咗叢集設定 Runtime.FailBlockedAfterSeconds 准許嘅時長，又冇就緒嘅工作節點做到佢，所以已經失敗。',
      RepetitionDetected: '執行防護停咗個執行，因為佢嘅回答變成不停重複同一段短文字，或者得空白同標點。到而家為止嘅輸出會保留。可以用部署嘅重複防護調整。',
      NoProgress: '執行防護停咗個執行，因為超過部署嘅冇進展逾時時間都冇文字、思考或者工具活動。到而家為止嘅輸出會保留。',
      PodFailed: '執行 Pod 喺 harness 以外失敗咗：可能排程唔到、拉唔到映像、記憶體唔夠、俾人驅逐，或者冇回報就結束咗。錯誤訊息會講明原因。',
      ConversationStateLost: '原本應恢復呢一輪對話嘅節點已唔再保存對話嘅目錄。Garrison 會將這樣嘅一輪重新排入佇列一次，以回退方式執行；只有冇辦法這樣做時才會保留呢個結果。'
    },
    controlNodeStatus: {
      Starting: '啟動緊：副本仲喺度初始化，未開始處理流量。',
      Ready: '就緒：副本發緊心跳，並且處理緊 REST、MCP 同 A2A 請求。',
      Draining: '清空緊：已經開始關閉。就緒檢查會回應 503，佢嘅串流同長輪詢就快結束。',
      Offline: '離線：副本已經正常停咗，或者 30 秒冇心跳而俾領導者標記咗。離線嘅行會喺 24 個鐘之後刪除。'
    },
    backplane: {
      Local: '本機：事件只會留喺呢個程序入面。單一副本冇問題；其他副本睇唔到。',
      Polling: '資料庫輪詢：副本透過輪詢資料庫嚟共用即時事件。任何資料庫都用得，不過會有少少延遲。',
      PostgresNotify: 'PostgreSQL 通知：副本透過 PostgreSQL 嘅 LISTEN 同 NOTIFY 共用即時事件，延遲好少。'
    },
    nodeStatus: {
      Ready: '就緒：發送緊心跳，並且接受新嘅執行。',
      Draining: '清空緊：做緊手頭上嘅執行，唔再接受新嘅。',
      Cordoned: '已封鎖：唔接受新嘅執行；現有執行照常繼續。',
      Lost: '失聯：錯過咗心跳。佢嘅執行會重新入隊或者標為失敗。',
      Offline: '離線：已經正常關閉，冇持有任何執行。'
    },
    usageQuotaScope: {"Tenant": "租用戶. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "Agent": "代理程式. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "Deployment": "部署. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。"},
    harnessType: {
      ClaudeCode: 'Anthropic Claude Code CLI，以無介面模式運行，輸出 stream-JSON。',
      Codex: 'OpenAI Codex CLI，用 exec 運行，輸出 JSONL。',
      Mux: 'Mux CLI，輸出 JSONL；可以用本機同託管嘅模型端點。',
      GeminiCli: 'Google Gemini CLI，輸出 stream-JSON。',
      Generic: '任何其他指令行代理程式，完全由 連線描述。'
    },
    agentKind: {
      Hosted: '託管：Garrison 自己透過工作節點上嘅部署運行呢個代理程式。',
      Remote: '遠端：代理程式喺其他地方運行，Garrison 將呼叫轉發去佢嘅 A2A 或 MCP 端點。'
    },
    secretStatus: {
      Ok: '就 Garrison 所知，呢個憑證用得。設定新數值之後，機密一定會返到呢個狀態。',
      NeedsReauthentication: 'OpenAI 已經永久拒絕咗儲存咗嘅 ChatGPT 登入，例如佢嘅更新權杖已經用過。用緊呢個機密嘅執行會一直失敗，直至你用新嘅登入換咗佢嘅數值。'
    },
    secretKind: {
      AnthropicApiKey: 'Anthropic API 金鑰，由 Claude Code 設定檔以 ANTHROPIC_API_KEY 注入。',
      ClaudeCodeOAuthToken: 'Claude Code 訂閱權杖。喺共用伺服器用之前，請先睇清楚供應商條款。',
      OpenAiApiKey: '畀 Codex 或其他以 OpenAI 為後端嘅 Harness 用嘅 OpenAI API 金鑰。',
      CodexAuthJson: 'Codex auth.json 檔案嘅內容，會寫入執行嘅 HOME 目錄。',
      GeminiApiKey: '畀 Gemini CLI 用嘅 Google Gemini API 金鑰。',
      GenericEnv: '任何打算放入環境變數嘅數值。',
      GenericFile: '任何打算寫入檔案嘅數值。',
      BearerToken: 'Bearer 權杖，通常用喺 MCP 伺服器嘅 Authorization 標頭。',
      BasicAuth: '用嚟做基本驗證嘅用戶名稱同密碼。',
      GitCredential: '工作區用嚟複製私人 Git 儲存庫嘅權杖或密碼。'
    },
    workspaceKind: {
      Empty: '每個執行都喺一個新嘅空白目錄開始。',
      GitRepository: '每個執行都由一個全新複製嘅 Git 儲存庫開始。',
      Seeded: '每個執行開始時都有範本列出嘅檔案。',
      PersistentVolume: '每次執行都會將一個已經存在嘅 PersistentVolumeClaim 掛載做工作區，所以檔案會喺執行之間保留。需要 Kubernetes Job 執行器。'
    },
    runExecutor: {
      Process: 'Harness 以 worker 嘅子程序形式喺 worker 嘅容器入面執行，有自己嘅工作、home 同設定目錄。',
      KubernetesJob: 'Worker 每次執行都會開一個 Kubernetes Job：harness 喺自己嘅 Pod 入面執行，冇 Kubernetes 或者 Garrison 憑證，根檔案系統唯讀，並受部署嘅資源上限限制。'
    },
    promptTemplateKind: {
      System: '系統提示：設定代理程式嘅常設指示。',
      Task: '任務提示：將呼叫方嘅訊息包裝成 Harness 收到嘅內容。',
      Fragment: '可重用嘅片段，其他範本用 {{> name}} 引入。',
      ToolDescription: '將代理程式描述成 MCP 工具或者 A2A 技能嘅文字。',
      ConfigFile: '產生出嚟嘅設定檔內容，例如 MCP 設定。',
      Other: '連線渲染嘅任何其他文字。'
    },
    mcpTransport: {
      Http: 'Garrison 同 Harness 透過 URL 用可串流 HTTP 連接伺服器。',
      Stdio: 'Harness 以本機程序啟動伺服器，透過 stdin 同 stdout 同佢溝通。'
    },
    permissionType: {
      Permit: '允許：准許列出嘅操作。',
      Deny: '拒絕：封鎖列出嘅操作，就算有其他權限允許都一樣。'
    },
    artifactStoreKind: {
      Database: '成品儲存喺 Garrison 資料庫。簡單，但最適合細檔案。',
      Filesystem: '成品會寫入伺服器存取得到嘅目錄。',
      S3: '成品會上載到兼容 S3 嘅儲存桶。'
    },
    manifestApplyResult: {
      Created: '呢份文件建立咗一筆新記錄。',
      Updated: '呢份文件修改咗一筆現有記錄。',
      Unchanged: '記錄本身已經同呢份文件一致，所以冇改到任何嘢。',
      Failed: '呢份文件驗證失敗。清單入面乜都冇寫入。',
      Validated: '試行：呢份文件有效，會被套用。'
    },
    auditEventType: {
      ApprovalDecided: '有人允許或者拒絕咗一個等候中嘅工具呼叫。記錄會列出工具、執行同原因。',
      AuthSuccess: '有人成功登入，或者成功驗證咗一個請求。',
      AuthFailure: '有一次登入或驗證失敗。重複失敗可能代表有人喺度估密碼。',
      SessionIssued: '發出咗一個工作階段權杖。',
      SessionRevoked: '撤銷咗一個工作階段權杖，例如因為登出。',
      CredentialCreated: '建立咗一條新嘅存取金鑰。',
      CredentialRotated: '一條存取金鑰嘅密鑰被替換咗。',
      CredentialUsed: '有存取金鑰用咗嚟驗證身份。',
      AuthorizationDenied: '有請求因為呼叫方冇權限而被拒絕。',
      AuthorizationBypass: '有請求透過略過規則跳過咗授權，例如系統管理員。',
      RoleChanged: '有角色被建立、修改或者刪除。',
      PermissionChanged: '有權限被建立、修改或者刪除。',
      AssignmentChanged: '有角色指派被建立、修改或者刪除。',
      ConfigurationChanged: '有代理程式、部署、設定檔、範本或其他配置記錄改咗。',
      SecretChanged: '有機密被建立、修改、輪換或者刪除。',
      SettingsChanged: '伺服器設定改咗。',
      RestartRequested: '有人要求伺服器重新啟動。',
      ManifestApplied: '有清單套用咗到租用戶。',
      NodeRegistered: '有工作節點向控制平面登記咗。',
      NodeStatusChanged: '有工作節點被封鎖、清空、失聯或者恢復咗。',
      RunCancelled: '有執行被用戶、存取金鑰或者佢嘅上層執行取消咗。',
      ConversationDeleted: '有人刪除了一個對話。佢嘅各輪作為一般執行保留。'
    },
    conversationFallbackReason: {
      AffinityNodeLost: '保存對話嘅節點已唔再就緒（遺失、清空中、已隔離或已刪除），因此由另一個節點領取了呢一輪。',
      AffinityWaitExpired: '保存對話嘅節點保持就緒，但冇在 Runtime.ConversationAffinityWaitMs 內領取呢一輪，因此由另一個節點領取。',
      WorkspaceLost: '節點領取了呢一輪，但對話嘅工作區和主目錄已不在該節點上。',
      SessionMissing: '存在先前嘅輪次，但冇一輪回報可恢復嘅 Harness 工作階段，例如佢哋都在早期失敗了。',
      HarnessChanged: '自記錄工作階段以來，部署嘅 連線已變更，新嘅連線冇辦法恢復該工作階段。',
      ResumeUnsupported: '部署嘅 連線唔支援恢復工作階段，因此後續每一輪都從紀錄開始。',
      ExecutorWithoutState: '呢一輪以 Kubernetes Job 執行，每次都從空嘅主目錄開始，因此後續每一輪都從紀錄開始。'
    }
  },
  resources: {
    approvals: {
      createdUtc: 'Harness 問嘅時間。將滑鼠停喺數值上面就可以睇到確實時間。',
      agentName: '佢嘅執行要求做呢個工具呼叫嘅代理程式，可以打開睇詳情。',
      toolName: 'Harness 想用嘅工具，例如 Bash、Edit、WebFetch 或者 MCP 工具。',
      summary: '呢個呼叫嘅一行摘要：指令、URL、路徑或者查詢，機密已經遮蓋咗。',
      status: '決定之前係「等候中」，之後係「已批准」、「已拒絕」、「已過期」（逾時）或者「已取消」（執行停咗）。',
      decision: '決定咗之後係「允許」或者「拒絕」；批核仲等緊嘅時候係空白。',
      decisionSource: '由咩決定：規則、部署預設、人手、逾時或者已停止嘅執行。',
      decidedBy: '由人決定嘅時候，呢度顯示做決定嘅人或者存取金鑰；其他情況係空白。',
      expiresUtc: '等候中嘅批核幾時會逾時，到時就會套用部署設定嘅逾時決定。',
      kind: '工具呼叫（Claude Code）、指令或者檔案變更（Codex app-server）。',
      harnessType: '提出要求嘅 Harness：Claude Code 或者 Codex。',
      runId: '提出要求嘅執行。打開佢就可以睇呢個呼叫前後嘅對話記錄。',
      rootRunId: '如果提出要求嘅執行係委派出嚟嘅，呢個就係委派樹最頂層嘅執行。',
      deploymentId: '用佢嘅規則評估呢個呼叫嘅部署。記住咗嘅規則會加落佢度。',
      leaseEpoch: '提出要求嗰次執行嘗試嘅租約世代，確保決定唔會送到之後嘅嘗試。',
      requestedUtc: 'Harness 要求權限嘅時間，將滑鼠停喺數值上面就睇到確實時間。',
      decidedUtc: '做決定嘅時間，將滑鼠停喺數值上面就可以睇到確實時間。',
      waitMs: '呢個工具呼叫由 Harness 提出要求到有決定之間等咗幾耐。',
      timeoutDecision: '如果批核到期之前冇人決定會點，呢個值嚟自部署設定。',
      toolCallId: 'Harness 自己畀呢個工具呼叫嘅 ID，用嚟喺對話記錄度搵返對應嘅呼叫。',
      reason: '做決定嘅人寫低嘅備註（如果有），拒絕嘅話亦會傳畀代理程式。',
      inputPreview: 'Harness 傳送嘅工具輸入，以 JSON 顯示，機密同似 Token 嘅數值都遮蓋咗。',
      rulePattern: '當規則決定咗呢個呼叫或者要求問人嘅時候，符合呢個呼叫嘅部署規則。',
      ruleId: '符合呢個呼叫嘅部署規則 ID，可以用嚟喺部署嘅批核規則度搵返佢。',
      suggestedRule: '一條會符合呢個呼叫嘅規則。「記住做規則」會預先填好佢。',
      rememberedRuleId: '用「記住」決定呢個批核嗰陣，加咗落部署嘅規則 ID。',
      id: '批核識別碼（apr_...），畀 API 同 MCP 工具用。',
      actions: {
        allow: '允許呢個等候中嘅工具呼叫，可以附上原因，亦可以揀記住做規則。',
        deny: '拒絕呢個等候中嘅工具呼叫，可以附上原因，亦可以揀記住做規則。',
        openRun: '打開提出要求嘅執行，睇呢個工具呼叫前後嘅對話記錄。'
      }
    },
    tenants: {
      add: '建立新租用戶：一個獨立空間，有自己嘅用戶、代理程式、機密同執行。',
      name: '租用戶嘅顯示名稱。登入嗰陣大家係用租用戶 ID 嚟揀。',
      description: '呢個租用戶係畀邊個或者做咩用，例如某個團隊或客戶。',
      active: '停用咗嘅租用戶唔可以登入或者執行代理程式。佢嘅資料會保留。'
    },
    users: {
      add: '建立一個用電郵同密碼登入嘅人。之後用角色指派畀佢存取權。',
      email: '呢個人登入用嘅地址。喺租用戶入面必須唯一。',
      name: '名同姓，會喺審計記錄同列表顯示。',
      role: '帳戶嘅管理員級別。一般用戶經角色指派獲得存取權。',
      password: '登入密碼。編輯嗰陣留空就會保留現有密碼。',
      firstName: '名，會喺列表同審計記錄顯示。',
      lastName: '姓，會喺列表同審計記錄顯示。',
      isTenantAdmin: '租用戶管理員可以管理呢個租用戶入面所有嘢，包括用戶同機密。',
      isAdmin: '系統管理員管理所有租用戶，並且略過授權。唔好隨便畀。',
      active: '停用咗嘅用戶唔可以登入，佢嘅存取金鑰亦會失效。',
      actions: { permissions: '顯示呢個用戶合併晒所有角色同指派之後最終擁有嘅每一項權限。' }
    },
    credentials: {
      add: '為腳本、SDK 或服務建立存取金鑰。儲存之後密鑰只會顯示一次。',
      name: '呢條金鑰嘅用途，例如 ci-pipeline。方便你輪換或刪除之前搵返佢。',
      accessKey: '金鑰嘅公開部分，每個請求都會一齊傳送。可以安全咁儲存喺配置入面。',
      secretKeyLast4: '密鑰嘅最後四個字元，等你唔使睇到密鑰都可以核對係邊條金鑰。',
      userId: '擁有呢條金鑰嘅用戶。金鑰嘅權限永遠唔會超過佢嘅擁有者。',
      lastUsedUtc: '金鑰最後一次驗證請求嘅時間。日期好舊即係冇用緊，可以刪除。',
      authMode: '金鑰可以點樣驗證：直接傳送、每個請求簽署、換取工作階段，或者以上任何一種（Hybrid）。',
      expiresUtc: '過咗呢個時間金鑰就會失效。留空即係永不過期。',
      active: '停用咗嘅金鑰會被拒絕但會保留，你可以再啟用佢。',
      actions: {
        rotate: '用新密鑰取代舊密鑰。舊密鑰即刻失效；新密鑰只會顯示一次。',
        permissions: '顯示呢條金鑰合併擁有者、角色同指派之後最終擁有嘅每一項權限。'
      }
    },
    roles: {
      add: '建立自訂角色，然後加入權限，再指派畀用戶或者金鑰。',
      name: '指派角色嗰陣大家睇到嘅名稱，例如 Release Operator。',
      description: '呢個角色做咩用，應該畀邊個。',
      active: '停用咗嘅角色乜權限都唔會授予，就算已經指派咗都一樣。',
      actions: { clone: '將呢個內置角色複製一份可以編輯嘅版本，等你自行調整。' }
    },
    permissions: {
      add: '建立一條允許或拒絕對資源類型進行操作嘅規則。',
      name: '規則嘅簡短名稱，喺你組合角色嗰陣顯示。',
      permissionType: '「允許」會准許下面嘅操作。「拒絕」會封鎖佢哋，而且永遠凌駕「允許」。',
      resourceTypes: '規則涵蓋邊啲記錄類型。All 即係涵蓋所有類型。',
      operationTypes: '規則涵蓋邊啲操作，例如 Read、Create 或 Execute（調用）。',
      active: '停用咗嘅權限冇任何效果。'
    },
    userAssignments: {
      add: '畀用戶一個角色，範圍可以係成個租用戶或者某一筆指定記錄。',
      userId: '獲得呢個角色嘅人。',
      roleName: '授予嘅角色。呢個人會得到角色入面每一項權限。',
      roleId: '要授予嘅角色。呢個人會得到角色入面每一項權限。',
      resourceScope: '「租用戶」會將角色套用到所有記錄。「資源」會將範圍限制喺下面指名嗰一筆記錄。',
      resourceId: '角色套用到嗰一筆記錄嘅識別碼，例如某個代理程式 ID。',
      inheritsToChildren: '將角色套用到租用戶入面每一筆記錄，包括之後先建立嘅記錄。',
      active: '停用咗嘅指派唔會授予任何權限，但會保留。'
    },
    credentialAssignments: {
      add: '畀存取金鑰一個角色，範圍可以係成個租用戶或者某一筆指定記錄。',
      credentialId: '獲得呢個角色嘅存取金鑰。佢嘅權限仍然唔可以超過佢嘅擁有者。',
      roleName: '授予呢條金鑰嘅角色。',
      roleId: '要授予嘅角色。揀一個剛好夠自動化完成工作、範圍最窄嘅角色。',
      resourceScope: '「租用戶」會將角色套用到所有記錄。「資源」會將範圍限制喺下面指名嗰一筆記錄。',
      resourceId: '角色套用到嗰一筆記錄嘅識別碼，例如某個 CI 工作可以調用嘅嗰一個代理程式。',
      inheritsToChildren: '將角色套用到租用戶入面每一筆記錄，包括之後先建立嘅記錄。',
      active: '停用咗嘅指派唔會授予任何權限，但會保留。'
    },
    harnessProfiles: {
      add: '描述一種以無介面模式啟動 CLI 代理程式嘅新方法。通常複製一個內置設定檔會易啲。',
      name: '設定檔名稱。部署用呢個名嚟揀設定檔。builtin/ 前綴係保留咗嘅。',
      harnessType: '呢個設定檔啟動邊種 Harness。工作節點會公佈佢哋可以運行嘅類型，排程放置就係根據呢個。',
      executable: '喺工作節點上面運行嘅指令，可以喺 PATH 度搵到或者用絕對路徑，例如 claude。',
      outputParser: 'Harness 嘅輸出點樣變成對話記錄事件同最終結果。',
      description: '呢個設定檔有咩特別，例如佢加咗邊啲旗標。',
      probeArguments: '唔使用 Token 嘅版本檢查參數，例如 --version。工作節點啟動嗰陣會運行佢。',
      active: '停用咗嘅設定檔唔可以畀新嘅執行用。',
      arguments: '有次序嘅指令行參數。每個都係範本，可以因條件而略過，亦可以按列表重複。',
      argumentsItems: {
        template: '單一參數嘅文字，例如 --model 或 {{deployment.model}}。',
        condition: '範本表達式；如果渲染出嚟係空白或者 false，就會略過呢個參數。',
        repeatOver: '列表變數嘅名稱；每個元素都會輸出一次呢個參數。'
      },
      promptDelivery: '任務提示點樣去到 Harness：經標準輸入、作為參數，或者放喺檔案入面。',
      promptArgumentTemplate: '提示唔係經標準輸入傳送時，所用嘅參數或者檔案名稱。',
      systemPromptDelivery: '系統提示點樣去到 Harness：檔案、參數、環境變數、加喺任務前面，或者完全唔傳。',
      systemPromptTarget: '攜帶系統提示嘅旗標、變數或者檔案名稱。',
      mcpConfigFormat: '呢個 Harness 讀邊種 MCP 設定格式。Garrison 會用呢個格式寫入執行綁定咗嘅 MCP 伺服器。',
      mcpConfigFileName: '產生出嚟嘅 MCP 設定檔名稱，位於執行設定目錄入面。',
      environment: '程序嘅環境變數。數值係範本；{{secret.alias}} 會引入已綁定嘅機密。',
      environmentItems: {
        name: '變數名稱，例如 ANTHROPIC_API_KEY。',
        valueTemplate: '數值嘅範本。憑證用 {{secret.alias}}。',
        condition: '範本表達式；如果渲染出嚟係空白或者 false，就唔會設定呢個變數。',
        isSecret: '將數值當係機密處理：永遠唔會記錄落日誌，喺預覽入面會遮蓋。'
      },
      files: '啟動之前寫入嘅檔案，例如設定檔或者 auth.json。',
      filesItems: FILE_ITEMS,
      credentialEnvironmentAllowlist: '呢個 Harness 可以由機密填入嘅環境變數名稱。其他一律拒絕。',
      genericTextField: '每行輸出入面助理文字嘅 JSON 路徑，畀 Generic JSONL 解析器用。',
      genericFinalField: '最終結果文字嘅 JSON 路徑，畀 Generic JSONL 解析器用。',
      genericSuccessField: '表示執行有冇成功嘅 JSON 路徑，畀 Generic JSONL 解析器用。',
      genericSuccessValue: '成功路徑上代表執行成功嘅數值，例如 true。',
      resultSource: '最終答案嚟自邊度：解析器嘅最終事件、最後訊息檔案，或者成個標準輸出。',
      resultFileName: '結果來源係檔案時，Harness 寫入最後訊息嘅檔案名稱。',
      successPolicy: '點樣判斷成功：睇解析器最終事件、睇結束碼，或者兩樣都睇。',
      successExitCodes: '政策用結束碼時算做成功嘅結束碼。每行一個。',
      defaultTimeoutSeconds: '部署冇設定時嘅執行期限（秒）。介乎 5 至 86400。',
      killGraceSeconds: '要求程序停止之後，等幾多秒先強制結束佢成個程序樹。介乎 0 至 60。',
      maxOutputBytes: '執行最多可以產生幾多標準輸出，超過就會以「輸出超出上限」失敗。',
      stderrTailBytes: '保留標準錯誤結尾幾多內容，畀執行詳細資料頁顯示。',
      isolateHome: '畀每個執行一個獨立嘅 HOME 目錄，咁 Harness 設定同快取就永遠唔會喺執行之間洩漏。',
      supportsResume: '呢個 Harness 可唔可以恢復之前嘅工作階段。對話功能會用到。',
      steps: {
        basics: '名稱、Harness 類型、執行檔同版本探測。',
        invocation: '參數、提示傳遞方式、MCP 設定、環境變數同檔案。',
        output: '輸出點樣解析，同埋點樣判斷成功。',
        limits: '逾時、輸出上限同 HOME 隔離。'
      },
      actions: { clone: '喺你嘅租用戶複製一份可以編輯嘅設定檔，名稱會加上 -custom 後綴。' }
    },
    promptTemplates: {
      actions: { clone: '用你揀嘅新名複製呢個範本，然後喺編輯器打開副本。' },
      add: '喺有即時預覽嘅編輯器寫一個新嘅提示範本。每次儲存都會變成一個版本。',
      name: '範本名稱，喺租用戶入面唔可以重複。部署用 ID 綁定範本，所以改名唔會影響綁定；引入就用名稱參照。',
      kind: '範本嘅用途：系統提示、任務包裝、片段、工具描述，或者設定檔。',
      currentVersion: '最新儲存嘅版本。部署可以固定一個版本，或者跟住最新版本。',
      description: '範本做咩，同埋喺邊度用到。'
    },
    mcpServers: {
      add: '登記一個 MCP 伺服器，等部署可以綁定佢，部署嘅代理程式就可以用佢嘅工具。',
      name: '伺服器名稱。部署用呢個名綁定佢，並且畀佢一個別名。',
      transport: 'HTTP 伺服器經 URL 連接；stdio 伺服器由 Harness 以本機程序啟動。',
      endpoint: '點樣連接伺服器：佢嘅 URL 同路徑，或者 stdio 伺服器嘅指令。',
      required: '開咗之後，如果連唔到呢個伺服器或者佢必需嘅工具，執行喺啟動之前就會失敗。',
      description: '呢個伺服器提供咩工具，邊啲代理程式應該用佢。',
      url: '工作節點連接伺服器用嘅基本 URL，唔包括 MCP 路徑。',
      path: '嗰部伺服器上 MCP 端點嘅路徑，通常係 /mcp。',
      headers: '傳送畀伺服器嘅 HTTP 標頭，例如 Authorization。數值可以用 {{secret.alias}}。',
      headersItems: {
        name: '標頭名稱，例如 Authorization。',
        valueTemplate: '標頭數值範本，例如 Bearer {{secret.github}}。'
      },
      command: '喺工作節點上啟動 stdio 伺服器嘅執行檔。',
      arguments: 'stdio 伺服器指令嘅參數，每行一個。',
      environment: 'stdio 伺服器程序嘅環境變數。數值可以用 {{secret.alias}}。',
      environmentItems: {
        name: '伺服器程序嘅變數名稱。',
        valueTemplate: '數值範本。憑證用 {{secret.alias}}。'
      },
      requiredTools: '呢個伺服器上必須有嘅工具。工作節點會喺啟動前檢查，缺少任何一個執行就會失敗。',
      toolTimeoutSeconds: '單一工具呼叫最多可以用幾耐，超過 Harness 就會放棄。',
      active: '停用咗嘅伺服器唔會包括喺新嘅執行入面，就算部署有綁定都一樣。',
      actions: { test: '即刻連接伺服器並列出佢嘅工具，檢查地址同憑證啱唔啱。' }
    },
    secrets: {
      status: '儲存咗嘅憑證仲用唔用得。Codex 登入更新唔到嘅時候，Garrison 會標示佢要重新驗證。',
      accessTokenExpiresUtc: '儲存咗嘅 Codex ChatGPT 登入入面嘅存取權杖幾時到期。Garrison 會喺之前更新佢，再將新權杖寫返入機密。',
      refreshedUtc: 'Garrison 上次自己更新呢個 Codex 登入嘅時間。執行永遠只會收到冇更新權杖嘅副本。',
      statusMessage: '提供者報告嘅登入用唔到原因。',
      statusUtc: 'Garrison 發現個登入再更新唔到嘅時間。',
      add: '儲存新嘅憑證，例如 API 金鑰或權杖，靜態時會加密。部署用別名引用佢；儲存之後數值唔會再顯示。',
      name: '機密名稱。部署用呢個名揀機密，並且畀佢一個別名。',
      kind: '呢個係邊類憑證。內置設定檔靠呢個類型知道要填入邊個變數或者檔案。',
      valueLast4: '已儲存數值嘅最後四個字元，等你唔使顯示出嚟都分得出係邊個機密。',
      rotatedUtc: '數值最後一次設定或輪換嘅時間。',
      expiresUtc: '參考用嘅到期日。喺呢個日期之前輪換數值。',
      description: '數值嚟自邊度，邊啲代理程式需要佢。',
      value: '機密數值。儲存時會加密，之後永遠讀唔返，只可以取代。',
      newValue: '替換嘅數值。儲存之後編譯嘅每個執行都會用新數值。',
      active: '停用咗嘅機密唔會注入執行。',
      saveValue: '加密並儲存新數值。舊數值會被丟棄，冇得恢復。',
      actions: {
        setValue: '用你輸入嘅新數值取代已儲存嘅數值。舊數值冇得恢復。',
        rotate: '換入新數值並記錄輪換時間，例如供應商發咗新金鑰之後。'
      }
    },
    workspaces: {
      add: '定義執行嘅工作目錄點樣準備：空白、由 Git 複製，或者預先放好檔案。',
      name: '範本名稱。部署用呢個名揀工作區範本。',
      kind: '「空白」由空目錄開始，「Git 儲存庫」會複製儲存庫，「預置檔案」會寫入下面列出嘅檔案。',
      gitUrl: '每個執行都要複製嘅儲存庫。私人儲存庫需要 Git 憑證機密。',
      retention: '執行之後目錄點處理：刪除、保留，或者只喺執行失敗時保留。',
      description: '工作區有咩內容，邊啲代理程式會用。',
      gitRef: '要簽出嘅分支、標籤或者 commit。留空就用預設分支。',
      gitDepth: '要攞幾多個 commit。1 最快；0 會攞晒成個歷史。',
      gitCredentialSecretId: '存放複製私人儲存庫所用權杖或密碼嘅機密。',
      persistentVolumeClaim: '掛載喺工作區路徑嘅 PersistentVolumeClaim 名稱。佢一定要已經喺執行命名空間入面存在；Garrison 永遠唔會建立或者刪除佢。',
      files: '執行開始之前寫入工作區嘅檔案。',
      filesItems: {
        path: '檔案相對於工作區根目錄嘅路徑。',
        content: '檔案嘅文字內容。'
      },
      active: '停用咗嘅範本唔可以畀新嘅執行用。'
    },
    modelPrices: {"add": "為執行器同實際使用嘅精確模型名稱新增價格。唔會預設供應商費率。", "name": "呢個租戶內識別價格設定項目嘅唯一名稱。", "description": "操作員關於費率來源同生效日期嘅說明。", "active": "停用咗嘅價格唔會使用。編輯或刪除價格唔會改變已儲存嘅執行費用。", "model": "請輸入1至256個字元、冇控制字元嘅精確模型名稱。", "harnessType": "呢啲費率對應嘅權杖計數方式同精確模型名稱所屬嘅執行器。", "inputUsdPerMillion": "輸入美元 / 百萬權杖. 請輸入0至1,000,000,000之間嘅有限費率。零係有效值。", "outputUsdPerMillion": "輸出美元 / 百萬權杖. 請輸入0至1,000,000,000之間嘅有限費率。零係有效值。", "cachedInputUsdPerMillion": "留空會用對應嘅輸入或輸出費率。零代表免費。", "reasoningUsdPerMillion": "留空會用對應嘅輸入或輸出費率。零代表免費。", "inputIncludesCachedTokens": "輸入計數包含快取權杖時啟用。Claude Code會分開報告快取讀取，應該停用呢項。", "outputIncludesReasoningTokens": "輸出計數包含推理權杖時啟用。先扣除已包含嘅子計數，再套用單獨費率。"},
    usageQuotas: {"add": "為租戶、代理或者部署新增配額。留空嘅限制代表無限制。", "name": "名稱. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "description": "描述. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "active": "啟用. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "scope": "租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "resourceId": "為租戶、代理或者部署新增配額。留空嘅限制代表無限制。", "dailyRunLimit": "每UTC日執行數. 留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。", "dailyTokenLimit": "每UTC日權杖數. 留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。", "dailyCostUsdLimit": "每UTC日已知美元. 留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。", "maxConcurrentRuns": "最多活躍執行數. 留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。", "actions": {"usage": "每日使用量. 每UTC日執行數. 留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。"}, "usage": {"windowStartUtc": "視窗開始 (UTC). 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "windowEndUtc": "每日重設 (UTC). 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "runsUsed": "已接收執行. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "tokensUsed": "已完成權杖數. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "costUsd": "已知費用 (USD). 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "unknownCostRuns": "缺少費用嘅執行. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "activeRuns": "活躍執行. 租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。"}, "enforcementEnabled": "預設關閉。明確啟用之後，先會喺達到限制時拒絕執行，同降低支援嘅執行器預算。關閉時只記錄使用量，唔影響執行。"},
    artifactStores: {
      add: '為執行產生嘅檔案建立一個目的地，等佢哋喺執行工作區消失之後仲保留到。',
      name: '存放區名稱。部署用呢個名揀成品存放區。',
      kind: '檔案放喺邊度：Garrison 資料庫、檔案系統目錄，或者 S3 儲存桶。',
      description: '呢度存放啲乜，應該保留幾耐。',
      active: '停用咗嘅存放區唔會再收新成品。'
    },
    agents: {
      add: '建立一個新嘅代理程式身份。要為佢加最少一個部署，佢先會做嘢。',
      name: '符合 DNS 規則嘅名稱，呼叫方用佢經 REST、MCP 同 A2A 調用代理程式。只可以用細楷字母、數字同連字號。',
      displayName: '喺控制台同 A2A 代理程式卡顯示嘅易記名稱。',
      kind: '「託管」代理程式喺呢度透過部署運行。「遠端」代理程式喺其他地方運行，經佢嘅端點呼叫。',
      exposure: '邊啲協定會公佈呢個代理程式：A2A 會畀佢一張代理程式卡；MCP 會令佢成為 MCP 用戶端嘅工具。',
      delegationMode: '呢個代理程式嘅執行可以調用邊啲其他代理程式：冇、允許清單入面嘅，或者任何代理程式。',
      tags: '用嚟搵同分組代理程式嘅標籤。佢哋唔會影響代理程式點樣運行。',
      description: '用淺白文字講代理程式做咩。呼叫方同 A2A 卡都會睇到，所以要寫畀佢哋睇。',
      agentVersion: 'A2A 卡入面公佈嘅版本字串。代理程式行為改咗就要改佢。',
      remoteProtocol: 'Garrison 點樣呼叫遠端代理程式：A2A 或 MCP。',
      remoteEndpointUrl: '遠端代理程式 A2A 或 MCP 端點嘅地址。',
      exposeA2A: '發佈 A2A 代理程式卡，等其他 A2A 代理程式可以發現同呼叫呢個代理程式。',
      exposeMcpTool: '喺 Garrison 嘅 MCP 伺服器上將呢個代理程式提供成獨立工具，等 MCP 用戶端可以直接呼叫佢。',
      mcpToolName: 'MCP 用戶端睇到嘅工具名稱。留空就用代理程式名稱。',
      skills: '代理程式卡入面列出嘅 A2A 技能。佢哋描述呼叫方可以要求啲乜。',
      skillsItems: {
        skillId: 'A2A 卡入面技能嘅固定識別碼。',
        name: '顯示畀 A2A 呼叫方睇嘅簡短技能名稱。',
        description: '技能做咩，寫畀呼叫嘅代理程式睇。'
      },
      inputMode: 'Text 接受純文字訊息。Structured 要求輸入符合輸入 JSON Schema。',
      inputSchema: "代理輸入嘅 JSON 結構。設定咗之後，每次呼叫嘅輸入都一定要係符合佢嘅 JSON 文件，呼叫頁面會顯示根據佢整出嚟嘅表格。",
      outputSchema: '結果必須符合嘅 JSON Schema。Garrison 會驗證輸出，唔啱就用修復提示重試一次。',
      delegationAllowList: '委派用允許清單時，呢個代理程式可以呼叫嘅代理程式。',
      delegationMaxDepth: '喺呢個代理程式之下，代理程式之間嘅呼叫最多可以有幾多層。介乎 0 至 10。',
      delegationAllowRecursion: '容許同一個代理程式喺同一條呼叫鏈出現兩次。熄咗可以防止迴圈。',
      active: '停用咗嘅代理程式唔可以被調用。',
      sections: {
        identity: '代理程式係乜：佢嘅名稱、描述、類型同版本。',
        exposure: '邊啲協定公佈呢個代理程式，佢列出咗咩技能。',
        io: '代理程式接受咩輸入，必須返回咩輸出。',
        delegation: '呢個代理程式可唔可以呼叫其他代理程式，可以去到幾深。'
      }
    },
    deployments: {
      approvalsEnabled: '令 Harness 喺工具呼叫之前先問。下面啲規則會決定大部分呼叫；其餘嘅會喺批核收件匣度等人處理。只適用於 Claude Code 同 Codex app-server 設定檔。',
      approvalDefaultAction: '冇規則符合某個工具呼叫嘅時候會點：允許、拒絕，定係問人。',
      approvalTimeoutSeconds: '一個呼叫等人處理幾耐之後就套用逾時決定，由 10 至 3,600 秒。',
      approvalTimeoutDecision: '冇人及時回應嘅時候套用嘅決定。「允許」(預設)會喺逾時之後自動批准呼叫；「拒絕」會阻止呼叫。',
      approvalRules: '用 Claude Code 語法、有次序嘅規則。「拒絕」凌駕「問人」，「問人」凌駕「允許」；同一個動作入面會報告第一個符合嘅規則。',
      approvalRulesItems: {
        action: '符合呢條規則嘅工具呼叫會得到咩結果：允許、拒絕，或者問人。',
        pattern: 'Claude Code 規則，例如 Bash(npm test)、Bash(npm run *)、Edit(src/**)、Read、WebFetch(domain:example.com) 或者 mcp__github__*。',
        inputPattern: '可選嘅 .NET 正規表達式，工具輸入 JSON 都要符合，可以做到比模式更精細嘅控制。',
        description: '講明點解要有呢條規則，等日後負責維護佢嘅人都睇得明。'
      },
      approvalTest: '用部署已儲存嘅規則試一個工具呼叫，睇下佢會俾允許、拒絕，定係交畀人決定。',
      add: '建立部署：代理程式實際嘅運行方式，包括 連線、模型、提示同資源。',
      name: '部署名稱，喺租用戶入面唯一，例如 reviewer-claude。',
      agentId: '呢個部署運行嘅代理程式。調用嗰個代理程式時可能會揀中呢個部署。',
      harnessProfileId: '啟動 CLI 嘅 連線，例如 builtin/claude-code。',
      model: '傳畀 Harness 嘅模型名稱，例如 sonnet 或 gpt-5。範本可以用 deployment.model 讀取。',
      weight: '喺代理程式啟用中嘅部署之間嘅流量權重。權重 300 嘅部署收到嘅呼叫係權重 100 嘅三倍。',
      configVersion: '每次修改都會遞增。每個執行都會記錄佢係由邊個版本編譯出嚟。',
      description: '呢個部署同代理程式其他部署有咩分別，例如用平啲嘅模型。',
      active: '停用咗嘅部署唔會收到按權重分配嘅流量，但呼叫方仍然可以明確指名用佢。',
      fallbackModel: '主要模型超出負荷時改用嘅模型，前提係 Harness 支援。',
      effort: '傳畀支援嘅 Harness 嘅推理力度提示，例如 low、medium 或 high。',
      maxTurns: '一個執行最多可以有幾多個代理程式回合，超過 Harness 就會停止佢。',
      maxBudgetUsd: '每個執行嘅開支上限（美元），適用於會執行上限嘅 Harness。',
      parameters: '範本可以用 deployment.parameters.name 讀取嘅具名數值。',
      parametersItems: {
        name: '參數名稱，以 deployment.parameters.name 引用。',
        value: '預設值。只有列喺每次執行覆寫入面，呼叫方先可以覆寫佢。'
      },
      promptBindings: '每個角色（System、Task、DelegatedTask 等等）由邊個提示範本填入。',
      promptBindingsItems: {
        role: '呢個綁定填入嘅提示角色，例如 System 或 Task。',
        templateId: '嗰個角色用嘅範本。',
        pinnedVersion: '要固定嘅版本。留空就永遠用最新版本。'
      },
      resourceBindings: '呢個部署用嘅 MCP 伺服器同機密，每個都有一個畀範本用嘅別名。',
      resourceBindingsItems: {
        kind: '呢個綁定係 MCP 伺服器定係機密。',
        alias: '範本用嘅簡短名稱，例如 {{secret.anthropic}} 入面嘅 anthropic。',
        resourceId: '被綁定嘅 MCP 伺服器或機密。'
      },
      workspaceTemplateId: '每個執行嘅工作目錄點樣準備。留空即係一個全新嘅空白目錄。',
      artifactStoreId: '執行完成之後，佢哋產生嘅檔案上載去邊度。',
      argumentOverrides: '只對呢個部署修改 連線嘅參數：加喺後面、加喺前面、取代或者移除。',
      argumentOverridesItems: {
        operation: '要做咩：加喺後面、加喺前面、取代相符嘅參數，或者移除佢。',
        match: '要取代或者移除嘅現有參數。',
        template: '新嘅參數文字。可以用範本。',
        condition: '範本表達式；如果渲染出嚟係空白或者 false，就會略過呢個覆寫。'
      },
      environmentOverrides: '只對呢個部署加入或者取代嘅環境變數。',
      environmentOverridesItems: {
        name: '要加入或者取代嘅變數名稱。',
        valueTemplate: '數值範本。已綁定嘅機密用 {{secret.alias}}。',
        isSecret: '將數值當係機密處理：永遠唔會記錄落日誌，喺預覽入面會遮蓋。'
      },
      fileOverrides: '只對呢個部署加入或者取代嘅檔案。',
      fileOverridesItems: FILE_ITEMS,
      allowedRunOverrides: '呼叫方每次執行可以改、並且會經過驗證嘅參數。其他一律固定。',
      allowedRunOverridesItems: {
        name: '呼叫方每次執行可以設定嘅參數，例如 model 或 tone。',
        validation: '點樣檢查呼叫方嘅數值：任何值、一組數值、正規表達式，或者數字範圍。',
        pattern: '用逗號分隔嘅允許值、正規表達式，或者數字範圍嘅 min,max。'
      },
      nodePoolId: '只喺呢個節點池嘅節點上運行。留空就容許任何合資格嘅節點。',
      nodeSelector: '必須完全符合嘅節點標籤，例如 gpu=true。',
      nodeSelectorItems: {
        key: '節點必須有嘅標籤名稱。',
        value: '節點必須有嘅標籤數值。'
      },
      maxConcurrentRuns: '呢個部署喺所有節點上最多可以同時有幾多個執行。0 即係冇上限。',
      timeoutSeconds: '執行截止時間（秒）。留空就用 連線嘅預設值。叢集設定 Runtime.MaxRunSeconds 會限制每個執行，包括每次執行嘅時間限制。',
      maxAttempts: '一個執行總共最多可以試幾多次。介乎 1 至 10。',
      steps: {
        approvals: 'Harness 可以做邊啲工具呼叫、唔可以做邊啲，同埋邊啲要等人處理。',
        basics: '名稱、代理程式同流量權重。',
        harness: '連線、模型、限制同參數。',
        prompts: '每個提示角色由邊個範本填入。',
        resources: 'MCP 伺服器、機密、工作區同成品存放區。',
        overrides: '每個部署對參數、環境變數同檔案嘅修改，同埋呼叫方可以覆寫啲乜。',
        placement: '執行可以喺邊度運行，同時可以有幾多個。'
      },
      actions: {
        compilePreview: '用範例訊息編譯呢個部署，睇吓一個執行會得到嘅確實指令行、檔案同環境變數。',
        test: '打開「調用」頁並預先揀好呢個部署，傳一個真實訊息畀佢。'
      },
      repetitionGuard: '回答變成不停重複同一段短文字，或者得空白同標點嗰陣停止執行（結果係偵測到重複）。未設定就跟叢集預設值；剔或者唔剔個格就可以為呢個部署單獨設定。',
      maxAssistantChars: '一次執行喺 Garrison 停佢之前最多可以寫幾多個助理文字字元（結果係輸出超出上限）。0 即係唔設上限；留空就用叢集預設值。',
      noProgressSeconds: '冇工具呼叫進行緊嘅時候，如果咁多秒都冇文字、思考、工具呼叫或者工具結果，就停止執行（結果係冇進展）。0 即係熄咗佢；留空就用叢集預設值。',
      executor: '執行方式：程序（喺 worker 入面）或者 Kubernetes Job（每次執行一個 Pod，隔離更強）。留空就跟節點池嘅預設執行器，再唔係就用程序。',
      podCpuRequest: '執行 Pod 請求嘅 CPU，例如 250m。留空就用 worker 預設值。',
      podCpuLimit: '執行 Pod 最多可以用嘅 CPU，例如 2。留空就用 worker 預設值。',
      podMemoryRequest: '執行 Pod 請求嘅記憶體，例如 512Mi。留空就用 worker 預設值。',
      podMemoryLimit: '執行 Pod 最多可以用嘅記憶體，例如 4Gi。超過嘅執行會以「執行 Pod 失敗」結果停止。',
      podEphemeralStorageRequest: '執行 Pod 為工作區、home 同臨時檔案請求嘅本機磁碟，例如 1Gi。',
      podEphemeralStorageLimit: '執行 Pod 最多可以用嘅本機磁碟，例如 10Gi。超過嘅 Pod 會俾人驅逐，執行就會失敗。',
      useClusterDefault: '清除呢個部署自己嘅設定，等重複防護跟返叢集預設值。',
      sections: {
        guards: '執行防護會喺任何 Harness 上面盡早停止失控嘅執行。留空嘅每一項都會跟設定（執行階段）入面嘅叢集預設值。',
        execution: '揀執行喺邊度進行，如果係 Kubernetes Job 執行，就揀 Pod 嘅 CPU、記憶體同磁碟。'
      }
    },
    nodePools: {
      add: '建立節點池嚟將節點分組，亦可以選擇保留畀某啲租用戶。',
      name: '節點池名稱。節點登記時會加入節點池，部署可以要求用某個節點池。',
      description: '呢個節點池代表咩硬件或者用途。',
      tenants: '可以用呢個節點池嘅租用戶。留空即係所有租用戶。',
      defaultExecutor: '呢個池入面冇自己揀執行器嘅部署，佢哋嘅執行會用呢個執行器。留空即係程序。',
      active: '停用咗嘅節點池唔會接受新嘅執行。'
    },
    runs: {
      ...TELEMETRY,
      id: '執行識別碼。撳呢一行就可以打開對話記錄、結果同遙測數據。',
      agentName: '被調用嘅代理程式。每個執行一定屬於嗰個代理程式嘅其中一個部署。',
      status: '執行喺生命週期嘅邊個階段：排隊中、已租用、執行中，或者其中一個已完成狀態。',
      outcome: '執行點解結束，比狀態更詳細，例如「缺少憑證」。',
      harnessType: '執行呢個執行嘅 Harness，取自部署嘅設定檔。',
      leaseNodeName: '運行佢嘅工作節點。執行仲喺隊列時會留空。',
      depth: '呢個執行喺代理程式之間嘅呼叫有幾多層深。0 即係由呼叫方直接開始嘅執行。',
      createdUtc: '要求執行嘅時間。將滑鼠停喺數值上面可以睇準確時間。',
      actions: {
        cancel: '停止呢個執行。工作節點會終止 Harness 程序，執行會以「已取消」結束。',
        retry: '用同樣嘅輸入同部署開始一個新執行。原本嘅執行會保留。'
      },
      conversationId: '呢個執行所屬嘅對話及其輪次。唔屬於任何對話嘅執行此處為空。',
      conversationTurn: '呢個執行在對話中嘅位置，開始對話嘅那一輪為 1。'
    },
    nodes: {
      containerized: '工作節點係咪喺容器或者 Pod 入面執行，根據佢註冊嗰陣嘅回報。容器化工作節點上面嘅 Codex 執行預設用 danger-full-access 沙盒，因為容器本身就係隔離邊界。',
      name: '節點名稱，通常係工作節點嘅 Kubernetes Pod 名稱。',
      status: '節點會唔會接受新嘅執行。維護之前先封鎖或者清空節點。',
      capacity: '節點而家持有嘅執行數目，對比佢同時最多接受嘅數目。',
      harnesses: '節點喺啟動時探測到已安裝而且運作正常嘅 Harness。',
      executors: '節點提供嘅執行器。只有 worker 喺叢集入面執行而且有權建立 Job，先會出現 Kubernetes Job。',
      labels: '節點公佈嘅鍵值標籤。部署嘅節點選擇器會用佢哋嚟比對。',
      nodeVersion: '節點上工作節點軟件嘅版本。',
      lastHeartbeatUtc: '節點最後一次報到嘅時間。停止報到嘅節點會被標為失聯。',
      address: '節點回報嘅地址，只供參考。',
      maxConcurrentRuns: '呢個節點同時最多接受幾多個執行。',
      childReserveSlots: '淨係俾父執行等緊嘅委派執行用嘅額外位：呢個節點每有一個執行等緊子執行就開一個，最多咁多個。',
      maxResidentWaiters: '呢個節點同時最多可以有幾多個執行等緊委派執行。0 即係同容量一樣。超過嘅委派會以 DelegationCapacityExhausted 失敗。',
      activeRuns: '節點而家持有嘅執行。',
      capabilities: '每個 Harness 探測嘅結果：類型、偵測到嘅版本，同埋可唔可以用。',
      labelsItems: { key: '標籤名稱，由部署嘅節點選擇器比對。', value: '標籤數值，由部署嘅節點選擇器完全比對。' },
      capabilitiesItems: {
        harnessType: '探測檢查嘅 Harness。',
        detectedVersion: 'Harness 回報嘅版本字串。',
        available: '呢個 Harness 可唔可以喺呢個節點上運行。',
        detail: '探測輸出，Harness 唔可用嗰陣好有用。'
      },
      actions: {
        grafana: '喺新分頁打開 Grafana 嘅 Workers 儀表板，篩選到節點 {{node}}。',
        cordon: '唔再將新嘅執行送去呢個節點。已經喺上面嘅執行會照常完成。',
        uncordon: '畀呢個節點再次接受新嘅執行。',
        drain: '停止新嘅執行，等現有嘅完成，之後節點會變成閒置。關機之前用。',
        runs: '打開「執行」列表，篩選出呢個節點執行過嘅執行。'
      }
    },
    controlNodes: {
      name: '副本名稱：伺服器運行時用嘅節點 ID（GARRISON_NODE_ID，喺 Kubernetes 入面係 Pod 名稱）。',
      status: '副本嘅生命週期：啟動緊、就緒、清空緊或者離線。只有就緒嘅副本會處理流量。',
      version: '呢個副本運行緊嘅 Garrison 伺服器版本。只有喺滾動更新期間先應該會有唔同版本。',
      schemaVersion: '副本啟動時見到嘅資料庫結構版本。所有副本都應該回報同一個數字。',
      backplane: '呢個副本點樣同其他副本共用即時事件（執行嘅串流、WebSocket 更新）。',
      uptime: '副本程序已經運行咗幾耐，由啟動時間開始計。將指標停喺上面可以睇到準確嘅啟動時間。',
      lastHeartbeatUtc: '副本最後一次發心跳嘅時間。副本每 5 秒發一次；超過 15 秒嘅會標示做冇心跳。',
      activeRequests: '副本喺最後一次心跳時處理緊嘅 HTTP 請求數目。',
      openStreams: '副本喺最後一次心跳時開咗嘅伺服器傳送事件串流同 WebSocket 連線數目。',
      heldLongPolls: '副本喺最後一次心跳時保留緊嘅工作節點租約長輪詢數目。閒置嘅工作節點會喺度等新嘅執行。',
      address: '副本回報嘅 IP 位址同 REST 連接埠。',
      hostname: '副本所在部機或者 Pod 嘅主機名稱。',
      startedUtc: '副本程序幾時啟動，用你本地時區顯示。',
      id: '副本嘅節點 ID。佢同 API 回應入面嘅 respondingNodeId，同埋指標入面嘅 node 標籤一樣。',
      isLeader: '呢個副本係咪持有維護用嘅領導者租約。同一時間只會有一個副本做領導者。',
      leaderEpoch: '領導者租約嘅隔離紀元（fencing epoch）。每次領導權轉去另一個副本，佢都會加一。',
      respondingNodeId: '回應呢次單一讀取嘅副本。喺負載平衡器後面，佢可能同顯示緊嘅副本唔同。',
      answeredBy: '回應呢個清單請求嘅控制節點（respondingNodeId）。喺負載平衡器後面，每次重新整理都可能由唔同嘅副本回應。',
      badges: {
        leader: '領導者：呢個副本持有維護租約。佢負責按保留期清理、將冇心跳嘅副本標記做離線，同埋其他成個叢集嘅維護工作。',
        leaderEpoch: '領導者：呢個副本持有維護租約（紀元 {{epoch}}）。佢負責按保留期清理、將冇心跳嘅副本標記做離線，同埋其他成個叢集嘅維護工作。',
        stale: '冇心跳：超過 {{seconds}} 秒都冇收到心跳，但係副本應該每 5 秒發一次。副本可能過載、網絡斷咗或者已經停咗；領導者會喺 30 秒之後將佢標記做離線。'
      },
      actions: {
        grafana: '喺新分頁打開 Grafana 嘅 Garrison 概覽儀表板，篩選控制節點 {{node}}。'
      }
    },
    audit: {
      createdUtc: '事件發生嘅時間，以你本地時區顯示。',
      eventType: '呢個係邊類保安或者配置事件。',
      principalName: '邊個做嘅：用戶、存取金鑰，或者代表代理程式行動嘅執行。',
      resource: '涉及嘅記錄類型同操作，例如 Agent / Read。',
      reason: '事件點解發生，或者點解存取被拒絕。',
      sourceIp: '請求嚟自嘅網絡地址。',
      principalType: '行動者係用戶、存取金鑰定係執行權杖。',
      principalId: '行動嘅用戶、存取金鑰或者執行嘅識別碼。',
      resourceType: '涉及嘅記錄類型，例如 Agent 或 Secret。',
      resourceId: '涉及嘅記錄嘅識別碼。',
      operation: '嘗試進行嘅操作，例如 Read 或 Execute。',
      method: '請求嘅 HTTP 方法。',
      path: '引發呢個事件嘅請求路徑。',
      authResult: '核對呼叫方身份嘅結果。',
      authorizationResult: '核對呼叫方可以做啲乜嘅結果。',
      bypassReason: '點解略過授權，例如係系統管理員。',
      statusCode: '返回畀呼叫方嘅 HTTP 狀態。',
      requestId: '請求識別碼。用佢喺「請求記錄」或者伺服器日誌度搜尋。'
    },
    manifestApplies: {
      createdUtc: '清單套用或者試行嘅時間。',
      principalName: '套用呢個資訊清單嘅用戶或者存取金鑰。',
      dryRun: '「係」即係只做咗驗證，乜都冇寫入。',
      counts: '有幾多份文件建立咗、更新咗、冇變，或者失敗咗嘅記錄。'
    },
    conversations: {
      title: '第一則訊息嘅第一行，用作對話嘅名稱。按一下該列可打開各輪。',
      agentName: '對話所針對嘅代理程式。每一輪都傳送畀呢個代理程式。',
      state: '有未完成嘅一輪時係「處理中」，在其結束前新嘅訊息會被拒絕。可以傳送下一則訊息時係「閒置」。',
      turnCount: '對話已進行嘅輪數（執行數），包括失敗嘅輪次。',
      affinityNodeName: '保存對話工作區和 Harness 工作階段嘅工作節點。下一輪會優先使用呢個節點，以便恢復工作階段。',
      fallbackCount: '冇辦法恢復 Harness 工作階段、改以先前各輪紀錄開始全新工作階段嘅輪數。',
      lastFallbackReason: '最近一次回退嘅那一輪冇辦法恢復工作階段嘅原因，例如親和節點未就緒。',
      harnessType: '執行每一輪嘅 Harness，來自第一輪嘅部署。',
      callerName: '誰發起了對話：使用者、存取金鑰或另一個代理程式嘅執行。',
      contextId: '對話透過 A2A 發起時用戶端提供嘅 A2A 情境 ID。透過 REST 或 MCP 發起嘅對話此處為空。',
      sessionId: '下一輪將恢復嘅 Harness 工作階段。在某一輪回報工作階段之前為空。',
      lastActivityUtc: '最近一輪傳送或結束嘅時間。將滑鼠停在值上可睇確切時間。',
      createdUtc: '第一輪開始呢個對話嘅時間。將滑鼠停在值上可睇確切時間。',
      id: '對話識別碼。調用代理程式時將其作為 conversationId 傳入，就可以傳送下一輪。',
      fallbackLast: '以紀錄開始全新工作階段嘅輪數。最近一次嘅原因：{{reason}}。',
      states: {
        busy: '呢個對話嘅某一輪仲喺度排隊或執行中。請等待其結束或將其取消，再傳送下一則訊息。',
        idle: '而家冇進行緊嘅一輪。下一則訊息會繼續呢個對話。'
      },
      actions: {
        continue: '打開「調用」並選取呢個對話，下一則訊息將作為佢嘅下一輪傳送。',
        runs: '打開依呢個對話各輪篩選嘅執行清單，可使用所有執行欄位和篩選條件。'
      }
    }
  },
  views: {
    approvalDetail: {
      openRun: '打開提出要求嘅執行，睇呢個工具呼叫前後嘅對話記錄。',
      openAgent: '打開呢個代理程式嘅頁面，睇佢嘅部署同最近嘅執行記錄。',
      openDeployment: '打開篩選咗呢個部署嘅「部署」分頁，喺度可以編輯佢嘅批核規則。',
      backToInbox: '返去批核收件匣，喺嗰度可以睇到每一個仲等緊嘅批核。',
      viewJson: '以 JSON 顯示完整嘅批核記錄，同 API 傳返嘅內容一模一樣。',
      request: 'Harness 要求做咩：一行摘要，同埋遮蓋咗機密嘅完整工具輸入。',
      rules: '符合嘅部署規則、呢個呼叫建議嘅規則，同埋由決定記住咗嘅規則。',
      copyRule: '將建議規則複製到剪貼簿，例如貼去部署嘅批核規則度用。'
    },
    home: {
      observabilityState: {
        reachable: '伺服器喺過去 30 秒內經內部 URL 連到 {{service}}。',
        unreachable: '伺服器經內部 URL 連唔到 {{service}}。睇下個服務有冇行緊，同埋內部 URL 設定係咪指向佢。',
        checking: '問緊伺服器 {{service}} 連唔連得到。',
        unknown: '伺服器冇報告 {{service}} 連唔連得到。狀態檢查失敗咗，或者呢部伺服器仲未支援。'
      },
      observabilityVersion: '{{service}} 喺伺服器健康檢查度報告嘅版本。',
      kpisGrafana: '喺新分頁打開 Grafana 入面嘅 Garrison 總覽儀表板，睇呢啲數字隨時間點樣變。',
      grafanaDashboards: 'Grafana 入面嘅 Garrison 資料夾每個部分都有一個儀表板。撳每條連結都會喺新分頁打開嗰個儀表板。',
      grafanaSections: {
        overview: '一眼睇晒整體狀況：上線嘅副本同工作節點、執行同請求速率、錯誤、成本同最近嘅問題。',
        http: '按路由分嘅 REST 流量：請求速率、延遲百分位、錯誤、負載大小、驗證失敗同處理緊嘅請求。',
        runs: '執行生命週期：按結果計嘅建立同完成數量、每個階段用嘅時間、取消、結構化輸出驗證同修復。',
        agents: '每個代理程式嘅表現：調用次數、執行時間同排隊時間百分位、第一個權杖時間、串流時間、結果同防護觸發。',
        models: '按模型同代理程式計嘅權杖用量同成本：輸入、輸出、快取同推理權杖、成本同輸出吞吐量。',
        workers: '工作節點：租約、每個節點嘅執行、完成報告、心跳、空閒位同對控制平面嘅呼叫。',
        kubernetes: '每次執行一個 Pod 嘅執行器：建立同刪除嘅 Job、Pod 啟動延遲、按原因計嘅 Pod 失敗同清理孤立 Job。',
        protocols: 'MCP、A2A 同串流：工具呼叫同用時、工作階段、A2A 方法同工作狀態、SSE 串流、WebSocket 同委派。',
        scheduler: '排程：按代理程式同執行框架計嘅佇列深度、認領結果同延遲、租約長輪詢、被阻塞嘅執行同過期租約。',
        database: '資料庫：按操作同資料表計嘅語句延遲、錯誤、用緊嘅連線、寫入鎖等待同保留清理。',
        controlPlane: '控制平面副本：狀態、領導者轉換、背板流量同延遲、心跳同背景服務嘅執行。',
        security: '按方式同原因計嘅驗證失敗、授權拒絕、速率限制、發出嘅權杖、機密解密同 Codex 權杖更新。',
        integrations: '按服務計嘅對外呼叫：MCP 伺服器測試、可觀測性探測、MCP Proxy、Kubernetes API 同工作節點對控制平面嘅呼叫。',
        logs: '按元件同租戶計嘅日誌量、錯誤同警告、最近嘅錯誤行同追蹤連結。',
        autonomy: '守護者：按結果同喚醒來源計嘅 tick、略過同失敗嘅喚醒、tick 開始延遲，同排程器套用嘅間隔。'
      },
      observabilityDocs: '喺新分頁打開遙測指南：點樣收集 Garrison 指標，同埋點樣連接 Grafana、Prometheus、Tempo 或者 Loki。',
      observability: '連去呢個環境報告已經設定好嘅指標、儀表板同追蹤工具。未設定嘅服務唔會顯示。',
      kpis: {
        agents: '呢個租用戶定義咗嘅代理程式。撳一下打開「代理程式」列表。',
        deployments: '所有代理程式嘅部署。每個部署都係代理程式嘅一種運行方式。撳一下打開佢哋。',
        activeRuns: '而家喺工作節點上已租用或者執行緊嘅執行。撳一下睇佢哋。',
        queued: '等緊工作節點嘅執行。如果數字一直升，即係你需要更多節點或者容量。',
        succeeded: '過去 24 小時成功完成嘅執行。撳一下列出佢哋。',
        failed: '過去 24 小時失敗嘅執行。撳一下列出佢哋，睇吓原因。',
        nodes: '準備好接收執行嘅工作節點，對比所有已登記嘅節點。撳一下管理佢哋。',
        controlNodes: '就緒嘅控制平面副本數目，同已登記副本嘅總數（離線嘅行會喺清單度留 24 個鐘）。領導者係 {{leader}}。撳一下打開機群 > 控制平面。',
        controlNodesNoLeader: '就緒嘅控制平面副本數目，同已登記副本嘅總數（離線嘅行會喺清單度留 24 個鐘）。而家冇副本持有領導者租約，所以叢集維護暫停咗。撳一下打開機群 > 控制平面。'
      },
      openFailure: '打開呢個失敗嘅執行，睇佢嘅對話記錄、錯誤同 stderr。',
      openControlPlane: '打開機群 > 控制平面，睇每個副本嘅狀態、領導者、版本、心跳同活動。',
      openWorkers: '打開機群 > 工作節點，睇每個工作節點嘅容量、Harness 同心跳，仲可以封鎖或者清空佢。',
      cta: {
        invoke: '喺瀏覽器發訊息畀任何代理程式。',
        addAgent: '去「代理程式」建立一個新嘅代理程式身份。',
        applyManifest: '以 YAML 套用配置，例如一個範例代理程式。',
        inspectRuns: '用篩選同遙測數據瀏覽每一個執行。',
        nodes: '睇吓邊啲工作節點準備好，佢哋可以運行啲乜。',
        apiExplorer: '對住呢部伺服器即時試任何 API 呼叫。',
        analytics: '睇執行速度、Token、成本同結果隨時間嘅變化。'
      },
      services: {
        loki: '喺新分頁打開 Loki，搜尋 Garrison 日誌。',
        grafana: '喺新分頁打開顯示 Garrison 指標嘅 Grafana 儀表板。',
        prometheus: '喺新分頁打開收集 Garrison 指標嘅 Prometheus 伺服器。',
        tempo: '喺新分頁打開 Tempo 瀏覽追蹤記錄。'
      },
      serviceGeneric: '喺新分頁打開呢個隨附嘅服務。'
    },
    runDetail: {
      openApproval: '打開呢個批核嘅詳情頁面，睇佢完整嘅工具輸入、規則同決定。',
      reviewApprovals: '顯示呢個執行嘅批核，喺度可以允許或者拒絕等候中嘅工具呼叫。',
      approvalActions: '允許或者拒絕等候中嘅工具呼叫，或者打開批核睇所有欄位。',
      viewTrace: '喺新分頁用 Grafana Explore (Tempo) 打開呢個執行嘅追蹤。佢會顯示伺服器同工作節點上面嘅編譯、領取同 Harness 區段。',
      viewLogs: '喺新分頁用 Grafana Explore (Loki) 打開伺服器同工作節點關於呢個執行嘅日誌，範圍限於呢個執行嘅時間。',
      traceId: '編譯呢個執行嗰陣所屬追蹤嘅 W3C 追蹤 ID。可以喺 Tempo 搵，或者撳「睇追蹤」。喺開始記錄追蹤 ID 之前建立嘅執行係空嘅。',
      eventCode: '用你嘅語言顯示 Garrison 喺度寫咗咩類型嘅訊息。隔籬嘅文字係伺服器或者工作節點發出嘅原本訊息。',
      openTemplate: '打開範本 {{name}}。呢個執行用咗第 {{version}} 版；「版本」分頁會顯示嗰個內容同埋佢同而家版本嘅分別。',
      templatesUsed: '編譯呢個執行時用咗嘅提示範本確實版本。撳其中一個就可以打開嗰個範本比較版本。',
      live: '事件會喺 Harness 產生嗰陣由伺服器即時串流過嚟。',
      viewJson: '以 JSON 顯示完整嘅執行記錄，包括每個遙測欄位。',
      deployment: '呢個執行揀咗嘅部署，可能係指名揀，亦可能係按流量權重揀。',
      model: 'Harness 回報實際用咗嘅模型，可能同部署要求嘅模型唔同。',
      tokens: '成個執行嘅輸入同輸出 Token。下面嘅遙測面板有完整明細。',
      caller: '邊個開始呢個執行：用戶、存取金鑰，或者另一個代理程式嘅執行。',
      parent: '代理程式呼叫另一個代理程式時，委派畀呢個執行嘅執行。',
      openParent: '打開委派呢項工作嘅上層執行。',
      attempt: '呢個係第幾次嘗試，對比部署容許嘅最多次數。',
      outputSchema: '最終輸出有冇符合代理程式嘅輸出 JSON Schema。如果唔符合而 Harness 可以恢復佢嘅工作階段，Garrison 會喺同一個工作階段發一次修復提示。記錄入面嘅警告事件會列出驗證錯誤。',
      created: '要求執行嘅時間。',
      started: 'Harness 程序喺工作節點上啟動嘅時間。',
      completed: '執行去到最終狀態嘅時間。',
      exitCode: 'Harness 程序嘅結束碼。成功與否通常睇最終事件，而唔係呢個結束碼。',
      tabs: {
        approvals: '呢個執行要求過權限嘅工具呼叫、每個點樣決定，同埋等候中嗰啲嘅「允許」同「拒絕」。',
        transcript: 'Harness 產生嘅每一個事件：助理文字、思考、工具呼叫同結果，同埋用量。',
        result: '最終答案同任何結構化輸出。',
        input: '呼叫方傳送咗啲乜、參數，同埋實際用咗嘅提示範本版本。',
        stderr: 'Harness 標準錯誤嘅最後部分，機密已經清除。執行失敗時睇呢度。',
        children: '呢個執行透過呼叫其他代理程式而開始嘅執行。'
      },
      eventFilter: '只顯示一種事件，例如工具呼叫或者錯誤。',
      openChild: '打開呢個子執行，佢係呢個執行呼叫另一個代理程式時開始嘅。',
      eventCodes: {
        ApprovalRequested: 'Harness 喺工具呼叫之前問咗一聲，呢個呼叫等緊有人處理。喺「批核」分頁度決定佢。',
        ApprovalDecided: '一個權限要求已經由規則、部署預設、人手或者逾時決定咗。文字會講明係邊種。',
        RunGuardTriggered: '執行防護停咗呢個執行。訊息講明係邊個防護觸發同佢見到咩；個執行會以嗰個防護嘅結果失敗結束，並保留部分輸出。',
        ConversationFallback: '呢一輪冇辦法恢復對話嘅 Harness 工作階段，因此以先前各輪嘅紀錄開始了全新工作階段。訊息中說明了原因。',
        ConversationStateLost: '節點領取了呢一輪，但對話嘅目錄已唔存在，因此呢一輪被放回佇列，以回退方式執行。'
      },
      conversation: '呢個執行所屬嘅對話及其輪次。按一下可打開該對話。',
      openConversation: '打開對話，睇所有輪次並傳送下一輪。',
      conversationSession: '呢一輪係恢復了對話嘅 Harness 工作階段，仲係根據紀錄開始了全新工作階段，以及原因。',
      resumeSessionId: '呢一輪所恢復嘅 Harness 工作階段，由上一輪留下。',
      affinityNode: '保存對話目錄嘅節點。在所示時間之前，其他節點唔會領取呢一輪，除非該節點唔再就緒。'
    },
    agentDetail: {
      name: '呼叫方調用呢個代理程式時用嘅名稱。',
      viewJson: '以 JSON 顯示完整嘅代理程式記錄。',
      invoke: '打開「調用」頁並揀好呢個代理程式。除非你自己揀，否則會按權重揀部署。',
      grafana: '喺新分頁打開按呢個代理程式篩選嘅 Grafana 代理程式儀表板：調用次數、執行時間百分位、第一個權杖時間、串流時間、權杖、成本同防護觸發。',
      id: 'API 呼叫用嘅代理程式識別碼。',
      tabs: {
        deployments: '呢個代理程式嘅運行方式，連同佢哋嘅權重同各自收到嘅流量份額。',
        runs: '呢個代理程式最近嘅執行。',
        card: '其他代理程式用嚟發現呢個代理程式嘅 A2A 代理程式卡。'
      },
      addDeployment: '去「部署」為呢個代理程式建立一個。冇部署佢就運行唔到。',
      manageDeployments: '打開「部署」分頁修改權重、模型同綁定。',
      openRun: '打開呢個執行嘅對話記錄同遙測數據。',
      columns: {
        name: '部署名稱。呼叫方可以明確指名佢，略過按權重揀選。',
        harness: '為呢個部署啟動 CLI 嘅 連線。',
        model: '呢個部署要求 Harness 用嘅模型。',
        weight: '部署上設定嘅原始流量權重。',
        traffic: '呢個部署收到嘅調用份額：佢嘅權重除以所有啟用中權重嘅總和。',
        active: '只有啟用中嘅部署先會收到按權重分配嘅流量。'
      },
      conversations: '打開依呢個代理程式篩選嘅對話清單。'
    },
    queue: {
      queued: '等緊節點嘅執行。撳一下列出佢哋。',
      leased: '已經有節點認領但未開始嘅執行。撳一下列出佢哋。',
      running: '而家執行緊嘅執行。撳一下列出佢哋。',
      agent: '等緊嘅工作屬於邊個代理程式。',
      harness: '嗰啲執行需要嘅 Harness。只有公佈支援佢嘅節點先可以接。'
    },
    invoke: {
      stream: {
        tabs: {
          preview: '喺答案串流嘅時候即時睇，用 Markdown 格式顯示，連埋推理過程同工具呼叫。執行緊嘅時候預設揀咗呢個分頁。',
          response: '執行嘅最終結果：結果文字（格式化或者原始）、結構化輸出、結果、錯誤、遙測資料同連結。'
        },
        live: '執行緊。輸出經即時事件串流到嘅時候，呢個檢視會跟住更新。',
        finished: '執行已經完咗，唔會再有輸出。最終結果喺「回應」分頁度。',
        elapsed: '由你撳「傳送」開始計嘅時間，喺瀏覽器度量度。執行完咗就會停。',
        firstToken: '由「傳送」到第一個串流輸出（文字或者推理）嘅時間，喺瀏覽器度量度，所以包埋排隊同 Harness 啟動時間。執行頁面會顯示工作節點量度嘅數值。',
        tokensPerSecond: '串流期間每秒嘅輸出 Token 數，根據 Harness 報告嘅用量計。執行完咗之後會顯示伺服器量度嘅速率。',
        codexNote: 'Codex 要等每段訊息完整先會輸出（codex exec --json），所以唔會逐個 Token 咁串流。佢做嘢期間用咗時間會繼續計。',
        showResponse: '轉去「回應」分頁，睇最終結果、結構化輸出同遙測資料。',
        reasoning: '模型喺回答之前或者之間產生嘅思考文字。預設收埋咗，撳一下就可以展開。',
        jump: '捲去最新輸出，之後有新輸出到嘅時候繼續跟住。',
        tool: {
          running: '代理程式呼叫咗工具 {{name}}，等緊佢嘅結果。',
          ok: '工具 {{name}} 傳返結果，冇錯誤。',
          failed: '工具 {{name}} 傳返錯誤。代理程式可能會再試，或者唔用佢繼續做。'
        }
      },
      applySample: '去「清單」，範例清單會建立一個你即刻可以試嘅代理程式。',
      agent: '要呼叫嘅代理程式。只會列出啟用中嘅代理程式。',
      deployment: '保持「任何啟用中嘅部署（按權重）」就由 Garrison 按流量權重揀，或者揀一個部署直接測試。',
      parameter: '{{name}} 每次執行嘅數值。部署容許呼叫方覆寫佢；留空就用預設值。',
      message: '你想代理程式做嘅事。佢會作為執行輸入傳送，並由任務範本包裝。',
      send: '用呢個訊息開始執行，並喺度串流顯示佢嘅對話記錄。',
      openRun: '打開完整嘅執行頁面，睇結果、遙測數據同 stderr。',
      stopOnLeave: '開咗嘅話，你離開呢頁、閂咗分頁或者傳送新訊息嗰陣，Garrison 會取消進行緊嘅執行，費事為冇人睇嘅輸出畀錢。熄咗嘅話執行會繼續，留喺執行頁面度。呢個選擇會儲存喺呢個瀏覽器。',
      cancel: '即刻停止呢個執行。工作節點會喺幾秒內結束 Harness 程序，到而家為止嘅輸出會保留。',
      cancelling: '已經要求取消。工作節點停緊 Harness；個執行回報已取消之後，呢度會顯示最終狀態。',
      sendReplaces: '先取消進行緊嘅執行，再用呢個訊息開始新嘅執行。想目前個執行繼續，就熄咗「離開時停止執行」。',
      sendKeeps: '用呢個訊息開始新嘅執行。因為「離開時停止執行」熄咗，進行緊嘅執行會繼續；可以喺執行頁面搵返佢。',
      timeLimit: '呢個執行可選嘅截止時間（秒），呢個部署容許呼叫者設定。留空就用部署預設值。超過限制嘅話個執行會逾時。',
      timePreset: '將呢個執行嘅時間限制設做 {{value}}。',
      timePresetClear: '清除時間限制，等個執行用返部署預設值。',
      conversation: {
        mode: '執行一次；開始一個新對話，其後續各輪會恢復呢個 Harness 工作階段；或傳送現有對話嘅下一輪。',
        pick: '要繼續嘅對話。只列出呢個代理程式嘅對話，最新嘅排在前面。',
        deploymentPinned: '對話一律使用第一輪嘅部署，因此繼續對話時部署係固定嘅。',
        open: '打開呢個執行所屬嘅對話，睇所有輪次並傳送下一輪。'
      }
    },
    manifests: {
      warnings: '呢份文件入面已經接受但係儲存得唔同嘅值，例如超出範圍而被限制嘅數字。行下面嘅清單列出每個欄位。',
      planned: '套用呢份文件會做嘅嘢：建立記錄、更新記錄，或者保持唔變。試行只會驗證，唔會改任何嘢。',
      changes: { after: '清單會設定嘅值。太長嘅值會喺 200 個字元度截斷。', before: '而家儲存緊嘅值。太長嘅值會喺 200 個字元度截斷。', field: '清單會改嘅呢條記錄嘅設定，例如 model 或者 parameters.model。' },
      results: '套用對清單入面每份文件做咗啲乜。',
      kind: '文件描述嘅記錄類型，例如 Agent 或 Deployment。',
      name: '文件 metadata 入面嘅記錄名稱。',
      result: '文件係建立咗、更新咗定係冇改到記錄，抑或失敗咗。',
      message: '伺服器提供嘅詳情，例如驗證錯誤。',
      tabs: {
        apply: '貼上或者上載清單，用試行驗證，然後套用。',
        export: '將呢個租用戶嘅配置下載成清單。永遠唔會包括機密數值。',
        history: '以往每次套用同試行，連同每份文件嘅結果。'
      },
      upload: '由你部電腦載入 YAML 或 JSON 清單檔案到編輯器。',
      loadSample: '用範例清單取代編輯器內容：一個用模擬 Harness 嘅回聲代理程式。',
      document: '一份或者多份用 --- 分隔嘅 YAML 或 JSON 文件。記錄之間用名稱互相引用。',
      dryRun: '驗證每份文件並顯示會有咩改變，但乜都唔寫入。',
      apply: '驗證並寫入每份文件。只要有一份失敗，就乜都唔會寫入。',
      export: '產生一份可以重建呢個租用戶配置嘅清單。',
      download: '將匯出嘅清單儲存成 YAML 檔案。',
      confirmApply: '即刻將清單寫入呢個租用戶。'
    },
    templateEditor: {
      cloneName: '副本個名。用細楷字母、數字、連字號同斜線都得；builtin/ 開頭係保留咗嘅。',
      cloneConfirm: '用呢個名建立副本，再喺編輯器打開。',
      clone: '整一份可以編輯嘅範本副本。建立之前可以揀副本個名。',
      reset: '將呢個內置範本還原做 Garrison 原本提供嘅內容。',
      delete: '刪除呢個範本同佢所有版本。只要有部署綁定緊佢，伺服器就會拒絕；確認對話框會列出嗰啲部署。',
      create: '建立範本同佢嘅第一個版本。',
      save: '將內容儲存成新版本。跟住最新版本嘅部署會喺新執行用佢。',
      content: '範本文字。可以用 {{variables}}、條件、迴圈同引入；你打字嗰陣預覽會即時更新。',
      changeNote: '同版本一齊儲存嘅簡短備註，講明改咗啲乜同點解。',
      tabs: {
        preview: '用範例上下文渲染範本，睇吓 Harness 實際會收到啲乜。',
        versions: '每個已儲存嘅版本，可以比較差異同還原。'
      },
      sampleContext: '代替真實執行資料嘅 JSON。修改佢就可以睇範本點樣反應。',
      columns: {
        version: '版本號碼。數字越大越新。',
        note: '同版本一齊儲存嘅變更備註。',
        author: '邊個儲存咗呢個範本版本。',
        saved: '版本儲存嘅時間。'
      },
      diff: '將呢個版本同編輯器而家嘅內容比較。',
      restore: '將呢個版本再設為目前版本。目前內容會保留喺歷史入面。'
    },
    serverInfo: {
      serverInUse: '呢個控制台傳送 API 呼叫嘅地址。有設定 GARRISON_API_URL 就係佢，冇就係儀表板自己嘅來源。',
      rest: 'REST API 呼叫同 SDK 用嘅基本地址。',
      mcp: 'MCP 用戶端連接嘅地址。每個以工具形式公開嘅代理程式都會喺度出現。',
      a2a: '呢個租用戶 A2A 閘道嘅基本地址。每個代理程式喺佢下面都有自己嘅卡。',
      openapi: '描述每個 REST 操作嘅 OpenAPI 文件。',
      version: 'Garrison 伺服器嘅版本。',
      dashboardVersion: '呢個控制台嘅版本。',
      node: '回應呢版伺服器資訊請求嘅控制平面副本（控制節點）。有幾個副本嘅話，重新載入之後可能由另一個回應。',
      nodeLink: '打開機群 > 控制平面，將呢個副本同其他副本擺埋一齊睇，包括狀態、心跳，同佢係咪領導者。',
      database: '伺服器用嘅資料庫引擎。',
      health: '伺服器健康檢查嘅結果。',
      replicas: '叢集預期有幾多個控制平面副本。',
      routes: '伺服器登記咗幾多個 API 操作。',
      serverTime: '伺服器時鐘。同你部機嘅時鐘相差太大，可能會令簽署請求失效。',
      principalName: '你登入緊嘅身份。',
      principalType: '你係以用戶身份登入，定係用存取金鑰登入。',
      role: '你嘅最高存取級別。',
      tenant: '你嘅工作階段所屬嘅租用戶。',
      expires: '你嘅工作階段幾時結束，到時要再登入。',
      rawJson: '顯示伺服器資訊嘅原始回應。'
    },
    requests: {
      grafana: '喺新分頁打開 Grafana 嘅 HTTP 儀表板：根據 Prometheus 指標顯示請求速率、延遲同錯誤隨時間嘅變化。',
      kpis: {
        total: '伺服器喺所揀範圍同篩選之下保留喺歷史入面嘅請求。',
        success: '返回 2xx 或 3xx 狀態嘅請求。',
        failure: '返回 4xx 或 5xx 狀態嘅請求。',
        avgDuration: '伺服器平均用咗幾耐回應。'
      },
      columns: {
        time: '請求到達嘅時間。',
        method: '請求嘅 HTTP 方法。',
        path: '被呼叫嘅路徑。將滑鼠停喺數值上面可以睇完整內容。',
        status: '伺服器返回嘅 HTTP 狀態。',
        duration: '伺服器用咗幾耐回應。',
        principal: '邊個發出請求：用戶、存取金鑰，或者執行權杖。'
      },
      viewDetails: '打開請求，睇標頭、內容同時間。',
      viewJson: '打開請求記錄，包括佢嘅原始 JSON。',
      deleteOne: '將呢個請求由歷史移除。',
      bulkDeleteAll: '刪除所有符合目前篩選嘅請求，唔只係呢一頁。'
    },
    explorer: {
      operations: '揀一個 API 操作，按範疇分組。下面嘅表單會按佢嘅參數調整。',
      pathParam: '路徑參數 {{name}}（{{type}}）。佢會代入 URL。{{description}}',
      queryParam: '查詢參數 {{name}}（{{type}}）。填咗之後會加喺 URL 後面。{{description}}',
      copyUrl: '複製完全解析好嘅請求 URL。',
      headerName: '請求標頭嘅名稱。Authorization 會由你嘅工作階段自動加入。',
      headerValue: '呢個標頭傳送嘅數值。',
      removeHeader: '由請求移除呢個標頭。',
      addHeader: '加多一個請求標頭。',
      body: '建立或者修改記錄嘅操作所用嘅 JSON 請求內容。',
      execute: '即刻用你嘅工作階段將請求傳去伺服器。破壞性嘅方法會先叫你確認。',
      stop: '中止請求，或者停止讀取串流回應。',
      snippets: {
        curl: '同一個請求嘅 curl 指令版本，畀終端機用。',
        fetch: '同一個請求嘅 JavaScript fetch 程式碼。',
        csharp: '同一個請求嘅 C# HttpClient 程式碼。'
      },
      clearHistory: '清除呢個瀏覽器儲存嘅所有最近請求。',
      loadHistory: '將呢個請求載入返表單。',
      deleteHistory: '將呢個項目由最近請求列表移除。',
      confirmExecute: '就算可能會修改或者刪除資料，都照樣傳送呢個請求。'
    },
    settings: {
      settingPath: '設定路徑：{{path}}。喺設定檔同設定嘅 REST API 入面要用呢個名。',
      viewJson: '顯示設定嘅原始回應。',
      restart: '重新啟動呢個控制平面副本，等需要重新啟動嘅設定生效。',
      save: '儲存每個改咗嘅設定。即時設定會即刻生效；其他要等重新啟動。',
      groupGeneric: '{{group}} 群組入面嘅設定。',
      fieldGeneric: '伺服器設定 {{path}}。',
      applyLive: '儲存之後即刻生效。',
      applyRestart: '伺服器重新啟動之後先生效。',
      source: {
        File: '目前喺設定檔入面設定。喺度儲存會更新設定檔。',
        Environment: '由環境變數設定，會凌駕喺度儲存嘅任何數值。',
        ConfigMap: '由 Kubernetes ConfigMap 管理。請喺你嘅清單入面改。',
        Database: '以叢集設定儲存喺資料庫，所有副本共用。'
      },
      sourceGeneric: '目前數值嚟自邊度。',
      testDatabase: '儲存之前，用上面嘅資料庫設定試吓連接。',
      groups: {
        Observability: 'Grafana、Prometheus、Loki 同 Tempo 喺邊度。瀏覽器 URL 用喺首頁卡片同 Grafana 連結；伺服器用內部 URL 檢查連唔連得到。留空即係未設定。',
        Runtime: '控制平面點樣限制執行：執行最長可以行幾耐、部署跟嘅執行防護預設值，同埋排緊隊嘅執行可以等合適嘅工作節點幾耐。',
        Rest: 'REST API 點樣監聽：主機、連接埠、TLS 同公開地址。',
        Mcp: 'MCP 伺服器點樣監聽，同埋工具呼叫可以等幾耐。',
        Database: 'Garrison 用邊個資料庫，同埋點樣連接。',
        Logging: '日誌去邊度，同埋有幾詳細。',
        Auth: '權杖簽署、有效期同登入速率限制。',
        Security: '加密主金鑰同初始帳戶。',
        RequestHistory: '會唔會擷取 API 請求，同埋每個內容保留幾多。',
        Telemetry: '指標同追蹤匯出。',
        Archive: '保留期刪除執行同事件之前，將佢哋封存嘅位置。',
        Cluster: '預期有幾多個控制平面副本。',
        Scheduling: '工作節點嘅租約長度同心跳逾時。',
        Runs: '執行預設值，同埋執行同事件保留幾耐。',
        Audit: '審計記錄保留幾耐。'
      },
      fields: {
        Runtime: {
          MaxRunSeconds: '任何執行最長可以行幾耐（秒）。超過呢個值嘅部署逾時、每次執行嘅時間限制同設定檔預設值都會降到呢個值。',
          RepetitionGuard: '對於重複防護留空嘅部署，係咪停止回答變成重複嘅執行（結果係偵測到重複）。',
          MaxAssistantChars: '對於限制留空嘅部署，執行嘅助理文字去到幾多個字元就停（結果係輸出超出上限）。0 即係唔設上限。',
          NoProgressSeconds: '對於限制留空嘅部署，執行冇文字、思考或者工具活動幾多秒就停（結果係冇進展）。0 即係熄咗佢。',
          ConversationAffinityWaitMs: '對話嘅一輪等待保存其 Harness 工作階段之節點嘅時長，逾時後由其他節點領取並根據紀錄開始全新工作階段。若該節點未就緒，其他節點會立即領取。0 表示永不等待。',
          ConversationTranscriptTurns: '回退到全新 Harness 工作階段嘅對話輪次最多接收嘅先前輪數，保留最新嘅輪次。',
          ConversationTranscriptChars: '回退嘅一輪所接收嘅每則先前訊息和回答嘅最大字元數，超出部分會被截斷並標示。'
        },
        Scheduling: {
          PauseGraceMs: '主機休眠或者虛擬機暫停之後，領導者會等一個心跳時段再加呢啲毫秒，先至將節點標記做失聯或者令佢哋嘅執行失敗。預設值係 5000。'
        }
      }
    },
    runGuard: {
      openDeployments: '去部署頁面改部署嘅執行防護：重複防護、最大助理字元數同冇進展逾時。',
      openSettings: '去設定頁面改叢集預設值（執行階段），冇自己執行防護嘅部署會跟呢啲值。'
    },
    conversationDetail: {
      viewJson: '以 JSON 顯示完整嘅對話紀錄。',
      openInvoke: '打開「調用」並選取呢個對話，以完整嘅串流睇傳送下一輪。',
      delete: '刪除呢個對話。佢嘅各輪會作為一般執行保留在「執行」頁面，但對話將冇辦法再繼續。',
      deleteBusy: '仲有未完成嘅一輪，因此在該執行結束或被取消之前，伺服器會拒絕刪除呢個對話。',
      agent: '呢個對話嘅代理程式。按一下可打開該代理程式。',
      openAgent: '打開呢個代理程式嘅頁面，睇其部署和最近嘅執行。',
      deployment: '每一輪都在呢個部署上執行，也就係第一輪被路由到嘅部署。',
      activeRun: '仲喺度排隊或執行中嘅一輪。在其結束之前，下一則訊息會被拒絕。',
      openRun: '打開呢個執行嘅頁面，睇完整紀錄、結果和遙測資料。',
      turns: '對話嘅所有輪次，依時間由早到晚排列。每一輪都係一次執行。',
      columns: {
        turn: '該輪在對話中嘅位置，從 1 開始。',
        run: '執行呢一輪嘅執行。按一下可打開其紀錄。',
        status: '該輪執行所處嘅生命週期階段：排隊、執行中或某個結束狀態。',
        outcome: '該輪執行結束嘅原因，比狀態更詳細。',
        session: '該輪係恢復了上一輪嘅 Harness 工作階段，仲係以紀錄開始了全新工作階段（以及原因）。',
        input: '呢一輪所傳送訊息嘅開頭。將滑鼠停在上方可睇更多內容。',
        result: '回答嘅開頭；執行失敗時係錯誤訊息。將滑鼠停在上方可睇更多內容。',
        node: '執行呢一輪嘅工作節點。',
        created: '呢一輪嘅傳送時間。將滑鼠停在值上可睇確切時間。'
      },
      session: {
        first: '第一輪：佢開始後續各輪將恢復嘅 Harness 工作階段。',
        resumed: '呢一輪在保存對話目錄嘅節點上恢復了 Harness 工作階段 {{session}}，所以代理程式保留了完整嘅情境。',
        fallback: '呢一輪冇辦法恢復工作階段，因此以先前各輪嘅紀錄開始了全新嘅 Harness 工作階段。',
        pending: '呢一輪而家等待節點，因此尚唔知佢會恢復工作階段仲係回退。'
      },
      continueTitle: '將下一則訊息作為呢個對話嘅下一輪傳送。佢使用相同嘅代理程式和部署執行。',
      message: '畀代理程式嘅下一則訊息。佢會結合先前各輪嘅情境繼續對話。',
      send: '將呢則訊息作為下一輪傳送。呢一輪會出現在上方清單中，並持續重新整理直到結束。',
      sendBusy: '上一輪仲未完成。在其結束之前伺服器會拒絕新嘅一輪，請等待或先將其取消。'
    }
  },
  analytics: {
    grafana: '喺新分頁打開 Grafana 嘅 Runs 儀表板，時間範圍同呢頁一樣。',
    filters: {
      ttft: '剔咗之後，第一個 Token 時間圖表會唔計執行等委派代理程式嘅時間，咁會委派嘅代理程式就可以同直接回答嘅公平比較。',
      range: '所有圖表同總數嘅時間範圍：最近一個鐘、一日、一個星期、30 日，或者自訂開始同結束時間。',
      from: '自訂範圍嘅開始，以你本地時區計。',
      to: '自訂範圍嘅結束，以你本地時區計。',
      agentId: '只計呢個代理程式嘅執行。部署列表會收窄到佢嘅部署。',
      harnessType: '只計由呢個 Harness 執行嘅執行。',
      deploymentId: '只計呢個部署嘅執行，例如比較同一個代理程式嘅兩個模型。',
      model: '只計 Harness 回報用咗呢個模型嘅執行。列表會顯示所揀範圍入面出現過嘅模型。',
      groupBy: '將每個圖表按代理程式、Harness、模型，或者 Harness 同模型組合拆成獨立系列，方便比較。'
    },
    cards: {
      delegationWait: '執行等佢委派咗嘅子執行嘅平均時間。如果範圍入面冇執行委派過，就係不適用。',
      ttftExcludingDelegation: '唔計等委派代理程式時間嘅平均第一個 Token 時間。附註顯示第 95 百分位數。',
      runs: '範圍內符合篩選嘅已要求執行。',
      successRate: '成功執行佔已完成執行（成功、失敗、已取消同逾時）嘅比例。',
      ttft: '有產生輸出嘅執行嘅平均第一個 Token 時間。備註顯示第 95 百分位數。',
      execution: 'Harness 平均執行時間。備註顯示第 95 百分位數，反映你慢嘅執行。',
      queue: '執行平均等咗工作節點幾耐。',
      tokens: '範圍內所有執行嘅輸入加輸出 Token。',
      throughput: '串流期間平均每秒輸出 Token。',
      cost: '回報嘅總成本，以美元計。',
      toolCalls: '範圍內執行作出嘅工具呼叫總數。'
    },
    charts: {
      outcomes: '每個時間區段入面執行點樣結束。將滑鼠停喺棒形上面可以睇數目。',
      ttft: '執行用咗幾耐先產生第一個 Token：平均數、中位數同第 95 百分位數。',
      duration: '模型串流咗幾耐，同埋 Harness 總共運行咗幾耐。',
      queue: '執行喺節點租用之前等咗幾耐。',
      tokens: '每個區段消耗嘅 Token，按類型拆分。',
      throughput: '輸出產生速度，以每秒 Token 計。',
      cost: '每個區段回報嘅開支。',
      toolCalls: '每個區段作出嘅工具呼叫。',
      usageTokens: '輸入加輸出 Token 隨時間嘅變化，每個 Harness 同模型組合係一段疊加。將滑鼠停喺棒形上面可以睇拆分。',
      usageCost: '回報成本隨時間嘅變化，每個 Harness 同模型組合係一段疊加。將滑鼠停喺棒形上面可以睇拆分。'
    },
    metrics: {
      delegationWaitMsAvg: '執行等佢委派咗嘅子執行嘅平均時間。撳一下就可以隱藏或者顯示呢條線。',
      timeToFirstTokenExcludingDelegationMsP95: '唔計委派等候嘅第一個 Token 時間第 95 百分位數。撳一下就可以隱藏或者顯示呢條線。',
      timeToFirstTokenExcludingDelegationMsP50: '唔計委派等候嘅第一個 Token 時間中位數。撳一下就可以隱藏或者顯示呢條線。',
      timeToFirstTokenExcludingDelegationMsAvg: '唔計委派等候嘅平均第一個 Token 時間。撳一下就可以隱藏或者顯示呢條線。',
      runs: '呢個區段入面要求嘅執行。',
      succeeded: '成功完成嘅執行。撳一下隱藏或者顯示呢個系列。',
      failed: '失敗嘅執行。撳一下隱藏或者顯示呢個系列。',
      cancelled: '被取消嘅執行。撳一下隱藏或者顯示呢個系列。',
      timedOut: '到咗期限嘅執行。撳一下隱藏或者顯示呢個系列。',
      inputTokens: '傳送畀模型嘅輸入 Token。撳一下隱藏或者顯示呢個系列。',
      outputTokens: '模型產生嘅輸出 Token。撳一下隱藏或者顯示呢個系列。',
      cachedTokens: '由提示快取提供嘅輸入 Token。撳一下隱藏或者顯示呢個系列。',
      reasoningTokens: '推理 Token（如果 Harness 有回報）。撳一下隱藏或者顯示呢個系列。',
      totalTokens: '每個區段入面執行嘅輸入 Token 加輸出 Token。',
      costUsd: '回報嘅成本，以美元計。',
      toolCalls: '每個區段入面執行作出嘅工具呼叫。撳一下隱藏或者顯示呢個系列。',
      timeToFirstTokenMsAvg: '區段入面第一個 Token 時間嘅平均值。撳一下隱藏或者顯示呢條線。',
      timeToFirstTokenMsP50: '第一個 Token 時間嘅中位數：有一半執行快過佢。撳一下隱藏或者顯示呢條線。',
      timeToFirstTokenMsP95: '第一個 Token 時間嘅第 95 百分位數：每 20 個執行只有 1 個慢過佢。撳一下隱藏或者顯示呢條線。',
      streamingMsAvg: '平均串流時間，由模型第一個到最後一個輸出。撳一下隱藏或者顯示呢條線。',
      executionMsAvg: 'Harness 平均執行時間，由程序啟動到結束。撳一下隱藏或者顯示呢條線。',
      executionMsP95: '執行時間嘅第 95 百分位數。撳一下隱藏或者顯示呢條線。',
      queueMsAvg: '由入隊到被租用嘅平均時間。',
      outputTokensPerSecondAvg: '串流期間平均每秒輸出 Token。'
    },
    groupSeries: {
      none: '{{name}}：{{metric}}。',
      agent: '代理程式 {{name}} 嘅執行：{{metric}}。撳一下隱藏或者顯示呢個系列。',
      harness: '喺 {{name}} Harness 上嘅執行：{{metric}}。撳一下隱藏或者顯示呢個系列。',
      model: '由模型 {{name}} 提供嘅執行：{{metric}}。撳一下隱藏或者顯示呢個系列。',
      harnessModel: '喺 {{name}}（Harness / 模型）上嘅執行：{{metric}}。撳一下隱藏或者顯示呢個系列。'
    },
    otherSeries: '最繁忙嗰幾組以外嘅所有群組加埋一齊。撳一下隱藏或者顯示佢。',
    dataTable: '以表格顯示呢個圖表背後嘅數字，每個時間區段一行。',
    bucketStart: '時間區段嘅開始。每一行代表一個區段。',
    usage: '按 Harness 同模型拆分嘅用量隨時間變化，唔理上面嘅分組設定，連埋成個範圍嘅總數。',
    breakdown: '所揀範圍內每個 Harness 同模型組合嘅總數。用佢嚟睇邊個模型主導你嘅 Token 用量同成本。',
    breakdownColumns: {
      harness: '運行呢啲執行嘅 Harness。',
      model: 'Harness 回報提供服務嘅模型。「未知模型」即係 Harness 冇回報。',
      runs: '範圍內喺呢個 Harness 同模型上嘅執行。',
      inputTokens: '呢啲執行傳送畀模型嘅輸入 Token。',
      outputTokens: '模型喺呢啲執行產生嘅輸出 Token。',
      cachedTokens: '呢啲執行由提示快取提供嘅輸入 Token。',
      reasoningTokens: '推理 Token，適用於有分開回報嘅 Harness。',
      costUsd: '呢啲執行回報嘅總成本，以美元計。',
      timeToFirstTokenMsAvg: '平均第一個 Token 時間，按每個時間區段嘅執行數目加權。'
    }
  },
  export: {
    menu: '下載 {{name}}：資料可以係 CSV 或 JSON，圖表可以係 PNG 或 SVG 圖片，包括標題、圖例、篩選同時間範圍。',
    csv: '將呢個檢視背後嘅確實資料下載成 CSV：每個區段或記錄一行，用 ISO 8601 UTC 時間戳記，數字用普通小數點格式。',
    png: '將圖表下載成兩倍螢幕解像度嘅 PNG 圖片，包括標題、圖例、使用中嘅篩選同時間範圍。',
    svg: '將圖表下載成可縮放嘅 SVG 圖片，包括標題、圖例、使用中嘅篩選同時間範圍。',
    json: '將資料下載成 JSON，系列、區段、篩選同時間範圍都喺同一份文件入面。'
  }
};

const explainers = {
  approvals: {
    title: '批核點樣運作',
    p1: '開咗批核嘅部署會令佢嘅 Harness 喺工具呼叫之前問 Garrison：Claude Code 經佢嘅權限提示工具問，Codex app-server 執行就會為指令同檔案變更問。',
    p2: '每個要求都會用部署嘅規則檢查。「拒絕」凌駕「問人」，「問人」凌駕「允許」；冇嘢符合嘅話，就用部署預設。「允許」同「拒絕」會即刻回覆；「問人」會將要求放喺呢度，個執行就會等。',
    p3: '你可以附上原因，允許或者拒絕等候中嘅要求。「記住做規則」會喺部署加一條規則，咁下次類似嘅呼叫就會自動決定。冇人決定嘅要求到期時會套用部署嘅逾時決定。'
  },
  diagram: {
    label: '圖表：呼叫方用名稱調用代理程式，Garrison 按權重揀代理程式其中一個部署，再由嗰個部署嘅綁定決定執行點樣進行。',
    caller: { title: '呼叫方', body: 'REST、MCP、A2A，或者另一個代理程式', tip: '任何調用代理程式嘅嘢：REST API、MCP 用戶端、A2A 代理程式，或者另一個代理程式嘅執行。呼叫方只知道代理程式名稱。' },
    agent: { title: '代理程式', body: '名稱、描述、公開方式、委派、輸出結構描述', tip: '可以定址嘅身份。呼叫方用名稱調用佢；佢講明代理程式係乜同點樣公開，而唔係點樣運行。' },
    deploymentA: { title: '部署 A，權重 300', body: 'Claude Code，sonnet', tip: '代理程式嘅其中一種運行方式。權重 300 對 100，冇指名部署嘅調用有 75% 會去佢度。' },
    deploymentB: { title: '部署 B，權重 100', body: 'Mux，本機模型', tip: '同一個代理程式嘅另一種運行方式。呼叫方亦可以明確指名佢，略過按權重揀選。' },
    binds: { title: '每個部署都會綁定', body: '連線、提示、MCP 伺服器、機密、工作區、節點池、限制', tip: '將請求變成實際程序嘅所有嘢：用邊個 CLI、邊啲提示、邊啲工具同憑證，同埋可以喺邊度運行。' },
    run: { title: '執行', body: '一個部署嘅一次執行', tip: '每次調用都會建立一個執行，由揀中嘅部署編譯，再喺工作節點上執行。' }
  },
  agents: {
    title: '代理程式同部署',
    p1: '代理程式係呼叫方用嘅身份。佢有名稱、描述、公開方式（A2A 卡、MCP 工具）、可唔可以呼叫其他代理程式，同埋佢嘅答案必須符合嘅輸出結構描述。代理程式本身唔會運行任何嘢。',
    p2: '部署係代理程式點樣運行：用邊個 連線同模型、邊啲提示範本、邊啲 MCP 伺服器同機密（用別名）、咩工作區、邊個節點池，同埋套用咩限制同每次執行參數。一個代理程式可以有幾個部署，每個都有流量權重。',
    p3: '有人調用代理程式嗰陣，除非呼叫方指名咗某個部署，否則 Garrison 會按權重隨機揀佢其中一個啟用中嘅部署。咁樣你就可以將 Claude Code 同 Mux 版本並排運行，或者逐步將流量轉去新模型。'
  },
  deployments: {
    title: '部署係乜',
    p1: '部署將代理程式變成可以運行嘅嘢。佢只屬於一個代理程式，並且綁定一個 連線（啟動邊個 CLI）、一個模型、每個角色嘅提示範本、用別名綁定嘅 MCP 伺服器同機密、可選嘅工作區同成品存放區、喺節點池或標籤上嘅排程放置，同埋逾時同並行數等限制。',
    p2: '有幾個啟用中部署嘅代理程式會按權重分配流量：權重 300 同 100，即係每四個呼叫有三個去第一個。停用咗嘅部署唔會收到按權重分配嘅流量，但仍然可以明確指名，咁就好方便喺畀權重之前先測試新配置。',
    p3: '喺部署上用「編譯預覽」，就可以睇到一個執行會收到嘅確實指令行、檔案同環境變數，而唔使真係開始執行。'
  },
  agentDetail: {
    title: '呢個代理程式點樣運行',
    p1: '呢個代理程式靠佢嘅名稱嚟存取。下面嘅部署就係佢實際可以運行嘅方式。每個啟用中部署收到嘅流量份額，等於佢嘅權重除以所有啟用中部署嘅總權重；指名部署嘅呼叫方會略過按權重揀選。'
  },
  harnessProfiles: {
    title: '連線同部署',
    p1: '連線（文件入面叫 Harness 設定檔）係一個指令行代理程式嘅啟動配方：執行檔、參數範本、環境變數、要寫入嘅檔案、提示同系統提示點樣傳遞、佢讀邊種 MCP 設定格式，同埋佢嘅輸出點樣解析成事件。',
    p2: '設定檔係共用嘅基本組件。部署揀一個設定檔，再加上具體細節：模型、提示、機密，同埋只適用於佢嘅參數或環境變數覆寫。好多部署可以用同一個設定檔，所以修正設定檔就會套用到晒全部。',
    p3: '內置連線係唯讀嘅。要修改就先複製一份。'
  },
  promptTemplates: {
    title: '提示範本同部署點樣用佢哋',
    p1: 'Garrison 傳畀 Harness 嘅每段文字都係範本：系統提示、包住呼叫方訊息嘅外層、委派指示、工具描述，同埋產生嘅設定檔。範本用 {{input.message}} 同 {{deployment.model}} 呢類變數，每次儲存都會建立新版本。',
    p2: '部署將範本綁定到提示角色（System、Task、DelegatedTask 等等）。綁定可以跟住最新版本，亦可以固定一個版本，所以你可以修改範本而唔影響正式環境嘅部署，直到你決定切換為止。每個執行都會記錄佢實際用咗嘅版本。'
  },
  mcpServers: {
    title: 'MCP 伺服器同綁定',
    p1: '喺度列出嘅 MCP 伺服器係工具提供者：一個地址（stdio 伺服器就係一個指令）、佢需要嘅標頭或環境變數，同埋必須存在嘅工具。登記咗伺服器，唔代表已經畀咗任何代理程式用。',
    p2: '部署會綁定佢嘅代理程式要用嘅伺服器，每個都有一個別名。編譯時 Garrison 會將佢哋寫入 Harness 嘅 MCP 設定，解析標頭入面嘅機密引用，工作節點亦會喺啟動前檢查必需嘅工具。如果代理程式可以委派，Garrison 自己嘅 MCP 伺服器會自動加入。'
  },
  secrets: {
    title: '機密同別名',
    p1: '機密係加密咗嘅數值，例如 API 金鑰或權杖。數值只可以寫入：儲存之後你可以取代或者輪換佢，但冇人可以透過控制台或 API 讀返出嚟。',
    p2: '部署用別名綁定機密。Harness 設定檔嘅環境變數同檔案就會引用 {{secret.alias}}，咁同一個設定檔就可以喺唔同部署用唔同金鑰。數值只會喺編譯執行時解密，經 TLS 傳送去工作節點，並且會由日誌清除。'
  },
  workspaces: {
    title: '工作區',
    p1: '工作區範本描述每個執行開始時嘅目錄：空白、全新嘅 Git 複製（私人儲存庫可以加一個憑證機密），或者一組預先放好嘅檔案。保留設定決定執行之後目錄會刪除定係保留。',
    p2: '部署可以綁定零個或者一個工作區範本。每個執行都有自己嘅副本，所以執行之間永遠睇唔到對方嘅檔案。'
  },
  modelPrices: {"title": "模型價格", "p1": "執行器冇報告費用時，用操作員設定嘅美元費率估算。已報告費用（包括零）優先。", "p2": "停用咗嘅價格唔會使用。編輯或刪除價格唔會改變已儲存嘅執行費用。"},
  usageQuotas: {"title": "使用配額", "p1": "租戶、代理或者部署嘅UTC每日執行數、權杖數、已知費用上限同目前並行上限。", "p2": "留空代表無限制，零代表禁止使用。每日計數喺UTC午夜重設；並行計數係目前活躍執行數。 預設關閉。明確啟用之後，先會喺達到限制時拒絕執行，同降低支援嘅執行器預算。關閉時只記錄使用量，唔影響執行。"},
  artifactStores: {
    title: '成品存放區',
    p1: '成品存放區係執行工作區消失之後，保留執行產生嘅檔案嘅地方。部署可以綁定一個存放區，執行完成時工作節點會將符合嘅檔案上載去嗰度。'
  },
  manifests: {
    title: '清單同佢哋建立嘅記錄',
    p1: '清單係以 YAML 或 JSON 文件寫成嘅租用戶配置：機密（預設唔包數值）、提示範本、連線、MCP 伺服器、工作區範本、代理程式同部署。文件之間用名稱互相引用，所以同一份清單喺任何租用戶都用得。',
    p2: '套用清單會建立或者更新普通記錄，即係你喺其他分頁睇到嗰啲。套用兩次唔會改到任何嘢。試行會顯示會有咩改變但唔寫入，而「匯出」會產生一份可以重建呢個租用戶嘅清單。'
  },
  nodes: {
    title: '節點同節點池',
    p1: '節點係一個工作程序，通常係一個 Pod，佢由控制平面拉取執行、啟動 Harness，再將事件串流返嚟。節點會自行登記、回報佢搵到邊啲 Harness，並且發送心跳；你唔使喺度建立佢哋。',
    p2: '節點可以屬於一個節點池，亦可以帶有標籤。部署用節點池同標籤選擇器決定佢哋嘅執行可以喺邊度運行。封鎖節點可以停止新工作，維護之前就清空佢。'
  },
  controlNodes: {
    title: '控制節點同工作節點',
    p1: '控制節點係 Garrison 伺服器嘅一個副本。控制節點提供 REST API、MCP 伺服器同 A2A 閘道，驗證呼叫者身份，將部署編譯成執行，再排程呢啲執行。任何副本都可以回應任何請求，所以負載平衡器可以將流量分俾佢哋。',
    p2: '其中一個控制節點係領導者。佢喺資料庫度持有一個租約，負責成個叢集嘅維護：按保留期清理、將冇心跳嘅副本標記做離線，同埋刪除舊嘅資料行。如果領導者停咗，另一個副本會喺幾秒之內接手個租約。',
    p3: '工作節點（喺「工作節點」分頁）負責另一半：佢哋由控制平面攞已租用嘅執行，再運行 Harness。控制節點從來唔會運行 Harness，工作節點亦都從來唔會掂資料庫。每個副本都會自己登記，每 5 秒發一次心跳，所以呢個分頁係唯讀嘅。'
  },
  nodePools: {
    title: '節點池同節點',
    p1: '節點池係具名嘅工作節點群組，例如 GPU 機器，或者保留畀某個客戶嘅節點。節點登記時會加入節點池。節點池可以限制畀某啲租用戶用。',
    p2: '指名節點池嘅部署只會喺佢嘅節點上運行。冇指定節點池嘅部署可以喺任何合資格嘅節點上運行。'
  },
  tenants: {
    title: '租用戶',
    p1: '租用戶係呢部伺服器上一個互相隔離嘅組織。用戶、存取金鑰、代理程式、機密同執行全部都屬於一個租用戶，租用戶之間乜都睇唔到。節點池同工作節點係共用嘅，除非某個節點池保留咗畀指定租用戶。'
  },
  users: {
    title: '用戶同存取金鑰',
    p1: '用戶係用電郵同密碼登入嘅人。存取金鑰係自動化登入嘅方式。每條存取金鑰都屬於一個用戶，而且永遠唔可以做多過嗰個用戶可以做嘅事。',
    p2: '兩者都唔會因為存在就自動有存取權。存取權嚟自用戶身上嘅管理員旗標，同埋角色指派。'
  },
  credentials: {
    title: '存取金鑰同用戶',
    p1: '存取金鑰係畀腳本、SDK 同服務用嘅一對存取金鑰同密鑰。佢屬於一個用戶。佢實際嘅權限係佢自己嘅角色指派所授予嘅權限，同佢擁有者可以做嘅事兩者重疊嘅部分。',
    p2: '密鑰只會喺建立或輪換金鑰時顯示一次。要定期輪換金鑰，並且刪除好耐冇用過嘅金鑰。'
  },
  roles: {
    title: '角色、權限同指派',
    p1: '權限係單一規則：允許或拒絕對某啲資源類型（例如 Agent 或 Run）進行某啲操作（例如 Read 或 Execute）。角色係具名嘅權限組合。拒絕永遠凌駕允許。',
    p2: '角色未指派之前，對任何人都冇影響。下一個分頁嘅指派會將角色連接到用戶或存取金鑰，範圍可以係成個租用戶或者一筆記錄。'
  },
  assignments: {
    title: '指派',
    p1: '指派會將一個角色授予一個用戶或者存取金鑰。租用戶範圍會將角色套用到涵蓋類型嘅每一筆記錄；資源範圍只會套用到單一筆記錄，例如某個 CI 工作可以調用嘅嗰一個代理程式。',
    p2: '喺用戶或存取金鑰上用「實際權限」，就可以睇到佢所有指派合併之後嘅結果。'
  },
  runs: {
    title: '執行同隊列',
    p1: '執行係一個部署嘅一次調用。佢會入隊、畀工作節點租用、執行，最後以結果、對話記錄、輸出同遙測數據（例如第一個 Token 時間、Token 同成本）完成。',
    p2: '「隊列」分頁顯示同一批仲喺等候嘅執行：已入隊嘅執行需要一個 Harness 同排程放置都啱嘅節點，已租用嘅執行已經被認領，執行中嘅執行正喺度運行。長時間停喺隊列嘅執行，代表容量唔夠，或者排程放置規則冇節點符合。'
  },
  queue: {
    title: '隊列',
    p1: '呢度係未完成執行嘅即時檢視：等緊節點、已租用或者執行中，按代理程式同 Harness 分組。佢同「執行」分頁係同一批資料，只係摘要出嚟顯示排程壓力。',
    p2: '如果某個 Harness 嘅入隊數目不斷上升，通常即係冇一個就緒節點公佈支援嗰個 Harness、符合嘅節點已經滿晒，或者部署要求嘅節點池或標籤冇節點有。'
  },
  invoke: {
    title: '調用時會發生咩事',
    p1: '你用名稱呼叫代理程式。除非你揀咗部署，否則 Garrison 會按權重揀代理程式其中一個啟用中嘅部署，按嗰個部署容許嘅範圍驗證每次執行參數，然後將執行入隊。工作節點執行嗰陣，對話記錄會喺度串流顯示。'
  },
  audit: {
    title: '審計同請求記錄',
    p1: '審計記錄係保安同配置事件：登入、被拒絕嘅請求、機密同角色變更、清單套用，同埋節點狀態變更。佢哋會按設定入面嘅保留期限保存。',
    p2: '上一個分頁嘅「請求記錄」係原始 HTTP 流量。用審計嚟答「邊個改咗啲乜」，用請求記錄嚟除錯用戶端實際傳送咗啲乜。'
  },
  requests: {
    title: '請求記錄',
    p1: '呢部伺服器擷取咗嘅每個 API 請求，包括方法、路徑、狀態、時間、標頭同內容（截短至設定嘅大小）。用佢嚟除錯整合同 SDK 呼叫。撳圖表上嘅棒形，就可以將表格收窄到嗰段時間。'
  },
  analytics: {
    title: '呢啲圖表量度啲乜',
    p1: '第一個 Token 時間由 Harness 程序啟動計到模型第一個輸出，所以包括 CLI 啟動時間。串流時間由模型第一個輸出計到最後一個輸出，執行時間由程序啟動計到結束。排隊時間係執行等工作節點等咗幾耐。呢啲都係用工作節點同伺服器嘅時鐘量度。',
    p2: 'Token 數目同成本嚟自每個 Harness 嘅回報。快取 Token 係由供應商提示快取提供嘅輸入 Token，推理 Token 只會喺有分開回報嘅 Harness 出現。每秒輸出 Token 係輸出 Token 除以串流時間。',
    p3: '平均值唔計量度唔到數值嘅執行。百分位數顯示尾部情況：p95 即係每二十個執行只有一個慢過佢。按代理程式或 Harness 分組，就可以並排比較。'
  },
  conversations: {
    title: '對話與輪次',
    p1: '對話係與一個代理程式進行嘅一系列執行。第一輪開始一個 Harness 工作階段；後續每一輪都在同一個工作節點上恢復該工作階段，所以代理程式在訊息之間保留其檔案、工具和情境。',
    p2: '同一時間只執行一輪：上一輪未完成時，新嘅訊息會被拒絕。每一輪都使用第一輪嘅部署。',
    p3: '當某一輪冇辦法恢復工作階段時（節點已不在或長時間被占用、檔案已被移除、或 Harness 唔支援恢復），佢會回退到一個以先前各輪紀錄開始嘅全新工作階段。「回退次數」欄統計這些輪次，輪次清單會說明原因。'
  }
};

export { tips, explainers };

tips.views.settings.groups.Leases = "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。";
tips.views.settings.fields.Leases = {"Provider": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。", "ClutchEndpoint": "透過密鑰或環境變數提供 Clutch 存取金鑰；端點唔可以包含憑證。", "ClutchAccessKey": "透過密鑰或環境變數提供 Clutch 存取金鑰；端點唔可以包含憑證。", "KeyPrefix": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。", "RequestTimeoutMs": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。", "SweepIntervalMs": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。", "MaxLeaseMs": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。", "MaxHoldMs": "可選協調設定；所有副本要用相同設定再重新啟動。預設用 Database。"};

tips.enums.harnessType.ProviderApi = "透過 PolyPrompt 執行可選直接 API 循環。要設定端點同模型；CLI 部署照常可用。";
tips.enums.harnessType.OpenCode = "用 opencode run 無介面執行 opencode CLI，輸出 JSON 事件。支援 Anthropic、OpenAI、Google 同其他模型供應方。";
tips.enums.harnessType.Pi = "用 JSON 模式執行 pi 編程代理。支援 Anthropic、OpenAI、Google 同其他模型供應方。";

// Pipelines (P12.9).
tips.nav.hubs.approvals = '所有等緊有人處理嘅嘢：代理程式要求做嘅工具呼叫、需要審閱嘅管線階段，同埋每個決定嘅歷史。';
tips.nav.approvalsBadgeCombined = '等緊有人處理：{{approvals}} 個工具呼叫批核同 {{reviews}} 個管線階段審閱。打開「批核」去決定。';
Object.assign(tips.nav.tabs, {
  approvals: '代理程式要求做、等緊有人允許或者拒絕嘅工具呼叫，同埋由規則、預設、人手或者逾時做嘅每個過往決定。',
  pipelineReviews: '已經完成、等緊有人處理嘅管線階段：批准、要求修改（階段會帶住你嘅意見再執行），或者駁回。',
  pipelines: '代理程式串連：每個階段執行一個代理程式，經提示範本將輸出交畀下一個階段，亦可以等審閱。',
  pipelineRuns: '管線嘅每次執行，連同狀態同結果。打開一個就睇到階段時間線、階段執行同審閱。'
});
tips.filters.pipelineId = '只顯示某一條管線嘅記錄。揀「全部」就會移除篩選。';
tips.filters.pipelineRunId = '只顯示某一個管線執行嘅審閱。貼上一個 ID，例如 plr_...；停低唔打字清單就會更新。';
Object.assign(tips.enums, {
  pipelineRunStatus: {
    Running: '有一個階段執行緊、開始緊，或者就快開始。',
    AwaitingReview: '有一個階段完成咗，等緊有人批准、要求修改或者駁回。',
    Cancelling: '已經要求取消；目前嘅階段執行停緊。',
    Succeeded: '所有階段都完成咗，每個審閱關卡都批准咗。',
    Failed: '有階段用晒嘗試次數都失敗、開始唔到，或者被審閱者駁回。重試會由嗰個階段繼續。',
    Cancelled: '有人取消咗呢個管線執行。重試會由停低嗰個階段繼續。',
    TimedOut: '管線執行超出咗時間上限，包括等審閱嘅時間。'
  },
  pipelineRunOutcome: {
    None: '呢個管線執行仲未完成。',
    Succeeded: '每個階段都成功，每個審閱都批准咗。',
    StageFailed: '有一個階段每次嘗試都失敗，而且冇設定失敗都繼續。',
    StageStartFailed: '有一個階段開始唔到，例如佢嘅代理程式或者部署已經冇咗，或者提示編譯唔到。',
    ReviewRejected: '審閱者駁回咗一個階段，管線執行因此結束。',
    ReviewExpired: '有一個審閱逾時，而佢嘅逾時動作係駁回。',
    Cancelled: '有人取消咗呢個管線執行或者佢其中一個階段執行。',
    TimedOut: '管線執行超出咗佢嘅時間上限。',
    InternalError: '伺服器推進管線嗰陣遇到意外錯誤。請查看伺服器日誌。'
  },
  pipelineStageStatus: {
    Pending: '呢個階段仲未開始；之前嘅階段仲執行緊。',
    Running: '階段執行排緊隊或者執行緊。嘗試失敗會開始新一次執行，直至用晒嘗試次數。',
    AwaitingReview: '呢個階段完成咗，等緊有人審閱佢嘅輸出。',
    Succeeded: '呢個階段完成咗；如果需要審閱，亦已經批准咗。',
    Failed: '呢個階段每次嘗試都失敗、開始唔到，或者被駁回。',
    Cancelled: '因為管線執行被取消或者逾時，呢個階段停咗。'
  },
  pipelineReviewStatus: {
    Pending: '等緊有人批准、要求修改或者駁回。',
    Approved: '已批准：管線已經帶住備註（如果有）去到下一個階段。',
    ChangesRequested: '已要求修改：階段已經帶住意見再執行咗。',
    Rejected: '已駁回：管線執行喺呢個階段失敗。',
    Expired: '冇人及時決定，所以由階段嘅逾時動作決定。',
    Cancelled: '管線執行喺有人決定之前已經停咗。'
  },
  pipelineReviewDecision: {
    Approve: '接受階段輸出，繼續下一個階段。可選備註會交畀下一個階段。',
    RequestChanges: '帶住你嘅意見再執行同一個階段。受階段嘅最多修訂次數限制。',
    Reject: '喺度停止管線執行。佢會以「審閱被駁回」結果失敗。'
  },
  pipelineReviewSource: {
    User: '由一個人決定咗呢個審閱。',
    Timeout: '審閱逾時，由階段嘅逾時動作決定。',
    Cancelled: '審閱等候中嗰陣，管線執行被取消或者逾時。'
  }
});
Object.assign(tips.enums.auditEventType, {
  PipelineReviewDecided: '有人或者逾時批准、駁回或者要求修改咗一個管線階段審閱。',
  PipelineRunCancelled: '有人取消咗一個管線執行、佢等候中嘅審閱同目前嘅階段執行。'
});
Object.assign(tips.resources.runs, {
  pipelineRunId: '呢個執行所屬嘅管線執行，連同階段位置同執行次數。唔屬於管線嘅執行就留空。',
  pipelineStage: '喺管線入面嘅階段位置，同埋呢個執行係嗰個階段嘅第幾次執行（重試同修訂都會增加執行次數）。'
});
tips.resources.pipelines = {
  add: '建立一條管線：一串有次序嘅階段，每個執行一個代理程式，再將輸出交畀下一個。',
  name: '呢個租用戶入面獨一無二嘅管線名稱，API、MCP 工具、SDK 同清單都會用到。用細楷字母、數字同連字號。',
  stages: '按執行次序排列嘅階段。每個階段執行一個代理程式；佢嘅輸出會經提示範本交畀下一個階段。',
  reviewGates: '有幾多個階段要等有人審閱輸出，管線先會繼續。',
  maxDurationSeconds: '成個管線執行最長可以用幾多秒，包括等審閱。0 即係冇上限；超過就會逾時。',
  version: '每次儲存修改都會增加。管線執行會記錄開始時嘅版本，並保留嗰個版本嘅階段。',
  stageHeading: '管線嘅其中一個階段，按顯示次序執行。用箭咀移動佢，用垃圾桶移除佢。',
  moveUp: '將呢個階段向前移一位。階段會按顯示次序執行。',
  moveDown: '將呢個階段向後移一位。階段會按顯示次序執行。',
  removeStage: '由管線移除呢個階段。一條管線最少要有一個階段。',
  addStage: '喺管線尾加一個階段。佢會收到上一個階段嘅輸出。',
  stagesItems: {
    name: '呢個階段嘅名稱，喺管線入面唔可以重複。會喺時間線、審閱同交接提示度顯示。',
    agentId: '呢個階段執行嘅代理程式。開始管線需要有權執行每個階段嘅代理程式。',
    deploymentId: '階段代理程式嘅固定部署。留空就好似普通調用咁，按權重喺代理程式啟用中嘅部署揀一個。',
    handoffTemplateId: '任務提示範本，將呢個階段嘅任務連同之前嘅輸出、審閱備註同修訂意見包埋一齊。留空就用部署嘅 PipelineStage 綁定或者內置範本。',
    handoffTemplateVersion: '就算交接範本之後有改，都用呢個版本。留空就一直用目前版本。',
    outputCharLimit: '每個之前階段嘅輸出最多有幾多字元交畀呢個階段。較長嘅輸出會被截斷並標示出嚟。',
    maxAttempts: '階段執行失敗或者逾時嗰陣最多執行幾多次，之後先當呢個階段失敗。',
    continueOnFailure: '階段每次嘗試都失敗嘅話，照樣繼續下一個階段；下一個階段會喺交接入面見到個失敗。',
    requiresReview: '階段完成之後，等有人喺「批核 > 階段審閱」批准、要求修改或者駁回。',
    reviewTimeoutSeconds: '審閱最多可以等幾耐，之後由逾時動作決定。0 即係一直等到有人決定。',
    reviewTimeoutAction: '審閱逾時嗰陣點做：批准並繼續，或者駁回令管線執行失敗。',
    maxRevisions: '審閱者最多可以要求修改呢個階段幾多次。用晒之後就只剩批准同駁回。',
    description: '畀人睇嘅自由文字備註，講呢個階段做乜。唔會傳送畀代理程式。',
    parameters: '呢個階段執行嘅參數覆寫，例如模型或者格式。只限部署允許呼叫者覆寫嘅時候先用得。'
  },
  actions: {
    start: '用輸入文字開始呢條管線，再喺管線執行頁跟進佢嘅階段。',
    preview: '用範例輸入同範例階段輸出渲染每個階段嘅提示，唔會開始任何執行。',
    runs: '喺「管線執行」分頁顯示呢條管線嘅執行。'
  }
};
tips.resources.pipelineRuns = {
  id: '管線執行識別碼（plr_...）。喺 API、MCP 工具同 SDK 度用。',
  pipelineName: '呢個執行所行嘅管線。管線執行會保留開始時嗰個版本嘅階段。',
  pipelineVersion: '呢個執行開始時嘅管線版本。之後修改管線都唔會影響佢。',
  status: '管線執行而家去到邊：執行中、等候審閱、取消緊，或者已完成。',
  outcome: '管線執行點解結束：成功、階段失敗或者開始唔到、審閱被駁回或者過期、取消，或者逾時。',
  progress: '管線執行而家去到邊個階段，以及總共有幾多個階段。',
  callerName: '開始呢個管線執行嘅用戶或者存取金鑰。',
  errorMessage: '管線執行失敗或者逾時嗰陣，出咗乜嘢問題。',
  priority: '每個階段執行用嘅排隊優先次序。數字越大越早排程。',
  deadlineUtc: '管線執行幾時逾時，由管線嘅時間上限計出嚟。冇上限就留空。',
  completedUtc: '管線執行完成嘅時間。',
  createdUtc: '管線執行開始嘅時間。將滑鼠停喺數值上面可以睇準確時間。',
  actions: {
    cancel: '取消管線執行：佢目前嘅階段執行會被取消，等候中嘅審閱會關閉。',
    retry: '由停低嗰個階段繼續一個失敗、逾時或者已取消嘅管線執行，嗰個階段會有一次新嘅執行。',
    stageRuns: '喺「執行」分頁顯示呢個管線執行每個階段嘅執行。',
    finalRun: '打開最後一個階段嘅執行，佢嘅結果就係管線嘅結果。'
  }
};
tips.resources.pipelineReviews = {
  createdUtc: '階段完成、要求審閱嘅時間。將滑鼠停喺數值上面可以睇準確時間。',
  pipelineName: '有階段等緊審閱嘅管線。',
  stageName: '要審閱嘅階段，連同佢嘅位置同產生輸出嘅係第幾次執行。',
  positionExecution: '喺管線入面嘅階段位置，同埋呢個審閱涵蓋嘅係第幾次執行。修訂會增加執行次數。',
  status: '等候中嘅審閱等緊有人處理；其他就顯示審閱點樣結束。',
  decision: '審閱決定咗之後，顯示批准、要求修改或者駁回。',
  decisionSource: '邊個決定：一個人、階段嘅審閱逾時，或者管線執行停止。',
  comment: '交畀下一個階段嘅備註（批准）、階段再執行時帶住嘅意見（要求修改），或者原因（駁回）。',
  decidedBy: '決定呢個審閱嘅人。',
  expiresUtc: '審閱幾時逾時，由階段嘅逾時動作決定。如果一直等到有人決定就留空。',
  pipelineRunId: '呢個審閱所屬嘅管線執行。撳一行就可以打開佢嘅階段時間線。',
  runId: '輸出等緊審閱嘅階段執行。決定之前打開佢睇吓結果。',
  decidedUtc: '審閱決定嘅時間。',
  id: '審閱識別碼（prv_...）。喺 API、MCP 工具同 SDK 度用嚟決定審閱。',
  filters: { decisionSource: '只顯示用某種方式決定嘅審閱：由人、由審閱逾時，或者由管線執行停止。' },
  actions: {
    approve: '批准階段輸出，等管線繼續，可以附上畀下一個階段嘅備註。',
    requestChanges: '帶住你嘅意見再執行呢個階段。每次要求都會用咗階段一次修訂。',
    reject: '駁回階段輸出。管線執行會以「審閱被駁回」結果失敗。',
    openStageRun: '打開等緊審閱嘅階段執行，睇佢嘅對話記錄同結果。'
  }
};
tips.pipelineReviews = {
  revisionsLeft: '呢個階段仲可以要求修改幾多次，之後就只剩批准同駁回。',
  decide: {
    decision: '揀點樣處理階段輸出。你一提交，管線執行就會繼續。',
    Approve: '接受階段輸出；管線會繼續下一個階段，或者喺最後一個階段之後成功。',
    RequestChanges: '帶住意見將階段退返去。佢會再執行，然後再交返嚟審閱。',
    Reject: '拒收階段輸出。管線執行會停止並失敗。',
    commentApprove: '可選備註，下一個階段會連同呢個階段嘅輸出一齊收到。',
    commentRequestChanges: '必填意見。階段會帶住佢再執行，所以請講清楚要改乜。',
    commentReject: '可選原因，會同決定一齊儲存，亦會記入審計日誌。',
    submitApprove: '而家批准呢個階段。決定係最終嘅，之後改唔到。',
    submitRequestChanges: '而家送出意見。階段會再執行；佢下次嘅輸出會再交返嚟審閱。',
    submitReject: '而家駁回呢個階段。管線執行會失敗；呢個動作冇得撤銷，但可以重試。'
  }
};
tips.pipelineStart = {
  input: '管線嘅任務。第一個階段處理佢，之後每個階段都會將佢當做原本任務，連同之前嘅輸出一齊睇。',
  submit: '用呢個輸入開始一個管線執行，再打開佢嘅階段時間線。'
};
tips.pipelinePreview = {
  input: '用嚟渲染每個階段提示嘅範例呼叫者輸入。唔會執行任何嘢。',
  sampleOutput: '假設嘅 {{stage}} 階段輸出，喺預覽入面交畀下一個階段。',
  render: '用呢啲範例渲染每個階段嘅提示，同階段執行實際收到嘅一樣。機密會被遮蓋。',
  stage: '呢個階段會收到嘅提示，用佢嘅交接範本同上面嘅範例渲染出嚟。',
  rendered: '呢個階段嘅提示渲染成功，冇任何錯誤。',
  failed: '呢個階段嘅提示渲染唔到；訊息會講原因，例如缺少代理程式或者部署。'
};
Object.assign(tips.views.runDetail, {
  pipelineRun: '呢個執行係一個管線執行嘅階段。ID 後面嘅文字表示階段位置同執行次數。',
  openPipelineRun: '打開呢個執行所屬嘅管線執行，睇佢嘅階段時間線同審閱。'
});
tips.views.pipelineRunDetail = {
  viewJson: '以 JSON 顯示完整嘅管線執行，包括佢嘅階段、階段執行同審閱。',
  delete: '刪除呢個已完成嘅管線執行同佢嘅審閱。佢嘅階段執行會留喺「執行」頁。',
  live: '只要有階段或者審閱變咗，更新就會經即時連線即刻送到。',
  polling: '即時連線用唔到，所以頁面每隔幾秒重新讀取管線執行。',
  pipeline: '呢個執行所行嘅管線，連同開始時嘅版本。撳一下就可以喺「代理程式 > 管線」搵到佢。',
  openPipeline: '打開「代理程式 > 管線」，並篩選到呢條管線。',
  openRun: '打開呢個階段執行，睇佢嘅對話記錄、結果同遙測。',
  finalRun: '最後一個階段嘅執行。佢嘅結果就係管線執行嘅結果。',
  started: '第一個階段執行建立嘅時間。',
  input: '開始管線執行時用嘅輸入。每個階段都會將佢當做原本任務。',
  reviewTitle: '有一個階段完成咗，等緊你決定。先喺階段執行度睇佢嘅輸出，再決定。',
  stages: '按執行次序列出每個階段，連同狀態、執行次數、嘗試、修訂、階段執行同審閱。',
  current: '管線執行而家去到嘅階段。',
  reviewGate: '呢個階段要等有人審閱佢嘅輸出，管線先會繼續。',
  agent: '呢個階段執行嘅代理程式，以管線執行開始時記錄嘅為準。',
  counts: '執行次數計階段每一次執行；嘗試計上次審閱之後嘅執行；修訂計被要求修改嘅次數。',
  reviewItem: '對呢個階段某一次執行嘅審閱，同埋佢點樣決定。',
  columns: {
    execution: '呢個執行係階段嘅第幾次執行。失敗後嘅重試同審閱後嘅修訂都會增加執行次數。',
    run: '階段執行。撳一下打開佢嘅對話記錄同結果。',
    status: '呢個階段執行而家嘅狀態，例如執行中或者已完成。',
    outcome: '呢個階段執行點解結束，例如成功或者逾時。',
    error: '階段執行失敗嗰陣嘅錯誤訊息。',
    created: '呢個階段執行建立嘅時間。'
  }
};
tips.views.settings.fields.Runtime.PipelineSweepIntervalMs = '主導副本隔幾耐推進一次漏咗完成訊號嘅管線執行、重試受阻嘅階段開始，並套用審閱逾時同管線時間上限，以毫秒計。';
tips.views.settings.fields.Runtime.PipelineMaxStages = '一個管線定義最多可以有幾多個階段。儲存超過呢個數目嘅管線會被拒絕。';
tips.views.settings.fields.Runs = Object.assign(tips.views.settings.fields.Runs || {}, {
  DelegationChildQueueDepth: '成個叢集入面，父執行等緊嘅排隊委派執行最多可以有幾多個。超過之後，開始等另一個委派執行嘅執行會即刻以 DelegationCapacityExhausted 失敗。',
  DelegationRetryAfterSeconds: '等緊嘅委派因為 DelegationCapacityExhausted 被拒絕時，Retry-After 建議嘅秒數。'
});
Object.assign(explainers, {
  pipelines: {
    title: '管線同階段',
    p1: '管線將代理程式串連起嚟。每個階段執行一個代理程式（可以指定固定部署），再經提示範本將輸出（文字、結構化輸出同成品參照）交畀下一個階段。',
    p2: '階段可以重試失敗嘅執行、失敗都繼續，亦可以等審閱。審閱會喺「批核 > 階段審閱」出現；要求修改會令階段帶住意見再執行。',
    p3: '編輯管線會建立新版本。已經開始嘅管線執行會保留開始時嘅階段。'
  },
  pipelineRuns: {
    title: '管線執行',
    p1: '管線執行會按次序執行某個管線版本嘅階段。每次階段執行都係一個普通執行，可以由階段時間線連過去。',
    p2: '取消會停止目前嘅階段執行，並關閉等候中嘅審閱。重試會由停低嗰個階段繼續一個失敗、逾時或者已取消嘅管線執行。'
  },
  pipelineReviews: {
    title: '階段審閱',
    p1: '需要審閱嘅階段完成之後會喺度等。批准會繼續下一個階段，要求修改會令階段帶住你嘅意見再執行，駁回會令管線執行失敗。',
    p2: '冇逾時嘅審閱會一直等到有人決定。有逾時嘅話，時間一到就由階段嘅逾時動作決定。'
  }
});
tips.views.settings.fields.Scheduling = Object.assign(tips.views.settings.fields.Scheduling || {}, {
  QueueWakeFanout: "一個新排隊嘅執行，每個副本會叫醒幾多個等緊嘅 worker lease 請求，只會揀個 worker 接得到嗰個執行嘅請求。接唔到嘅請求會交俾下一個。0 即係好似以前咁，叫醒每個副本上面所有啱嘅請求。預設 1。",
  RemoteWakeDelayMs: "如果發起嘅副本已經叫醒咗自己一個 lease 請求，其他副本要等幾耐 (毫秒) 先叫醒自己嘅請求。執行俾人接咗，或者嗰個副本再冇請求接得到，就會提早結束。0 即係每個副本即刻叫醒一個請求。預設 250。"
});
tips.views.settings.fields.Auth = Object.assign(tips.views.settings.fields.Auth || {}, {
  CacheSeconds: "每個副本為認證請求而讀取嘅工作階段、租戶、用戶同憑證，會保留幾多秒。經 API 撤銷權杖，或者更改用戶、憑證、角色或租戶，會即刻喺所有副本生效；呢個數值係用其他方法做嘅更改最長可以冇人察覺嘅時間。0 即係關閉快取。預設 5。"
});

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
})(tips, {
 "nav": {
  "tabs": {
   "triggers": "唔使呼叫端即可啟動執行：在指定時區計算嘅 cron 排程，以及接受其他系統 HMAC 簽章要求嘅 Webhook 網址。",
   "notifications": "通知其他系統：執行或管線結束、或核准等待人員處理時，Garrison 會 POST 一則簽章嘅 JSON 通知。"
  }
 },
 "filters": {
  "type": "只顯示 cron 觸發器或只顯示 Webhook 觸發器。選擇全部可同時顯示。",
  "outcome": "只顯示啟動了執行、失敗或遭略過嘅觸發。",
  "deliveryStatus": "只顯示處於某種狀態嘅傳遞：等待中、傳送中、已送達或已放棄。"
 },
 "enums": {
  "triggerType": {
   "Cron": "依五欄位 cron 排程觸發，由控制平面領導者在觸發器嘅時區中計算。",
   "Webhook": "當以觸發器密鑰簽章嘅要求抵達其 Webhook 網址時觸發。"
  },
  "triggerTargetType": {
   "Agent": "每次觸發為代理程式排入一次執行，使用固定部署或依流量權重選擇。",
   "Pipeline": "每次觸發啟動一次包含所有階段嘅管線執行。"
  },
  "triggerFireSource": {
   "Cron": "cron 排程時間到，領導者執行了觸發。",
   "Webhook": "收到一筆簽章正確嘅 Webhook 傳遞。",
   "Manual": "有人或某個認證使用了「立即觸發」。"
  },
  "triggerFireOutcome": {
   "Started": "呢次觸發建立了執行或管線執行；撳連結睇。",
   "Failed": "冇啟動任何內容：範本失敗、執行身分失去權限，或目標不存在。",
   "Skipped": "錯過該次排程嘅時間超過 cron 補觸發上限，因此未觸發。"
  },
  "notificationEvent": {
   "RunSucceeded": "執行以成功狀態結束時傳送。",
   "RunFailed": "執行失敗或遭拒絕時傳送。",
   "RunCancelled": "執行在結束前遭取消時傳送。",
   "RunTimedOut": "執行超過期限而遭停止時傳送。",
   "PipelineCompleted": "管線執行嘅所有階段都成功時傳送。",
   "PipelineFailed": "管線執行失敗、逾時或遭取消時傳送。",
   "ApprovalRequested": "工具呼叫核准或管線階段審查等待人員處理時傳送。",
   "Test": "只由「傳送測試」動作傳送，用來檢查端點係咪正常。"
  },
  "notificationDeliveryStatus": {
   "Pending": "等待下一次嘗試；失敗嘅嘗試會以遞增嘅間隔重試。",
   "Delivering": "某個控制平面複本正在傳送。",
   "Succeeded": "端點回應 2xx 狀態，通知已完成。",
   "Failed": "Garrison 已停止嘗試：嘗試次數用完，或端點回應了唔會重試嘅狀態。"
  },
  "runKind": {
   "Invoke": "由呼叫端透過 REST、MCP、A2A 或儀表板啟動。",
   "Delegated": "由另一個代理程式透過 Garrison 委派啟動。",
   "Test": "從儀表板或 API 對某個部署進行嘅測試執行。",
   "Retry": "有人重試先前執行所產生嘅新嘗試。",
   "Pipeline": "管線執行中嘅一次階段執行。",
   "Trigger": "由 cron 排程、簽章 Webhook 或觸發器嘅手動觸發啟動。"
  },
  "auditEventType": {
   "SigningSecretRotated": "有人取代了觸發器或通知端點嘅簽章密鑰，舊密鑰已失效。"
  }
 },
 "resources": {
  "runs": {
   "triggerId": "啟動此執行嘅觸發器。撳可開啟該觸發器嘅觸發紀錄。",
   "kind": "執行嘅啟動方式：呼叫端、另一個代理程式、測試、重試、管線階段或觸發器。",
   "openTrigger": "開啟啟動此執行之觸發器嘅觸發紀錄。"
  },
  "triggers": {
   "add": "建立 cron 排程或簽章 Webhook，唔使任何人呼叫即可啟動代理程式或管線。",
   "type": "Cron 依排程觸發；Webhook 在其他系統傳送簽章要求時觸發。建立後冇辦法變更。",
   "target": "每次觸發所啟動嘅內容：代理程式執行或管線執行。",
   "schedule": "cron 運算式及其時區，或表示觸發器在等待 Webhook 傳遞嘅說明。",
   "lastFire": "觸發器上次觸發嘅時間，以及那次觸發係咪啟動了執行。",
   "nextFireUtc": "啟用中嘅 cron 觸發器下次觸發嘅時間。Webhook 觸發器同未啟用嘅觸發器冇此項。",
   "fireCount": "此觸發器嘅觸發次數，包括失敗同略過嘅觸發。",
   "runAs": "此觸發器所啟動執行使用嘅使用者或認證身分。每次觸發都會檢查其係咪仍可執行目標。",
   "signingSecretLast4": "Webhook 簽章密鑰嘅最後四個字元，方便辨識傳送端使用嘅係哪個密鑰。",
   "targetType": "每次觸發係執行一個代理程式，定係啟動整條管線。",
   "agentId": "每次觸發要執行嘅代理程式。你要有執行它嘅權限。",
   "deploymentId": "將執行固定到代理程式嘅某個部署；留空則依流量權重選擇。",
   "pipelineId": "每次觸發要啟動嘅管線。你要有啟動它並執行其階段代理程式嘅權限。",
   "inputTemplateId": "將觸發（時間、酬載、傳遞 ID）轉換為執行輸入嘅提示範本。",
   "priority": "此觸發器所啟動執行在佇列中嘅優先順序，範圍 -100 到 100。數值越大越先分配。",
   "cronExpression": "觸發嘅時間，使用五欄位 cron 運算式或 @hourly 等巨集。",
   "timeZone": "解讀 cron 運算式所用嘅 IANA 時區，例如 Asia/Taipei。",
   "webhook": "將簽章嘅 POST 要求傳送到呢度。簽章遺失、過期或錯誤嘅要求會以 401 拒絕。",
   "actions": {
    "fire": "立即觸發一次（可附測試酬載），並睇它所啟動嘅執行。",
    "fires": "睇此觸發器何時、為何觸發，以及每次觸發啟動了哪個執行。",
    "runs": "開啟已篩選為此觸發器所啟動執行嘅執行清單。",
    "rotateSecret": "產生新嘅 Webhook 簽章密鑰。舊密鑰會立即失效。"
   },
   "fires": {
    "firedUtc": "處理呢次觸發嘅時間。cron 觸發也會顯示對應嘅排程時間。",
    "source": "觸發原因：排程、Webhook 傳遞或人員操作。",
    "outcome": "呢次觸發係啟動了執行、失敗定係遭略過。",
    "started": "呢次觸發建立嘅執行或管線執行。撳即可開啟。",
    "deliveryId": "Webhook 要求嘅 X-Garrison-Delivery 標頭；相同值嘅重複要求只觸發一次。",
    "error": "呢次觸發冇啟動任何內容嘅原因，附穩定嘅錯誤代碼。",
    "runId": "呢次觸發建立嘅執行。撳即可開啟。",
    "pipelineRunId": "呢次觸發啟動嘅管線執行。撳即可開啟。"
   }
  },
  "notifications": {
   "add": "註冊一個 URL，在此租用戶發生所選事件時接收簽章嘅 HTTP POST。",
   "url": "Garrison 傳送通知嘅位址。私人同中繼資料位址會遭拒，且不跟隨重新導向。",
   "events": "此端點接收嘅事件。將滑鼠移到值上可睇全部。",
   "filters": "用來限定傳送哪些執行同核准事件嘅代理程式或部署篩選。",
   "signingSecretLast4": "簽章密鑰嘅最後四個字元，方便接收端辨識係哪個密鑰簽章。",
   "includeResultText": "執行通知係咪包含結果文字，並依設定嘅上限截斷。",
   "agentId": "只傳送此代理程式執行嘅事件。設定篩選時不傳送管線事件。",
   "deploymentId": "只傳送此部署執行嘅事件。設定篩選時不傳送管線事件。",
   "resultTextMaxChars": "通知中包含嘅結果文字嘅最大字元數。",
   "actions": {
    "test": "立即傳送測試通知，並顯示端點係咪接受。",
    "deliveries": "睇傳送到此端點嘅所有通知，包含嘗試次數、HTTP 狀態同錯誤。",
    "rotateSecret": "產生新嘅簽章密鑰。已排入佇列嘅重試也會以它簽章。"
   },
   "deliveries": {
    "createdUtc": "事件為此端點排入佇列嘅時間。撳可睇詳細資料。",
    "event": "此通知回報嘅事件。",
    "status": "通知係等待中、傳送中、已送達定係已放棄。",
    "attempts": "目前已嘗試嘅次數同最多嘗試次數。",
    "lastStatusCode": "最近一次嘗試時端點回應嘅 HTTP 狀態；冇回應時為空白。",
    "lastError": "最近一次嘗試發生嘅問題，例如逾時或目嘅地遭拒。",
    "lastAttemptUtc": "最近一次嘗試傳送此通知嘅時間。",
    "nextAttemptUtc": "下次重試嘅時間；傳遞結束後為空白。",
    "deliveredUtc": "端點接受此通知嘅時間。",
    "payload": "每次嘗試傳送嘅完整 JSON 本文，絕不包含密鑰。",
    "id": "傳遞識別碼，也會以 X-Garrison-Delivery 傳送，方便接收端忽略重複。"
   }
  }
 },
 "views": {
  "runDetail": {
   "trigger": "啟動此執行嘅觸發器，以及執行嘅啟動方式。",
   "openTrigger": "在「代理程式 > 觸發器」中開啟此觸發器嘅觸發紀錄。"
  },
  "pipelineRunDetail": {
   "trigger": "啟動此管線執行嘅觸發器。其階段執行也記錄同一個觸發器。"
  },
  "settings": {
   "groups": {
    "Triggers": "觸發器 Webhook 嘅限制、停機後嘅 cron 補觸發，以及觸發紀錄嘅保留期間。",
    "Notifications": "外送通知嘅傳遞：SSRF 防護、重試同等待、逾時，以及傳遞紀錄嘅保留期間。"
   },
   "fields": {
    "Triggers": {
     "WebhookMaxBodyBytes": "Webhook 要求本文嘅最大位元組數。超過嘅傳遞會在檢查簽章前回應 413。",
     "WebhookToleranceSeconds": "簽章時間戳記同伺服器時鐘嘅最大差距。過舊嘅傳遞會遭拒，因此攔截到嘅要求冇辦法重送。",
     "CronMaxLatenessSeconds": "錯過嘅 cron 排程會合併為一次觸發；若最近一次早於此秒數，則記為已略過。0 表示一律觸發一次。",
     "FireRetentionDays": "觸發紀錄在刪除前保留嘅天數。"
    },
    "Notifications": {
     "AllowPrivateDestinations": "允許迴路同私人網路上嘅通知 URL。為防止伺服器端要求偽造而預設關閉；連結本機同中繼資料位址一律封鎖。",
     "MaxAttempts": "一則通知在放棄前最多嘅傳遞嘗試次數。",
     "InitialBackoffSeconds": "第二次嘗試前嘅等待時間；之後每次加倍，直到最長等待時間。",
     "MaxBackoffSeconds": "一則通知兩次嘗試之間嘅最長等待時間。",
     "TimeoutSeconds": "一次傳遞嘗試（包含連線）允許嘅秒數。",
     "DispatchIntervalMs": "每個控制平面複本尋找到期通知嘅間隔，單位為毫秒。",
     "SweepOverlapSeconds": "領導者每次重新讀取嘅已掃描歷程秒數，避免漏掉延遲寫入嘅事件。",
     "DeliveryRetentionDays": "已結束嘅傳遞在紀錄中保留嘅天數。"
    }
   }
  }
 },
 "signingSecret": {
  "done": "關閉此視窗。密鑰冇辦法再次顯示，請先複製。",
  "secret": "簽章密鑰。傳送端同接收端用它計算 HMAC-SHA256 簽章。",
  "copy": "將簽章密鑰複製到剪貼簿，以便存到另一個系統中。",
  "url": "其他系統 POST 簽章 Webhook 傳遞嘅網址。",
  "copyUrl": "將 Webhook 網址複製到剪貼簿。"
 },
 "triggerFire": {
  "submit": "立即以此酬載觸發一次。執行會以觸發器嘅執行身分啟動。",
  "body": "選填嘅酬載文字。輸入範本以 webhook.body 讀取，若為 JSON 也可透過 webhook.json 讀取。",
  "contentType": "酬載嘅媒體類型，例如 application/json。純文字請留空。",
  "openRun": "開啟呢次觸發所啟動嘅執行。",
  "openPipelineRun": "開啟呢次觸發所啟動嘅管線執行。"
 },
 "triggerFires": {
  "refresh": "重新載入此觸發器嘅最新觸發紀錄。"
 },
 "notificationDeliveries": {
  "refresh": "重新載入此端點嘅最新傳遞。",
  "open": "在清單下方顯示此傳遞嘅酬載、嘗試次數同最近錯誤。",
  "detail": "所選傳遞嘅所有欄位，包括已傳送嘅 JSON 本文。"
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
})(explainers, {
 "triggers": {
  "title": "觸發器",
  "p1": "觸發器唔使任何人呼叫即可啟動代理程式執行或管線執行：依 cron 排程，或在其他系統傳送以觸發器密鑰簽章嘅 Webhook 時。",
  "p2": "執行輸入來自提示範本，可使用觸發時間同 Webhook 酬載。執行會以最後儲存觸發器嘅使用者或認證身分進行，每次觸發都會檢查其係咪仍可執行目標。",
  "p3": "如果一段時間內冇複本能觸發某個排程，錯過嘅排程會合併為一次觸發。X-Garrison-Delivery 值重複嘅 Webhook 傳遞只會觸發一次。"
 },
 "notifications": {
  "title": "通知",
  "p1": "當訂閱嘅事件發生時（執行或管線結束，或核准等待人員處理），通知端點會收到簽章嘅 JSON POST。",
  "p2": "傳遞會持久排入佇列，並以遞增嘅間隔重試。每次嘗試都帶有相同嘅傳遞 ID，接收端可據此忽略重複。",
  "p3": "通知絕不包含密鑰或執行輸入，只有在你允許時才包含執行輸出。除非維運人員允許，否則私人網路位址會遭拒。"
 }
});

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
})(tips, {
 "components": {
  "transcriptExport": {
   "menu": "將呢份對話紀錄下載做檔案：包括輸入、助理文字、工具呼叫、批核、錯誤、用量同費用，密鑰已經遮咗。",
   "markdown": "下載易讀嘅 Markdown 對話紀錄，啱分享或者附加落工單。",
   "json": "將對話紀錄下載做有型別嘅 JSON 文件 (garrison.transcript/v1)，俾指令碼同其他工具用。",
   "includeThinking": "連埋模型嘅思考事件都包埋。因為又長又係內部資料，預設唔包。"
  }
 },
 "views": {
  "invoke": {
   "schemaForm": {
    "title": "呢個代理有輸入結構，所以佢嘅輸入係一份 JSON 文件。請填表格，或者轉去原始 JSON。",
    "modeForm": "用根據代理輸入結構整出嚟嘅表格去改輸入。",
    "modeJson": "將輸入當原始 JSON 文字去改。轉返去表格嗰陣啲值會保留。",
    "field": "{{name}} 嘅值，跟代理輸入結構嘅描述填。",
    "fieldWithDescription": "{{name}}：{{description}}",
    "addItem": "喺呢個清單加多一項。",
    "removeItem": "將呢項由清單移除。",
    "jsonLabel": "當做執行輸入送出嘅 JSON 文件。佢一定要符合代理嘅輸入結構。"
   }
  },
  "manifests": {
   "bundle": {
    "scopeAll": "匯出呢個租戶擁有嘅所有資源。除非揀咗包埋，否則唔包內建資源。",
    "scopeSelected": "淨係匯出揀咗嘅類型同資源，亦可以包埋佢哋依賴嘅資源。",
    "kinds": "匯出剔咗嘅類型嘅所有資源。",
    "kind": "匯出呢個租戶入面所有 {{kind}}。",
    "resources": "要匯出嘅特定資源，寫做 類型/名稱，例如 Agent/triage 或者 Pipeline/release。",
    "followReferences": "連埋揀咗嘅內容所依賴嘅資源都匯出：部署、harness 連線、提示範本、工作區、MCP 伺服器、觸發器同通知端點。密鑰只會列做前提條件，永遠唔會匯出。",
    "includeBuiltIn": "加入套件參照嘅內建提示範本同 harness 連線。套用嗰陣唔會改佢哋，只會檢查佢哋存唔存在。"
   }
  }
 }
});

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
})(tips, {
 "enums": {
  "agentRevisionState": {
   "Draft": "未發佈嘅修訂。每個代理程式只會有一個開住嘅草稿；發佈之前冇部署會行佢。",
   "Published": "凍結咗嘅修訂。跟最新修訂或者釘選咗呢個修訂嘅部署會行佢。"
  },
  "promotionKind": {
   "Promote": "將某個環境嘅部署釘選到前一個環境攞嚟嘅修訂。",
   "Rollback": "將推進取代咗嘅修訂釘選，完全還原返之前咁。"
  },
  "promotionOutcome": {
   "Applied": "呢個紀錄設定嘅釘選仲生效緊。",
   "RolledBack": "之後嘅還原已經恢復咗呢次推進取代嘅釘選。"
  },
  "revisionChangeType": {
   "Changed": "呢個欄位喺較新嘅修訂有唔同嘅值。",
   "Added": "呢個欄位或者清單項目只喺較新嘅修訂度有。",
   "Removed": "呢個欄位或者清單項目只喺較舊嘅修訂度有。"
  }
 },
 "filters": {
  "environment": "只顯示某個環境（例如 dev、staging 或者 prod）嘅部署。套用喺已載入嘅頁面。"
 },
 "resources": {
  "deployments": {
   "environment": "呢個部署屬於嘅環境。推進會跟租用戶嘅次序，將修訂由一個環境移去下一個。",
   "agentRevisionId": "呢個部署行嘅代理程式修訂。「最新」會跟住每個新發佈嘅修訂；釘選咗嘅修訂會一直保留，直到改咗或者被推進。",
   "environmentBadge": "呢個部署喺 {{environment}} 環境行。",
   "followsLatest": "未釘選：呢個部署行代理程式最新發佈嘅修訂。",
   "pinnedRevision": "已釘選：釘選改變之前，呢個部署會行 {{revision}}。",
   "actions": {
    "promote": "將代理程式嘅修訂由一個環境推進去下一個，並更新嗰度每個部署嘅釘選。",
    "promotions": "睇返以前嘅推進同還原，亦可以還原某次推進，恢復之前嘅釘選。"
   }
  }
 },
 "views": {
  "agentDetail": {
   "reviewDraft": "打開「修訂」分頁，將草稿同最新發佈嘅修訂比較，然後發佈或者捨棄佢。",
   "tabs": {
    "revisions": "呢個代理程式儲存咗嘅每個修訂：任揀兩個比較、發佈草稿或者捨棄佢。"
   },
   "columns": {
    "environment": "部署屬於嘅環境，推進會用到。",
    "revision": "部署行嘅修訂：「最新」跟住每次發佈，數字代表釘選。"
   }
  }
 },
 "revisions": {
  "columns": {
   "number": "修訂編號。呢個代理程式每儲存一個修訂，編號就會加一。",
   "state": "草稿仲可以改；已發佈嘅修訂已經凍結。",
   "author": "邊個儲存咗呢個修訂：建立或者最後取代佢嘅用戶或者存取金鑰。",
   "changeNote": "發佈修訂嗰陣記低嘅改動內容同原因。",
   "publishedUtc": "修訂幾時發佈。草稿係空白。",
   "actions": "比較、發佈或者捨棄修訂。"
  },
  "latest": "最新發佈嘅修訂。冇釘選嘅部署會行呢個。",
  "compare": "顯示呢個修訂同佢之前嗰個已發佈修訂之間嘅改動。",
  "publish": "發佈呢個草稿，令佢成為最新發佈嘅修訂。",
  "discard": "刪除呢個草稿。已發佈嘅修訂唔受影響。",
  "discardConfirm": "永久刪除草稿。呢個動作冇得返轉頭。",
  "from": "比較入面較舊嗰邊：啲值會顯示做「之前」。",
  "to": "比較入面較新嗰邊：啲值會顯示做「之後」。",
  "publishSubmit": "即刻發佈草稿。跟最新修訂嘅部署由下一次執行開始用佢。",
  "changeNote": "同已發佈修訂一齊儲存、喺修訂清單顯示嘅可選說明。最多 2000 個字元。",
  "diffColumns": {
   "field": "有分別嘅修訂欄位，例如 description 或者 promptPins。",
   "change": "呢個欄位係改咗、加咗定係移除咗。",
   "before": "較舊修訂入面嘅值。",
   "after": "較新修訂入面嘅值。"
  }
 },
 "promote": {
  "agent": "要推進修訂嘅代理程式。佢喺目標環境嘅部署會被更新。",
  "revision": "保留來源修訂就會推進來源環境行緊嘅嘢，或者揀一個已發佈嘅修訂。",
  "source": "修訂嚟自嘅環境。",
  "target": "要更新嘅環境。預設係租用戶次序入面來源之後嗰個環境。",
  "allowSkip": "目標唔係下一個環境嗰陣一定要開。跳過咗嘅環境會同推進一齊記錄。",
  "note": "同推進紀錄一齊儲存嘅可選備註。最多 2000 個字元。",
  "submit": "即刻套用推進。目標環境入面呢個代理程式嘅每個部署都會攞到新嘅釘選。"
 },
 "promotions": {
  "agentFilter": "只顯示某個代理程式嘅推進同還原。",
  "refresh": "由伺服器重新載入推進紀錄。",
  "columns": {
   "createdUtc": "推進或者還原幾時套用。",
   "kind": "推進，或者之前某次推進嘅還原。",
   "outcome": "釘選仲生效緊，定係之後已經還原咗。",
   "agent": "部署被更新咗嘅代理程式。",
   "revision": "被推進嘅修訂。",
   "environments": "推進嘅來源同目標環境。",
   "deployments": "每個更新咗嘅部署，同埋佢之前同之後嘅釘選。",
   "actor": "邊個套用咗推進或者還原。",
   "note": "建立紀錄嗰陣填寫嘅備註。",
   "actions": "還原一個已套用嘅推進。"
  },
  "skipped": "呢次推進最少跳過咗一個環境，所以要開「容許跳過環境」。",
  "rollback": "恢復呢啲部署喺呢次推進之前嘅修訂釘選。",
  "rollbackConfirm": "即刻套用還原。佢會記錄喺推進紀錄度。",
  "rollbackNote": "同還原紀錄一齊儲存嘅可選備註。最多 2000 個字元。"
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
})(tips, {
 "enums": {
  "agentAssetKind": {
   "SystemPrompt": "代理程式嘅系統提示，由提示範本提供。佢冇上載檔案。",
   "Skill": "執行器載入嘅技能資料夾，放喺執行器連線指定嘅技能位置。",
   "ReferenceFile": "代理程式喺執行期間可以讀嘅檔案，放喺執行嘅工作區。",
   "DocumentTemplate": "文件範本，例如 .docx 或者 .dotx 檔案，由代理程式喺執行期間填寫。"
  },
  "runOutcome": {
   "AssetIntegrityFailed": "有資產檔案喺啟動前 SHA-256 檢查唔通過或者下載唔到，所以執行器冇啟動過。"
  }
 },
 "resources": {
  "agentAssets": {
   "add": "建立新資產。之後將佢嘅檔案上載做一個版本，再喺代理程式修訂釘選佢。",
   "name": "資產喺呢個租戶入面嘅唯一名稱。修訂同清單可以用呢個名稱引用資產。",
   "kind": "系統提示、技能、參考檔案或者文件範本。資產建立之後固定。",
   "currentVersion": "最新嘅版本。跟目前版本嘅釘選會由下一次執行開始用佢。",
   "description": "用淺白嘅字講清楚資產裝咗乜，同邊啲代理程式用佢。",
   "tags": "用嚟搵同分組資產嘅標籤。對執行冇影響。",
   "artifactStoreId": "資產檔案存放嘅位置。Garrison 資料庫即係存喺控制平面資料庫。",
   "promptTemplateId": "提供系統提示資產文字嘅提示範本。只有系統提示需要。",
   "databaseStore": "啲檔案存喺 Garrison 資料庫，唔係外部成品存放區。",
   "kindFilter": "只顯示一種類型嘅資產：系統提示、技能、參考檔案或者文件範本。",
   "actions": {
    "versions": "打開版本歷史：瀏覽檔案、預覽文字檔、下載，同上載新版本。"
   }
  }
 },
 "revisions": {
  "columns": {
   "assetPins": "呢個修訂釘選嘅資產，每個都係固定版本，或者跟資產嘅目前版本。"
  }
 },
 "assets": {
  "files": "喺你部電腦揀一個或者多個檔案。佢哋會喺瀏覽器讀取，再一齊上載做一個版本。",
  "path": "檔案喺資產入面嘅位置，用正斜線嘅相對路徑，例如 docs/guide.md。",
  "uploadColumns": {
   "path": "每個檔案喺資產入面嘅路徑。有需要可以喺上載前修改。",
   "mediaType": "瀏覽器報告嘅媒體類型。如果留空，伺服器會按副檔名推斷。",
   "size": "喺你部電腦讀到嘅檔案大小。",
   "actions": "傳送之前將檔案移出今次上載。"
  },
  "removeFile": "將呢個檔案移出今次上載。你上載之前乜都唔會傳送。",
  "changeNote": "可選嘅說明，會同新版本一齊儲存，並喺版本歷史顯示。最多 2000 個字元。",
  "upload": "將揀咗嘅檔案上載做一個新版本。如果檔案一樣，就會返回目前版本。",
  "current": "呢個係資產嘅目前版本，跟目前版本嘅釘選會用佢。",
  "showFiles": "顯示呢個版本嘅檔案，連埋大小、摘要、預覽同下載。",
  "versionColumns": {
   "number": "版本編號。每次上載唔同嘅檔案都會加下一個編號。",
   "author": "邊個上載呢個版本。",
   "changeNote": "上載呢個版本時寫嘅說明。",
   "totalBytes": "呢個版本所有檔案加埋嘅大小。",
   "createdUtc": "呢個版本幾時上載。",
   "actions": "顯示某個版本嘅檔案。"
  },
  "fileColumns": {
   "path": "檔案喺資產入面嘅路徑，亦即執行時放置嘅位置。",
   "mediaType": "同檔案一齊儲存嘅媒體類型。",
   "sizeBytes": "呢個版本入面檔案嘅大小。",
   "sha256": "檔案 SHA-256 摘要嘅開頭。工作節點會喺執行開始前檢查。",
   "actions": "就地預覽文字檔，或者下載任何檔案。"
  },
  "sha256Full": "呢個檔案嘅完整 SHA-256 摘要：{{sha}}",
  "preview": "喺檔案列表下面以唯讀方式顯示呢個文字檔。呢度乜都改唔到。",
  "download": "將呢個版本嘅呢個檔案下載到你部電腦。",
  "pinsSave": "將呢啲資產釘選儲存喺草稿。之後發佈草稿，部署先會用到。",
  "pinAsset": "要喺呢個修訂釘選嘅資產。每個資產只可以釘選一次。",
  "pinVersion": "釘選固定版本，或者揀「目前版本」，喺執行時用資產最新嘅版本。",
  "removePin": "喺修訂嘅釘選移除呢個資產。",
  "addPin": "喺修訂嘅釘選再加一個資產。",
  "editPins": "新增、移除或者更改呢個草稿修訂嘅資產釘選。",
  "pinsNewDraft": "由最新發佈嘅修訂開一個新草稿，再揀佢嘅資產釘選。",
  "pinnedVersion": "呢個資產釘選咗固定版本，所以有新上載之後執行都會繼續用佢。",
  "pinnedCurrent": "呢個資產跟佢嘅目前版本，所以執行會用最新上載嘅版本。"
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
})(tips, {
 "views": {
  "conversationDetail": {
   "tabs": {
    "turns": "呢個對話嘅各輪 (由最早開始)，同埋傳送下一輪嘅輸入框。",
    "files": "呢個對話每一輪同每個受委派嘅代理程式都會讀寫嘅共用資料夾，有版本紀錄同下載。"
   }
  },
  "runDetail": {
   "fileSpace": "呢個執行開始嗰陣複製去工作區、完咗之後寫返去嘅共用檔案空間。同一個對話、管線執行或者委派樹入面嘅執行會共用佢。",
   "openFiles": "打開呢個執行所屬對話嘅「檔案」分頁，瀏覽、下載或者上載共用檔案。"
  }
 },
 "resources": {
  "deployments": {
   "fileSpaceMountPath": "執行工作區入面同步共用檔案空間嘅資料夾，例如 files。用正斜線分隔嘅相對路徑，最多 128 個字元。"
  }
 },
 "files": {
  "summary": "共用資料夾而家有幾多個檔案同埋總共幾大。已刪除嘅檔案唔計。",
  "live": "只要有一輪、受委派嘅代理程式或者有人改咗檔案，清單就會即刻更新。",
  "polling": "即時連線用唔到，所以呢個分頁開住嗰陣，清單每 {{seconds}} 秒重新載入一次。",
  "includeDeleted": "連已刪除嘅檔案都列出嚟。佢哋嘅版本會保留，仲可以下載。",
  "refresh": "即刻由伺服器重新載入檔案清單。",
  "columns": {
   "path": "檔案喺共用資料夾嘅路徑。執行嗰陣喺部署嘅檔案空間資料夾下面搵到佢。",
   "currentVersion": "最新版本。每一輪、代理程式或者上載每寫一次就加一個版本。",
   "sizeBytes": "檔案目前版本嘅大小。",
   "mediaType": "同目前版本一齊儲存嘅媒體類型。",
   "lastUpdateUtc": "檔案最後一次改動嘅時間。",
   "actions": "睇版本紀錄、下載目前版本或者刪除檔案。"
  },
  "deleted": "呢個檔案已經刪除。之後嘅各輪睇唔到佢，不過佢嘅版本會保留。",
  "versions": "打開呢個檔案嘅版本紀錄，每個版本都可以下載同預覽文字。",
  "download": "用一條短時間有效嘅連結下載呢個檔案嘅目前版本。",
  "delete": "喺共用資料夾刪除呢個檔案。佢嘅版本會保留。",
  "confirmDelete": "即刻刪除檔案。之後嘅各輪會睇唔到佢。",
  "versionColumns": {
   "number": "版本號碼。每寫一次就用下一個號碼。",
   "sizeBytes": "呢個版本入面檔案嘅大小。",
   "mediaType": "同呢個版本一齊儲存嘅媒體類型。",
   "sha256": "呢個版本 SHA-256 摘要嘅開頭部分。工作節點同步檔案嗰陣會驗證佢。",
   "writtenBy": "寫呢個版本嘅執行所屬嘅代理程式，或者上載佢嘅人。",
   "createdUtc": "呢個版本寫入嘅時間。",
   "actions": "就地預覽文字版本，或者下載任何版本。"
  },
  "current": "呢個係之後各輪會睇到嘅版本。",
  "sha256Full": "呢個版本完整嘅 SHA-256 摘要：{{sha}}",
  "openRun": "打開寫呢個版本嘅執行。",
  "preview": "喺清單下面用唯讀方式顯示呢個版本。呢度改唔到任何嘢。",
  "downloadVersion": "將呢個版本嘅檔案下載去你部電腦。",
  "chooseFiles": "由你部電腦揀一個或者多個檔案。佢哋會喺瀏覽器讀取，再逐個上載。",
  "uploadColumns": {
   "path": "每個檔案喺共用資料夾嘅位置。有需要嘅話，上載之前改咗佢。",
   "replaces": "呢次上載取代嘅清單版本，或者「新檔案」。之後改過嘅檔案會用衝突名稱存放。",
   "size": "由你部電腦讀取嘅檔案大小。",
   "actions": "傳送之前將檔案由呢次上載移除。"
  },
  "path": "喺共用資料夾嘅路徑，用正斜線分隔嘅相對路徑，例如 notes/sources.md。",
  "removeFile": "將呢個檔案由上載移除。你未上載之前唔會傳送任何嘢。",
  "upload": "將揀咗嘅每個檔案逐個傳送去共用資料夾，連埋佢要取代嘅版本。"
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
})(tips, {
 "nav": {
  "tabs": {
   "capabilities": "能力目錄：代理程式、MCP 工具同 Harness 內置工具，連埋來源、成本同延遲提示，仲可以重新整理。"
  }
 },
 "filters": {
  "tag": "只顯示有呢個標籤（要完全一樣）嘅能力。你停低唔打字之後，清單就會更新。",
  "origin": "只顯示跟住來源變嘅衍生項目，或者只顯示由人寫嘅手動項目。"
 },
 "enums": {
  "capabilityKind": {
   "Agent": "另一個 Garrison 代理程式，按佢最新發佈嘅修訂描述。負責統籌嘅代理程式可以將工作委派畀佢。",
   "McpTool": "喺呢個租用戶註冊咗嘅 MCP 伺服器嘅一個工具，按嗰個伺服器嘅工具清單描述。",
   "HarnessBuiltIn": "Harness 喺佢嘅工作節點主機上面行得到嘅程式，例如 pandoc 或者 LibreOffice，係 連線上面嘅工具探測搵到嘅。"
  },
  "capabilityOrigin": {
   "Derived": "Garrison 會令呢個項目同佢嘅來源保持一致。喺度改唔到亦刪唔到，請改返個來源。",
   "Manual": "呢個項目係人寫嘅，喺度可以編輯同刪除。"
  },
  "capabilityHintStatus": {
   "Unknown": "提示統計期入面完成嘅執行太少，講唔到啲乜，所以唔會顯示任何數值。MCP 工具同內置工具嘅提示永遠都係「未知」。",
   "Known": "提示統計期入面完成嘅執行夠多，所以時長同成本嘅數值都有真實執行支持。"
  },
  "runBlockedReason": {
   "NoToolWorker": "塞住咗：呢個執行嘅代理程式用到一個 Harness 內置工具（例如 pandoc），但係冇一個做到佢嘅就緒工作節點話有呢個工具。佢會喺隊列度等，直至有咁嘅工作節點註冊為止。"
  }
 },
 "resources": {
  "capabilities": {
   "add": "幫 Garrison 衍生唔到嘅嘢寫一個手動項目，例如代理程式經技能用到嘅轉換服務。",
   "name": "代理程式用嚟搵呢個能力嘅名。代理程式項目用代理程式嘅名，MCP 工具用 server/tool，內置工具就用工具嘅名。",
   "kind": "代理程式、MCP 工具或者 Harness 內置工具。手動項目可以用任何類型。",
   "origin": "衍生項目跟住來源變，喺度改唔到；手動項目係人寫嘅。",
   "summary": "講清楚呢個能力做乜同幾時用，代理程式會睇呢段文字。最多 4000 個字元。",
   "source": "項目嘅來源：代理程式、MCP 伺服器同工具，或者 連線同執行需要嘅節點標籤。",
   "hints": "由最近完成嘅執行計出嚟嘅執行時長中位數、第 90 百分位數同平均成本；完成嘅執行太少就顯示「未知」。",
   "tags": "用嚟篩選目錄嘅標籤。代理程式都可以按標籤篩選。",
   "lastRefreshedUtc": "Garrison 上次由來源重新整理衍生項目嘅時間。手動項目呢欄係空嘅。",
   "sourceAgentId": "選填。呢個手動項目代表嘅 Garrison 代理程式。",
   "sourceMcpServerId": "選填。呢個手動項目代表嘅工具所屬嘅 MCP 伺服器。",
   "sourceToolName": "個工具喺揀咗嘅 MCP 伺服器上面嘅名。",
   "requirements": "工作節點接一個用到呢個能力嘅執行之前，一定要報返嘅節點標籤，例如 garrison.io/tool-pandoc=true。",
   "inputSchema": "描述呢個能力收乜嘢嘅 JSON Schema。儲存嗰陣 Garrison 會檢查佢係唔係有效嘅 JSON Schema。",
   "outputSchema": "描述呢個能力傳返乜嘢嘅 JSON Schema。儲存嗰陣 Garrison 會檢查佢係唔係有效嘅 JSON Schema。",
   "kindFilter": "只顯示代理程式、只顯示 MCP 工具，或者只顯示 Harness 內置工具。揀「全部」就睇到成個目錄。",
   "originFilter": "只顯示跟住來源變嘅衍生項目，或者只顯示由人寫嘅手動項目。",
   "tagFilter": "只顯示有呢個標籤（要完全一樣）嘅能力。你停低唔打字之後，清單就會更新。",
   "refresh": "即刻重新整理衍生項目：代理程式、Harness 內置工具、MCP 伺服器工具同代理程式提示。做完會顯示改咗乜同邊啲伺服器失敗。",
   "warnings": "來源重新整理唔到嘅項目會保留最後一次正常嘅內容，並喺詳情度顯示原因。",
   "warningBadge": "上次重新整理呢個項目嘅來源失敗咗，所以佢顯示緊最後一次正常嘅內容。原因：{{warning}}"
  },
  "harnessProfiles": {
   "toolProbes": "工作節點主機有裝嘅話，呢個 Harness 用得到嘅工具，例如 pandoc。每個工具都會變成能力目錄入面嘅一個 Harness 內置工具。",
   "toolProbesItems": {
    "name": "工具喺目錄同節點標籤 garrison.io/tool-{name} 入面嘅名：細階字母、數字、點同連字號。",
    "executable": "工作節點喺佢嘅 PATH 度搵嘅純檔案名，例如 soffice。唔可以有資料夾。",
    "argument": "探測傳入嘅唯一一個參數，例如 --version。只容許版本同說明旗標，或者唔帶參數。",
    "description": "個工具做乜，會喺能力目錄顯示。最多 1024 個字元。"
   }
  }
 },
 "revisions": {
  "columns": {
   "capabilities": "呢個修訂按名稱用到嘅能力。入面嘅 Harness 內置工具會令佢嘅執行只去報咗有嗰個工具嘅工作節點。"
  }
 },
 "capabilities": {
  "sourceAgent": "打開代理程式 {{name}}。呢個項目係按佢最新發佈嘅修訂描述嘅。",
  "sourceMcpServer": "喺「MCP 伺服器」分頁打開 MCP 伺服器 {{name}}。佢嘅工具清單就係呢個項目嘅來源。",
  "sourceTool": "個工具喺 MCP 伺服器上面嘅名：{{tool}}。",
  "sourceProfile": "打開 連線 {{name}}。佢嘅工具探測就係呢個項目嘅來源。",
  "nodeLabel": "用到呢個能力嘅執行只會去報咗節點標籤 {{label}} 嘅工作節點。",
  "noSource": "一個冇指明任何代理程式或者 MCP 伺服器嘅手動項目。所有讀得到目錄嘅執行都睇到佢。",
  "hintsUnknown": "提示統計期入面完成嘅執行太少，講唔到啲乜，所以唔會顯示任何數值。咁樣絕對唔代表係零。",
  "hintsKnown_one": "由過去 {{days}} 日完成嘅 {{count}} 次執行統計出嚟。",
  "hintsKnown_other": "由過去 {{days}} 日完成嘅 {{count}} 次執行統計出嚟。",
  "refreshWarning": "Garrison 由來源重新整理唔到呢個項目，所以喺下次重新整理成功之前，項目會保留最後一次正常嘅內容。",
  "lockedBanner": "點解喺度改唔到亦刪唔到呢個項目，同埋應該去邊度改。",
  "lockedShared": "所有租用戶共用：呢個項目嚟自內置 連線上面嘅工具探測，所以改唔到亦刪唔到。想改探測嘅話，請複製嗰個連線。",
  "locked": {
   "Agent": "由代理程式最新發佈嘅修訂衍生出嚟，所以喺度改唔到亦刪唔到。要改佢就發佈一個新修訂；停用代理程式就會移除佢。",
   "McpTool": "由 MCP 伺服器嘅工具清單衍生出嚟，所以喺度改唔到亦刪唔到。請改伺服器或者佢嘅工具，然後重新整理。",
   "HarnessBuiltIn": "由 連線上面嘅工具探測衍生出嚟，所以喺度改唔到亦刪唔到。請改返連線嘅工具探測。"
  },
  "shared": "所有租用戶都睇到呢個項目。佢嚟自內置 連線上面嘅工具探測。",
  "hintsTitle": "呢個代理程式最近完成嘅執行嘅時長同成本。MCP 工具同內置工具冇提示。",
  "requirementsTitle": "工作節點接一個代理程式用到呢個能力嘅執行之前，一定要報返嘅節點標籤。",
  "fields": {
   "kind": "代理程式、MCP 工具或者 Harness 內置工具。",
   "origin": "衍生項目跟住來源變；手動項目係人寫嘅。",
   "source": "呢個項目嚟自嘅代理程式、MCP 伺服器同工具，或者 連線。",
   "lastRefreshedUtc": "Garrison 上次由來源重新整理呢個項目嘅時間。手動項目呢欄係空嘅。",
   "tags": "用嚟篩選目錄嘅標籤。",
   "id": "目錄項目嘅識別碼，用 cap_ 開頭。",
   "summary": "講清楚呢個能力做乜同幾時用，代理程式會睇呢段文字。",
   "hintStatus": "統計期入面完成嘅執行夠多就係「已知」，唔係就係「未知」，咁就唔會顯示任何數值。",
   "sampleSize": "啲提示統計咗幾多次完成咗嘅執行，由最近嗰次開始計。",
   "medianDurationMs": "統計咗嘅執行由開始到完成嘅時間中位數。",
   "p90DurationMs": "統計咗嘅執行入面，每十次有九次喺呢段時間之內完成。",
   "meanCostUsd": "統計咗而又有記錄成本嘅執行嘅平均成本（美元）。",
   "windowDays": "啲提示往回睇幾多日（Capabilities.HintWindowDays 設定）。",
   "computedUtc": "維護迴圈或者重新整理上次計提示嘅時間。",
   "inputSchema": "描述呢個能力收乜嘢嘅 JSON Schema；收自由文字嘅話就冇。",
   "outputSchema": "描述呢個能力傳返乜嘢嘅 JSON Schema，或者冇。"
  },
  "refreshServer": "列出所有啟用緊嘅 MCP 伺服器嘅工具，或者淨係列一個伺服器。stdio 伺服器會經工作節點列出。",
  "refreshRun": "即刻開始重新整理。如果 MCP 伺服器回應慢，可能要等一陣。",
  "refresh": {
   "agents": "呢次重新整理建立、更新或者移除咗嘅代理程式項目。",
   "harnessBuiltIns": "喺所有範圍入面建立、更新或者移除咗嘅 Harness 內置工具項目。",
   "hints": "重新計過成本同延遲提示嘅代理程式項目。",
   "servers": "呢次重新整理試過列出幾多個 MCP 伺服器。",
   "tools": "由有回應嘅伺服器寫入嘅工具項目。",
   "removed": "因為伺服器冇再列出嗰個工具而移除咗嘅工具項目。",
   "failed": "列唔到工具嘅伺服器。佢哋嘅項目會保留最後一次正常嘅內容。",
   "failedBadge": "列唔到呢個伺服器嘅工具。佢嘅項目會保留最後一次正常嘅內容，並帶住一個警告。",
   "listedBadge": "伺服器有回應，佢嘅工具項目已經係最新。",
   "columns": {
    "server": "列出工具嘅 MCP 伺服器。",
    "status": "呢個伺服器嘅工具列唔列得到。",
    "tools": "幫呢個伺服器寫入嘅工具項目。",
    "removed": "因為伺服器冇再列出而移除咗嘅工具項目。",
    "warned": "保留咗最後一次正常內容、而家帶住重新整理警告嘅項目。",
    "error": "列出失敗嘅話，失敗嘅原因。"
   }
  },
  "draftSave": "將呢啲能力儲存落草稿。之後要發佈草稿，部署先會用佢哋。",
  "notInCatalog": "而家冇任何目錄項目用呢個名。執行照樣會開始，但係代理程式搵唔到呢個能力。",
  "removeName": "由修訂移除呢個能力。",
  "chooseName": "按名稱喺目錄揀一個能力。多過一種類型共用嘅名只會列一次。",
  "addName": "將揀咗嘅能力加入修訂。",
  "newDraft": "由最新發佈嘅修訂開一個新草稿，再揀佢用嘅能力。",
  "editDraft": "加入或者移除呢個草稿修訂用嘅能力。",
  "revisionName": "呢個修訂用到能力 {{name}}。代理程式會喺目錄用呢個名搵到佢。"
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
})(tips, {
 "enums": {
  "fanOutGroupStatus": {
   "Running": "呢個組等緊佢嘅成員。符合匯合策略、到咗截止時間、用晒預算或者有人取消嗰陣，個組就會結束。",
   "Joined": "已經符合匯合策略，或者所有成員都完咗，所以上層執行可以用成員嘅結果。",
   "TimedOut": "未符合匯合策略之前已經到咗截止時間。仲執行緊嘅成員已經被取消。",
   "BudgetExceeded": "成員嘅費用或者 Token 數超出咗個組嘅預算。仲執行緊嘅成員已經被取消。",
   "Cancelled": "有人取消咗呢個組，或者佢嘅上層執行完咗或者被取消咗。仲執行緊嘅成員已經被取消。"
  },
  "fanOutJoinPolicy": {
   "All": "每個成員都完咗之後個組先匯合，唔理成唔成功。",
   "Any": "只要有一個成員成功，個組就匯合。除非呼叫要求保留，其餘成員會被取消。",
   "Quorum": "指定數量嘅成員成功之後個組就匯合；如果失敗嘅成員多到冇可能夠數，都會即刻匯合。"
  }
 },
 "views": {
  "runDetail": {
   "fanOutGroup": "呢個執行所屬嘅扇出組。上層執行將佢同其他成員一齊啟動，再匯合佢哋嘅結果。",
   "openFanOutGroup": "喺上層執行嘅執行樹度打開呢個扇出組，睇其他成員、匯合策略同預算。"
  }
 },
 "fanOut": {
  "group": "呢個執行用 garrison_fan_out 一齊啟動嘅子執行，按同一個策略、預算同截止時間匯合。",
  "otherChildren": "呢個執行喺扇出組以外逐個委派嘅子執行。",
  "reason": "呢個組點解結束，按伺服器記錄顯示。",
  "policy": "個組幾時算完成：全部等每個成員，任何一個等一次成功，法定數等指定次數嘅成功。",
  "progress": "完咗嘅成員數、成功嘅成員數，同埋組入面嘅成員總數。",
  "cost": "成員到而家記錄嘅費用；如果個組設咗最高費用，就同佢對照顯示。",
  "costValue": "所有成員記錄嘅費用總和。模型冇價錢嘅成員唔計。",
  "tokens": "成員到而家用咗嘅輸入同輸出 Token；如果個組設咗上限，就同佢對照顯示。",
  "tokensValue": "所有成員嘅輸入 Token 加輸出 Token。",
  "budgetBar": "用咗預算嘅 {{percent}}%。用量超出預算嗰陣，個組會以超出預算結束。",
  "deadline": "個組逾時嘅時間。到時仲執行緊嘅成員會被取消。",
  "started": "上層執行啟動呢個組嘅時間。",
  "completed": "個組結束同停止等成員嘅時間。",
  "pending": "仲未完嘅成員嘅標籤。",
  "failed": "完咗但係唔成功嘅成員嘅標籤。",
  "live": "成員狀態或者個組用量一有變，更新就會經即時連線送到。",
  "polling": "即時連線用唔到，所以每 {{seconds}} 秒重新載入一次個組。",
  "cancel": "即刻取消呢個組。仲執行緊嘅成員會被取消，上層執行會收到到而家匯集到嘅結果。",
  "confirmCancel": "取消呢個組同所有仲執行緊嘅成員。呢個動作冇得還原。",
  "openMember": "打開成員 {{label}} 嘅執行，睇佢嘅紀錄、結果同遙測資料。",
  "columns": {
   "label": "上層執行啟動個組嗰陣幫呢個成員改嘅名。",
   "agent": "呢個成員執行嘅代理，由上層執行揀。",
   "status": "成員執行而家嘅狀態，同埋完咗嗰陣嘅結果。",
   "costUsd": "呢個成員執行記錄嘅費用。",
   "tokens": "呢個成員執行用咗嘅輸入同輸出 Token。",
   "run": "成員嘅執行。打開就可以睇紀錄同結果。"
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
})(tips, {
 "nav": {
  "tabs": {
   "apps": "代理式應用程式：一組代理程式喺同一個終端用戶聊天介面後面，包括佢哋嘅呼叫圖、委派、修訂、推進同連結。"
  }
 },
 "enums": {
  "appAuthMode": {
   "TenantUsers": "呢個租用戶任何啟用中嘅用戶都可以用電郵同密碼登入呢個應用程式。",
   "AppUsers": "只有喺呢個應用程式有內建 AppUser 角色嘅租用戶用戶先可以登入。請用呢個應用程式做資源範圍嚟指派呢個角色。",
   "Anonymous": "有連結嘅人唔使登入都可以用呢個應用程式，不過一定要同時開咗匿名使用。"
  }
 },
 "form": {
  "pickColor": "用顏色選擇器揀 {{field}}，唔使自己打 #RRGGBB 值。"
 },
 "resources": {
  "apps": {
   "add": "用你已經有嘅代理程式建立應用程式：成員、入口代理程式、佢哋之間嘅呼叫，同埋用戶點樣登入。",
   "name": "呢個應用程式喺租用戶入面嘅名稱：細楷字母、數字同連字號。清單同 API 都係用呢個名嚟引用佢。",
   "slug": "URL 名稱，即係應用程式喺 /apps/{slug}/。喺成個叢集入面唯一。留空即係用名稱。",
   "description": "呢個應用程式係做乜嘅。終端用戶會喺應用程式嘅登入頁見到。",
   "active": "未啟用嘅應用程式會保留設定，但佢嘅連結同工作階段會停止運作。",
   "url": "應用程式俾終端用戶用嘅網址。複製去分享，或者打開睇下終端用戶見到啲乜。",
   "entryAgentId": "同終端用戶傾偈、開始每段對話嘅成員。其他成員都係由佢去到。",
   "members": "應用程式入面嘅代理程式，每個都可以加角色備註。屬於某個應用程式嘅代理程式唔可以刪除。",
   "membersItems": {
    "agentId": "要加入應用程式嘅呢個租用戶代理程式。每個代理程式只可以做一次成員。",
    "role": "簡單講下呢個成員喺應用程式入面做乜，最多 256 個字元。"
   },
   "edges": "邊個成員可以呼叫邊個成員。佢哋一齊組成應用程式嘅圖，亦會變成每個成員嘅委派策略。",
   "edgesItems": {
    "callerAgentId": "發出呼叫嘅成員。",
    "calleeAgentId": "被呼叫嘅成員。佢一定要同呼叫方係唔同嘅成員。",
    "fanOutAllowed": "等呼叫方可以用 garrison_fan_out 同時開幾個呢個成員嘅執行。"
   },
   "graph": "用圖片顯示成員同呼叫，唯讀。入口代理程式喺左邊；佢去唔到嘅成員會用紅框標示。",
   "environments": "每個環境入面，應用程式用嘅入口代理程式部署。推進會令呢啲設定保持一致。",
   "environmentsItems": {
    "environment": "呢個租用戶嘅一個環境，例如 dev、staging 或者 prod。",
    "deploymentId": "入口代理程式喺呢個環境嘅一個部署。只會列出呢啲部署。"
   },
   "liveEnvironment": "應用程式聊天介面而家用緊嘅環境。改咗佢就可以將終端用戶轉去另一個環境。",
   "authMode": "租用戶用戶、喺呢個應用程式有 AppUser 角色嘅用戶，或者任何有連結嘅人（要開咗匿名使用）。",
   "anonymousEnabled": "開啟匿名工作階段。只有開咗呢個而且模式係匿名，匿名登入先會生效。",
   "showOperatorDetail": "俾終端用戶睇到每一輪嘅工具呼叫、思考過程同進度，唔止答案。",
   "share": "俾終端用戶嘅連結，同埋按上面揀咗嘅登入設定邊個可以登入。",
   "displayName": "喺應用程式頂部同登入頁顯示嘅名稱。留空即係用應用程式嘅名。",
   "logoAssetId": "目前版本有標誌圖片嘅代理程式資產。請喺「配置」嘅「代理程式資產」度上載。",
   "primaryColor": "應用程式介面嘅主色，格式係 #RRGGBB。留空就保留預設顏色。",
   "accentColor": "應用程式介面用嚟突出重點嘅第二種顏色，格式係 #RRGGBB。留空就保留預設顏色。",
   "welcomeText": "終端用戶發第一個訊息之前見到嘅文字，最多 4000 個字元。",
   "id": "應用程式嘅識別碼。API 同清單都接受佢，亦接受名稱。",
   "lastUpdateUtc": "應用程式設定上次改動嘅時間。",
   "createdUtc": "應用程式建立嘅時間。",
   "membersCell": "應用程式嘅成員：{{names}}。",
   "activeBadge": "呢個應用程式已啟用：登入設定容許嘅人都可以用佢條連結。",
   "inactiveBadge": "呢個應用程式未啟用：設定會保留，但佢嘅連結同工作階段用唔到。",
   "steps": {
    "general": "應用程式嘅名稱、URL 代稱、描述，同埋係咪啟用。",
    "members": "應用程式入面嘅代理程式、入口代理程式同佢哋之間嘅呼叫，仲有一幅圖。",
    "environments": "應用程式喺每個環境用嘅入口部署，同埋應用程式而家行緊嘅環境。",
    "access": "邊個可以登入、終端用戶睇唔睇到工具呼叫，同埋要分享嘅連結。",
    "branding": "終端用戶見到嘅顯示名稱、標誌、顏色同歡迎文字。"
   },
   "actions": {
    "delegation": "比較每個成員嘅已發佈委派同圖嘅要求，再寫入修正偏移嘅草稿。",
    "revisions": "列出應用程式嘅修訂、建立新修訂、發佈佢，再將應用程式推進到下一個環境。"
   }
  }
 },
 "apps": {
  "denied": "做呢樣嘢需要 {{resource}} 嘅 {{operation}} 權限。請搵管理員俾你一個有呢個權限嘅角色。",
  "graph": "應用程式嘅唯讀圖：成員、佢哋之間嘅呼叫，同埋入口代理程式去到邊啲成員。",
  "url": "應用程式嘅網址。{{who}}",
  "open": "喺新嘅瀏覽器分頁打開應用程式，睇下終端用戶見到嘅樣。{{who}}",
  "copyUrl": "複製應用程式嘅網址去分享。{{who}}",
  "signIn": {
   "TenantUsers": "呢個租用戶任何啟用中嘅用戶都可以登入。",
   "AppUsers": "只有喺呢個應用程式有 AppUser 角色嘅用戶先可以登入。",
   "Anonymous": "有連結嘅人唔使登入都可以用。",
   "AnonymousDisabled": "揀咗匿名但未開啟，所以只有有存取權而且已登入嘅用戶先入到去。"
  },
  "delegation": {
   "apply": "將圖嘅委派寫入每個偏移成員嘅草稿修訂。唔會發佈任何嘢，手動建立嘅草稿亦唔會郁。",
   "applyNothing": "每個成員嘅已發佈委派已經同圖一致，所以冇嘢要寫。",
   "openAgent": "打開代理程式 {{name}}，睇過佢嘅草稿修訂再發佈。",
   "drift": "呢個成員嘅已發佈委派同圖嘅要求唔一樣。寫入草稿嚟修正，再發佈佢哋。",
   "inSync": "呢個成員嘅已發佈委派同圖一致。",
   "draftConflict": "呢個成員開住嘅草稿已經用第二種方式改咗委派，所以冇郁佢。請先發佈或者捨棄嗰個草稿。",
   "skipped": "跳過咗呢個成員：{{reason}}。",
   "draft": "圖嘅委派喺呢個成員嘅草稿修訂 {{number}} 入面。發佈咗就會生效。",
   "columns": {
    "member": "成員代理程式。打開佢睇下佢嘅修訂。",
    "desiredMode": "圖要求嘅委派模式：成員有呼叫其他成員就係允許清單，冇呼叫任何成員就係唔委派。",
    "desiredAllowList": "喺圖入面呢個成員呼叫嘅成員。",
    "desiredMaxDepth": "喺圖入面呢個成員下面最長嗰條呼叫鏈。",
    "publishedMode": "成員最新已發佈修訂入面嘅委派模式。",
    "publishedAllowList": "成員最新已發佈修訂入面嘅允許清單。",
    "publishedMaxDepth": "成員最新已發佈修訂入面嘅最大深度。",
    "status": "成員有冇偏離圖，同埋寫咗嘅草稿或者跳過嘅原因。"
   }
  },
  "revisions": {
   "promote": "推進一個已發佈嘅應用程式修訂：所有成員一齊去下一個環境，唔係就全部都唔郁。",
   "promoteNothing": "請先發佈一個應用程式修訂。只有已發佈嘅修訂先可以推進。",
   "changeNote": "講下改咗乜嘅備註，會同修訂一齊保存。最多 2000 個字元。",
   "take": "建立一個草稿應用程式修訂，釘選每個成員最新嘅已發佈修訂，同埋複製啲呼叫。",
   "latest": "應用程式最新嘅已發佈修訂，除非你揀第二個，否則推進都會用佢。",
   "pin": "呢個修訂釘選咗 {{name}} 嘅修訂 {{number}}。",
   "publishedBy": "由 {{name}} 喺 {{when}} 發佈。",
   "publish": "發佈呢個草稿應用程式修訂。發佈之後就唔可以再改，而且可以推進。",
   "publishConfirm": "而家發佈修訂。發佈之後就唔可以再編輯。",
   "columns": {
    "number": "修訂編號，呢個應用程式由 1 開始數上去。",
    "state": "發佈之前係草稿。只有已發佈嘅修訂先可以推進。",
    "members": "呢個應用程式修訂釘選咗嘅成員修訂。",
    "edges": "呢個修訂複製咗幾多個成員之間嘅呼叫。",
    "author": "邊個建立咗呢個修訂。",
    "changeNote": "建立修訂嗰陣寫低嘅備註。",
    "publishedUtc": "修訂幾時發佈，同埋邊個發佈。",
    "actions": "發佈草稿修訂。"
   }
  },
  "promote": {
   "submit": "而家推進。每個成員喺目標環境嘅部署都會攞到釘選咗嘅修訂，唔係就乜都唔會改。",
   "revision": "要推進嘅已發佈應用程式修訂。除非你揀第二個，否則會用最新嗰個。",
   "source": "由邊個環境推進，通常係應用程式而家行緊嗰個。",
   "target": "推進去邊個環境。預設係來源之後嗰個。"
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
})(tips, {
 "nav": {
  "tabs": {
   "studio": "代理程式工作室：你同代理程式架構師一齊設計、喺試驗場試吓、再請人套用嘅代理程式同應用程式草稿。"
  }
 },
 "enums": {
  "approvalKind": {
   "DraftApply": "將工作室草稿套用去即時配置嘅申請。允許之後，草稿入面所有文件會以一次清單套用嘅方式套用。"
  },
  "studioDraftStatus": {
   "Open": "你同代理程式架構師可以編輯同驗證呢份草稿，喺試驗場試佢，再交去批核。",
   "PendingApproval": "草稿等緊套用批核嘅決定，喺嗰之前會凍結。被拒絕之後又可以再編輯。",
   "Applied": "草稿已經以一次清單套用嘅方式套用咗去即時配置，唔可以再改。",
   "Discarded": "草稿已經捨棄咗，唔可以再改，等緊處理嘅套用批核亦都取消咗。"
  },
  "studioDraftOperation": {
   "Upsert": "套用草稿會建立呢個資源；如果資源已經存在，就會更新佢。",
   "Delete": "套用草稿會刪除呢個資源。只有代理程式、部署、管線同應用程式先可以咁樣刪除。"
  },
  "studioDiffChange": {
   "Create": "呢個資源仲未存在，所以套用草稿會建立佢。",
   "Update": "呢個資源已經存在但有分別，所以套用草稿會更新列出嘅欄位。",
   "Delete": "套用草稿嗰陣會刪除呢個資源。",
   "Unchanged": "呢份文件同即時配置一樣，所以套用佢乜都唔會變。",
   "Failed": "呢份文件驗證唔到。詳情會講原因；申請套用之前請先修正佢。"
  }
 },
 "views": {
  "studio": {
   "newDraft": "由空白或者現有應用程式開始一份草稿，再打開佢嘅工作區。",
   "refresh": "由伺服器重新讀一次草稿清單。",
   "search": "搵標題包含呢段文字嘅草稿。搜尋由伺服器做。",
   "scope": "淨係顯示你自己嘅草稿，或者顯示租用戶入面你讀得到嘅所有草稿。",
   "scopes": {
    "mine": "淨係顯示你開始嘅草稿，或者架構師幫你開始嘅草稿。",
    "all": "顯示租用戶入面你讀得到嘅所有草稿，唔理係邊個開始。"
   },
   "statusChip": "顯示狀態係 {{status}} 嘅草稿。冇揀狀態嘅話，所有狀態都會顯示。",
   "columns": {
    "title": "草稿嘅標題。打開佢就睇到有架構師、項目、關係圖同套用嘅工作區。",
    "status": "可以編輯嘅草稿改得；等緊批核嘅就等緊套用決定；已套用同已捨棄嘅就係最終狀態。",
    "owner": "開始呢份草稿嘅人。架構師只會處理同佢傾緊偈嗰個人嘅草稿。",
    "targetApp": "草稿設計緊嘅應用程式。關係圖操作同試驗場預設會用佢。",
    "items": "草稿裝住幾多份清單文件，每個資源一份。",
    "version": "草稿每改一次就加一。每次編輯都會講明佢讀到嘅版本。",
    "updated": "草稿最後一次改動嘅時間。"
   },
   "openDraft": "打開草稿嘅工作區：架構師傾偈、項目、關係圖、差異同套用、試驗場同預覽。",
   "discard": "確認之後捨棄草稿。之後佢就唔可以再改或者套用。",
   "discardPending": "確認之後捨棄草稿。佢等緊處理嘅套用批核會取消。"
  },
  "studioDraft": {
   "version": "每次改動都會提升版本。編輯會傳送佢讀到嘅版本，所以冇人會覆寫第個人嘅改動。",
   "live": "已經連咗去草稿嘅即時通道，所以其他人同架構師嘅改動會即刻出現。",
   "polling": "即時通道用唔到，所以頁面每隔幾秒會重新讀一次草稿。",
   "back": "返去工作室草稿清單。",
   "viewJson": "照伺服器傳返嚟嘅樣顯示草稿，包括所有項目同畫布版面。",
   "architect": "呢個工作區傾緊偈嘅架構師部署。喺「架構師」分頁度揀。",
   "dismissNotice": "收埋呢個關於草稿最新改動嘅通知。",
   "tabs": {
    "architect": "同代理程式架構師傾偈，佢會幫你編輯呢份草稿。",
    "items": "草稿入面嘅清單文件，每份都有自己嘅編輯器。",
    "graph": "草稿嘅應用程式、呼叫、委派深度同能力嘅唯讀圖。",
    "apply": "將草稿同即時配置比較、驗證佢，再申請套用。",
    "playground": "未發佈任何嘢之前，分幾輪執行草稿嘅代理程式。",
    "preview": "編譯一個部署，睇吓佢嘅命令列、放置嘅資產同檔案空間掛接。",
    "prompts": "揀同編輯代理程式架構師用嘅提示。"
   }
  }
 },
 "studio": {
  "notOpen": "呢份草稿嘅狀態係 {{status}}，只有可以編輯嘅草稿先改得。",
  "newDraft": {
   "titleField": "草稿嘅簡短名稱，會喺清單度顯示，亦會話畀架構師知。留空就用預設標題。",
   "fromApp": "由現有應用程式連同佢參照嘅所有嘢開始，或者由空白草稿開始。",
   "create": "建立草稿再打開佢嘅工作區。即時配置唔會變。"
  },
  "architect": {
   "name": "呢個租用戶入面新架構師部署嘅名稱，例如 architect。",
   "harnessProfileId": "架構師行喺邊個 Harness 上面，例如 Claude Code。需要有工作節點行得到佢。",
   "model": "Harness 幫架構師用嘅模型。留空就用 連線嘅預設值。",
   "promptId": "架構師用嘅 System 提示。內置嘅排先，佢哋嘅複本排後。",
   "preview": "用範例值轉譯咗嘅所揀提示，同架構師收到嘅一樣。",
   "cloneLink": "喺提示範本畫面打開呢個提示，你可以喺嗰度複製佢再改複本。",
   "create": "建立一個有草稿存取權、用所揀提示嘅 agent-architect 部署。",
   "noAgent": "因為呢個租用戶冇 agent-architect 代理程式，所以建立唔到架構師。"
  },
  "chat": {
   "title": "同代理程式架構師關於呢份草稿嘅對話。佢改草稿，你批核套用。",
   "architect": "要傾偈嘅架構師部署。揀第個就會開始新對話。",
   "newArchitect": "建立架構師部署：連線、模型同架構師提示。",
   "openConversation": "喺獨立頁面打開呢段對話，每一輪都係一次執行。",
   "newConversation": "喺呢個瀏覽器忘記呢段對話，下一條訊息就開始新對話。",
   "you": "你喺呢一輪傳咗畀架構師嘅內容。",
   "architectSays": "架構師對呢一輪嘅回答。佢對草稿嘅改動會喺其他分頁出現。",
   "openRun": "打開呢一輪嘅執行，睇佢嘅對話紀錄同呼叫過嘅工具。",
   "message": "你想架構師設計或者改啲乜。草稿嘅 ID 會跟第一條訊息一齊傳送。",
   "send": "將訊息傳畀架構師。呢輪完咗之後，回答會喺度出現。",
   "sendBusy": "架構師仲處理緊上一條訊息。請等佢做完。",
   "sendNoArchitect": "傳送訊息之前，請先揀或者建立一個架構師部署。"
  },
  "items": {
   "title": "草稿入面嘅清單文件，每個資源一份，用種類同名稱做索引。",
   "add": "加一份新文件入草稿。喺編輯器儲存嗰陣先會儲存。",
   "addConfirm": "用呢個種類同名稱嘅起始文件打開編輯器。",
   "kind": "文件嘅清單種類，例如 Agent 或者 Deployment。",
   "name": "資源名稱，一定要同文件入面嘅名稱一樣。",
   "operation": "套用嗰陣建立或者更新呢個資源，定係刪除佢。",
   "stale": "草稿根據呢份文件之後，即時配置有冇改過。",
   "updated": "呢個項目喺草稿入面最後一次改動嘅時間。",
   "staleBadge": "草稿由呢份文件開始之後，即時配置改咗。套用之前請先重訂。",
   "editItem": "喺編輯器打開呢份文件嚟改同儲存。",
   "viewItem": "喺編輯器打開呢份文件嚟睇。草稿而家改唔到。",
   "remove": "確認之後由草稿移除呢份文件。即時配置唔會變。",
   "editor": "以清單 YAML 顯示嘅文件。儲存嗰陣會傳送你讀到嘅版本。",
   "document": "純清單 YAML。佢嘅種類同名稱一定要同項目一樣。",
   "save": "按你讀到嘅版本將文件儲存入草稿。",
   "closeEditor": "關閉編輯器。未儲存嘅文字會冇咗。",
   "dismissConflict": "收埋呢個關於令你儲存被拒絕嘅改動嘅通知。"
  },
  "graph": {
   "title": "草稿應用程式嘅唯讀圖：成員、呼叫、委派深度同能力。",
   "app": "草稿裝住或者參照嘅應用程式，由佢嘅入口代理程式開始畫。",
   "deletedApp": "套用草稿會刪除呢個應用程式。",
   "draftedApp": "草稿有呢個應用程式嘅文件，所以關係圖顯示嘅係草稿嘅版本。",
   "deletedAgent": "套用草稿會刪除呢個代理程式。",
   "loose": "草稿入面唔屬於佢任何應用程式嘅代理程式。",
   "legend": "點樣睇關係圖：標籤、線嘅樣式，同埋每個代理程式下面嘅能力。"
  },
  "diff": {
   "title": "每份文件同即時配置嘅比較、驗證結果，同埋套用草稿嘅申請。",
   "refresh": "再將所有文件同即時配置比較一次。",
   "validate": "幫草稿做一次清單試行。乜都唔會變，結果會逐個項目顯示。",
   "requestApply": "驗證草稿再建立一個套用佢嘅批核。決定之前，草稿會凍結。",
   "columns": {
    "item": "文件嘅種類同名稱。",
    "change": "套用草稿會對呢個資源做啲乜。",
    "details": "會改嘅欄位，或者文件驗證唔到嘅原因。"
   },
   "approval": "決定呢份草稿套唔套用嘅批核。",
   "openApproval": "打開批核，睇完整摘要同差異。",
   "reason": "你允許或者拒絕呢份草稿嘅原因，會同決定一齊記錄。",
   "allow": "允許批核：草稿會再驗證一次，然後以一次清單套用嘅方式套用。",
   "deny": "拒絕批核：乜都唔會套用，草稿又可以再編輯。"
  },
  "playground": {
   "title": "未發佈任何嘢之前，分幾輪試吓草稿嘅代理程式。",
   "agent": "要執行嘅代理程式。預設係草稿目標應用程式嘅入口代理程式。",
   "input": "你想代理程式喺呢一輪做啲乜。",
   "send": "將代理程式嘅文件儲存做佢嘅草稿修訂版本，再喺試驗場執行。",
   "sendBusy": "上一輪仲行緊。請等佢完咗先。",
   "openRun": "打開呢次執行，睇佢嘅執行樹、扇出群組同對話嘅檔案。",
   "conversation": "打開試驗場對話，每一輪都係一次執行。",
   "export": "將試驗場嘅每一輪下載做 Markdown 檔案。",
   "reset": "下一輪開始一段新嘅試驗場對話。"
  },
  "preview": {
   "title": "部署之前用範例輸入編譯一個部署。機密值會遮咗。",
   "deploymentId": "要編譯嘅部署。",
   "agentRevisionId": "代替部署自己嘅修訂版本去編譯嘅代理程式修訂版本，例如草稿修訂版本。",
   "environment": "改為編譯呢個代理程式喺呢個環境嘅部署，而唔係所揀嗰個。",
   "input": "用嚟轉譯編譯後提示嘅範例輸入。",
   "compile": "編譯部署，再顯示命令列、資產同檔案空間。",
   "compileNoDeployment": "請先揀一個要編譯嘅部署。",
   "commandLine": "工作節點會啟動嘅命令，已經按 shell 規則加咗引號方便顯示。",
   "assets": "Harness 啟動之前，修訂版本嘅資產會寫去邊度。",
   "columns": {
    "path": "檔案放喺邊，相對於執行嘅目錄。",
    "asset": "檔案嚟自邊個代理程式資產。",
    "kind": "資產用嚟做乜，例如技能或者參考檔案。",
    "version": "修訂版本固定咗嘅資產版本。",
    "size": "放置嘅檔案有幾大。"
   },
   "fileSpace": "對話嘅共用檔案空間，同埋執行會喺邊度見到佢。"
  },
  "prompts": {
   "title": "代理程式架構師可以用嘅提示，同埋每個架構師用緊邊個。",
   "templatesLink": "打開已經按架構師提示篩選咗嘅提示範本畫面。",
   "columns": {
    "name": "提示範本嘅名稱。內置嘅以 builtin/ 開頭。",
    "description": "簡單講吓呢個提示令架構師喺邊方面做法唔同。",
    "version": "提示而家嘅版本。每儲存一次就加一。",
    "usedBy": "有幾多個架構師部署用緊呢個提示。將游標放上去就睇到佢哋嘅名。"
   },
   "defaultBadge": "除非揀咗第個，新嘅架構師部署都會用呢個提示。",
   "selectedBadge": "{{architect}} 而家用緊嘅提示。",
   "select": "將呢個設做而家架構師嘅提示。由架構師下一輪開始生效。",
   "alreadySelected": "而家嘅架構師已經用緊呢個提示。",
   "selectNoArchitect": "請先喺「架構師」分頁揀一個架構師；揀咗嘅提示會套用落嗰個部署。",
   "clone": "將呢個提示複製去一個你可以編輯嘅新範本。",
   "edit": "編輯名稱、描述同內文。每次儲存都係一個新版本。",
   "delete": "確認之後刪除呢個提示。有部署用緊嘅提示刪除唔到。",
   "builtInLocked": "內置提示唔可以編輯或者刪除。請複製呢個提示再改複本。",
   "editor": "編輯提示同預覽。跟住而家版本嘅架構師，由下一輪開始會用儲存咗嘅內容。",
   "closeEditor": "關閉編輯器。未儲存嘅文字會冇咗。",
   "name": "呢個範本喺呢個租用戶入面嘅名稱，一定要獨一無二。",
   "description": "簡短講吓呢個提示令架構師做啲乜。",
   "body": "提示文字，可以有範本變數，同埋引入片段，例如 builtin/agent-architect-design。",
   "preview": "用範例值轉譯咗嘅內文，同架構師收到嘅一樣。",
   "save": "將改動儲存做提示嘅新版本。"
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
})(tips, {
 "views": {
  "studioDraft": {
   "tabs": {
    "graph": "喺畫布度編輯草稿嘅應用程式：代理程式、呼叫、入口代理程式、屬性，同埋每個環境嘅執行階段設定。"
   }
  }
 },
 "studio": {
  "graph": {
   "title": "以可以編輯嘅畫布顯示草稿嘅應用程式，包括佢嘅代理程式、呼叫同委派深度。"
  },
  "canvas": {
   "title": "以可以編輯嘅關係圖顯示草稿嘅應用程式。每個改動都會即刻存入草稿；套用草稿之前，乜都唔會上線。",
   "appPicker": "草稿有多過一個應用程式嘅時候，畫布顯示邊一個。",
   "node": "應用程式嘅一個代理程式。拖佢就可以移動，由佢右邊邊緣拖出去就可以連接，或者將焦點移去佢度再用鍵盤快捷鍵。",
   "nodeReadOnly": "應用程式嘅一個代理程式。草稿而家改唔到，所以畫布係唯讀嘅。",
   "addAgent": "打代理程式嘅名，或者喺租用戶同草稿嘅代理程式度揀一個，再撳 Enter。",
   "role": "可以唔填嘅說明，講吓呢個代理程式喺應用程式度做乜，會同佢嘅成員資格一齊保存。",
   "add": "將代理程式加做 {{app}} 嘅成員。第一個成員會成為入口代理程式。",
   "connect": "由 {{name}} 開始一個呼叫，再揀佢要呼叫嘅代理程式。",
   "needAgent": "請先喺畫布度揀一個代理程式。",
   "needCall": "請先揀一個呼叫：喺畫布度撳佢，或者喺呼叫清單度揀。",
   "alreadyEntry": "{{name}} 已經係入口代理程式。",
   "setEntry": "將揀中嘅代理程式設做同用緊應用程式嘅人傾偈嗰個。",
   "remove": "確認之後，將揀中嘅代理程式連同佢嘅呼叫由應用程式移除。",
   "disconnect": "刪除揀中嘅呼叫。兩個代理程式都會留喺應用程式度。",
   "fit": "縮放同平移畫面，令應用程式每個代理程式都睇得到。",
   "connectTo": "呼叫方可以呼叫嘅代理程式。",
   "fanOut": "開：呼叫方可以同一時間向呢個代理程式發幾個呼叫（扇出）。關：每次一個呼叫。",
   "connectConfirm": "畀 {{from}} 呼叫 {{to}}，並將呢個呼叫存入草稿。",
   "connectNoTarget": "應用程式入面仲未有其他代理程式可以呼叫。",
   "connectCancel": "唔加呼叫，停止連接。",
   "keys": "顯示喺畫布度用得嘅按鍵。",
   "calls": "用文字列出應用程式嘅每個呼叫。呢啲按鈕係用鍵盤揀同改呼叫嘅方法。",
   "call": "揀呢個呼叫。Delete 會斷開佢，F 會開或者關平行呼叫。",
   "callReadOnly": "揀呢個呼叫就睇到佢嘅屬性。草稿而家改唔到。",
   "addLoose": "將 {{name}} 加做 {{app}} 嘅成員，咁就可以連接佢。",
   "retry": "用啱啱讀到嘅草稿版本，再送一次俾人拒絕咗嘅改動。",
   "dismissError": "收埋呢個關於俾人拒絕咗嘅改動嘅訊息。",
   "panel": {
    "properties": "代理程式自己嘅文件：描述、結構、資產同能力。",
    "runtime": "代理程式喺每個環境嘅部署：模型、限制、提示同批核。",
    "save": "按你讀到嘅版本，將呢啲欄位寫入草稿項目。乜都唔會上線。",
    "reset": "返去草稿而家保存嘅值。",
    "nothingToSave": "仲未改過任何嘢，所以冇嘢要儲存。",
    "nothingToReset": "仲未改過任何嘢，所以冇嘢要復原。"
   },
   "agent": {
    "title": "呢份草稿入面代理程式文件嘅欄位。儲存會重寫佢嘅 Agent 項目。",
    "bring": "將代理程式嘅即時文件（或者一份新文件）複製入草稿，等你可以編輯。",
    "description": "代理程式做乜，會顯示畀人同呼叫佢嘅代理程式睇。",
    "inputSchema": "代理程式嘅輸入一定要符合嘅 JSON Schema。留空即係輸入係純文字。",
    "outputSchema": "代理程式結構化輸出跟住嘅 JSON Schema。留空即係冇結構化輸出。",
    "assets": "下一個修訂要釘選嘅代理程式資產（技能、參考資料、範本），按名稱同可以唔填嘅版本指定。",
    "assetName": "呢個租用戶入面代理程式資產嘅名稱。",
    "assetVersion": "要釘選嘅版本。留空就跟資產嘅最新版本。",
    "removeAsset": "儲存嗰陣，由代理程式下一個修訂度拎走呢個釘選。",
    "addAsset": "喺代理程式下一個修訂度多釘選一個代理程式資產。",
    "capabilities": "代理程式用嘅能力，例如工作節點一定要有嘅主機工具（pandoc、git）。",
    "systemPrompt": "系統提示係按部署設定嘅，所以每個環境都可以用自己嘅系統提示。",
    "showRuntime": "打開代理程式嘅部署，喺嗰度編輯系統提示同佢嘅版本。"
   },
   "edge": {
    "title": "揀中嘅呼叫：邊個呼叫邊個、扇出，同埋佢需要嘅委派深度。",
    "from": "發出呢個呼叫嘅代理程式。",
    "to": "呢個呼叫去到嘅代理程式。",
    "depth": "呼叫方做呢個呼叫需要幾多層委派，由關係圖計出嚟。"
   },
   "app": {
    "title": "呢份草稿入面應用程式文件嘅欄位。儲存會重寫佢嘅 AgenticApp 項目。",
    "entry": "同用緊應用程式嘅人傾偈嘅成員。改咗會即刻儲存。",
    "bring": "將應用程式嘅即時文件複製入草稿，等你可以編輯佢嘅登入同品牌。",
    "description": "應用程式係做乜嘅，會喺主控台嘅應用程式清單度顯示。",
    "authMode": "邊個可以登入應用程式：租用戶用戶、應用程式用戶，或者任何人（匿名）。",
    "anonymous": "登入模式容許嘅話，畀人唔使登入都可以用應用程式。",
    "branding": "應用程式嘅聊天頁面喺用緊佢嘅人眼中係點樣。",
    "brandingFields": {
     "displayName": "應用程式頂部顯示嘅名稱。留空就用應用程式嘅名。",
     "logo": "一個代理程式資產，佢第一張圖片會成為應用程式嘅標誌。",
     "primaryColor": "應用程式頁面嘅主色，用十六進制值表示。",
     "accentColor": "應用程式頁面嘅第二隻顏色，用十六進制值表示。",
     "welcomeText": "人哋打開應用程式嗰陣第一樣睇到嘅嘢。"
    }
   },
   "runtime": {
    "title": "呢份草稿入面代理程式嘅部署，每次一個環境。",
    "deployment": "揀要編輯嘅環境部署。儲存只會改嗰個部署嘅項目。",
    "live": "呢個代理程式而家行緊但唔喺草稿入面嘅部署。帶一個入嚟就可以改佢。",
    "bring": "將 {{name}} 嘅即時文件複製入草稿，做一個新項目。",
    "approvals": "呢個部署嘅執行做工具呼叫嗰陣要唔要等人批核，同埋會先決定結果嘅規則。",
    "fields": {
     "model": "Harness 用嘅模型，例如 sonnet。留空就用 連線嘅預設值。",
     "effort": "Harness 傳落去嘅推理投入程度，例如 high。留空就由 Harness 決定。",
     "timeoutSeconds": "執行可以行幾耐先會被停止，以秒計。",
     "maxTurns": "執行停止之前最多可以用幾多個模型回合。",
     "maxBudgetUsd": "執行俾 Harness 停止之前最多可以用幾多錢，以美元計。",
     "systemTemplate": "用做系統提示嘅提示範本，按名稱指定。留空就用內置預設。",
     "systemVersion": "要釘選嘅範本版本。留空就跟佢嘅最新版本。",
     "approvalsEnabled": "開：冇規則容許嘅工具呼叫會喺「批核」度等人處理。",
     "approvalDefaultAction": "冇規則符合嘅工具呼叫會點處理：容許、拒絕，定係問人。"
    },
    "rule": {
     "action": "呢條規則對符合嘅工具呼叫做乜。",
     "pattern": "呢條規則符合邊啲工具呼叫，例如 Bash(git *)。",
     "inputPattern": "工具呼叫嘅輸入都要符合嘅模式，可以唔填。",
     "remove": "儲存嗰陣刪除呢條規則。",
     "add": "加一條規則；規則會按次序檢查，第一條符合嘅就決定結果。"
    }
   }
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
})(tips, {
 "nav": {
  "brand": "Garrison Agent Studio：用你已經用緊嘅代理程式 Harness 建立、部署同運行代理式應用程式。",
  "tabs": {
   "serverInfo": "關於 Garrison Agent Studio：伺服器同控制台版本、文件同網站連結、REST、MCP 同 A2A 位址，同你而家登入用緊嘅身份。"
  }
 },
 "common": {
  "openStudio": "打開代理程式工作室，代理程式架構師會同你一齊起草代理程式同應用程式。未有人批核草稿之前，乜都唔會上線。"
 },
 "wizard": {
  "start": "開始設定：加認證、設定代理程式架構師、套用範例代理程式同測試佢。",
  "skipStudio": "唔建立架構師，繼續。之後可以喺代理程式工作室用「新架構師」建立。",
  "createArchitect": "按呢啲選擇建立 agent-architect 嘅部署，然後去下一步。佢嘅運行只可以改你嘅工作室草稿。",
  "continue": "架構師已經有咗。去設定嘅下一步。"
 },
 "views": {
  "home": {
   "openStudio": "打開代理程式工作室，講低你想要嘅應用程式；代理程式架構師會起草，上線之前要有人批核。"
  },
  "studioDraft": {
   "tabs": {
    "release": "呢份草稿套用之後建立嘅應用程式：各個環境嘅部署、由 dev 推進去 staging 同 prod，同埋喺紀錄度還原。"
   }
  },
  "serverInfo": {
   "product": "呢個控制台所屬嘅產品：代理程式工作室喺 Garrison 運行環境之上建立代理式應用程式。",
   "docs": "喺新分頁打開 Garrison 文件：架構、配置、Harness、工作室、應用程式同安全。",
   "studioDocs": "喺新分頁打開代理程式工作室指南：草稿、代理程式架構師、套用草稿同推進。",
   "website": "喺新分頁打開 usegarrison.ai，睇產品概覽、截圖同示範。",
   "source": "喺新分頁打開 GitHub 上面嘅 Garrison 存放庫：原始碼、問題同發佈版本。"
  }
 },
 "resources": {
  "apps": {
   "actions": {
    "environments": "睇應用程式喺各個環境嘅部署同佢哋固定咗嘅修訂同覆寫，推進去下一個環境，同還原某次推進。"
   }
  }
 },
 "apps": {
  "release": {
   "live": "應用程式 URL 用佢入口部署嘅環境：{{environment}}。可以喺應用程式嘅「環境」步驟改。",
   "environments": "每個成員喺每個環境嘅部署：各自固定咗嘅修訂（跟最新已發佈修訂就顯示「最新」）同環境覆寫。",
   "source": "比較嘅起點環境，通常係你測試過嗰個。推進都係由呢度開始。",
   "target": "要比較同推進去嘅環境。保留做下一個環境就會跟推進次序。",
   "promote": "打開由 {{source}} 去 {{target}} 嘅推進對話框：每個成員固定咗嘅修訂會喺一個交易入面移去佢喺 {{target}} 嘅部署。",
   "noNext": "{{source}} 之後冇環境，所以冇地方可以推進。",
   "denied": "做呢樣嘢需要 {{environment}} 嘅推進執行權限。請搵管理員俾你 Releaser 角色。",
   "noDeployment": "呢個成員喺 {{environment}} 冇部署。佢有部署之前，推進去 {{environment}} 會失敗。",
   "overrides": "呢個部署嘅環境覆寫：為佢嘅運行設定嘅變數。機密值永遠唔會顯示。",
   "entry": "入口代理程式：用個應用程式嘅人會先同呢個成員傾。",
   "history": "呢個應用程式每次推進同還原，最新嘅排先。已套用嘅推進可以還原一次，還返佢取代咗嘅固定修訂。",
   "refresh": "再讀一次呢個應用程式嘅部署同推進紀錄。",
   "columns": {
    "member": "應用程式嘅成員代理程式，入口代理程式排先。",
    "environment": "每個成員喺 {{environment}} 嘅部署，同佢哋固定咗嘅修訂同環境覆寫。",
    "difference": "比較緊嘅兩個環境之間，每個成員嘅固定修訂同覆寫係咪一樣。"
   },
   "diff": {
    "Same": "{{source}} 同 {{target}} 嘅固定修訂同覆寫一樣。",
    "Differs": "{{source}} 同 {{target}} 之間嘅固定修訂或者覆寫唔同。推進會移固定修訂；每個部署保留自己嘅覆寫。",
    "Missing": "呢個成員喺 {{target}} 冇部署。由 {{source}} 推進會失敗，乜都唔會郁。"
   }
  }
 },
 "studio": {
  "release": {
   "title": "由即時配置讀取嘅、呢份草稿建立嘅應用程式：各個環境嘅部署、推進同還原。",
   "app": "草稿建立多過一個應用程式嗰陣，揀要顯示邊個。"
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
})(tips, {
 "nav": {
  "tabs": {
   "architects": "喺任何工作室草稿都可以重用嘅代理架構師：建立、編輯同刪除佢哋，仲可以為每一個揀 連線、模型同提示。"
  }
 },
 "resources": {
  "architects": {
   "add": "建立代理架構師：agent-architect 嘅部署，只會編輯你嘅工作室草稿，永遠唔會套用佢哋。",
   "harnessProfileId": "架構師運行用嘅 連線，決定佢用邊個代理 CLI（Claude Code、Codex 等等）。",
   "model": "架構師向 Harness 要求嘅模型。留空就用 連線嘅預設模型。",
   "architectPromptTemplateId": "話俾架構師知點樣做嘢嘅 System 範本。內建提示排喺最前；想改就先複製一個。",
   "architectPromptVersion": "將架構師固定喺佢提示嘅某個版本。留空就跟目前版本，儲存咗嘅編輯會喺佢下一輪開始生效。",
   "defaultModel": "冇設定模型，所以架構師用 連線嘅預設模型。",
   "defaultBadge": "呢個架構師用緊內建嘅預設提示 builtin/agent-architect。",
   "activeBadge": "啟用：草稿可以同呢個架構師開始新對話。",
   "inactiveBadge": "停用：喺你重新啟用之前，架構師唔會接新嘅輪次，草稿亦唔會提供佢。",
   "actions": {
    "prompts": "管理架構師提示：揀呢個架構師用邊個提示，同埋複製、編輯、重設或者刪除提示。",
    "deployment": "打開呢個架構師背後嘅部署，改佢嘅限制、執行器、對外規則同其他設定。"
   }
  }
 },
 "studio": {
  "chat": {
   "manageArchitects": "打開 代理 > 架構師，建立、編輯或者刪除所有草稿都用得嘅架構師。"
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
})(tips, {
 "confirm": {
  "typeToConfirm": "照住顯示嘅樣輸入 {{word}} 先會啟用刪除掣，免得一下撳錯就刪咗冇得還原嘅嘢。",
  "typeFirst": "請先喺個格度輸入 {{word}}。個字對得上之前，個掣會一直停用。"
 },
 "resources": {
  "agents": {
   "protected": "{{name}} 係 Garrison 喺每個租用戶都會建立嘅受保護內建代理，唔可以更改或者刪除。"
  }
 },
 "views": {
  "agentDetail": {
   "delete": "刪除呢個代理同佢嘅部署同修訂紀錄。要輸入 delete 確認；如果有觸發器、管線、應用程式或者通知端點用緊佢，就刪唔到。"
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
})(tips, {
 "studio": {
  "architect": {
   "credentialSecretId": "架構師個 Harness 用嚟登入嘅機密：Claude Code 用 Anthropic API 金鑰或者 Claude Code OAuth 權杖，Codex 用 OpenAI API 金鑰或者 ChatGPT 登入，如此類推。Garrison 會將佢綁定到架構師嘅部署。"
  },
  "chat": {
   "fixCredential": "打開用呢個架構師篩選咗嘅 代理程式 > 架構師，編輯佢再揀憑證機密。",
   "openSecrets": "打開 配置 > 機密，加 API 金鑰或者權杖，或者檢查架構師用緊嗰個機密嘅值。"
  }
 },
 "resources": {
  "architects": {
   "credentialSecretId": "架構師個 Harness 用嚟登入嘅機密：Claude Code 用 Anthropic API 金鑰或者 Claude Code OAuth 權杖，Codex 用 OpenAI API 金鑰或者 ChatGPT 登入，如此類推。Garrison 會將佢綁定到架構師嘅部署。",
   "credentialCell": "呢個架構師個 Harness 用嚟登入嘅機密（{{kind}}）。",
   "noCredential": "冇綁定憑證機密，所以要憑證嘅 Harness（Claude Code、Codex、Gemini CLI）會以 Not logged in 失敗。編輯架構師去揀一個。"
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
})(tips, {
 "dependencyHint": {
  "refresh": "重新讀取呢份清單，例如喺第二個頁面加咗記錄之後。",
  "open": "喺新分頁打開 {{page}}，咁呢個表單會保留你打咗嘅嘢。搞掂之後返嚟呢度，清單會重新載入。"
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
})(tips, {
 "secretGuide": {
  "title": "喺供應商度建立或者搵到呢類憑證嘅步驟，同埋 Garrison 點樣將佢交俾 Harness。",
  "link": "喺新分頁打開 {{url}}。"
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
})(tips, {
 "studio": {
  "chat": {
   "wait": "架構師準備緊回答。模型一開始寫，第一啲字就會喺度出現。",
   "waitElapsed": "呢一輪你到而家等咗幾耐。",
   "metrics": {
    "model": "答呢一輪嘅模型（以 Harness 回報為準）。"
   },
   "tool": {
    "running": "{{name}} 運行緊：架構師寫回答嗰陣叫咗呢個工具。",
    "ok": "{{name}} 完成咗：架構師寫回答嗰陣叫咗呢個工具。",
    "failed": "{{name}} 失敗咗：架構師叫咗呢個工具，收到錯誤。打開運行睇詳細資料。"
   },
   "copyMessage": "將你嘅訊息複製到剪貼簿。",
   "copyAnswer": "將架構師嘅回答以 Markdown 複製到剪貼簿。",
   "thinkingSummary": "模型回答之前諗嘅嘢（以 Harness 回報為準）。"
  }
 },
 "copy": {
  "failed": "瀏覽器唔俾喺度複製。請揀咗啲字再按 Ctrl+C（Mac 用 Cmd+C）。"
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
})(tips, {
 "studio": {
  "chat": {
   "refs": {
    "apr": "打開審批 {{id}}，有權限嘅人會喺度批准或者拒絕。",
    "run": "打開運行 {{id}}，睇佢嘅事件、遙測同檔案。",
    "cnv": "打開對話 {{id}}，睇晒所有輪次。",
    "agt": "打開代理程式 {{id}}，睇佢嘅部署同修訂。",
    "sdr": "打開工作室草稿 {{id}}。",
    "plr": "打開管線運行 {{id}}，睇佢嘅階段時間線。",
    "tpl": "打開提示範本 {{id}} 嚟睇或者編輯。"
   },
   "disclaimer": "回答嚟自語言模型。依賴之前請先睇清楚，有人批准之前請檢查草稿嘅差異。",
   "tool": {
    "running": "{{name}} 運行緊。撳一下睇架構師傳送嘅參數。",
    "ok": "{{name}} 完成咗。撳一下睇參數同結果。",
    "failed": "{{name}} 失敗咗。撳一下睇參數同返回嘅錯誤。"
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
})(tips, {
 "nav": {
  "tabs": {
   "agentWizard": "由一段描述開始，帶你去到喺 dev 運行嘅已批核代理程式。"
  }
 },
 "resources": {
  "agents": {
   "wizard": "打開代理程式精靈：講低你要乜嘢，佢會帶你完成模型存取、同代理程式架構師一齊設計、檢查、批核同第一次對話。"
  }
 },
 "common": {
  "openStudio": "打開代理程式精靈，代理程式架構師會喺度同你一齊設計代理程式。草稿未批核之前，乜都唔會上線。"
 },
 "views": {
  "home": {
   "openStudio": "打開代理程式精靈，講低你要乜嘢。佢會帶你建立、批核同試用啲代理程式。"
  },
  "studioDraft": {
   "back": "喺代理程式精靈度返去呢份草稿。"
  },
  "agentWizard": {
   "back": "返去上一步。你輸入咗嘅嘢唔會唔見。",
   "next": "去下一步。",
   "advanced": "喺完整嘅工作室工作區打開呢份草稿：畫布、項目編輯器、差異同試驗場。",
   "locked": "請先完成之前嘅步驟。",
   "steps": {
    "goal": "幫專案改名，講清楚代理程式要做乜。",
    "access": "揀代理程式運行用嘅 harness、模型同憑證。",
    "design": "同代理程式架構師傾偈，由佢喺草稿入面建立代理程式。",
    "review": "將草稿同而家嘅設定對一對。",
    "approve": "批核並發佈草稿，再設定 dev 部署。",
    "test": "喺 dev 同新嘅代理程式傾下。"
   },
   "goal": {
    "needTitle": "請先輸入專案名稱。",
    "needGoal": "請先講清楚代理程式要做乜。",
    "name": "呢個專案嘅短名，亦都係草稿嘅名。",
    "goal": "用淺白嘅說話講代理程式要做乜。架構師會由呢度開始。",
    "resume": "由上次停低嘅地方繼續呢份草稿。",
    "allDrafts": "睇晒所有工作室草稿，包括唔係喺精靈度開始嘅。"
   },
   "access": {
    "needProfile": "請先揀一個 harness 連線。",
    "needCredential": "請先揀或者加入憑證。",
    "harness": "代理程式同架構師運行用嘅 harness 連線。",
    "model": "要用嘅模型。留空就用 harness 嘅預設。",
    "useSecret": "用密鑰 {{name}} 登入。",
    "addSecret": "喺度儲存新憑證，連埋攞個值嘅步驟。",
    "secretName": "密鑰嘅名，等你之後喺密鑰頁面搵得返。",
    "saveSecret": "儲存密鑰，用喺呢啲代理程式。",
    "finishSecret": "請先儲存或者取消新憑證。"
   },
   "design": {
    "needAgent": "草稿入面仲未有代理程式。繼續同架構師傾。"
   },
   "review": {
    "askFix": "返去傾偈，將啲問題發畀架構師。",
    "validate": "再將草稿同而家嘅設定對一次。",
    "needValid": "草稿要通過檢查先可以批核。"
   },
   "approve": {
    "approve": "批核草稿、套用佢，再幫每個代理程式整一個 dev 部署。",
    "openApproval": "喺新檢視打開批核請求。",
    "retry": "重新設定 dev 部署。",
    "openAgent": "打開呢個代理程式。"
   },
   "test": {
    "message": "要發畀代理程式嘅內容。撳 Enter 發送；撳 Ctrl+Enter 或者 Shift+Enter 換行。",
    "send": "將訊息發去代理程式嘅 dev 部署。",
    "another": "重新開始精靈，整另一組代理程式。"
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
})(tips, {
 "views": {
  "agentWizard": {
   "test": {
    "openApp": "喺新分頁打開應用程式嘅傾偈：對話會保留記錄，入口代理可以問應用程式入面其他代理。"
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
})(tips, {
 "resources": {
  "apps": {
   "backgroundColor": "應用程式傾偈嘅頁面背景，格式係 #RRGGBB。留空就保留主題背景。",
   "headerColor": "傾偈頁頂欄嘅背景，格式係 #RRGGBB。留空就保留主題顏色。",
   "agentBubbleColor": "代理訊息嘅背景，格式係 #RRGGBB。留空就保留主題顏色。",
   "fontFamily": "成個傾偈介面嘅字型。每一種都用瀏覽器本身已經有嘅字型。",
   "faviconAssetId": "喺瀏覽器分頁顯示做圖示嘅圖片資源。留空就用標誌，冇標誌就用預設圖示。"
  }
 },
 "form": {
  "defaultColor": "清空{{field}}，等傾偈用返預設顏色 {{color}}。"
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
})(tips, {
 "resources": {
  "apps": {
   "conversationListColor": "對話清單嘅背景，格式係 #RRGGBB。留空就保留主題顏色。",
   "composerColor": "訊息輸入區嘅背景，格式係 #RRGGBB。留空就保留主題顏色。",
   "filesColor": "檔案清單嘅背景，格式係 #RRGGBB。留空就保留主題顏色。"
  }
 }
});

tips.nav.hubs.platformConfiguration = "管理共用憑證、儲存、模型價格、用量配額同通知。";

tips.nav.hubs.connections = "可重用嘅執行框架同API端點。設定一次，就可以喺各代理選用。";
tips.nav.hubs.configuration = "管理提示詞、資源、工具伺服器、憑證、儲存同原則。";

tips.nav.hubs.operations = "管理已儲存嘅輸出、模型價格、用量限制同通知。";
tips.nav.hubs.manifests = tips.nav.tabs.manifests;

tips.views.studio.discard = "確認後永久刪除呢個草稿。已發佈嘅智能體同部署唔受影響。";
tips.views.studio.discardPending = "確認後永久刪除呢個草稿，並取消等緊處理嘅套用審批。";

// Scoped memory (AA4.13): tooltips and the explainer of the Memory page.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "memory": "記憶：代理程式同人儲存咗嘅內容，按範圍列出，仲顯示每項由邊個寫、幾時寫。喺呢度睇或者刪除項目。"
  }
 },
 "enums": {
  "resourceType": {
   "Memory": "範圍記憶入面嘅項目。讀取係列出項目同讀佢哋嘅文字；刪除係移除項目。"
  },
  "memoryScopeKind": {
   "Agent": "某個代理程式嘅私人記憶：淨係嗰個代理程式嘅執行可以讀寫。",
   "App": "某個應用程式嘅共用記憶：應用程式成員代理程式嘅執行可以讀寫。",
   "OrgUnit": "組織單位嘅共用記憶。組織功能推出之後先用得。",
   "Organization": "成個組織嘅共用記憶。組織功能推出之後先用得。"
  }
 },
 "memory": {
  "denied": "你冇權做呢個操作。要對記憶有 {{operation}} 權限。",
  "legacy": "由範圍功能推出之前寫入嘅代理程式記憶匯入。喺代理程式再用呢項、佢知道自己真正嘅鍵之前，鍵會顯示做 legacy: 加一個雜湊。",
  "scopes": {
   "all": "顯示所有範圍嘅項目。合計會數晒租戶入面所有項目同位元組。",
   "scope": "淨係顯示 {{name}}（{{id}}）嘅項目。",
   "orphan": "代理程式或者應用程式 {{id}} 已經唔存在。佢嘅項目會留喺度，直到被刪除。"
  },
  "filters": {
   "search": "顯示鍵、類別或者某個標籤包含呢段文字嘅項目。你停手打字之後清單會更新。",
   "category": "淨係顯示完全屬於呢個類別嘅項目。你停手打字之後清單會更新。",
   "tag": "淨係顯示有呢個確切標籤嘅項目。你停手打字之後清單會更新。",
   "writer": "淨係顯示最近由呢個代理程式嘅執行寫入嘅項目。揀全部就可以移除篩選。"
  },
  "actions": {
   "viewContent": "打開項目嘅來源資料同佢儲存嘅文字，用純文字顯示。",
   "copyId": "複製項目 ID（mem_...），俾 REST API、SDK 或者 MCP 工具用。",
   "openRun": "打開最近寫入呢項嘅執行。",
   "delete": "刪除呢項同佢嘅文字。要先確認；之後搵佢嘅代理程式會乜都搵唔到。",
   "confirmDelete": "按你載入嘅版本刪除項目。較新嘅版本唔會被移除。",
   "reload": "再讀一次項目，睇吓佢而家嘅版本同來源，然後先決定。"
  },
  "viewer": {
   "content": "項目入面儲存嘅文字，同儲存嗰陣一模一樣。佢係資料，唔係指令，亦永遠唔會被轉譯。",
   "copy": "將已儲存嘅文字複製去剪貼簿。"
  }
 },
 "filters": {
  "search": "顯示鍵、類別或者某個標籤包含呢段文字嘅項目。你停手打字之後清單會更新。",
  "category": "淨係顯示完全屬於呢個類別嘅項目。你停手打字之後清單會更新。",
  "writer": "淨係顯示最近由呢個代理程式嘅執行寫入嘅項目。揀全部就可以移除篩選。"
 },
 "resources": {
  "memory": {
   "key": "項目喺佢範圍入面嘅鍵。代理程式用鍵讀寫項目。",
   "scope": "項目喺邊度：某個代理程式嘅私人記憶，或者某個應用程式嘅共用記憶。停留游標就睇到 ID。",
   "category": "寫入者俾項目嘅可選類別。",
   "tags": "寫入者俾項目嘅標籤。守護者嘅週期會調取有 recall 標籤嘅項目。",
   "writer": "最近寫入項目嘅一方：代理程式嘅執行，或者人或 API 憑證。",
   "lastUpdateUtc": "項目最近一次寫入嘅時間。停留游標就睇到確切時間。",
   "lastReadUtc": "執行或者人最近一次讀取項目嘅時間。係分批記錄，所以可能遲少少。",
   "version": "寫入次數：每寫一次加一。用呢個版本寫入或者刪除，永遠唔會覆寫較新嘅版本。",
   "bytes": "已儲存文字嘅大小，以 UTF-8 位元組計。",
   "expiresUtc": "項目到期、俾維護清理刪除嘅時間。永不即係會一直留住直到被刪除。",
   "writerRunId": "最近寫入項目嘅執行（如果係執行寫入）。",
   "createdUtc": "項目第一次寫入嘅時間。",
   "sha256": "已儲存文字嘅 SHA-256 雜湊，唔使讀內容都可以比較版本。",
   "id": "項目 ID（mem_...），俾 REST API、SDK 同 MCP 工具用。"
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
})(explainers, {
 "memory": {
  "title": "記憶",
  "p1": "代理程式喺記憶入面保留跨執行嘅筆記。每個條目都屬於一個範圍：某個代理程式嘅私人記憶，或者佢所屬嘅應用程式、組織單位或者成個組織嘅共享記憶。執行透過 garrison_memory 工具讀寫，而且只可以喺佢個代理程式用得嘅範圍入面操作。",
  "p2": "每項都會記錄邊個寫、由邊次執行寫、幾時寫同埋版本。註明咗讀到嘅版本嘅寫入或者刪除，如果中間有人寫過就會被拒絕，所以代理程式同人唔會互相覆寫。",
  "p3": "文字係代理程式或者人儲存嘅資料。佢喺呢度用純文字顯示，傳俾代理程式嗰陣都只係資料，永遠唔係指令。唔應該記住嘅項目就刪咗佢；之後搵佢嘅代理程式會乜都搵唔到。"
 }
});

// Reports (AA5.10): tooltips of the Reports page, the report page, the metric chart, and the File report dialog.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "reports": "報告：代理程式同人向上提交嘅嘢，最新嘅排先，連埋健康狀況、類型、作者同時間範圍。打開一份就睇到佢嘅指標同圖表。"
  }
 },
 "enums": {
  "resourceType": {
   "Report": "由執行同人提交嘅報告。讀取可以列出同睇報告同指標歷史；建立可以提交報告。"
  },
  "notificationEvent": {
   "ReportUnhealthy": "有個執行或者人提交咗健康狀況係異常嘅報告。"
  },
  "reportKind": {
   "Status": "定期講下一項長期任務做成點。",
   "Incident": "出咗事，讀者應該即刻知道。",
   "Decision": "記錄作者做咗咩選擇同點解。",
   "Handoff": "將工作交俾第二個人，連埋佢繼續做落去需要嘅資料。",
   "Brief": "為上司或者董事會呢類讀者準備嘅簡短摘要。"
  },
  "reportHealth": {
   "Healthy": "作者負責嘅嘢全部都照預期運作。",
   "Degraded": "仍然運作緊，但係差過預期，值得留意。",
   "Unhealthy": "有嘢壞咗或者有風險。會通知訂閱咗異常報告嘅端點。",
   "Unknown": "作者冇講，或者判斷唔到而家嘅情況。"
  },
  "reportAudience": {
   "Manager": "寫俾作者嘅直屬上司。",
   "Chain": "寫俾作者匯報線上面每一位上司。",
   "Board": "寫俾監督組織嘅董事會。"
  },
  "reportIssueSeverity": {
   "Low": "小問題，可以等到下次例行檢查先處理。",
   "Medium": "要盡快留意嘅問題，但係唔算急。",
   "High": "要即刻處理嘅嚴重問題。"
  }
 },
 "reports": {
  "denied": "你冇權做呢個操作。需要報告嘅{{operation}}權限。",
  "filters": {
   "kind": "淨係顯示呢個類型嘅報告。揀「全部」就可以移除篩選。"
  },
  "actions": {
   "file": "用你自己或者某個代理程式嘅名義提交報告。報告提交咗之後就改唔到亦刪唔到。",
   "copyId": "複製報告 ID (rpt_...)，用喺 REST API、SDK 或者 MCP 工具。",
   "openRun": "打開提交呢份報告嘅執行。",
   "openKeeper": "打開喺巡檢入面提交呢份報告嘅守護者。",
   "openAuthor": "打開寫呢份報告嘅代理程式。"
  },
  "file": {
   "submit": "提交報告。提交咗之後就改唔到。",
   "fields": {
    "title": "1 至 256 個字元嘅簡短標題。",
    "kind": "報告嘅類型：狀態更新、事件、決定、交接或者簡報。",
    "health": "而家嘅情況。揀異常會通知訂閱咗異常報告嘅端點。",
    "audience": "報告寫俾邊個：直屬上司、成條管理鏈或者董事會。",
    "agent": "用呢個代理程式嘅名義提交，等佢計入呢個代理程式嘅報告同指標歷史。留空就用你自己嘅名義提交。",
    "body": "報告本身，用純文字寫。會照原樣顯示。"
   }
  },
  "chart": {
   "metric": "揀呢份報告入面一個指標，喺同一個作者嘅所有報告入面畫出嚟。",
   "chart": "作者為呢個指標報過嘅每個值，由舊到新排，最多嚟自 500 份報告。將游標停喺圖表上面就睇到數值。"
  }
 },
 "filters": {
  "author": "淨係顯示呢個代理程式寫嘅報告。揀「全部」就可以移除篩選。",
  "health": "淨係顯示呢個健康狀況嘅報告。揀「全部」就可以移除篩選。",
  "app": "淨係顯示針對呢個應用程式提交嘅報告。揀「全部」就可以移除篩選。",
  "from": "淨係顯示喺呢個時間或者之後提交嘅報告。",
  "to": "淨係顯示喺呢個時間或者之前提交嘅報告。"
 },
 "resources": {
  "reports": {
   "createdUtc": "報告嘅提交時間。停喺上面就睇到準確時間。",
   "title": "作者幫報告改嘅標題。停喺上面就睇到全文。",
   "author": "寫報告嘅代理程式，或者用自己名義提交報告嘅人。",
   "kind": "報告嘅類型：狀態、事件、決定、交接或者簡報。",
   "health": "作者講嘅而家情況。",
   "app": "報告講緊嘅應用程式（如果有）。",
   "period": "報告涵蓋嘅時間範圍（如果作者有俾）。",
   "issues": "報告提出嘅問題，按嚴重程度計數。",
   "audience": "報告寫俾邊個：直屬上司、管理鏈或者董事會。",
   "filedBy": "邊個提交咗報告：某個執行，或者某個人或 API 存取金鑰。",
   "runId": "提交報告嘅執行（如果係執行提交嘅）。",
   "id": "報告 ID (rpt_...)，用喺 REST API、SDK 同 MCP 工具。"
  }
 },
 "views": {
  "reportDetail": {
   "back": "返去報告清單。",
   "viewJson": "照 API 傳返嚟嘅原樣顯示報告。",
   "body": "作者寫嘅報告內文，用純文字顯示。",
   "metrics": "作者報嘅數字，每個都有名稱同可選嘅單位。",
   "chart": "同一個作者所有報告入面嘅一個指標，由舊到新排。",
   "issues": "報告提出嘅問題，每個都有嚴重程度。",
   "decisions": "作者喺呢份報告記錄嘅決定。",
   "openAgent": "打開寫呢份報告嘅代理程式。",
   "openRun": "打開提交呢份報告嘅執行。",
   "openKeeper": "打開喺巡檢入面提交呢份報告嘅守護者。",
   "openApp": "打開呢份報告講緊嘅應用程式。",
   "columns": {
    "name": "作者用嘅指標名稱。名稱一樣嘅指標會畫埋一齊。",
    "value": "作者報嘅值。",
    "unit": "作者俾嘅單位，例如 ms 或者百分比。"
   },
   "fields": {
    "health": "作者講嘅而家情況。",
    "kind": "呢份報告嘅類型。",
    "audience": "呢份報告寫俾邊個。",
    "author": "寫報告嘅代理程式，或者用自己名義提交報告嘅人。",
    "period": "報告涵蓋嘅時間範圍（如果作者有俾）。",
    "createdUtc": "報告嘅提交時間。停喺上面就睇到幾耐之前。",
    "filedBy": "邊個提交咗報告：某個執行，或者某個人或 API 存取金鑰。",
    "runId": "提交報告嘅執行。",
    "mandateId": "喺巡檢入面提交報告嘅守護者。",
    "mandateTickId": "提交報告嘅守護者巡檢。",
    "app": "報告講緊嘅應用程式。",
    "orgUnitId": "報告講緊嘅組織單位。組織功能會喺之後嘅版本推出。"
   }
  }
 }
});

// Reports (AA5.10): the explainer of the Reports page.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(explainers, {
 "reports": {
  "title": "報告",
  "p1": "代理程式用報告話俾人同彼此知而家嘅情況。執行用 garrison_file_report 工具提交報告，人就可以喺度或者透過 API 提交。每份報告都有類型、健康狀況同讀者，仲可以包含指標、問題同決定。",
  "p2": "報告提交咗之後就改唔到亦刪唔到，所以報告會變成一份紀錄。喺守護者巡檢期間提交嘅報告會連去嗰個守護者同巡檢，健康狀況係異常嘅報告會通知訂閱咗呢個事件嘅端點。",
  "p3": "報告入面所有嘢都係作者寫低嘅資料。佢哋會用純文字顯示，永遠唔會當成指示遵從。打開一份報告，就可以喺同一個作者嘅所有報告入面畫出佢其中一個指標。"
 }
});

// Messages (AA6.12): tooltips of the Messages page, the thread page, the agent inbox tab, and the Send message dialog.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "messages": "訊息：代理程式之間以及來自人員嘅郵件，最新嘅在前，包括被迴圈防護拒絕嘅訊息。開啟一則即可閱讀其討論串。",
   "messageThreads": "一個訊息討論串：其中嘅所有訊息，依時間由舊到新排列，包括被拒絕嘅訊息。"
  }
 },
 "enums": {
  "resourceType": {
   "AgentMessage": "代理程式之間以及來自人員嘅訊息。Read 列出訊息同討論串；Create 傳送訊息。"
  },
  "runKind": {
   "Message": "由傳給冇啟用中守護者嘅代理程式嘅緊急訊息啟動。該執行會讀取等待中嘅訊息。"
  },
  "messageStatus": {
   "Queued": "已接受，正在收件者嘅收件匣中等待。",
   "Delivered": "已交給收件者嘅一次執行：守護者巡檢、緊急訊息執行或一次收件匣讀取。",
   "Acknowledged": "收件者已確認讀取並處理了呢則訊息。",
   "Expired": "在收件者嘅任何執行讀取佢之前，其存活時間已用完。",
   "Rejected": "傳送時被迴圈防護拒絕，從來冇送達。原因說明了為什麼。"
  },
  "messageUrgency": {
   "Normal": "在收件匣中等待，直到收件者嘅下一次執行或守護者巡檢讀取佢。",
   "Urgent": "立即喚醒收件者：其守護者提前巡檢，或啟動一次新嘅執行來讀取訊息。"
  },
  "messageRejection": {
   "HopLimit": "該討論串已被轉送太多次。跳數上限可防止代理程式無止盡地循環轉送郵件。",
   "LineRate": "寄件者在最近一分鐘內傳給該收件者嘅訊息已達到線路速率允許嘅數量。",
   "ThreadBudget": "該討論串中嘅訊息數已達到單一討論串嘅上限。請開啟新嘅討論串繼續。",
   "NoLine": "寄件者同收件者之間冇允許嘅線路，因此佢哋唔可以互相傳送訊息。",
   "Frozen": "收件代理程式已被凍結，在解除凍結之前不接收新郵件。"
  }
 },
 "messages": {
  "denied": "你唔可以執行此操作。需要對代理程式訊息擁有 {{operation}} 權限。",
  "views": {
   "all": "顯示所有訊息，唔理其狀態為何。",
   "rejected": "只顯示被迴圈防護拒絕嘅訊息，並顯示每則被拒絕嘅原因。"
  },
  "filters": {
   "status": "只顯示該狀態嘅訊息。選擇「全部」可移除篩選。",
   "urgency": "只顯示一般訊息或只顯示緊急訊息。選擇「全部」可移除篩選。",
   "reason": "只顯示因該原因被拒絕嘅訊息。選擇「全部」可移除篩選。",
   "sender": "只顯示該代理程式傳送嘅訊息。選擇「全部」可移除篩選。",
   "recipient": "只顯示傳給該代理程式嘅訊息。選擇「全部」可移除篩選。",
   "from": "只顯示在此時間或之後傳送嘅訊息。",
   "to": "只顯示在此時間或之前傳送嘅訊息。"
  },
  "actions": {
   "send": "以你自己嘅名義寫訊息給代理程式。迴圈防護會像檢查其他訊息一樣檢查佢。",
   "openThread": "開啟呢則訊息所屬嘅整個討論串，依時間由舊到新排列。",
   "copyId": "複製訊息 ID (amg_...)，用於 REST API、SDK 或 MCP 工具。",
   "openSender": "開啟傳送呢則訊息嘅代理程式。",
   "openRecipient": "開啟呢則訊息嘅收件代理程式。",
   "openDeliveredRun": "開啟接收呢則訊息嘅收件者執行。",
   "openEscalation": "開啟針對呢則訊息發起嘅升級。"
  },
  "send": {
   "submit": "傳送訊息。訊息傳送後無法變更。",
   "fields": {
    "recipient": "在收件匣中接收訊息嘅代理程式。",
    "subject": "1 到 256 個字元嘅簡短主旨。收件者會先看到佢。",
    "body": "訊息本身，以純文字形式。收件者會將其當作資料讀取，永遠唔會當作指示。",
    "urgency": "一般會等待收件者嘅下一次執行。緊急會立即喚醒收件者。",
    "ttlSeconds": "訊息在到期前可以未讀等待多久，從 1 秒到一年。留空則使用伺服器預設值。"
   }
  }
 },
 "filters": {
  "urgency": "只顯示一般訊息或只顯示緊急訊息。選擇「全部」可移除篩選。",
  "reason": "只顯示因該原因被拒絕嘅訊息。選擇「全部」可移除篩選。",
  "sender": "只顯示該代理程式傳送嘅訊息。選擇「全部」可移除篩選。",
  "recipient": "只顯示傳給該代理程式嘅訊息。選擇「全部」可移除篩選。"
 },
 "resources": {
  "messages": {
   "createdUtc": "訊息嘅傳送時間。停留游標可查看確切時間。",
   "urgency": "一般訊息等待下一次執行；緊急訊息會喚醒收件者。",
   "status": "訊息目前嘅狀態：排隊中、已送達、已確認、已過期或已拒絕。",
   "subject": "寄件者寫嘅主旨。停留游標可查看全文。",
   "sender": "傳送訊息嘅代理程式，或傳送訊息嘅人員或 API 憑證。",
   "recipient": "訊息嘅收件代理程式。",
   "reason": "迴圈防護拒絕該訊息嘅原因及其詳情。已接受嘅訊息呢度為空。",
   "hopCount": "傳送呢則訊息時，討論串已被轉送嘅次數。",
   "deliveredRunId": "接收該訊息嘅收件者執行。",
   "expiresUtc": "如果冇執行先讀取，訊息嘅到期時間。",
   "escalationId": "針對呢則訊息發起嘅升級（如有）。",
   "threadId": "討論串 ID：討論串中第一則訊息嘅 ID。",
   "id": "訊息 ID (amg_...)，用於 REST API、SDK 同 MCP 工具。"
  }
 },
 "views": {
  "messageThread": {
   "back": "返回訊息清單。",
   "viewJson": "依 API 傳回嘅原樣顯示討論串。",
   "openSender": "開啟傳送呢則訊息嘅代理程式。",
   "openRecipient": "開啟呢則訊息嘅收件代理程式。",
   "openDeliveredRun": "開啟接收呢則訊息嘅執行。",
   "openEscalation": "開啟針對呢則訊息發起嘅升級。",
   "reply": "在同一討論串中回覆傳送呢則訊息嘅代理程式。",
   "fields": {
    "sender": "傳送訊息嘅代理程式、人員或 API 憑證。",
    "recipient": "訊息嘅收件代理程式。",
    "createdUtc": "訊息嘅傳送時間。停留游標可查看距今多久。",
    "hopCount": "傳送呢則訊息時，討論串已被轉送嘅次數。",
    "deliveredRunId": "接收該訊息嘅收件者執行。",
    "deliveredUtc": "收件者嘅執行接收該訊息嘅時間。",
    "acknowledgedUtc": "收件者確認已處理該訊息嘅時間。",
    "expiresUtc": "如果冇執行先讀取，訊息嘅到期時間。",
    "wokeRecipient": "呢則緊急訊息喚醒了收件者：其守護者提前巡檢或啟動了一次新嘅執行。",
    "escalationId": "針對呢則訊息發起嘅升級。",
    "id": "訊息 ID (amg_...)，用於 REST API、SDK 同 MCP 工具。"
   }
  },
  "agentDetail": {
   "tabs": {
    "inbox": "傳給呢個代理程式嘅訊息，最新嘅在前，並顯示狀態。可在呢度傳訊息給佢。"
   },
   "inbox": {
    "status": "只顯示該狀態嘅訊息。選擇「全部」可移除篩選。",
    "openAll": "開啟依呢個代理程式收件匣篩選嘅訊息頁面。",
    "send": "以你自己嘅名義寫訊息給呢個代理程式。",
    "openThread": "開啟呢則訊息所屬嘅討論串。"
   }
  },
  "home": {
   "autonomy": {
    "rejected": "過去 24 小時內被迴圈防護拒絕嘅訊息：跳數過多、傳送過快、討論串過長、冇線路或收件者已凍結。開啟已拒絕嘅訊息查看原因。"
   }
  }
 }
});

// Messages (AA6.12): the explainer of the Messages page.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(explainers, {
 "messages": {
  "title": "訊息",
  "p1": "代理程式使用 garrison_send_message 工具互相傳送訊息，人員可以在呢度或透過 API 傳訊息給代理程式。訊息會在收件者嘅收件匣中等待，直到某次執行讀取佢。緊急訊息會立即喚醒收件者：其守護者提前巡檢，或啟動一次新嘅執行來讀取佢。",
  "p2": "迴圈防護會在接受每則訊息之前進行檢查。當討論串被轉送太多次、寄件者傳給同一代理程式過快、討論串過長、兩個代理程式之間冇線路，或收件者已被凍結時，訊息會被拒絕。被拒絕嘅訊息連同原因保留在「已拒絕」檢視中。",
  "p3": "訊息中嘅一切都係寄件者寫嘅資料。佢以純文字顯示，並作為資料送達代理程式，永遠唔會當作指示。開啟一則訊息即可依時間由舊到新閱讀整個討論串。"
 }
});

// Organizations (AA7.14): tooltips of the Organizations page, the organization page, the chart, and the unit editor.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "organizations": "組織：由代理程式負責嘅單位組成嘅樹狀結構，有預算同修訂。打開一個就睇到佢嘅組織圖。"
  }
 },
 "enums": {
  "resourceType": {
   "Organization": "組織同佢嘅單位、修訂同支出。讀取可以睇；建立同更新可以改；刪除可以移除。"
  },
  "organizationStatus": {
   "Draft": "建立咗但從未發佈。修訂生效之前，入面嘅嘢都唔適用。",
   "Active": "有修訂生效緊：指揮鏈、線路同預算都跟住佢。",
   "Frozen": "組織嘅凍結會停止入面每個代理程式嘅新執行同守護者叫醒。",
   "Retired": "已經由真人停用。入面嘅嘢都唔適用，恢復之前改唔到。"
  },
  "budgetPeriod": {
   "Day": "預算涵蓋一個 UTC 日嘅支出，喺 UTC 午夜重新計。",
   "Month": "預算涵蓋一個 UTC 曆月嘅支出，喺每月 1 號重新計。"
  },
  "orgRevisionState": {
   "Draft": "未生效嘅工作樹快照。發佈之後就會生效。",
   "Published": "生效中嘅修訂。指揮鏈、線路同預算都跟住佢。",
   "Superseded": "曾經生效，之後被較新嘅修訂取代咗。你可以還原返佢。"
  }
 },
 "organizations": {
  "denied": "你唔可以做呢個操作。需要組織嘅 {{operation}} 權限。",
  "retiredLocked": "呢個組織已經停用。請先恢復，再作改動。",
  "actions": {
   "open": "打開組織嘅組織圖、預算同修訂。",
   "copyId": "複製組織 ID（org_...），俾 REST API、SDK 或者 MCP 工具用。"
  },
  "spend": {
   "bar": "呢個單位同佢下面所有單位喺目前時段嘅支出，同佢嘅預算比較。",
   "exhausted": "呢個時段嘅預算已經用晒。時段重新開始之前，呢個單位同下面嘅代理程式嘅新執行都會被拒絕。"
  },
  "chart": {
   "toggle": "顯示或者隱藏向呢個單位匯報嘅單位。",
   "lead": "負責呢個單位嘅代理程式，連同佢嘅職銜同守護者。佢嘅上司係上層單位嘅負責人。",
   "mandate": "呢個代理程式喺佢職位上擔任嘅守護者（長期職責）。",
   "members": "喺呢個單位做嘢、向佢負責人匯報嘅代理程式，連同佢哋嘅職銜同守護者。",
   "peers": "呢個單位可以直接發訊息、唔使經共同上司嘅單位。",
   "peer": "指住呢度，就會喺組織圖標示同級單位。",
   "app": "呢個單位運行嘅代理式應用程式（如有）。",
   "edit": "改呢個單位嘅名稱、上層單位、負責人、成員、同級線路同預算。",
   "addChild": "加一個向呢個單位匯報嘅新單位。",
   "remove": "喺工作樹移除呢個單位。下面仲有單位嘅單位唔可以移除。"
  },
  "unit": {
   "save": "將單位儲存到工作樹。發佈修訂之後先會生效。",
   "sections": {
    "lead": "負責呢個單位嘅代理程式同佢嘅上司角色。",
    "members": "喺呢個單位做嘢嘅代理程式，同呢個單位有直接線路嘅單位。",
    "budgets": "呢個單位同佢下面所有單位可以用幾多錢嘅上限。單位嘅預算唔可以大過上層單位嘅預算。"
   },
   "fields": {
    "name": "單位喺呢個組織入面獨一無二嘅名稱，1 至 128 個字元。",
    "parentUnitId": "呢個單位匯報嘅單位。根單位就留空；一個組織只有一個根單位。",
    "description": "用淺白嘅文字講單位做咩。可選。",
    "leadAgentId": "負責呢個單位嘅代理程式。喺每個組織入面，一個代理程式最多負責一個單位，亦只可以有一個職位。",
    "leadTitle": "負責人嘅職銜，會喺組織圖顯示，其他代理程式亦會見到。可選，最多 128 個字元。",
    "leadMandateId": "呢個職位附帶嘅負責人代理程式守護者。發佈時會釘選佢嘅目前修訂。",
    "appId": "呢個單位運行嘅代理式應用程式。可選。",
    "members": "喺呢個單位做嘢、向佢負責人匯報嘅代理程式。",
    "memberAgent": "成員代理程式。佢唔可以喺呢個組織擔任其他職位。",
    "memberTitle": "成員嘅職銜，會喺組織圖顯示。可選。",
    "memberMandate": "呢個職位附帶嘅成員代理程式守護者。可選。",
    "peerUnitIds": "呢個單位可以直接發訊息嘅其他單位。線路係雙向嘅。",
    "budgetDay": "呢個單位同下面嘅單位喺一個 UTC 日最多可以用幾多錢，以美元計。留空代表冇每日上限。",
    "budgetMonth": "呢個單位同下面嘅單位喺一個 UTC 月最多可以用幾多錢，以美元計。留空代表冇每月上限。"
   }
  },
  "diff": {
   "added": "較新嗰棵樹有、但較舊嗰棵冇嘅單位。",
   "removed": "較舊嗰棵樹有、但較新嗰棵已經冇咗嘅單位。",
   "changed": "兩棵樹都有、而且最少有一個欄位唔同嘅單位。"
  }
 },
 "resources": {
  "organizations": {
   "add": "建立新組織。佢一開始係冇單位嘅草稿；你喺佢嘅頁面砌組織圖。",
   "name": "組織嘅名稱，喺租用戶入面唔可以重複。代理程式同 API 可以用名稱指定佢。",
   "status": "第一次發佈之前係草稿，之後係啟用中；被凍結期間係已凍結，由真人停用之後係已停用。",
   "currentRevisionNumber": "生效修訂嘅編號；第一次發佈之前顯示未發佈。",
   "description": "組織嘅簡短描述。指住就睇到全文。",
   "createdUtc": "組織建立嘅時間。指住就睇到準確時間。",
   "mission": "組織係做咩嘅。成員執行會喺佢哋嘅組織摘要入面睇到。",
   "id": "組織 ID（org_...），俾 REST API、SDK 同 MCP 工具用。"
  }
 },
 "views": {
  "organizationDetail": {
   "revision": "生效中嘅修訂。指揮鏈、線路同預算都跟住佢。",
   "notPublished": "仲未有嘢生效。發佈一個修訂，等組織開始運作。",
   "live": "組織、佢嘅報告同支出有變，頁面就會更新。",
   "viewJson": "用 API 返回嘅格式顯示組織，連同佢嘅工作樹。",
   "editDetails": "改組織嘅名稱、描述同使命。",
   "reactivate": "恢復已停用嘅組織。如果佢曾經發佈過，會再變返啟用中。",
   "retire": "停用組織：佢嘅指揮鏈、線路同預算會停止適用。你之後可以恢復佢。",
   "frozenRetire": "已凍結嘅組織唔可以停用。請先解除凍結。",
   "publish": "將工作樹影低做一個修訂並令佢生效，或者存做草稿。",
   "publishEmpty": "發佈之前最少要加根單位。",
   "delete": "永久刪除組織，連同佢嘅單位、修訂，同埋單位同組織嘅記憶。",
   "reviewPending": "逐個單位比較工作樹同生效修訂。",
   "units": "工作樹有幾多個單位。",
   "lastUpdate": "組織或者佢嘅工作樹上次改動嘅時間。指住就睇到準確時間。",
   "tabs": {
    "chart": "單位嘅樹狀結構，有負責人、成員、同級線路、健康狀態同支出。",
    "budgets": "每個單位嘅每日同每月預算，連同佢子樹喺目前時段用咗幾多。",
    "revisions": "樹嘅快照，最新嘅排先，可以發佈、比較同還原。"
   },
   "viewWorking": "顯示工作樹，即係你編輯緊嘅版本。",
   "viewLive": "顯示生效中嘅修訂，即係指揮鏈跟住嘅版本。",
   "noLive": "仲未有嘢生效。請先發佈一個修訂。",
   "addUnit": "喺工作樹加一個單位。第一個單位就係根單位。",
   "columns": {
    "unit": "單位，縮排喺佢匯報嘅單位下面。",
    "day": "單位嘅每日預算（美元），留空代表冇。",
    "month": "單位嘅每月預算（美元），留空代表冇。",
    "spend": "呢個單位同佢下面所有單位喺目前時段用咗幾多，同每個預算比較。",
    "number": "修訂編號，由 1 開始向上數。",
    "state": "草稿、已發佈（生效中）或者已被取代（曾經生效，之後被取代）。",
    "note": "作者寫嘅修訂原因。",
    "author": "整呢個修訂嘅人或者代理程式。",
    "created": "修訂建立嘅時間。指住就睇到準確時間。",
    "published": "修訂生效嘅時間（如果有生效過）。"
   },
   "current": "呢個修訂而家生效緊。",
   "compare": "逐個單位比較呢個修訂同生效中嗰個。",
   "publishRevision": "令呢個草稿修訂生效。",
   "rollback": "令呢個較早嘅修訂重新生效。呢次還原會記錄做一個新修訂。",
   "saveDraft": "將工作樹影低做草稿修訂，但唔令佢生效。",
   "publishNow": "將工作樹影低，即刻生效。",
   "note": "你做呢個改動嘅原因。可選，最多 2000 個字元；會喺修訂清單顯示。",
   "removeUnit": "喺工作樹移除呢個單位。"
  }
 }
});

// Organizations (AA7.14): the explainer of the Organizations page and the organization page.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(explainers, {
 "organizations": {
  "title": "組織",
  "p1": "組織係由單位組成嘅樹狀結構。每個單位有一個負責人代理程式、有職銜同守護者嘅成員，同埋通往可以直接發訊息嘅單位嘅同級線路。每個負責人嘅上司係上層單位嘅負責人，而根單位之上就由一個真人擔任董事會。",
  "p2": "你編輯嘅係工作樹。你發佈修訂之前，乜都唔會生效；發佈之後，指揮鏈、訊息線路、報告對象、記憶範圍同預算都會跟住佢。每個修訂都會保留，所以你可以將任何一個同生效中嘅樹比較，或者還原返佢。",
  "p3": "預算限制一個單位同佢下面所有單位喺一個 UTC 日或者月可以用幾多錢。預算用晒嘅時候，嗰個子樹入面代理程式嘅新執行會被拒絕，單位嘅上司亦會收到通知。"
 }
});

// Organizations on the studio canvas (AA7.10): tooltips of the view switch, the organization canvas, and its panels.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "studio": {
  "canvas": {
   "view": {
    "apps": "顯示草稿嘅應用程式：代理程式同佢哋之間嘅呼叫。",
    "organizations": "顯示草稿嘅組織：單位會擺喺佢上層單位入面，仲會顯示負責人、成員同同級線路。"
   },
   "org": {
    "unit": "組織入面嘅一個單位。揀佢就可以改佢嘅成員同同級線路；向佢匯報嘅單位都喺佢入面。",
    "unitReadOnly": "組織入面嘅一個單位。呢份草稿已經關咗編輯。",
    "picker": "畫布顯示草稿入面邊個組織。",
    "addUnit": "新單位嘅名，喺組織入面唔可以重複。撳 Enter 就會加入。",
    "parent": "新單位要向邊個單位匯報。冇上層單位嘅話佢就會變成根單位，一個組織只可以有一個根單位。",
    "leadAgent": "帶領新單位嘅代理程式。可以唔填；每個組織入面，一個代理程式最多只可以帶領一個單位。",
    "leadTitle": "負責人嘅職銜，例如帳務主管。可以唔填。",
    "organization": "要加單位嘅組織。留空就加去而家顯示緊嗰個，輸入新名就會開一個新組織。",
    "add": "即刻將單位加入草稿嘅組織。套用草稿之前乜都唔會生效。",
    "connectTo": "同級線路另一端嘅單位。",
    "connectConfirm": "即刻喺兩個單位之間加同級線路。",
    "peers": "可以直接互相發訊息、唔使經共同上司嘅單位。",
    "peerLine": "兩個單位之間嘅同級線路。Enter 揀佢；Delete 移除佢。",
    "orgTitle": "畫布上面顯示緊嘅組織。",
    "units": "呢份草稿入面個組織有幾多個單位。",
    "root": "組織最高層嘅單位，由其他人最終都向佢匯報嘅代理程式帶領。",
    "unitTitle": "揀中嘅單位。",
    "reportsTo": "呢個單位向邊個單位匯報；嗰個單位嘅負責人就係呢個單位負責人嘅上司。",
    "lead": "帶領呢個單位嘅代理程式。",
    "members": "喺呢個單位做嘢、向佢負責人匯報嘅代理程式。",
    "removeMember": "即刻將呢個代理程式由單位移除。",
    "memberAgent": "要加做成員嘅代理程式。佢唔可以喺呢個組織擔任其他職位。",
    "memberTitle": "成員嘅職銜，會喺組織圖上面顯示。可以唔填。",
    "addMember": "即刻將代理程式加入單位 {{unit}}。",
    "disconnect": "即刻移除呢條同級線路。",
    "addChild": "用呢個單位做上層單位，填好「加單位」表格。",
    "startPeer": "由呢個單位開始一條同級線路，再揀另一個單位。",
    "removeUnit": "確認之後將單位由草稿嘅組織移除。下面仲有單位嘅單位移除唔到。",
    "peerTitle": "揀中嘅同級線路。"
   }
  }
 }
});

// Change rules and proposals (AA8.12): tooltips of the Change rules page, the Proposals tab, and the new enums.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "changeRules": "變更規則：主管唔使先問真人就可以喺佢下層單位改嘅嘢。"
  }
 },
 "enums": {
  "resourceType": {
   "ChangeRule": "預先批准主管例行變更嘅變更規則。Read 可以睇；Create、Update 同 Delete 可以改。代理程式永遠唔可以寫。"
  },
  "notificationEvent": {
   "OrgProposalApplied": "主管嘅提案已經套用咗喺組織上面，由變更規則或者真人套用。"
  },
  "managementAccess": {
   "None": "呢個部署嘅執行唔可以草擬或者提出配置變更。啱大部分代理程式。",
   "Drafts": "執行可以為啟動佢嘅人草擬工作室變更。每份草稿始終由真人套用。",
   "OrgSubtree": "對呢個代理程式負責嘅單位下面所有單位嘅主管權限：執行可以喺嗰度提出變更。變更規則可以即刻套用例行嘅變更，其他嘅就等真人。永遠唔包括佢自己、佢上面嘅任何嘢、密鑰、預算或者規則。"
  },
  "changeClass": {
   "PromptRetune": "修改下層單位入面代理程式嘅提示同指示。",
   "WakeTuning": "更改守護者幾耐叫醒一次：佢嘅間隔、退避同抖動。",
   "MandateTextEdit": "修改下層單位入面守護者嘅目標文字。",
   "AddWorker": "將一個代理程式加入單位做成員。",
   "RemoveWorker": "將一個成員代理程式移出單位。",
   "ModelChange": "切換下層單位入面某個部署所用嘅模型。",
   "DeploymentWeight": "更改一個部署喺同一個代理程式嘅部署之間分到幾多流量。"
  }
 },
 "filters": {
  "organization": "只顯示呢個組織嘅變更規則。",
  "activeOnly": "只顯示已開啟而且未過期嘅規則。"
 },
 "changeRules": {
  "actions": {
   "openOrganization": "打開規則所屬嘅組織，「提案」分頁會顯示規則套用咗啲乜。",
   "copyId": "複製變更規則 ID（cru_...），用喺 REST API、SDK 或者 MCP 工具。"
  },
  "status": {
   "Active": "規則已開啟而且未過期，所以佢涵蓋嘅提案會即刻套用。",
   "Inactive": "有人關閉咗呢條規則。重新開啟之前，佢唔會套用喺任何嘢上面。",
   "Expired": "已經過咗到期時間，所以規則唔會套用喺任何嘢上面。編輯佢就可以設定新嘅到期時間。"
  }
 },
 "orgProposals": {
  "deniedDecide": "你唔可以決定提案，要有 Approval 嘅 Update 權限。",
  "rulesLink": "打開呢個組織嘅變更規則：主管唔使問就可以改嘅嘢。",
  "decide": "打開提案睇佢嘅變更，然後批准或者拒絕。",
  "views": {
   "all": "呢個組織嘅所有提案，最近更改嘅排最前。",
   "needsApproval": "等緊真人批准或者拒絕嘅提案。",
   "applied": "已經生效嘅提案，按規則套用或者由真人批准。"
  },
  "columns": {
   "title": "主管為提案改嘅名。",
   "unit": "主管負責嘅單位。佢嘅提案只會影響佢下面嘅單位。",
   "agent": "負責呢個單位而且提出提案嘅代理程式。",
   "decision": "按規則套用、已批准、等緊批核、已拒絕，或者仲草擬緊。",
   "updated": "提案最後更改嘅時間。將滑鼠移到上面就睇到準確時間。"
  },
  "decision": {
   "rule": "每個變更都有變更規則涵蓋，所以唔使真人就即刻套用咗。",
   "approved": "有人批准咗，並且套用做組織嘅一個新修訂。",
   "needsApproval": "最少有一個變更冇規則涵蓋，所以等緊真人處理。",
   "denied": "有人拒絕咗，已經退返俾主管再改。",
   "lapsed": "喺有人決定之前，批核已經過期或者取消咗。",
   "drafting": "主管仲處理緊，未要求套用。"
  },
  "review": {
   "open": "打開提案，睇佢嘅變更、涵蓋啲變更嘅規則，同埋點樣決定。",
   "run": "提出呢個提案嘅主管執行。",
   "openRun": "打開提出呢個提案嘅執行。",
   "approve": "即刻套用提案。佢會記錄做組織嘅一個新修訂，你可以還原。",
   "deny": "唔套用，將提案退返俾主管。你嘅原因會一齊送過去。",
   "coveredBy": "呢條變更規則喺佢嘅限制之內容許呢個變更。",
   "reason": "你批准或者拒絕嘅原因。可選；主管同稽核記錄都會睇到。",
   "columns": {
    "item": "變更影響嘅資源，同埋會改嘅欄位。",
    "change": "呢個變更係建立、更新定係刪除資源。",
    "rule": "涵蓋呢個變更嘅變更規則，或者點解要真人處理。"
   }
  }
 },
 "resources": {
  "deployments": {
   "managementAccess": "呢個部署嘅執行可以管理乜嘢。大部分代理程式揀「冇」；代理程式架構師揀「工作室草稿」；負責組織單位、應該為下面嘅單位提出變更嘅代理程式揀「管轄下層單位嘅主管」。"
  },
  "changeRules": {
   "add": "新增一條規則，等主管唔使等真人就可以套用某類例行變更。",
   "name": "規則嘅簡短名稱。按規則套用嘅提案會寫出呢個名。",
   "status": "生效中、已關閉或者已過期。只有生效中嘅規則先會套用提案。",
   "organization": "規則適用於邊個組織嘅主管。",
   "unit": "規則涵蓋邊個單位嘅下層：對佢同佢下面每個單位嘅變更。",
   "classes": "規則容許嘅變更類別。",
   "limits": "容許變更嘅界限：每個提案最多幾多個，同埋可以設定嘅數值。",
   "expiresUtc": "規則幾時停止適用，或者永不過期。",
   "createdByName": "寫呢條規則嘅人。",
   "description": "用淺白嘅說話講點解有呢條規則。將滑鼠移到上面就睇到全文。",
   "createdUtc": "規則建立嘅時間。將滑鼠移到上面就睇到準確時間。",
   "id": "變更規則 ID（cru_...），用喺 REST API、SDK 同 MCP 工具。",
   "organizationId": "規則適用嘅組織，之後唔可以改。",
   "unitId": "規則涵蓋生效中嘅組織圖入面，對呢個單位同佢下面每個單位嘅變更。",
   "active": "關閉規則就可以停止佢套用，而唔使刪除佢。",
   "limitClass": "呢個限制約束嘅變更類別，一定要係規則容許嘅其中一個類別。",
   "limitName": "限制約束乜嘢：任何類別都可以限制每個提案嘅變更數，「調校叫醒」可以限制叫醒數值，「部署權重」可以限制流量權重。",
   "minimum": "容許嘅最細數值，留空就冇下限。零或以上。",
   "maximum": "容許嘅最大數值，留空就冇上限。零或以上。"
  }
 },
 "views": {
  "organizationDetail": {
   "tabs": {
    "proposals": "呢個組織嘅主管提出嘅變更，同埋每個係點樣決定。"
   },
   "appliedProposal": "呢個修訂記錄咗一個已套用嘅主管提案。還原佢就可以撤銷個提案。"
  }
 }
});

// Change rules and proposals (AA8.12): the explainer of the Change rules page.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(explainers, {
 "changeRules": {
  "title": "變更規則",
  "p1": "主管係負責某個組織單位、而且佢嘅部署有主管管理權限嘅代理程式。佢可以對下面嘅單位提出變更，但永遠唔可以涉及自己、上面嘅嘢、機密或者呢啲規則，亦永遠唔可以加預算。",
  "p2": "變更規則會預先批准例行變更。規則會寫明佢涵蓋邊個單位嘅下層、容許邊啲變更類別，仲有可選嘅限制，例如每個提案最多兩個變更，或者叫醒間隔最少一分鐘。如果提案入面每個變更都有規則涵蓋，就會即刻套用；其他嘅會喺組織嘅「提案」分頁等真人處理。",
  "p3": "每個已套用嘅提案都會記錄做組織嘅一個修訂，所以你可以還原。只有真人先可以寫規則。"
 }
});

// Evaluations (AA9.9, AA9.15): tooltips of the evaluation pages, forms, and the new enums.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "tabs": {
   "evaluations": "評估集：同代理程式評分嘅版本化案例，要有人批准咗先可以為推進把關。",
   "evalRuns": "評估執行：評估集針對部署或者代理程式修訂嘅每次執行，逐個案例跟進。",
   "shadowTrials": "影子試驗：候選部署答真實輸入嘅副本但唔會做任何嘢，然後比較兩邊嘅輸出。",
   "canaryReleases": "金絲雀發佈：候選部署一步一步接手更多流量，表現有問題就會自動回復。"
  }
 },
 "enums": {
  "resourceType": {
   "EvalSet": "評估集同佢嘅案例。讀取用嚟睇；建立同更新用嚟寫；淨係人先可以批准。",
   "EvalRun": "評估集針對部署或者修訂嘅評估執行。執行用嚟啟動同取消。",
   "ShadowTrial": "將部署嘅輸入複製俾候選部署嘅影子試驗。建立用嚟開始；更新用嚟停止。",
   "CanaryRelease": "分階段轉移代理程式流量嘅金絲雀發佈。建立用嚟開始；更新用嚟中止。"
  },
  "notificationEvent": {
   "CanaryRolledBack": "候選部署嘅錯誤率或者評估分數超出咗界限，所以金絲雀發佈已經回復。"
  },
  "runKind": {
   "Eval": "評估執行入面嘅一個案例：將案例輸入傳俾被評分嘅部署或者修訂。",
   "Shadow": "喺影子試驗嘅候選部署上面重播嘅真實輸入副本。佢唔可以對任何嘢做任何動作。"
  },
  "evalSetState": {
   "Draft": "仲寫緊。案例可以改，評估集暫時未可以為推進把關。",
   "Approved": "有人批准咗呢個版本。佢會保持原樣，可以為推進同金絲雀發佈把關。"
  },
  "evalSetOrigin": {
   "Human": "有人喺儀表板或者經 API 寫嘅評估集。",
   "Evaluator": "代理程式寫嘅評估集。淨係喺佢來自被評分代理程式嘅子樹以外時，先可以把關。",
   "Playground": "呢個評估集由工作室試驗場儲存嘅對話發展出嚟。"
  },
  "evalScorer": {
   "ExactMatch": "唔計頭尾空白，輸出一定要同文字一模一樣。",
   "Contains": "輸出入面一定要有嗰段文字。",
   "JsonSchemaValid": "輸出一定要係符合 JSON Schema 嘅 JSON。",
   "Judge": "評估集嘅評審代理程式會睇輸入、參考答案同輸出，再評分。"
  },
  "evalRunStatus": {
   "Pending": "等緊開始第一個案例。",
   "Running": "案例而家行緊；每個案例完成，頁面都會跟住更新。",
   "Completed": "每個案例都完成咗，執行已經有分數。",
   "Failed": "執行提早停咗，例如預算用晒。原因記錄喺執行上面。",
   "Cancelled": "有人喺所有案例完成之前取消咗執行。"
  },
  "evalRunTarget": {
   "AgentRevision": "代理程式修訂喺臨時部署上面行，所以唔會掂到即時流量。",
   "Deployment": "部署會用而家嘅配置行啲案例。"
  },
  "evalRunInputMode": {
   "Cases": "評估集自己嘅案例同佢哋嘅檢查項目。",
   "RecentInputs": "部署最近成功嘅輸入，由評審代理程式評分。"
  },
  "shadowTrialStatus": {
   "Running": "來源嘅執行而家複製緊俾候選部署。",
   "Completed": "試驗已經到咗結束時間。",
   "Stopped": "有人停咗個試驗。",
   "Failed": "試驗繼續唔到。原因記錄喺試驗上面。"
  },
  "canaryStatus": {
   "Running": "候選部署喺其中一個階段，接緊部分流量。",
   "Promoted": "所有階段都通過咗，候選部署接晒所有流量。",
   "RolledBack": "候選部署超出咗界限，權重已經返回原本嘅值。",
   "Aborted": "有人中止咗發佈，權重已經返回原本嘅值。"
  }
 },
 "filters": {
  "state": "淨係顯示呢個狀態嘅紀錄，例如草稿或者已批准。",
  "latestOnly": "淨係顯示每個評估集嘅最新版本，或者顯示所有版本。",
  "set": "淨係顯示呢個評估集版本嘅執行。"
 },
 "evals": {
  "reason": "你點解要停佢。可以留空；會同紀錄一齊保存，亦會寫入審計日誌。",
  "verdict": {
   "passed": "加權分數去到門檻。",
   "failed": "加權分數仲低過門檻。",
   "none": "執行仲行緊，或者冇門檻要過。"
  },
  "outcome": {
   "passed": "案例嘅加權分數通過咗。",
   "failed": "案例行咗，但檢查項目唔通過。",
   "errored": "案例執行失敗，所以案例得零分。"
  },
  "actions": {
   "runSet": "針對部署或者代理程式修訂行評估集。",
   "openSet": "打開呢次執行用嚟評分嘅評估集版本。",
   "cancelRun": "停止執行，同取消未完成嘅案例。",
   "stopTrial": "唔再將執行複製俾候選部署。到而家為止嘅計數會保留。",
   "abortCanary": "停止發佈，將兩個部署返回原本嘅權重。",
   "copyId": "複製 ID，俾 REST API、SDK 或者 MCP 工具用。"
  },
  "case": {
   "name": "案例嘅簡短名稱，會喺執行結果度顯示。",
   "inputText": "案例行嘅時候，代理程式收到嘅輸入。",
   "expectedText": "參考答案。冇自己文字嘅檢查項目會同佢比較。",
   "hidden": "唔俾被評分嘅代理程式睇到輸入同預期輸出。佢哋嘅執行淨係見到分數。",
   "checks": "點樣為輸出評分。每個檢查項目評 0 至 1 分，案例分數係佢哋嘅加權平均。",
   "scorer": "呢個檢查項目點樣為輸出評分。",
   "weight": "呢個檢查項目喺案例分數入面佔幾重，0 至 100。設做零就淨係報告結果，唔計分。",
   "argument": {
    "ExactMatch": "輸出一定要一模一樣嘅文字。留空就用案例嘅預期輸出。",
    "Contains": "輸出一定要包含嘅文字。留空就用案例嘅預期輸出。",
    "JsonSchemaValid": "輸出一定要符合嘅 JSON Schema。",
    "Judge": "用淺白嘅說話講評審要睇乜。可以留空；評審都會睇預期輸出。"
   },
   "addCheck": "加多一種為輸出評分嘅方法。",
   "removeCheck": "喺案例移除呢個檢查項目。",
   "save": "將案例儲存到呢個草稿版本。",
   "saveNextVersion": "儲存案例。已批准嘅版本會保持原樣，改動會去下一個版本。"
  },
  "run": {
   "setId": "要行嘅評估集版本。",
   "targetType": "為而家行緊嘅部署評分，或者為喺臨時部署上面行嘅代理程式修訂評分。",
   "deploymentId": "要為佢嘅答案評分嘅部署。",
   "agentId": "要為佢嘅修訂評分嘅代理程式。",
   "agentRevisionId": "指定嘅修訂 ID。留空就用代理程式嘅草稿修訂。",
   "inputMode": "行評估集嘅案例，或者重播部署最近嘅輸入俾評審評分。",
   "recentInputCount": "要重播幾多個部署最近成功嘅輸入。",
   "thresholdPercent": "執行要去到先算通過嘅分數。留空嘅話執行就冇判定。",
   "budgetUsd": "案例同評審執行加埋最多可以用幾多錢。留空代表冇預算。",
   "start": "開始評估執行，再打開佢嘅頁面。"
  },
  "save": {
   "open": "將呢一輪嘅輸入同答案儲存做評估集嘅案例。",
   "set": "案例要放入去嘅評估集。加到已批准版本嘅案例會去佢嘅下一個版本。",
   "newSetName": "新評估集嘅名稱。每個版本嘅名稱都一樣。",
   "submit": "儲存案例，用呢次試驗場執行做佢嘅來源。",
   "done": "關閉，留喺試驗場。",
   "openSet": "打開評估集同佢嘅案例。",
   "runSet": "打開評估集，針對試驗場行過嘅草稿修訂行佢。"
  },
  "setDetail": {
   "back": "返去評估集清單。",
   "viewJson": "睇 API 傳返嚟嘅呢個版本同佢嘅案例。",
   "edit": "改描述、評審代理程式同標籤。",
   "editApproved": "編輯評估集。已批准嘅版本會保持原樣，改動會整出下一個版本。",
   "delete": "刪除呢個草稿版本。已批准嘅版本會保留。",
   "approve": "批准呢個版本，等佢可以為推進同金絲雀發佈把關。淨係人先可以批准。",
   "approveEmpty": "請先加一個案例。空嘅評估集唔可以批准。",
   "runEmpty": "請先加一個案例。空嘅評估集冇嘢可以行。",
   "cases": "呢個版本嘅案例，按執行次序排列。",
   "addCase": "喺呢份草稿最尾加一個案例。",
   "addCaseApproved": "加一個案例。佢會去下一個新草稿版本，呢個版本會保持原樣。",
   "editCase": "改呢個案例嘅輸入、預期輸出或者檢查項目。",
   "editCaseApproved": "編輯呢個案例。改動會去下一個新草稿版本。",
   "removeCase": "喺草稿移除呢個案例。",
   "openSourceRun": "打開儲存呢個案例嗰次執行。",
   "versions": "呢個評估集嘅所有版本，最新嘅排先。",
   "openVersion": "打開評估集呢個版本。",
   "runs": "呢個版本最近嘅評估執行。",
   "allRuns": "打開篩選咗呢個版本嘅評估執行清單。",
   "openRun": "打開評估執行同佢嘅案例結果。",
   "fields": {
    "state": "寫緊嘅時候係草稿；有人批准咗就係已批准。",
    "origin": "邊個或者乜嘢寫咗呢個評估集：人、代理程式，或者工作室試驗場。",
    "judgeAgent": "負責評分評審檢查、冇預期輸出嘅案例同最近輸入嘅代理程式。",
    "tags": "用嚟搵評估集嘅標籤。",
    "authoredBy": "寫呢個版本嘅人或者代理程式。",
    "approvedBy": "批准呢個版本嘅人同批准時間。",
    "previousVersion": "呢個版本係由邊個版本整出嚟。",
    "lastUpdateUtc": "呢個版本最後改動嘅時間。將游標停喺上面可以睇幾耐之前。",
    "description": "用淺白嘅說話講呢個評估集檢查乜。"
   },
   "columns": {
    "order": "案例嘅執行次序。",
    "name": "案例嘅名稱。",
    "input": "代理程式收到嘅內容。將游標停喺上面可以睇全文。",
    "expected": "參考答案。將游標停喺上面可以睇全文。",
    "scorers": "為案例評分嘅檢查項目；冇嘅話就用預設方法。",
    "hidden": "隱藏案例淨係俾被評分嘅代理程式睇到分數。",
    "source": "案例嚟自試驗場嘅話，儲存佢嗰次執行。"
   },
   "versionColumns": {
    "version": "版本號碼。",
    "state": "草稿或者已批准。",
    "caseCount": "呢個版本有幾多個案例。",
    "approvedBy": "批准呢個版本嘅人。",
    "lastUpdateUtc": "呢個版本最後改動嘅時間。"
   },
   "runColumns": {
    "run": "評估執行 ID。打開就可以睇案例結果。",
    "status": "執行而家嘅狀態。",
    "verdict": "分數有冇去到門檻。",
    "score": "加權分數，0 至 100 百分比。",
    "target": "被評分嘅部署或者代理程式修訂。",
    "createdUtc": "執行開始嘅時間。"
   }
  },
  "runDetail": {
   "back": "返去評估執行清單。",
   "viewJson": "睇 API 傳返嚟嘅執行內容。",
   "live": "每個案例完成嘅時候，更新會經即時通道送到。",
   "polling": "即時通道未連接，所以頁面每隔幾秒會檢查一次更新。",
   "progress": "到而家完成咗嘅案例，對比執行入面所有案例。",
   "results": "每個案例一行，按次序排列。唔通過同出錯嘅行會突出顯示。",
   "failingOnly": "淨係顯示唔通過或者出錯嘅案例。",
   "open": "打開案例，睇佢嘅預期輸出、輸出同每個檢查項目。",
   "openAgent": "打開被評分嘅代理程式。",
   "openDraft": "打開修訂被評分嗰份工作室草稿。",
   "openCaseRun": "打開答呢個案例嘅執行。",
   "openSourceRun": "打開呢個案例或者最近輸入嘅來源執行。",
   "openJudgeRun": "打開為呢個檢查項目評分嘅評審代理程式執行。",
   "input": "代理程式收到嘅內容。",
   "diff": "淨係喺預期輸出出現嘅行會標減號；淨係喺代理程式輸出出現嘅行會標加號。",
   "output": "代理程式嘅答案。",
   "checks": "每個檢查項目同佢嘅評分方式、權重、分數同評分備註。",
   "kpi": {
    "score": "案例分數嘅加權平均，同通過門檻比較。",
    "passed": "檢查項目通過咗嘅案例，對比所有案例。",
    "errored": "執行失敗嘅案例。佢哋得零分。",
    "cost": "案例同評審執行用咗幾多，同預算比較。"
   },
   "fields": {
    "target": "被評分嘅部署，或者代理程式同修訂。",
    "targetType": "被評分嘅係部署定係代理程式修訂。",
    "inputMode": "評估集嘅案例，或者部署最近嘅輸入。",
    "startedBy": "啟動呢次執行嘅人、憑證或者代理程式。",
    "createdUtc": "執行啟動嘅時間。",
    "completedUtc": "最後一個案例完成嘅時間。",
    "studioDraftId": "主管代理程式為佢行呢次評估嘅工作室草稿。"
   },
   "columns": {
    "order": "案例嘅執行次序。",
    "case": "案例嘅名稱或者編號。",
    "outcome": "通過、唔通過或者出錯。",
    "score": "案例嘅加權分數，0 至 100 百分比。",
    "checks": "案例嘅檢查項目有幾多個通過咗。",
    "output": "代理程式答案嘅開頭，或者錯誤內容。將游標停喺上面可以睇多啲。",
    "open": "打開案例，睇差異同評分備註。"
   },
   "checkColumns": {
    "scorer": "呢個檢查項目點樣為輸出評分。",
    "weight": "呢個檢查項目喺案例分數入面佔幾重。",
    "score": "呢個檢查項目嘅分數，0 至 100 百分比。",
    "outcome": "呢個檢查項目有冇通過。",
    "note": "評分方式對輸出嘅備註，例如評審嘅理由。",
    "judgeRun": "由評審評分嘅話，評審代理程式為呢個檢查項目行嘅執行。"
   }
  },
  "shadowDetail": {
   "back": "返去影子試驗清單。",
   "viewJson": "睇 API 傳返嚟嘅試驗內容。",
   "kpi": {
    "compared": "候選部署輸出已經同來源輸出比較過嘅複製執行。",
    "agreed": "候選部署輸出同來源一致嘅比較次數。",
    "diverged": "候選部署輸出同來源唔同嘅比較次數。",
    "failures": "喺候選部署上面失敗嘅複製執行。",
    "agreement": "一致嘅比較次數佔所有比較嘅比例。"
   },
   "fields": {
    "source": "佢啲成功執行會被複製嘅部署。佢本身唔受影響。",
    "candidate": "用影子執行重播副本嘅部署。",
    "samplePercent": "要複製嘅來源執行比例。",
    "comparison": "兩個輸出點樣比較。",
    "endsUtc": "試驗自動結束嘅時間。",
    "createdBy": "邊個開始咗呢個試驗。",
    "createdUtc": "試驗開始嘅時間。",
    "completedUtc": "試驗結束嘅時間。"
   }
  },
  "canaryDetail": {
   "back": "返去金絲雀發佈清單。",
   "viewJson": "睇 API 傳返嚟嘅發佈內容。",
   "openAgent": "打開呢個發佈轉移緊佢流量嘅代理程式。",
   "steps": "發佈嘅各個階段按次序排列，同標示候選部署而家喺邊個階段。",
   "columns": {
    "step": "階段編號。",
    "weightPercent": "呢個階段入面候選部署接手嘅代理程式流量比例。",
    "minimumRuns": "階段可以前進之前，一定要完成嘅候選部署執行數。",
    "minimumMinutes": "階段可以前進之前，一定要維持嘅分鐘數。",
    "state": "已完成、目前階段、停咗嘅階段，或者仲未到。"
   },
   "stepStates": {
    "done": "呢個階段通過咗，發佈已經繼續前進。",
    "current": "候選部署而家喺呢個階段。",
    "stopped": "發佈喺呢個階段結束。",
    "pending": "發佈仲未去到呢個階段。"
   },
   "fields": {
    "agent": "流量喺兩個部署之間轉移嘅代理程式。",
    "candidate": "要發佈嘅部署，同佢喺發佈之前嘅權重。",
    "baseline": "負責其餘流量嘅部署，同佢喺發佈之前嘅權重。",
    "maxErrorRatePercent": "一個階段入面候選部署嘅失敗執行超過呢個比例，發佈就會回復。",
    "gate": "設定咗嘅話，淨係喺最新評估分數保持喺最低分數或以上時，階段先會前進。",
    "stepStartedUtc": "目前階段開始嘅時間。",
    "createdBy": "邊個開始咗呢個發佈。",
    "completedUtc": "發佈結束嘅時間。"
   }
  },
  "filters": {
   "state": "淨係顯示草稿版本，或者淨係顯示已批准版本。",
   "origin": "淨係顯示由人寫、由代理程式寫，或者由試驗場儲存嘅評估集。"
  }
 },
 "resources": {
  "evalSets": {
   "add": "建立新評估集嘅版本 1。喺評估集嘅頁面加佢嘅案例。",
   "name": "評估集嘅名稱。每個版本嘅名稱都一樣。",
   "version": "版本號碼。編輯已批准嘅版本會整出下一個版本。",
   "state": "草稿或者已批准。淨係已批准嘅版本先可以為推進把關。",
   "origin": "由人寫、由代理程式寫，或者由試驗場儲存。",
   "caseCount": "呢個版本有幾多個案例。",
   "judgeAgent": "負責評分評審檢查同冇預期輸出嘅案例嘅代理程式。",
   "tags": "用嚟搵評估集嘅標籤。",
   "authoredByName": "寫呢個版本嘅人或者代理程式。",
   "approvedByName": "批准呢個版本嘅人。將游標停喺上面可以睇時間。",
   "description": "呢個評估集檢查乜。將游標停喺上面可以睇全文。",
   "lastUpdateUtc": "呢個版本最後改動嘅時間。將游標停喺上面可以睇確實時間。",
   "id": "評估集版本 ID（evs_...），俾 REST API、SDK 同 MCP 工具用。"
  },
  "evalRuns": {
   "setName": "行咗嘅評估集同版本。",
   "status": "執行而家嘅狀態：等候中、執行緊、已完成、失敗或者已取消。",
   "verdict": "分數有冇去到門檻。",
   "score": "案例分數嘅加權平均。",
   "threshold": "執行要去到先算通過嘅分數。",
   "progress": "完成咗同通過咗嘅案例，對比所有案例。",
   "target": "被評分嘅部署或者代理程式修訂。",
   "inputMode": "評估集嘅案例，或者部署最近嘅輸入。",
   "costUsd": "案例同評審執行用咗幾多。",
   "startedByName": "啟動呢次執行嘅人、憑證或者代理程式。",
   "createdUtc": "執行開始嘅時間。將游標停喺上面可以睇確實時間。",
   "id": "評估執行 ID（evr_...），俾 REST API、SDK 同 MCP 工具用。"
  },
  "shadowTrials": {
   "add": "開始將部署嘅一部分執行複製俾同一個代理程式嘅候選部署。",
   "name": "試驗嘅簡短名稱。",
   "status": "執行緊、已完成、已停止或者失敗。",
   "source": "佢啲執行會被複製嘅部署。",
   "candidate": "重播副本嘅部署。",
   "samplePercent": "要複製嘅來源執行比例。",
   "comparedCount": "輸出比較過嘅副本數目。",
   "agreedCount": "輸出一致嘅比較次數。",
   "divergedCount": "輸出唔同嘅比較次數。",
   "candidateFailureCount": "喺候選部署上面失敗嘅副本數目。",
   "agreement": "一致嘅比較次數佔所有比較嘅比例。",
   "endsUtc": "試驗自動結束嘅時間，或者「直到停止」。",
   "createdUtc": "試驗開始嘅時間。將游標停喺上面可以睇確實時間。",
   "id": "影子試驗 ID（shd_...），俾 REST API、SDK 同 MCP 工具用。",
   "sourceDeploymentId": "佢啲成功執行會被複製嘅部署。佢自己嘅執行唔受影響。",
   "candidateDeploymentId": "同一個代理程式嘅另一個部署，會答副本但唔會做任何嘢。",
   "comparisonEvalSetId": "用佢嘅檢查項目比較輸出嘅評估集。留空就比較正規化文字。",
   "useJudge": "叫評審代理程式判斷候選部署嘅答案同來源係咪一致。"
  },
  "canaryReleases": {
   "add": "開始分階段將代理程式嘅流量轉去候選部署。",
   "agent": "流量喺兩個部署之間轉移嘅代理程式。",
   "status": "執行緊、已推進、已回復或者已中止。",
   "candidate": "要發佈嘅部署。",
   "baseline": "負責其餘流量嘅部署。",
   "step": "發佈而家喺邊個階段，同候選部署嘅流量比例。",
   "maxErrorRatePercent": "會令發佈回復嘅候選部署錯誤率。",
   "gate": "階段前進需要嘅評估集同最低分數（如有）。",
   "rollbackReason": "發佈點解回復或者被中止。將游標停喺上面可以睇全文。",
   "createdUtc": "發佈開始嘅時間。將游標停喺上面可以睇確實時間。",
   "id": "金絲雀發佈 ID（cnr_...），俾 REST API、SDK 同 MCP 工具用。",
   "agentId": "佢兩個部署分擔流量嘅代理程式。",
   "baselineDeploymentId": "負責候選部署冇接手嘅流量嘅部署。",
   "candidateDeploymentId": "每個階段接手更多流量嘅部署。",
   "steps": "候選部署順序經過嘅流量比例，每個階段都有最少執行數同分鐘數。",
   "weightPercent": "呢個階段入面候選部署嘅流量比例，1 至 100。",
   "minimumRuns": "階段可以前進之前，一定要喺嗰個階段完成嘅候選部署執行數。",
   "minimumMinutes": "階段可以前進之前，一定要維持嘅分鐘數。",
   "evalSetId": "佢最新嘅執行一定要去到最低分數，階段先可以前進嘅評估集。",
   "minEvalScorePercent": "令階段可以前進嘅最低評估分數（百分比）。"
  }
 }
});

// Evaluations (AA9.15): the explainers of the evaluation pages.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(explainers, {
 "evalSets": {
  "title": "評估集",
  "p1": "評估集係一份案例清單：每個案例有輸入、你預期嘅答案，同埋為代理程式輸出評 0 至 1 分嘅檢查項目。案例可以設做隱藏，等被評分嘅代理程式淨係見到分數。",
  "p2": "評估集有版本。有人批准草稿版本之後，已批准嘅版本就唔會再改，所以可以為推進到環境同金絲雀發佈把關。編輯已批准嘅版本會整出下一個草稿版本。",
  "p3": "最快嘅入門方法係用工作室試驗場：將你滿意嘅一輪對話儲存做案例，然後針對草稿修訂行評估集。"
 },
 "evalRuns": {
  "title": "評估執行",
  "p1": "評估執行會將評估集版本嘅每個案例傳俾部署，或者傳俾喺臨時部署上面行嘅代理程式修訂，再用案例嘅檢查項目為每個答案評分。",
  "p2": "執行嘅分數係佢案例分數嘅加權平均，分數去到門檻就算通過。案例同評審執行用晒預算嘅話，預算會停咗嗰次執行。"
 },
 "shadowTrials": {
  "title": "影子試驗",
  "p1": "影子試驗會將部署嘅一部分成功執行複製俾同一個代理程式嘅候選部署。副本會以影子執行嚟行，唔可以用會產生副作用嘅工具、發訊息、寫記憶或者提交報告。",
  "p2": "每個候選部署嘅答案都會同來源嘅答案比較，方法可以係正規化文字、評估集或者評審代理程式。試驗會數吓兩邊一致幾多次，同埋候選部署失敗幾多次。"
 },
 "canaryReleases": {
  "title": "金絲雀發佈",
  "p1": "金絲雀發佈會分階段將代理程式嘅流量轉去候選部署。每個階段要行夠最少執行數同分鐘數先可以前進。",
  "p2": "只要候選部署嘅錯誤率保持喺界限之內，而發佈有評估關卡嘅話最新評估分數都喺界限之內，發佈就會繼續前進，喺最後一個階段之後推進。否則佢會回復返之前嘅權重，並發出「金絲雀發佈已經回復」通知。"
 }
});

// Tooltips for the Import / Export hub button and the connection links and picker (AA12).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "runtime": {
  "importExport": "打開清單頁面，套用 YAML 清單，或者將呢個租戶嘅設定匯出，放入原始碼控制。",
  "manage": "打開連線頁面，新增、檢查或者更改代理用緊嘅已儲存執行框架同 API 端點。",
  "manageThis": "喺新分頁打開連線頁面上面呢個連線，檢查或者更改佢嘅模型、端點同憑證。",
  "configureFirst": "仲未有已儲存嘅連線。呢條連結會喺新分頁打開連線頁面，等你可以建立一個。",
  "harness": "呢個連線執行嘅執行框架 CLI 或者 HTTP API。揀咗之後會填入預設值；自訂執行框架由空白設定檔開始。"
 }
});

// Tooltips for the activity trail (LP2): views, summary, filters, columns, the step drawer, step kinds, and link kinds.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "trail": {
  "tab": "追蹤呢個請求經過嘅每個代理程式：訊息、子執行、報告、上報、批核同工具效果，從發起請求一直到回覆。",
  "refresh": "立即重新載入軌跡。只要還有步驟在執行，佢都會依呢個按鈕旁選擇嘅間隔重新整理。",
  "exportJson": "將軌跡下載為 JSON：步驟、連結、狀態、時間、權杖同成本。其中唔包含代理程式撰寫嘅文字。",
  "openTrail": "開啟呢次執行嘅活動軌跡並選取呢個步驟，睇吓是乜嘢引致佢，以及佢又引發了乜嘢。",
  "openStep": "開啟呢個步驟嘅詳細資料：狀態、時間、成本以及背後嘅記錄。",
  "keysHint": "Tab 鍵到達選取嘅步驟。上下鍵依時間順序移動，左右鍵移到相鄰泳道，Home 同 End 跳到第一個同最後一個步驟，Enter 開啟詳細資料。",
  "truncationSetting": "開啟設定，管理員可在其中變更軌跡可涵蓋嘅步驟數、訊息跳轉數同小時數。",
  "views": {
   "sequence": "每個代理程式一條泳道，時間向下推進。最適合從請求讀到回覆。",
   "graph": "每個步驟排在其原因之後嘅一欄。最適合一眼睇清扇出同迴圈。",
   "list": "每個步驟是表格中嘅一列，可篩選同排序。佢包含與圖相同嘅資訊。"
  },
  "zoom": {
   "in": "放大序列。拖曳空白背景或捲動來移動。",
   "out": "縮小序列，一次睇到更多步驟。",
   "reset": "將縮放恢復為百分之百。"
  },
  "summary": {
   "agents": "參與呢條軌跡嘅不同代理程式數量。",
   "hops": "途中在代理程式之間傳遞嘅訊息數量。伺服器到達跳轉上限後停止追蹤。",
   "duration": "從第一個步驟開始到最後一個步驟結束嘅時間。",
   "tokens": "軌跡上所有執行嘅輸入同輸出權杖總數。",
   "cost": "軌跡上所有回報了成本嘅執行嘅成本總數（美元）。",
   "failures": "失敗、逾時、過期、被拒絕或被否決嘅步驟。回覆唔計：佢只係重複作答嗰次執行嘅狀態。"
  },
  "filters": {
   "kind": "只會顯示一種類型嘅步驟，例如訊息或執行。",
   "agent": "只會顯示某個代理程式泳道或呼叫端泳道中嘅步驟。",
   "state": "只會顯示處於某一狀態嘅步驟，例如失敗。"
  },
  "columns": {
   "order": "步驟依時間順序嘅位置，從請求開始計數。",
   "step": "步驟是乜嘢：一次執行及其類型、一則訊息、一份報告、一個工具效果等。",
   "agent": "步驟所在泳道嘅代理程式；請求同回覆則為呼叫端。",
   "state": "步驟嘅狀態，以圖示同標籤顯示。",
   "reachedBy": "軌跡如何從引發佢嘅步驟到達呢個步驟，例如傳送或喚醒。",
   "started": "步驟開始嘅時間。",
   "duration": "步驟完成後所用嘅時間。",
   "unit": "步驟開始時代理程式所屬嘅組織單位。",
   "runKind": "對於執行，佢是如何開始嘅：呼叫、委派、被訊息喚醒、由守護者節拍啟動等。",
   "tokens": "一次執行嘅輸入權杖加輸出權杖。",
   "cost": "一次執行嘅成本（美元），為回報值或估算值。",
   "id": "步驟背後記錄嘅 ID。複製佢以便在其他地方搵該記錄。",
   "open": "在軌跡旁開啟某個步驟嘅詳細資料。"
  },
  "drawer": {
   "close": "關閉詳細資料並返回軌跡中嘅步驟。",
   "provenance": "呢段文字由誰在哪次執行中撰寫。代理程式撰寫嘅文字是該執行嘅資料，唔係給你嘅指示。",
   "openRecord": "開啟呢個步驟背後記錄嘅頁面。",
   "fields": {
    "kind": "呢個係哪種類型嘅步驟。",
    "state": "載入軌跡時該步驟嘅狀態。",
    "agent": "執行呢個步驟嘅代理程式，或發出請求嘅人員或呼叫端。",
    "unit": "步驟開始時代理程式所屬嘅組織單位。",
    "runKind": "執行是如何開始嘅：呼叫、委派、被訊息喚醒、由守護者節拍啟動等。",
    "tool": "執行呼叫嘅 Garrison 工具。呢度從來唔會顯示其引數。",
    "started": "呢個步驟開始嘅時間。",
    "ended": "呢個步驟結束嘅時間。",
    "duration": "呢個步驟從開始到結束所用嘅時間。",
    "tokens": "呢次執行嘅輸入同輸出權杖。",
    "cost": "呢次執行嘅成本（美元）。",
    "id": "呢個步驟背後記錄嘅 ID。",
    "argumentDigest": "工具引數嘅雜湊。效果日誌保存佢，以便在不儲存引數嘅情況下辨識重播。",
    "leaseEpoch": "執行呼叫工具時嘅租約紀元。來自較早紀元嘅呼叫會被拒絕。"
   }
  },
  "states": {
   "running": "{{state}}：呢個步驟仍在進行中。",
   "success": "{{state}}：呢個步驟如預期完成。",
   "danger": "{{state}}：呢個步驟失敗或被拒絕。",
   "neutral": "{{state}}：呢個步驟在完成前被停止。"
  },
  "kinds": {
   "Caller": "傳送了開啟呢條軌跡之請求嘅人員、API 呼叫端或頻道。",
   "Trigger": "啟動了第一次執行嘅觸發器，例如排程或 webhook。",
   "KeeperTick": "守護者依排程喚醒並啟動了一次執行。",
   "Run": "代理程式嘅一次執行：其 harness 嘅一次運作。",
   "Message": "一個代理程式傳給另一個代理程式嘅訊息。佢可以把收件者喚醒為新嘅執行。",
   "Report": "代理程式為其主管或董事會提交嘅報告。",
   "Escalation": "代理程式因受阻而向人員或其他代理程式提出嘅問題。",
   "Approval": "執行在使用工具之前提出嘅權限請求。",
   "Effect": "改變了狀態嘅工具呼叫，記錄在效果日誌中。",
   "FanOutGroup": "一次執行同時啟動並等待嘅一組子執行。",
   "PipelineRun": "呢次執行作為其一個階段嘅管線執行。",
   "Reply": "第一次執行結束時傳回給呼叫端嘅回覆。",
   "Redacted": "你冇權讀取嘅步驟。只會顯示其類型同時間。"
  },
  "edges": {
   "Started": "呼叫端、觸發器或守護者啟動了呢次執行。",
   "Spawned": "某次執行或扇出啟動了呢個子執行。",
   "FannedOut": "該執行同時啟動了一組子執行。",
   "Retried": "呢次執行是對之前失敗執行嘅重試。",
   "Sent": "該執行傳送了呢則訊息。",
   "Woke": "呢則訊息把收件者喚醒為新嘅執行。",
   "Filed": "該執行提交了呢份報告。",
   "Raised": "該執行提出了呢次上報。",
   "Routed": "呢次上報被轉交給另一個代理程式嘅執行。",
   "Answered": "對上報嘅答覆傳回給了該執行。",
   "Requested": "該執行請求了呢項批核。",
   "Decided": "人員或規則決定了呢項批核。",
   "Performed": "該執行執行了呢個工具效果。",
   "Replied": "該執行嘅回答傳回給了呼叫端。"
  }
 }
});

// Tooltips for the organization designer (LP3.2 to LP3.10).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "orgDesigner": {
  "tabs": {
   "design": "喺畫布上設計呢個組織嘅工作樹：單位、負責人、成員、同級線路、守護者、預算，同適用嘅變更規則。",
   "people": "單位嘅負責人、成員同同級線路，同埋喺下面新增單位、開始同級線路或者移除單位嘅動作。",
   "keepers": "單位入面每個人連結嘅守護者同佢哋下次喚醒時間。可以喺度連結、解除、新增或者重新排期。",
   "budget": "單位嘅每日同每月預算、佢子樹使咗幾多，同每項預算最多可以係幾多。",
   "rules": "涵蓋呢個單位嘅變更規則。規則由人寫；呢個分頁列出規則同打開規則表單。"
  },
  "readOnly": "呢個檢視只係顯示組織。要改就用「設計」分頁。",
  "unitOverlay": "顯示健康狀態、支出同活動嘅單位。揀咗之後可以睇佢最近嘅執行。",
  "history": {
   "undo": "送出相反嘅改動，還原上一次改動（{{change}}）。",
   "redo": "再做一次改動：{{change}}。",
   "nothingToUndo": "仲未有可以還原嘅改動。",
   "nothingToRedo": "冇可以重做嘅改動。"
  },
  "palette": {
   "title": "呢個租戶嘅代理程式。拖一個去單位，或者先揀再揀單位。",
   "search": "按名稱篩選代理程式。",
   "agent": "拖去單位就加做成員，拖去單位嘅負責人嗰行就設做負責人。撳 Enter 揀咗之後可以用鍵盤放置。",
   "newAgent": "打開代理程式表單。新代理程式會以成員身分加入揀咗嘅單位。",
   "unit": "揀咗嘅代理程式要去嘅單位。",
   "as": "代理程式以成員身分加入，定係做單位負責人。",
   "leadOff": "呢個畫布唔可以換負責人，所以代理程式會以成員身分加入。",
   "place": "將揀咗嘅代理程式加去揀咗嘅單位。",
   "cancel": "唔放置，放返個代理程式。"
  },
  "structure": {
   "lead": "帶領呢個單位嘅代理程式。留空即係冇負責人。",
   "title": "負責人嘅職銜，例如帳務主管。",
   "setLead": "將呢個代理程式設做單位負責人。做咗負責人嘅成員會離開成員清單。",
   "parent": "呢個單位隸屬嘅單位。單位唔可以隸屬自己或者佢下層嘅單位。",
   "move": "將呢個單位連同佢下面所有單位搬去揀咗嘅單位下面。",
   "sameParent": "呢個單位已經隸屬嗰個單位。"
  },
  "keepers": {
   "open": "打開守護者頁面。",
   "schedule": "為守護者寫一個用唔同喚醒時間表嘅新修訂。",
   "detach": "喺呢個職位解除守護者。守護者本身會保留。",
   "pick": "呢個代理程式嘅另一個守護者，用嚟連結去呢個職位。",
   "attach": "將揀咗嘅守護者連結去呢個職位。",
   "create": "打開已經填好呢個代理程式嘅守護者表單。新守護者會連結去呢個職位。"
  },
  "budget": {
   "period": "一個預算週期。佢嘅時間範圍每日或者每月重新開始。",
   "amount": "單位子樹喺呢個週期最多可以使幾多（美元）。留空即係冇預算。",
   "save": "將預算儲存落工作樹。高過上層預算嘅金額會俾伺服器拒絕。",
   "clear": "移除呢個預算。",
   "cap": "呢個預算嘅上限：最近一個有同週期預算嘅上層單位嘅預算。"
  },
  "rules": {
   "add": "為呢個單位打開變更規則表單。規則涵蓋呢個單位同佢下面所有單位。",
   "edit": "喺變更規則表單打開呢條規則。"
  },
  "problems": {
   "title": "發佈檢查喺工作樹搵到嘅問題。每次改動之後都會更新。",
   "show": "喺畫布上揀呢個單位。"
  },
  "overlay": {
   "range": "執行次數、上報同成本計返幾耐。",
   "unit": "你喺組織圖揀咗嘅單位。",
   "runs": "呢個單位子樹最近執行嘅樣本，同「績效」頁面顯示嘅樣本一樣。",
   "openRun": "打開執行。",
   "openTrail": "打開執行嘅活動軌跡。"
  },
  "chartLayout": {
   "tree": "用卡片樹狀圖顯示組織圖。",
   "canvas": "喺畫布上顯示組織圖，每個單位都顯示健康狀態、支出同活動。"
  },
  "templates": {
   "open": "新增組織，可以係空組織，又可以根據一個範例組織。",
   "preview": "用試行方式執行範本，再列出佢會建立或者改動嘅嘢。",
   "previewFirst": "請先睇吓範本會建立乜。",
   "apply": "透過資訊清單套用功能套用範本，再打開新組織。",
   "contents": "範本資訊清單入面嘅資源，按類型同名稱列出。",
   "blank": "一個冇單位嘅空組織。",
   "gerbil": "gerbil 範例：一個睇住狀態頁面嘅守護者，放喺得一個單位嘅組織入面。",
   "siteReliability": "網站可靠性範例：一個負責人、三個守護者、一個記憶整理員、預算同同級線路。"
  }
 }
});

// LP4.1 to LP4.4: tooltips for the Learn page, its diagrams, and the sidebar entry.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "nav": {
  "learn": "開學習頁面：七幅講解 Garrison 點樣配合嘅圖，每幅都有導覽，仲有詞彙表。",
  "hubs": {
   "learn": "七幅講解 Garrison 點樣配合嘅圖，由執行環境到制動，每幅都有導覽，仲有詞彙表。"
  }
 },
 "learn": {
  "openPage": "喺儀表板開{{page}}頁面。",
  "openDoc": "喺新分頁開 GitHub 上面嘅 {{doc}}。",
  "showList": "用巢狀清單顯示同樣嘅方格同箭咀，用螢幕閱讀器或者窄螢幕都易讀。",
  "showDiagram": "返去畫出嚟嘅圖。",
  "startTour": "開始{{tour}}導覽，帶你行一次 Garrison 呢部分用到嘅頁面。",
  "toc": "跳去呢頁嘅{{title}}。",
  "seeDiagram": "開學習頁面，去到講明呢頁喺 Garrison 入面位置嘅圖。"
 }
});

// Tooltips for the organization designer's errors and warnings (LP3.7).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "orgDesigner": {
  "problems": {
   "errors": "會阻止發佈嘅問題。發佈修訂之前請先修正。",
   "warnings": "值得睇吓但唔會阻止發佈嘅問題。"
  }
 }
});

// Tooltips for the guided tours (LP4.5 to LP4.8) and the trail's entry surfaces and new edges (LP1.12, LP1.13).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "tours": {
  "skip": "關閉導覽。可以喺學習頁面或者側邊欄嘅導覽重新開始。",
  "back": "返去導覽嘅上一步。",
  "next": "去下一步。導覽會打開嗰一步所在嘅頁面。",
  "done": "完成導覽，同埋幫你記低做完咗。",
  "hub": "開始{{tour}}導覽，一步一步帶你行過主控台呢部分。",
  "start": "開始{{tour}}導覽。佢會打開講到嘅每一頁。",
  "replay": "你做完咗{{tour}}。由第一步再行一次。",
  "finished": "你做完咗呢個導覽。喺呢個租用戶入面佢會一直幫你記住。",
  "pickerLearn": "打開學習頁面：用圖講 Garrison 點樣配合，每部分都有一個導覽。",
  "sampleLoad": "而家套用範例資訊清單。上面嘅清單顯示佢會建立或者改動嘅所有嘢。",
  "sampleContinue": "唔載入範例照行導覽。冇嘢顯示嘅步驟會附註跳過。",
  "homeCardOpen": "打開學習頁面，入面有講 Garrison 點樣配合嘅圖，同埋每部分嘅導覽。",
  "homeCardDismiss": "收埋呢張卡。喺呢個租用戶入面佢會一直幫你收埋。",
  "wizardLearn": "關閉精靈，打開學習頁面。",
  "wizardTour": "關閉精靈，開始執行一個代理程式導覽。"
 },
 "trail": {
  "entrySurfaces": {
   "Rest": "由指令碼、SDK 或者其他服務發出嘅 REST API 呼叫。",
   "Mcp": "經 Garrison MCP 伺服器發出嘅工具呼叫。",
   "A2a": "另一個代理程式經 A2A 協定傳過嚟嘅任務。",
   "App": "代理式應用程式終端用戶頁面上面嘅一輪對話。",
   "Dashboard": "由人喺呢個主控台啟動，例如喺調用頁面。",
   "Trigger": "由 cron 排程或者簽咗名嘅 Webhook 啟動。",
   "Keeper": "守護者照排程醒咗，行咗一次巡檢。",
   "Message": "傳俾代理程式嘅訊息將佢叫醒做一次新嘅執行。",
   "Escalation": "對上報嘅答覆令呢次執行繼續或者醒返。",
   "Eval": "一次評估執行入面嘅一個案例。",
   "Shadow": "影子試驗喺候選部署上面行嘅線上執行副本。",
   "Internal": "由 Garrison 自己啟動，例如重試或者管線階段。"
  },
  "columns": {
   "entrySurface": "開始呢條軌跡嘅請求係點樣去到 Garrison。"
  },
  "drawer": {
   "fields": {
    "entrySurface": "請求去到 Garrison 嘅途徑：API、MCP、A2A、應用程式、主控台、觸發器、守護者、訊息等等。"
   }
  },
  "edges": {
   "Shadowed": "影子試驗喺候選部署上面行咗呢次線上執行嘅副本，用嚟比較兩者。",
   "Delivered": "呢個訊息去到一個已經行緊嘅執行，由佢喺收件匣讀，而唔係叫醒新嘅執行。"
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
})(tips, {
 "turnActivity": {
  "worker": "仲未有工作節點接呢個執行。有空位嘅節點一接就會開始。",
  "approval": "執行停喺一個要人批准嘅工具呼叫之前。去批准頁面批准或者拒絕。",
  "tool": "一個工具呼叫執行緊。佢張卡會顯示輸入，返嚟之後會顯示輸出。",
  "working": "上一步做完，模型諗緊下一步做乜。通常之後仲有輸出。",
  "quiet": "有一段時間冇新嘢，但執行未完。打開個執行睇下佢嘅事件同工作節點。",
  "elapsed": "距離上一次輸出或者工具事件嘅時間。"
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
})(tips, {
 "resources": {
  "apps": {
   "appearance": "App 頁面嘅外觀：文字、圖片、淺色同深色嘅顏色、版面同開場問題，仲有即時預覽。",
   "steps": {
    "appearance": "App 頁面嘅文字、圖片、調色盤同顏色、主題、版面同開場問題，附淺色同深色預覽。"
   },
   "subtitle": "喺頁首同歡迎畫面 App 名稱下面嘅一行短文字。留空就唔顯示。",
   "welcomeTitle": "第一條訊息之前見到嘅大標題。留空就用顯示名稱。",
   "composerPlaceholder": "空白訊息框入面嘅提示，例如可以問咩。留空就用標準提示。",
   "agentDisplayName": "代理回覆上面嘅作者名，例如一個角色名。留空就用顯示名稱。",
   "agentAvatarAssetId": "喺代理名稱旁邊以細圓形顯示嘅圖片資產。揀一個或者喺度上載。",
   "paletteId": "顏色最初用嘅預設，或者改過顏色之後就係自訂。只係記錄，頁面用下面嘅顏色。",
   "themeDefault": "頁面打開時用嘅主題。跟隨系統就會跟每部裝置嘅設定。",
   "allowThemeSwitch": "開咗就可以切換淺色同深色，頁面會記住。關咗就維持預設主題。",
   "cornerStyle": "按鈕、輸入框同訊息嘅圓角程度：方角、圓角（預設）或者膠囊形。",
   "density": "頁面喺元素周圍留幾多空間。緊湊可以顯示多啲；寬鬆係預設。",
   "showFilesPanel": "關咗就會收埋檔案按鈕同代理寫嘅檔案清單。回覆入面嘅檔案連結就變返普通連結。",
   "showLanguagePicker": "關咗就會收埋語言選單。頁面仍然跟瀏覽器語言或者 ?lang= 連結。",
   "showPoweredBy": "喺對話下面同登入頁面嘅一行細字，連去 Garrison 網站。關咗就收埋。",
   "starterPrompts": "新對話入面以按鈕顯示嘅建議問題，最多 4 個，每個最多 200 個字元。"
  }
 },
 "appAppearance": {
  "sections": {
   "text": "App 頁面上嘅文字：副標題、歡迎標題同內文、訊息框提示同代理名稱。",
   "images": "Logo、瀏覽器分頁圖示同代理頭像。揀現有圖片資產或者上載新嘅。",
   "colors": "由調色盤開始，再調整任何顏色。每個顏色都有淺色同深色值；深色留空就由淺色推算。",
   "layout": "打開時嘅主題、圓角程度、間距鬆緊同字體。",
   "show": "關閉頁面部分內容：主題按鈕、檔案清單、語言選單同平台署名。",
   "prompts": "新對話時以按鈕顯示嘅建議第一個問題，撳一下就傳送。",
   "preview": "跟住欄位改動更新嘅淺色同深色頁面草圖。撳儲存之前乜都唔會儲存。"
  },
  "contrastWarning": "呢個顏色上面有啲文字對比度得 {{ratio}}:1。WCAG AA 要求 4.5:1，請揀淺啲或者深啲嘅色。",
  "derived": "未設深色，所以頁面會由淺色推算：色相一樣，光暗調整過。",
  "sameAsLight": "未設深色亦冇調色盤，所以深色主題沿用淺色，同有調色盤之前一樣。",
  "builtIn": "兩個顏色都未設，所以深色主題用頁面本身嘅深色。",
  "darkColor": "深色主題嘅{{field}}，用 #RGB 或者 #RRGGBB。留空就由淺色推算。",
  "resetColors": "清除所有淺色同深色顏色同調色盤，頁面兩個主題都用內置顏色。",
  "palette": "用{{name}}調色盤填滿所有淺色同深色顏色，之後可以再調整任何顏色。",
  "lightColumn": "淺色主題嘅顏色。留空就維持頁面內置嘅淺色。",
  "darkColumn": "深色主題嘅顏色。留空就由淺色推算，喺旁邊顯示。",
  "upload": "由呢部電腦上載一張圖片做新資產，再用嚟做{{field}}。",
  "prompt": "用戶撳一下就傳送嘅問題，盡量簡短；Alt+上 同 Alt+下 可以移動。",
  "addPrompt": "喺清單最後加一個空白開場問題，再輸入內容。",
  "promptsFull": "一個 App 最多可以有 {{max}} 個開場問題。要加新嘅請先移除一個。"
 }
});

// Shared tables and states (LP5.5).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "table": {
  "showAll": "清除預設篩選，列出呢類嘅所有記錄。"
 },
 "resources": {
  "runs": {
   "emptyAction": "打開調用頁面，開始一次代理運行。"
  }
 }
});

// LP5.5 trail and runs fixes (UXP1-V010, V011, S001, S006, S024).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "trail": {
  "moreHint": "個圖大過可見範圍。捲動或者拖個背景就睇到其餘部分。",
  "replyFinished": "呼叫端喺根執行完成嗰陣收到回覆。呢行之後嘅步驟自己繼續行。",
  "drawer": {
   "fields": {
    "caller": "傳送請求同收到回覆嘅人、應用程式或者系統。",
    "outcome": "Garrison 對執行點樣結束嘅分類。",
    "exitCode": "Harness 程序嘅結束代碼。0 即係正常結束。"
   }
  }
 },
 "views": {
  "runDetail": {
   "failure": {
    "errorEvent": "呢次執行對話記錄入面最後一個 Error 事件，由 Harness 或者 Garrison 寫入。",
    "serverError": "執行結束嗰陣 Garrison 儲存嘅錯誤訊息。",
    "showError": "打開篩選咗 Error 事件嘅對話記錄分頁。",
    "showStderr": "打開 Stderr 分頁：Harness 寫入標準錯誤嘅最後幾行。",
    "openDeployment": "喺部署清單打開呢次執行嘅部署，檢查佢嘅 Harness、連線同設定。"
   },
   "templatesCount": "編譯呢次執行用咗嘅提示範本。展開就睇到每個名稱同版本；輸入分頁都有清單。",
   "telemetryToggle": "顯示或者隱藏執行嘅耗時階段、權杖數同費用。頁面會記住你嘅選擇。",
   "resultRaw": "喺格式化結果（JSON 已縮排）同 Harness 傳返嘅原始文字之間切換。"
  }
 },
 "resources": {
  "runs": {
   "callerName": "邊個啟動咗呢次執行：人、API 金鑰、應用程式，或者另一個代理嘅訊息。",
   "hops": {
    "message": "另一個代理嘅訊息喚醒咗呢次執行。打開佢所屬請求嘅軌跡。",
    "fanOut": "呢次執行係一次扇出嘅成員。打開佢所屬請求嘅軌跡。",
    "child": "另一次執行啟動咗呢次執行。打開佢所屬請求嘅軌跡。"
   },
   "callerMessage": "由訊息 {{id}} 喚醒。",
   "filters": {
    "agentId": "淨係顯示一個代理嘅執行。",
    "outcome": "淨係顯示以某種結果結束嘅執行，例如 Harness 失敗。"
   }
  }
 }
});

// LP5.5 (UXP1-V002, S013, S015, S025): tooltips of the organization canvas tree, the read-only chart, and board
// attention.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "orgDesigner": {
  "collapse": {
   "expand_one": "喺畫布顯示 {{name}} 下面嘅 {{count}} 個單位。",
   "expand_other": "喺畫布顯示 {{name}} 下面嘅 {{count}} 個單位。",
   "collapse_one": "收埋 {{name}} 下面嘅 {{count}} 個單位。喺焦點所在嘅單位撳減號 (-) 都一樣。",
   "collapse_other": "收埋 {{name}} 下面嘅 {{count}} 個單位。喺焦點所在嘅單位撳減號 (-) 都一樣。",
   "expandAll": "顯示組織嘅所有單位。大嘅組織會闊過畫布，可以拖動嚟移，或者用小地圖。",
   "collapseAll": "顯示根單位同直接向佢匯報嘅單位，收埋再下面嘅層。展開一個單位就睇到邊個向佢匯報。",
   "hidden": "收埋咗嘅單位下面嘅單位唔會畫出嚟。展開嗰個單位，或者用「全部展開」。"
  },
  "outlineUnits": "每個單位一句：佢向邊個匯報、由邊個帶領。螢幕閱讀器會讀到同樣嘅文字。",
  "editAll": "打開完整嘅單位表單：名稱、描述、負責人同職銜、連職銜同守護者嘅成員、應用程式、同級連線同預算。"
 },
 "board": {
  "chart": {
   "needsPerson": "呢個單位有未處理嘅升級或者預算上限等緊人處理。健康狀況淨係由單位嘅報告決定，所以等緊嘅時候都可能顯示「未知」或者「健康」。"
  },
  "attention": {
   "repeated_one": "同一個代理問咗呢條問題 {{count}} 次。",
   "repeated_other": "同一個代理問咗呢條問題 {{count}} 次。連結會打開最新嗰條，「升級」頁會逐條列出。"
  }
 },
 "organizations": {
  "chart": {
   "showMore": "列出組織圖呢一層更多單位。",
   "expandAll": "打開組織圖所有單位。",
   "collapseAll": "顯示根單位同直接向佢匯報嘅單位，收埋再下面嘅層。打開一個單位就睇到邊個向佢匯報。"
  }
 },
 "views": {
  "organizationDetail": {
   "editOnDesign": "打開「設計」分頁，喺嗰度新增同移除單位、安排人手、掛上守護者、設定預算同睇檢查結果。"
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
})(tips, {
 "studio": {
  "canvas": {
   "view": {
    "organizations": "顯示草稿嘅組織：單位按匯報關係排成樹，連負責人、成員同同級連線。"
   }
  }
 }
});

// UX pass 1 page fixes (LP5.5): tooltips for the chart note, server info flags, settings sections, and the delete word
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "chart": {
  "sparse": "趨勢最少要兩個點。呢段時間有多啲數據入嚟，圖表就會慢慢填滿。"
 },
 "views": {
  "serverInfo": {
   "noFeatures": "功能旗標係伺服器根據設定開啟嘅開關，例如 MCP、A2A 同請求紀錄。",
   "flagOn": "呢部伺服器已經開咗 {{name}} 功能。",
   "flagOff": "呢部伺服器冇開 {{name}} 功能。"
  },
  "settings": {
   "groupLive": "呢個部分大部分設定一儲存就即刻生效。標咗「需要重新啟動」嘅設定，要等伺服器重新啟動先生效。",
   "groupRestart": "呢個部分大部分設定要等伺服器重新啟動先生效。標咗「即時生效」嘅設定一儲存就生效。"
  },
  "agentDetail": {
   "confirmWord": "確認刪除呢個代理要輸入嘅字。",
   "delete": "刪除呢個代理同佢嘅部署同修訂紀錄。要輸入 刪除 確認；如果有觸發器、管線、應用程式或者通知端點用緊佢，就刪唔到。"
  }
 }
});

// LP5.5 (UX pass 1 fixes): explainer fold and unfold, stage reviews on Approvals, and the Connections target column.
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "explainer": {
  "fold": "將 {{topic}} 嘅說明摺埋得返標題，等下面嘅清單由高啲開始。撳標題就會再打開。",
  "unfold": "打開 {{topic}} 嘅說明：呢頁管理咩，同埋佢同 Garrison 其他部分有咩關係。"
 },
 "views": {
  "approvals": {
   "reviewsWaiting": "打開「階段審查」分頁，喺度批准或者拒絕等緊人處理嘅管線階段。側邊欄嘅標記都會計埋佢哋。"
  }
 },
 "runtime": {
  "target": "連線將工作送去邊度：供應商 API 嘅基礎 URL、Mux 連線嘅端點名稱，或者 CLI Harness 嘅執行檔。"
 }
});

// LP5.5 (UX pass 1, closing): run search and filter tooltips (UXP1-S001) and the error banner's close button (UXP1-V020).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "resources": {
  "runs": {
   "search": "搵代理名稱或者呼叫端名稱包含呢段文字嘅執行，唔分大細楷。呼叫端係開始個執行嘅人、金鑰或者執行。",
   "filters": {
    "kind": "只顯示呢種類型嘅執行：呼叫、子執行、守護者週期、訊息喚醒、評估案例等等。",
    "hasHops": "較長嘅請求會保留發送或者收到訊息、開始咗另一個執行或者由另一個執行開始、或者屬於扇出嘅執行，包括請求開始嗰個執行。單一執行就保留其餘嘅。"
   }
  }
 },
 "actions": {
  "dismissError": "隱藏呢個訊息。出現另一個錯誤嘅話會再顯示。"
 }
});

// LP5.5 (UX pass 1, closing): the generic tooltip of the hasHops filter (UXP1-S001).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "filters": {
  "hasHops": "較長嘅請求會保留發送或者收到訊息、開始咗另一個執行或者由另一個執行開始、或者屬於扇出嘅執行，包括請求開始嗰個執行。單一執行就保留其餘嘅。"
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
})(tips, {
 "links": {
  "openAgent": "打開呢個代理程式嘅頁面：佢嘅部署、修訂版、守護者同最近嘅執行。",
  "openDeployment": "打開篩選咗呢個部署嘅「部署」，喺度設定佢嘅權重、模型同連線。",
  "openNode": "打開篩選咗呢個節點嘅「工作節點」，睇佢嘅狀態同容量。",
  "openKeeper": "打開呢個守護者嘅頁面：佢嘅排程、預算、巡檢同修訂版。",
  "openKeeperSummary": "{{summary}} 揀佢就會打開守護者嘅頁面。",
  "openUnit": "喺所屬組織嘅「設計」分頁打開呢個單位，並揀定咗呢個單位。",
  "openThread": "打開喚醒代理程式做呢個執行嘅訊息討論串，並標示嗰則訊息。",
  "shadowOf": "呢個係影子執行：候選部署重播咗一個真實執行嘅輸入，等兩個輸出可以比較。影子執行唔可以做任何動作。",
  "openShadowSource": "打開呢個影子執行複製緊嘅真實執行。",
  "shadowTrial": "開始咗呢個影子執行嘅影子試驗。",
  "openShadowTrial": "打開影子試驗，睇佢嘅一致數目。",
  "agentKeepers": "按排程喚醒呢個代理程式嘅守護者。揀一個就可以打開。",
  "agentUnits": "呢個代理程式帶領或者工作緊嘅組織單位。揀一個就會喺佢嘅組織入面打開。",
  "keeperUnit": "由負責人或者成員持有呢個守護者嘅組織單位。",
  "comparedRuns": "呢個試驗嘅影子執行：候選部署複製來源真實執行嘅副本。每個都連去佢複製嘅真實執行。",
  "openComparedRuns": "打開篩選咗呢個試驗影子執行嘅「執行」。"
 }
});

// LP6.5 (UX pass 2): the trail and the Runs pages (UXP2-010, 116, K07, K08).
(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(tips, {
 "trail": {
  "summary": {
   "afterReply": "作答嗰次執行順利完成，所以回覆畀呼叫者係成功嘅。呢啲步驟係之後喺嗰次執行開始嘅工作入面失敗。"
  }
 },
 "views": {
  "runDetail": {
   "runTime": "執行：harness 喺 worker 上面行咗幾耐。總共：由執行排入佇列到完成，即係仲加埋等 worker 同啟動程序或者 Pod 嘅時間。軌跡入面嘅「由開始到結束」涵蓋請求嘅每個步驟。",
   "executor": "harness 喺邊度行。程序：worker 上面嘅一個程序，同 worker 共用使用者、檔案同網絡。Kubernetes Job：為呢次執行專門啟動、完咗就刪走嘅獨立 Pod。"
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
})(tips, {
 "studio": {
  "canvas": {
   "org": {
    "fit": "縮放同平移，等組織嘅每個單位都睇得到。",
    "unit": "組織入面嘅一個單位。揀佢就可以編輯成員同同級連線。向佢匯報嘅單位擺喺佢下面，用線連住。"
   }
  }
 },
 "orgDesigner": {
  "keepers": {
   "createAnother": "幫呢個代理程式再開一個守護者。掛喺呢度嘅守護者保持唔變；想轉嘅時候，喺清單掛接新嗰個。",
   "others": "呢個代理程式已經有嘅守護者。一個職位一次只掛一個守護者。",
   "newDeployment": "打開呢個代理程式嘅部署表單。儲存之後會返去守護者表單，揀好新部署。",
   "startOver": "清走之前打嘅嘢，由空白嘅守護者表單開始。"
  },
  "removeKeepers": {
   "pause": "移除單位嗰陣暫停啟用中嘅守護者，等佢哋唔會喺組織以外繼續喚醒。之後可以喺自治、守護者度恢復。"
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
})(tips, {
 "roles": {
  "permissionsPanel": {
   "title": "呢個角色授予嘅權限。持有呢個角色嘅人，喺佢哋指派範圍入面都會攞到。",
   "remove": "將呢個權限由角色移除。持有呢個角色嘅人會即刻冇咗佢。",
   "choose": "要放入角色嘅本租戶權限。新權限喺「權限」分頁度建立。",
   "add": "將揀咗嘅權限放入角色。持有呢個角色嘅人會即刻攞到。你只可以加你自己做得到嘅操作。",
   "action": "列出呢個角色授予嘅權限；如果係自訂角色，可以加或者移除。"
  }
 },
 "views": {
  "home": {
   "defaultPassword": {
    "dismiss": "喺呢個瀏覽器為你收埋呢個提示。唔會改密碼。",
    "change": "打開「用戶」去到你自己嘅用戶，喺「編輯」度設定新密碼。"
   },
   "kpis": {
    "failed": "過去 24 小時失敗或者逾時嘅執行。撳一下列出佢哋，睇吓原因。"
   }
  },
  "settings": {
   "source": {
    "ReadOnlyFile": "由呢部伺服器寫唔到嘅設定檔讀出嚟（例如 Docker Compose 嘅綁定掛載）。改咗個檔案再重新啟動伺服器啦。"
   }
  }
 },
 "topbar": {
  "tenantNamed": "你而家喺租戶 {{name}}（{{tenant}}）度做嘢。你見到嘅所有記錄同執行都屬於佢。"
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
})(tips, {
 "resources": {
  "messages": {
   "reason": "迴圈防護拒絕呢個訊息嘅原因同詳情；如果係排緊隊嘅緊急訊息，就係佢冇喚醒收件人嘅原因。其他情況係空白。"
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
})(tips, {
 "orgDesigner": {
  "templates": {
   "productDevelopment": "產品開發範例：一個產品負責人，有研究、工程同品質守護者、預算同一條同級線路。",
   "customerSupport": "客戶支援範例：一個支援負責人，分流、二線同知識庫守護者，仲有一個記憶整理員。",
   "securityOperations": "安全運作範例：一個安全負責人同三個喺任何圍堵動作之前都會問人嘅守護者。",
   "releaseEngineering": "發佈工程範例：一個發佈經理，有 CI 健康、準備同部署監察守護者。",
   "dataQuality": "數據質素範例：一個數據平台負責人，有管道新鮮度、結構漂移同數據質素守護者。",
   "contentMarketing": "內容營銷範例：一個營銷負責人同淨係起草內容、從來唔發佈嘅守護者。",
   "financeOperations": "財務運作範例：一個財務負責人同睇住開支同發票、俾錢之前問人嘅守護者。"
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
})(tips, {
 "organizations": {
  "credentialGrants": {
   "title": "呢個組織嘅 CEO 可以綁定俾佢請返嚟嘅工作者嘅密鑰。佢從來唔會讀啲值。",
   "all": "將租戶入面所有密鑰（而家同以後嘅）授予呢個組織嘅 CEO。",
   "names": "揀 CEO 可以交俾佢請返嚟嘅人嘅密鑰。",
   "summary": "呢個組織嘅 CEO 可以交俾佢請返嚟嘅工作者嘅密鑰。"
  }
 },
 "orgDesigner": {
  "templates": {
   "softwareSteward": "軟件維護範例：一個自己組隊去部署、測試同修正現有程式碼庫嘅 CEO。佢可以交出所有密鑰 (*)。",
   "softwareBuilder": "軟件新建範例：一個根據你嘅要求起新產品同自己組隊嘅 CEO。佢可以交出所有密鑰 (*)。"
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
})(tips, {
 "enums": {
  "changeClass": {
   "Restructure": "對執行者下面組織圖嘅更改：新增、移除或者搬位嘅單元、同級線路、單元負責人、職銜同埋調低咗嘅單元預算。",
   "CredentialBinding": "喺已經存在嘅工作者度綁定、更改或者移除機密。只限組織授予嘅機密。"
  },
  "managementAccess": {
   "OrgSubtree": "對呢個代理所帶領單元下面各單元嘅執行權限：佢嘅執行可以喺嗰度提出更改。更改規則可以即刻套用例行更改，其餘嘅等人決定。絕對唔涉及自己、上面嘅嘢、加預算或者規則；機密只限組織授予嘅。"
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
})(tips, {
 "nav": {
  "hubs": {
   "build": "開始代理程式、代理程式團隊或者組織嘅地方：揀範本，睇佢嘅圖，得到一份可以執靚再套用嘅工作室草稿。"
  },
  "tabs": {
   "buildNew": "範本庫：代理程式、代理程式團隊同組織，建立草稿之前每個都會用網絡圖預覽。",
   "studio": "你嘅工作室草稿：你同代理程式架構師整緊嘅嘢，有圖、差異、試驗場同套用。"
  }
 },
 "build": {
  "cards": {
   "wizard": "顯示代理程式精靈會做咩。可以喺預覽度開始。",
   "blank": "顯示呢張卡會建立嘅空白草稿。可以喺預覽度建立。",
   "blankOrganization": "顯示呢張卡會建立嘅空白組織。喺預覽度改名。",
   "manifest": "顯示呢個範本嘅網絡圖同內容。你未用之前乜都唔會建立。"
  },
  "categories": {
   "all": "顯示所有範本：先係代理程式，跟住係團隊，最後係組織。",
   "agent": "顯示開始單一代理程式嘅方法：有引導嘅精靈或者空白草稿。",
   "team": "顯示團隊範本：喺一個應用程式背後互相呼叫嘅代理程式。",
   "organization": "顯示組織範本：單位、負責人、成員同守護者。"
  },
  "preview": {
   "secretsLink": "打開 設定 > 機密，喺嗰度加範本入面嘅部署登入要用嘅機密。",
   "organizationName": "新組織嘅記錄名稱，建立草稿嗰陣會寫成帶連字號嘅細楷。",
   "organizationDescription": "可以唔填。用一句講組織係做咩嘅，會喺組織頁面顯示。",
   "draftTitle": "草稿喺 建立 > 草稿 嘅標題。留空就用範本名稱。",
   "nameFirst": "請先輸入組織名稱，再建立草稿。",
   "use": {
    "wizard": "喺第一步打開代理程式精靈，你喺嗰度講低個代理程式要做咩。",
    "blank": "建立工作室草稿再打開。你幾時都可以棄置佢。",
    "manifest": "建立一份有齊範本所有文件嘅工作室草稿，再打開佢嘅圖。草稿未獲批同套用之前乜都唔會上線。"
   }
  },
  "entry": {
   "agent": "喺代理程式卡片打開 建立 > 新增：代理程式精靈或者空白代理程式。新增表格仍然可以用嚟直接編輯。",
   "team": "喺團隊範本打開 建立 > 新增，每個範本都會先用圖顯示。新增表格仍然可以用嚟直接編輯。",
   "organization": "喺組織範本打開 建立 > 新增，每個範本都會先用圖顯示。"
  },
  "drafts": {
   "fromTemplate": "打開 建立 > 新增，範本會填入草稿，再先顯示佢嘅圖。"
  },
  "diagram": {
   "fit": "縮放同平移，等成個圖都擺得入畫面。",
   "zoomIn": "放大一級。㩒住 Ctrl 或 Command 捲動都可以縮放。",
   "zoomOut": "縮細一級。㩒住 Ctrl 或 Command 捲動都可以縮放。",
   "showList": "用巢狀清單顯示同一批組織、應用程式、管線同守護者。",
   "showDiagram": "唔再顯示清單，重新顯示網絡圖。",
   "closeSummary": "閂詳情面板。撳 Escape 都一樣。"
  }
 },
 "views": {
  "studioDraft": {
   "tabs": {
    "diagram": "用唯讀網絡圖顯示草稿要建立嘅嘢：組織同單位、應用程式同佢哋嘅呼叫、管線同守護者。",
    "graph": "可以編輯嘅畫布：加成員同呼叫，改單位同屬性，再為每個環境設定執行階段。"
   },
   "diagramArchitect": "打開同代理程式架構師嘅傾偈，由佢幫你改草稿。",
   "diagramEdit": "打開編輯畫布，你可以喺嗰度自己改成員、呼叫、單位同屬性。",
   "back": "返去 建立 > 草稿，即係工作室草稿清單。"
  },
  "agentWizard": {
   "backToBuild": "返去 建立 > 新增，代理程式精靈係其中一個開始嘅方法。"
  },
  "home": {
   "openStudio": "打開 建立 > 新增：揀一個代理程式、團隊或者組織，建立草稿之前先睇到佢嘅圖。"
  }
 },
 "studio": {
  "diff": {
   "openOrganization": "喺設計分頁打開呢份草稿建立嘅組織，喺嗰度砌組織圖。",
   "openOrganizations": "打開組織頁面。套用結果冇提供組織嘅 ID。"
  }
 },
 "orgDesigner": {
  "templates": {
   "open": "喺組織範本打開 建立 > 新增。每個範本都會填入一份工作室草稿，由你檢查再套用。"
  }
 }
});
