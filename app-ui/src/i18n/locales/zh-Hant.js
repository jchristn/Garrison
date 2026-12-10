// Traditional Chinese (Taiwan) catalog for the Garrison app UI. Mirrors en.js key for key.

const zhHant = {
  common: {
    loading: '載入中',
    close: '關閉',
    cancel: '取消',
    retry: '重試',
    defaultTitle: 'Garrison 應用程式'
  },
  app: {
    notFoundTitle: '找不到應用程式',
    notFoundBody: '這個網址沒有任何應用程式。請檢查你收到的連結。',
    noSlugTitle: '尚未選擇應用程式',
    noSlugBody: '請開啟特定應用程式的連結。應用程式連結的格式類似 /apps/your-app/。',
    loadErrorTitle: '無法載入應用程式',
    loadErrorBody: '伺服器沒有回應。請檢查網路連線後再試一次。',
    skipToChat: '跳至對話'
  },
  signIn: {
    title: '登入 {{name}}',
    email: '電子郵件',
    password: '密碼',
    submit: '登入',
    submitting: '登入中',
    anonymous: '不登入，直接繼續',
    anonymousNote: '未登入時開始的對話只會保留在這個瀏覽器分頁中。',
    or: '或',
    poweredBy: '使用 Garrison Agent Studio 建置',
    sessionEnded: '你的工作階段已結束。請重新登入以繼續。'
  },
  header: {
    conversations: '對話',
    files: '檔案',
    signOut: '登出',
    signedInAs: '目前登入：{{name}}',
    guest: '訪客',
    themeLight: '切換為淺色主題',
    themeDark: '切換為深色主題',
    language: '語言',
    logoAlt: '{{name}} 標誌'
  },
  conversations: {
    title: '對話',
    new: '新對話',
    empty: '目前還沒有對話。傳送一則訊息就能開始。',
    untitled: '{{date}} 的對話',
    messages: '訊息：{{count}} 則',
    working: '處理中',
    loadError: '無法載入你的對話。'
  },
  chat: {
    welcomeDefault: '提出一個問題就能開始。',
    composerLabel: '訊息',
    composerPlaceholder: '輸入訊息',
    composerHint: '按 Enter 傳送，按 Shift 加 Enter 換行。',
    send: '傳送',
    sending: '傳送中',
    you: '你',
    waiting: '代理程式正在處理',
    approval: '正在等候操作人員核准某個步驟',
    reconnecting: '連線中斷，正在重新連線',
    failed: '這次回覆沒有完成。',
    details: '代理程式活動',
    loadError: '無法載入這段對話。',
    missing: '找不到這段對話，它可能屬於其他工作階段。',
    busyComposer: '代理程式仍在回覆。等它完成後再傳送下一則訊息，或使用「停止」結束這次回覆。',
    stop: '停止',
    stopping: '正在停止',
    dismiss: '關閉'
  },
  statuses: {
    Pending: '等待開始',
    Queued: '等待開始',
    Leased: '啟動中',
    Running: '處理中',
    Cancelling: '停止中',
    Succeeded: '已完成',
    Failed: '失敗',
    Cancelled: '已取消',
    TimedOut: '已逾時',
    Rejected: '不允許',
    Suspended: '已暫停'
  },
  detailTypes: {
    Thinking: '思考',
    ToolCall: '工具呼叫',
    ToolResult: '工具結果',
    Progress: '進度',
    Warning: '警告'
  },
  activity: {
    title: '智慧代理活動 ({{count}})',
    thinking: '思考',
    thinkingNow: '正在思考',
    ask: '正在詢問 {{agent}}',
    askMany: '正在同時詢問 {{agents}}',
    askSeveral: '正在同時詢問多個智慧代理',
    gather: '正在彙整回答',
    check: '正在查看另一個智慧代理',
    tool: '正在使用 {{tool}}',
    running: '執行中',
    done: '完成',
    failed: '失敗',
    sent: '傳送內容',
    returned: '傳回內容',
    nothing: '無',
    waiting: '正在等待回答'
  },
  copy: {
    copy: '複製',
    copied: '已複製',
    failed: '瀏覽器不允許複製',
    message: '複製你的訊息',
    answer: '複製回答',
    messageTip: '將你的訊息複製到剪貼簿',
    answerTip: '將回答複製到剪貼簿'
  },
  telemetry: {
    title: '這個回答的執行情況',
    model: '模型',
    ttft: '首個權杖時間',
    streaming: '串流輸出時間',
    tools: '工具耗時',
    delegation: '等待其他智慧代理',
    approval: '等待核准',
    queue: '等待工作節點',
    execution: '執行時間',
    total: '總時間',
    inputTokens: '輸入權杖',
    outputTokens: '輸出權杖',
    cachedTokens: '快取權杖',
    reasoningTokens: '推理權杖',
    rate: '輸出速度',
    rateValue: '{{value}} 權杖/秒',
    toolCalls: '工具呼叫',
    cost: '費用'
  },
  files: {
    title: '檔案',
    empty: '代理程式尚未在這段對話中寫入任何檔案。',
    noConversation: '對話開始後，代理程式寫入的檔案會顯示在這裡。',
    summary: '檔案：{{count}} 個（{{size}}）',
    download: '下載',
    view: '檢視',
    back: '返回檔案清單',
    viewError: '無法載入這個檔案。',
    previewUnavailable: '這個檔案無法在這裡顯示。請下載後開啟。',
    previewTooLarge: '這個檔案太大，無法在這裡顯示（{{size}}）。請下載後開啟。',
    versions: '版本',
    versionsTitle: '{{path}} 的版本',
    version: '版本 {{number}}',
    current: '目前版本',
    updated: '更新於 {{when}}',
    size: '大小',
    newBadge: '新',
    downloadFailed: '無法開始下載，請再試一次。',
    loadError: '無法載入檔案。',
    versionsError: '無法載入版本。',
    close: '關閉檔案'
  },
  errors: {
    InvalidCredentials: '電子郵件或密碼不正確。',
    AppSignInRequired: '請登入後使用這個應用程式。',
    AnonymousDisabled: '這個應用程式已停用匿名使用，請登入。',
    AppAccessDenied: '這個帳號沒有這個應用程式的存取權。請向應用程式擁有者申請存取權。',
    AppSessionRequired: '你的工作階段已結束。請重新登入以繼續。',
    ConversationBusy: '代理程式仍在回覆上一則訊息。請等它完成後再傳送。',
    AppRateLimited: '你傳送訊息的速度太快了。請等一分鐘後再試。',
    AppNotDeployed: '這個應用程式尚未就緒，請稍後再試。',
    NetworkError: '無法連上伺服器。請檢查網路連線後再試一次。',
    generic: '發生問題（HTTP {{status}}），請再試一次。'
  },
  tips: {
    email: '在這裡填寫你在這個應用程式中註冊帳號時使用的電子郵件地址。',
    password: '你的帳號密碼。它只會傳送到這台伺服器，用來開始你的工作階段。',
    submit: '核對你填寫的電子郵件和密碼，驗證通過後就會開啟這個應用程式。',
    anonymous: '以訪客身分使用應用程式。你的對話只會在這個瀏覽器分頁開啟期間保留。',
    language: '選擇應用程式的顯示語言。你的選擇會儲存在這個瀏覽器中。',
    themeLight: '使用淺色配色。你的選擇會儲存在這個瀏覽器中，並優先於系統設定。',
    themeDark: '使用深色配色。你的選擇會儲存在這個瀏覽器中，並優先於系統設定。',
    signOut: '結束你在這台裝置上的工作階段，並返回登入畫面重新開始。',
    conversationsToggle: '顯示或隱藏左側的對話清單，方便你在不同的對話之間來回切換。',
    filesToggle: '顯示或隱藏代理程式在目前這段對話中寫入的所有檔案的清單。',
    newConversation: '開始一段全新的對話。你之前的對話仍會保留在清單中。',
    conversation: '開啟這段對話，從你上次停下來的地方繼續和代理程式交談。',
    composer: '在這裡輸入要給代理程式的訊息。按 Enter 傳送，按 Shift 加 Enter 換行。',
    send: '把你的訊息傳送給代理程式。回覆會在下方一邊產生一邊顯示。',
    stop: '停止代理程式目前的回覆。已經寫出的內容會保留在對話中，之後你可以傳送新訊息。',
    dismiss: '隱藏這則提示訊息，之後它就不會再顯示在目前的頁面上了。',
    retry: '重新載入整個應用程式，再次嘗試開啟頁面並顯示內容。',
    download: '把這個檔案目前的最新版本下載並儲存到你正在使用的裝置上。',
    view: '在右側面板中顯示這個檔案，這樣不必下載就能直接閱讀其內容。',
    backToFiles: '離開目前檢視的檔案，返回到這個對話中全部檔案的清單。',
    versions: '查看這個檔案儲存過的所有版本，你也可以從中下載較早的版本。',
    downloadVersion: '把這個檔案的這一個歷史版本下載並儲存到你正在使用的裝置上。',
    closeDialog: '關閉這個對話方塊，然後回到你剛才正在進行的那段對話畫面。',
    closeFiles: '隱藏右側的檔案面板，然後回到你剛才正在進行的那段對話畫面。',
    details: '顯示代理程式在回覆過程中執行的步驟，包括工具呼叫、進度和警告。',
    answerLink: '在新分頁中開啟回覆裡的這個連結，網址為：{{href}}',
    fileLink: '在檔案面板中開啟代理程式寫入的這個檔案，方便你閱讀：{{path}}',
    tableHeader: '這是回覆中某個表格的欄位標題，內容為：{{text}}',
    poweredBy: '在新分頁中開啟 usegarrison.ai，進一步了解執行此應用程式的平台 Garrison Agent Studio。',
    skipToChat: '略過頁首和對話清單，直接把焦點移到下方的訊息輸入框裡。',
    activityRunning: '此步驟仍在執行中，結果一旦傳回就會立即顯示在這裡。',
    activityDone: '此步驟已完成。展開即可查看傳送的內容與傳回的內容。',
    activityFailed: '此步驟執行失敗。展開即可查看傳送的內容以及傳回的錯誤訊息。',
    activityStep: '顯示智慧代理在這一個步驟中傳送了什麼內容，以及傳回了什麼內容。'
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
})(zhHant, {
  "conversations": {
    "filter": "依名稱篩選",
    "sort": "對話排序",
    "noMatch": "沒有符合篩選條件的對話。",
    "renameLabel": "新名稱",
    "save": "儲存",
    "cancel": "取消",
    "rename": "重新命名 {{title}}",
    "delete": "刪除 {{title}}",
    "deleteTitle": "刪除對話",
    "confirmDelete": "刪除「{{title}}」？此動作無法復原。",
    "deleteConfirm": "刪除",
    "sorts": {
      "recent": "最近的在前",
      "oldest": "最早的在前",
      "nameAsc": "名稱 A 到 Z",
      "nameDesc": "名稱 Z 到 A"
    }
  },
  "files": {
    "sort": "檔案排序",
    "sorts": {
      "newest": "最新的在前",
      "oldest": "最舊的在前",
      "largest": "最大的在前",
      "smallest": "最小的在前",
      "nameAsc": "名稱 A 到 Z",
      "nameDesc": "名稱 Z 到 A"
    }
  },
  "layout": {
    "resizeConversations": "調整對話清單寬度",
    "resizeFiles": "調整檔案清單寬度"
  },
  "tips": {
    "conversationFilter": "只顯示名稱中包含這段文字的對話，其他對話會暫時隱藏。",
    "conversationSort": "選擇對話清單的排列順序：依最近活動的時間或依名稱排列。",
    "conversationRenameInput": "輸入新名稱，按 Enter 儲存，按 Escape 取消修改。",
    "conversationRenameSave": "儲存這個對話的新名稱，並立即在左側的對話清單中顯示。",
    "conversationRenameCancel": "保留這個對話現在的名稱，不做任何修改，關閉編輯框。",
    "conversationRename": "替這個對話取一個新名稱，方便以後在對話清單中找到它。",
    "conversationDelete": "確認之後才會刪除這個對話，點選後不會立即刪除任何內容。",
    "conversationDeleteBusy": "等智慧代理回答完畢之後，就可以刪除這個對話了，請稍候。",
    "conversationDeleteConfirm": "永久刪除這個對話以及它的所有檔案，刪除後無法復原。",
    "conversationDeleteCancel": "保留這個對話，不刪除任何內容，並關閉這個確認提示。",
    "fileSort": "選擇檔案清單的排列順序：依修改時間、檔案大小或名稱排列。",
    "resizeConversations": "拖曳這條分隔線或使用方向鍵，讓左側的對話清單變寬或變窄。",
    "resizeFiles": "拖曳這條分隔線或使用方向鍵，讓右側的檔案清單變寬或變窄。"
  }
});

export default zhHant;

(function mergeCatalog(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object') {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeCatalog(target[key], value);
    } else {
      target[key] = value;
    }
  }
})(zhHant, {
  "chat": {
    "starterPrompts": "建議問題"
  },
  "tips": {
    "starterPrompt": "將這個建議問題直接傳送給代理，用它來開始一段新的對話。"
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
})(zhHant, {
  "header": {
    "activity": "活動"
  },
  "layout": {
    "resizeActivity": "調整活動面板寬度"
  },
  "activityPanel": {
    "title": "活動",
    "close": "關閉活動",
    "summary": "活動摘要",
    "noConversation": "對話開始後，代理程式的操作會顯示在這裡。",
    "empty": "這個對話中還沒有發生任何事情。",
    "turn": "第 {{number}} 輪",
    "turns": "輪次",
    "steps": "工具呼叫",
    "inTools": "工具耗時",
    "total": "總時長",
    "toolCount": "工具：{{count}}",
    "fileCount": "檔案：{{count}}",
    "commandCount": "命令：{{count}}",
    "touched": "存取過",
    "toolTime": "工具時間 {{duration}}",
    "modelTime": "模型時間 {{duration}}",
    "running": "執行中",
    "failed": "失敗",
    "ok": "完成",
    "status": "狀態",
    "started": "開始",
    "duration": "耗時",
    "tool": "工具",
    "untimed": "未計時",
    "request": "請求",
    "response": "回應",
    "noRequest": "執行框架沒有回報請求詳情。",
    "noResponse": "執行框架沒有回報回應。",
    "copyRequest": "複製請求",
    "copyResponse": "複製回應",
    "loading": "正在載入本輪的活動...",
    "loadError": "無法載入本輪的活動。",
    "noSteps": "代理程式在本輪沒有使用任何工具就作答了。",
    "categories": {
      "web": "網頁",
      "shell": "命令列",
      "file": "檔案",
      "agent": "代理程式",
      "mcp": "MCP 工具",
      "other": "其他工具",
      "thinking": "思考"
    }
  },
  "tips": {
    "activityToggle": "顯示代理程式在這個對話中做了什麼：每次工具呼叫、存取了什麼，以及每一步花了多久。",
    "closeActivity": "關閉右側的活動面板，把這部分空間留給對話內容顯示。",
    "activityTurn": "展開或收合本輪對話中代理程式執行的各個步驟及其時間軸。",
    "activityPanelStep": "展開這一步，查看它的開始時間、耗時、送出的請求和收到的回應。",
    "activityThinking": "展開並顯示代理程式在本輪對話這個時間點上的完整思考過程。",
    "copyRequest": "把這一步送給工具的完整請求內容複製到作業系統的剪貼簿。",
    "copyResponse": "把這一步從工具收到的完整回應內容複製到作業系統的剪貼簿。",
    "resizeActivity": "拖曳這條分隔線或使用方向鍵，讓右側的活動面板變寬或變窄。"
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
})(zhHant, {
  "editor": {
    "edit": "編輯",
    "save": "儲存",
    "saving": "正在儲存...",
    "cancel": "取消",
    "write": "撰寫",
    "preview": "預覽",
    "label": "{{path}} 的內容",
    "unsaved": "有未儲存的變更",
    "noChanges": "沒有變更",
    "shortcut": "按 Ctrl+S 或 Cmd+S 儲存",
    "lines": "行數:{{count}}",
    "saved": "已儲存為版本 {{number}}。",
    "conflict": "你編輯期間此檔案已被變更,現在是版本 {{number}}。",
    "overwrite": "仍然儲存我的內容",
    "discard": "捨棄我的變更",
    "discardConfirm": "要捨棄對 {{path}} 的未儲存變更嗎?",
    "busy": "代理程式正在此對話中工作。完成後即可儲存。",
    "saveFailed": "無法儲存檔案。",
    "loadFailed": "無法開啟檔案進行編輯。",
    "invalidJson": "這不是有效的 JSON,但你仍然可以儲存。",
    "notEditable": "這裡只能編輯文字檔案。"
  },
  "errors": {
    "FileChanged": "自你開啟後此檔案已被變更。請重新載入以查看新版本。"
  },
  "tips": {
    "editFile": "以文字方式編輯此檔案。代理程式會在下一輪對話中看到你所做的變更。",
    "editBusy": "代理程式工作期間暫停編輯,因為它也可能會修改這個檔案,以免內容衝突。",
    "saveFile": "將你的變更儲存為此檔案的新版本。之前的所有版本都會保留在歷史記錄中。",
    "cancelEdit": "停止編輯。所有尚未儲存的變更都會被捨棄,而且無法再復原。",
    "writeMode": "顯示此 Markdown 檔案的文字編輯器,以便繼續修改其中的內容。",
    "previewMode": "不必離開編輯器,就能預覽你的 Markdown 最終顯示出來的效果。",
    "overwrite": "即使檔案已被變更,也將你的文字儲存為最新版本。另一個版本會保留在歷史記錄中。",
    "discardEdit": "捨棄你所做的全部變更,並依照檔案目前的內容重新顯示它。"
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
})(zhHant, {
  "activityPanel": {
    "connections": "連線",
    "agentNode": "代理程式",
    "moreNodes": "另外 {{count}} 個",
    "modelLane": "模型",
    "timeline": "時間軸",
    "trace": "步驟",
    "thinkingGap": "思考 {{duration}}",
    "failedCount": "失敗的步驟:{{count}}"
  },
  "tips": {
    "activityTurnPick": "在下方顯示這一輪的時間軸和所有步驟,方便你查看代理程式做了什麼。"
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
})(zhHant, {
  "tips": {
    "activityBar": "在下方展開這個步驟,顯示它送出的請求和收到的回應內容。"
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
})(zhHant, {
  "activityPanel": {
    "previousTurn": "上一輪",
    "nextTurn": "下一輪",
    "turnOf": "第 {{number}} 輪,共 {{count}} 輪"
  },
  "tips": {
    "previousTurn": "在下方顯示上一輪對話的時間軸和所有步驟,方便逐輪查看。",
    "nextTurn": "在下方顯示下一輪對話的時間軸和所有步驟,方便逐輪查看。"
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
})(zhHant, {
  "editor": {
    "split": "並排"
  },
  "tips": {
    "splitMode": "將文字和它的 Markdown 預覽並排顯示,方便一邊編輯一邊查看效果。"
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
})(zhHant, {
  "tips": {
    "editorText": "檔案的文字。在這裡修改,然後按 Ctrl+S 或 Cmd+S 儲存為新版本。"
  }
});
