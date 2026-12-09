// ============================================================
//  FDE 能力地圖：12 個能力域 × 三級（入門／實戰／精通）
//  每一級是一個可自評勾選的里程碑；steps 指向練到這個能力的課程步驟
// ============================================================
window.SKILLS = {
  levels: ["入門", "實戰", "精通"],
  ranks: [
    { xp: 0, name: "實習 FDE", icon: "🌱" },
    { xp: 400, name: "FDE", icon: "🛠️" },
    { xp: 1000, name: "資深 FDE", icon: "⚡" },
    { xp: 1700, name: "平台架構師", icon: "🏛️" },
    { xp: 2400, name: "FDE 導師", icon: "🌟" }
  ],
  domains: [
    {
      id: "discovery", name: "現場訪談與流程盤點", icon: "🧭", hat: "Echo",
      why: "FDE 的價值從理解客戶開始：不懂流程，做出來的系統不會被使用。",
      steps: [2],
      tiers: [
        "能用訪談問題清單訪談店長、維修、倉管，整理出現況流程",
        "能畫出 BPMN 流程圖，判斷每個環節該用程式、Workflow、Agent 還是人",
        "能帶領跨部門工作坊，定義可量化的成功標準並取得主管承諾"
      ]
    },
    {
      id: "data", name: "資料工程與整合", icon: "🔌", hat: "Delta",
      why: "AI 的上限由資料決定；把散落的資料接起來是平台的地基。",
      steps: [3, 6],
      tiers: [
        "會寫 SQL 查詢、建表，能用 n8n 匯入 CSV",
        "能設計可重複執行的 ETL 管線，處理編碼、日期、重複等資料品質問題",
        "能規劃增量同步、資料血緣與錯誤重試，串接 ERP、POS、雲端試算表"
      ]
    },
    {
      id: "docs", name: "非結構化資料處理", icon: "📄", hat: "Delta",
      why: "企業最多的知識藏在 PDF、Email 與手冊裡。",
      steps: [4],
      tiers: [
        "能用 Docling 把 PDF 轉成 Markdown 並保留表格",
        "能設計切塊策略、記錄來源頁碼，建立向量索引",
        "能處理掃描檔 OCR、多語文件與版本更新，從文件擷取結構化欄位"
      ]
    },
    {
      id: "ontology", name: "本體建模", icon: "🕸️", hat: "Echo＋Delta",
      why: "本體是 AI 理解企業的說明書，也是輕量版 Palantir 的核心。",
      steps: [5],
      tiers: [
        "能從業務描述找出物件、關係、規則與動作",
        "能用 LinkML 寫出可驗證的本體，並產生資料庫約束",
        "能判斷 Taxonomy／Semantic Layer／Ontology／KG 該做到哪一層，並規劃本體演進"
      ]
    },
    {
      id: "graph", name: "知識圖譜與查詢", icon: "🔗", hat: "Delta",
      why: "多步關聯推理靠圖：門店→設備→批次→其他門店。",
      steps: [6, 7],
      tiers: [
        "會用 Cypher 查詢節點與關係，在 Neo4j Browser 探索圖",
        "能寫映射管線把表格變成物件，用 MERGE 與約束保證一致",
        "能設計子圖檢索範本與效能調校，處理百萬級節點"
      ]
    },
    {
      id: "llm", name: "LLM 與本地推論", icon: "🧠", hat: "Delta",
      why: "資料不出公司，是中小企業採用 AI 的前提。",
      steps: [1, 7],
      tiers: [
        "能用 Ollama 下載與執行開放模型，呼叫 API",
        "能依任務挑選模型（Llama、Gemma、TAIDE、Breeze），寫出穩定的提示詞",
        "能評估硬體需求、量化與推論效能，規劃多模型路由與成本"
      ]
    },
    {
      id: "rag", name: "檢索增強與 GraphRAG", icon: "🔎", hat: "Delta",
      why: "讓 AI 依公司的事實回答，並附上出處。",
      steps: [4, 7],
      tiers: [
        "理解 RAG 的流程，能做向量相似度查詢",
        "能結合子圖與文件段落做 GraphRAG，回答附上可追溯的 ID",
        "能設計混合檢索、重排序與防幻覺機制，並以評測證明效果"
      ]
    },
    {
      id: "agent", name: "Agent 與工具呼叫", icon: "🤖", hat: "Delta",
      why: "從回答問題走到採取行動，是平台價值的分水嶺。",
      steps: [8],
      tiers: [
        "理解 Function／Workflow／Agent 差異與七種 Agent 設計模式",
        "能寫 MCP server，把本體動作暴露成工具，並實作提案與人工審核",
        "能設計多 Agent 協作、權限分級與逐步授權的上線策略"
      ]
    },
    {
      id: "apps", name: "應用介面與通知", icon: "🖥️", hat: "Echo＋Delta",
      why: "使用者不打開的系統等於不存在。",
      steps: [9],
      tiers: [
        "能用 NocoDB 把資料表變成表單，用 Metabase 做基本圖表",
        "能依角色設計儀表板，用 LINE Messaging API 推播通知",
        "能設計完整的使用者旅程，衡量採用率並持續改善"
      ]
    },
    {
      id: "govern", name: "治理、評測與資安", icon: "🛡️", hat: "Delta",
      why: "主管問的三件事：安不安全、準不準、值不值得。",
      steps: [10],
      tiers: [
        "理解個資法基本要求，能設定 Keycloak 角色",
        "能用 promptfoo 建立評測案例，用 Phoenix／Langfuse 追蹤 Agent",
        "能建立完整的稽核、紅隊測試與事件應變流程"
      ]
    },
    {
      id: "devops", name: "部署與維運", icon: "🏗️", hat: "Delta",
      why: "能在客戶環境穩定運作，才算交付。",
      steps: [1, 10],
      tiers: [
        "會用 Docker Compose 啟動、停止、查看紀錄",
        "能設定環境變數、備份還原、反向代理（Caddy）與遠端存取（Tailscale）",
        "能規劃監控告警、升級流程與災難復原，撰寫維運手冊"
      ]
    },
    {
      id: "value", name: "價值溝通與交付", icon: "💼", hat: "Echo",
      why: "FDE 不只寫程式，還要讓客戶相信並持續使用。",
      steps: [2, 10],
      tiers: [
        "能用一頁說明平台解決的業務問題與成功標準",
        "能計算 ROI、撰寫交付清單，向主管報告評測結果",
        "能從多個案例抽出共通需求變成可複製的產品，培養客戶自己的 FDE"
      ]
    }
  ]
};

// ============================================================
//  Palantir 模組 ↔ 輕量版開源對應（架構對照頁）
// ============================================================
window.ARCH = [
  { layer: "治理與安全", palantir: "權限、稽核、Lineage、AIP Evals", lite: ["keycloak", "phoenix", "promptfoo", "langfuse"], step: 10 },
  { layer: "應用介面", palantir: "Workshop、Quiver、Contour", lite: ["nocodb", "metabase", "line-messaging-api"], step: 9 },
  { layer: "AI 與動作", palantir: "AIP Logic、Actions、AIP Agent", lite: ["mcp", "pydantic-ai", "ollama", "neo4j-graphrag"], step: 8 },
  { layer: "本體", palantir: "Ontology（Object／Link／Action Types）", lite: ["linkml", "neo4j"], step: 5 },
  { layer: "資料與文件", palantir: "Datasets、Pipeline Builder", lite: ["postgresql", "pgvector", "docling"], step: 4 },
  { layer: "資料整合", palantir: "Data Connection", lite: ["n8n"], step: 3 },
  { layer: "部署", palantir: "Apollo", lite: ["docker-compose"], step: 1 }
];

// ============================================================
//  台灣落地重點
// ============================================================
window.TAIWAN = [
  {
    icon: "⚖️", title: "個人資料保護法",
    points: [
      "蒐集、處理、利用個資要有特定目的，並告知當事人；客戶電話、會員資料都算個資。",
      "非公務機關要採取適當安全維護措施：權限分級、存取紀錄、遮罩與加密。",
      "本地模型讓資料不出公司，但追蹤紀錄與提示詞裡的個資一樣要遮罩。"
    ],
    links: [ { t: "全國法規資料庫：個人資料保護法", u: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021" } ]
  },
  {
    icon: "🇹🇼", title: "繁體中文在地模型",
    points: [
      "TAIDE：國科會推動的可信任生成式 AI 對話引擎，以台灣語料強化繁體中文與在地知識。",
      "Breeze：聯發科創新基地釋出的繁體中文開放模型。",
      "先用小模型把流程做對，再換在地模型比較中文品質；流程與本體不用改。"
    ],
    links: [
      { t: "TAIDE 官網", u: "https://taide.tw/" },
      { t: "MediaTek Research（Hugging Face）", u: "https://huggingface.co/MediaTek-Research" }
    ]
  },
  {
    icon: "💬", title: "LINE 是台灣的工作入口",
    points: [
      "店長、師傅每天都在 LINE 上：通知與簡單回覆放進 LINE，採用率最高。",
      "LINE Notify 已於 2025 年 3 月停止服務，請改用 LINE 官方帳號的 Messaging API。",
      "推播則數依方案計費，先估算每月通知量。"
    ],
    links: [ { t: "LINE Developers：Messaging API", u: "https://developers.line.biz/en/docs/messaging-api/" } ]
  },
  {
    icon: "🧮", title: "先判斷值不值得做本體",
    points: [
      "流程簡單、人少的公司，用 Agent 加技能、或 n8n 自動化就夠，不必一開始建完整本體。",
      "跨多個系統、需要多步推理、要追溯與稽核時，本體的投資報酬才划算。",
      "由高階主管決定方向：要不要讓 AI 進到業務層級的決策流程。"
    ],
    links: []
  },
  {
    icon: "🔐", title: "資安與部署",
    points: [
      "服務不直接開到網際網路：用 Tailscale 等私有網路讓總部與門店連線。",
      "密碼、token 放 .env，不進版本控制；定期備份 Postgres 與 Neo4j。",
      "開源授權要看清楚：n8n、NocoDB 為 Sustainable Use License，自用可以，轉售成 SaaS 不行。"
    ],
    links: []
  }
];
