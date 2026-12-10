// ============================================================
//  課程內容：《輕量版 Palantir：台灣中小企業 FDE 實作課》步驟 01–10
//  欄位：learning-series-pipeline 標準欄位（check_site.py 會檢查）
//        ＋本系列擴充欄位：goal、build、folder、tools、commands、checks、pitfalls、xp
//  情境：虛構連鎖茶飲咖啡店「日光茶咖」，12 家門店（台北 5、新北 4、桃園 3）
// ============================================================
const R = String.raw;

window.SERIES = {
  title: "輕量版 Palantir：台灣中小企業 FDE 實作課",
  short: "FDE 實作課",
  brand: "FDE<b>·</b>Lite<span class=\"long\"> 實作營</span>",
  storeKey: "fde-lite-tw",
  platformRepo: "https://github.com/rangching/fde-lite-platform",
  eyebrow: "Forward Deployed Engineering · 10 個步驟",
  heroTitle: "用開源工具，為台灣中小企業蓋一座自己的 AI 營運大腦",
  lead: "跟著虛構連鎖店「日光茶咖」，從現場訪談、資料整合、本體建模，一路做到會查資料、會提案、會留稽核紀錄的 AI Agent。每個步驟都有影片、指令、檢核點和小測驗，做完就升級。",
  tagline: "不是買一套平台，而是學會蓋平台的能力。",
  heroLabel: "平台架構動畫",
  description: "台灣中小企業輕量化類 Palantir 平台的 FDE 自學網站：能力地圖、非中國產開源工具包、10 步驟實作課程與進度追蹤。",
  scenario: {
    name: "日光茶咖",
    pitch: "12 家門店的連鎖茶飲咖啡店。報修靠 LINE 群組、庫存在 Excel、銷售在 POS、維修手冊是 PDF。總部想知道：哪台機器快壞了？零件夠不夠？同一批機器是不是有問題？",
    stores: "台北：信義、大安、中山、內湖、士林｜新北：板橋、新莊、三重、永和｜桃園：中壢、桃園、青埔",
    plot: "BrewMaster X2 咖啡機批次 B2026-07，30 天內 4 家門店報了 5 張「出水量變小」工單。沒有本體時，客服逐張處理；有了本體，平台當天就能發現是同一批機器的問題。"
  },
  phases: [
    { id: 1, name: "第一階段｜打地基", range: "步驟 01–03", desc: "架好環境、到現場訪談、把散落的資料收進來。", badge: "🧱" },
    { id: 2, name: "第二階段｜建本體", range: "步驟 04–06", desc: "解析文件、定義業務物件與規則、把表格變成看得懂業務的物件。", badge: "🧠" },
    { id: 3, name: "第三階段｜讓 AI 動起來", range: "步驟 07–08", desc: "本地模型沿著本體回答問題，Agent 提出動作、人審核後才執行。", badge: "🤖" },
    { id: 4, name: "第四階段｜交付上線", range: "步驟 09–10", desc: "店長看得到的介面與通知，再加上權限、追蹤、評測與交付清單。", badge: "🚀" }
  ]
};

window.UNITS = [
  // ---------------------------------------------------------- 步驟 01
  {
    no: 1, id: "u01", phase: 1, tier: "入門｜全景與環境",
    title: "平台全景與環境建置",
    hook: "Palantir 一年收費上千萬，中小企業能不能用開源工具蓋出八成功能？",
    tags: "Palantir、Foundry、Ontology、Docker Compose、PostgreSQL、n8n、Neo4j、Ollama",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "看懂 Palantir 平台的五個核心模組，對應到開源工具，並用一行指令在自己電腦架起平台核心。",
    build: "一套在本機運作的平台核心：PostgreSQL、n8n、Neo4j、Ollama 四個服務。",
    folder: "steps/step01-setup",
    tools: ["docker-compose", "postgresql", "n8n", "neo4j", "ollama"],
    xp: 100,
    sections: [
      { t: 0, title: "為什麼中小企業也需要「營運大腦」" },
      { t: 150, title: "Palantir 平台五大模組拆解" },
      { t: 305, title: "對應到開源工具：輕量版架構圖" },
      { t: 432, title: "認識日光茶咖與它的資料" },
      { t: 548, title: "Docker Compose 一鍵啟動" },
      { t: 712, title: "逐一打開四個服務、跑檢核" }
    ],
    formula: "平台 ＝ 資料整合 ＋ 本體（業務語意）＋ AI 與動作 ＋ 應用介面 ＋ 治理",
    commands: [
      "cp .env.example .env",
      "uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python -r requirements.txt",
      ".venv/bin/python seed/generate.py  # 產生日光茶咖假資料",
      "docker compose --profile core --profile ai up -d",
      "docker compose exec ollama ollama pull llama3.2:3b",
      "docker compose exec ollama ollama pull nomic-embed-text",
      "bash steps/step01-setup/check.sh"
    ],
    checks: [
      "PostgreSQL 在 5432 可連線",
      "n8n 在 http://localhost:5678 打得開",
      "Neo4j Browser 在 http://localhost:7474 可登入",
      "Ollama 在 http://localhost:11434 回應，且已下載 llama3.2:3b 與 nomic-embed-text"
    ],
    pitfalls: [
      "Docker Desktop 記憶體只給 2 GB，Neo4j 與 Ollama 會被殺掉：調到 8 GB 以上。",
      "連接埠被占用（5432 常被本機 Postgres 占走）：改 .env 裡的對外連接埠。",
      "Mac 上 Docker 裡的 Ollama 只能用 CPU，速度慢；可改裝原生 Ollama，或把 OLLAMA_URL 指向區網裡的 GPU 主機。"
    ],
    pre: [
      { q: "Palantir 賣的到底是軟體、顧問，還是兩者都有？", a: "兩者都有。它賣可深度客製的平台，再派 FDE 到客戶現場把平台接上客戶的資料與流程。" },
      { q: "資料庫已經存了所有資料，為什麼還要「本體」？", a: "資料庫記錄發生了什麼；本體把資料和業務關係、規則接起來，告訴 AI 這些資料代表什麼、下一步該做什麼。" },
      { q: "中小企業自建平台，最大的風險是什麼？", a: "為了熱門概念而建：沒先釐清要解決哪個業務問題，投資報酬率就算不出來。" }
    ],
    terms: [
      { zh: "前線部署工程師", en: "Forward Deployed Engineer, FDE", m: "", d: "進駐客戶現場，把產品能力和客戶需求之間的落差補起來，交付能上線運作的軟體，而不是報告。" },
      { zh: "本體", en: "Ontology", m: "", d: "把業務裡的物件、關係、規則和動作整理成機器可用的結構，是 AI 理解企業的「說明書」。" },
      { zh: "容器編排檔", en: "Docker Compose", m: "", d: "用一個 YAML 檔描述多個服務，一行指令全部啟動。" },
      { zh: "設定檔分組", en: "Compose profile", m: "", d: "把服務分組，需要時才開，例如 core、ai、apps、gov。" }
    ],
    practice: {
      intro: "日光茶咖評估要不要自建平台。外包報價一年 180 萬；自建需要一台 6 萬元的主機，加上 FDE 投入 40 個工作天（日薪 6,000 元）。",
      items: [
        { q: "自建第一年成本是多少萬元？", a: 30, tol: 0.5, hint: "6 萬＋40×6,000 元＝6＋24 萬。" },
        { q: "自建第一年比外包省下多少萬元？", a: 150, tol: 0.5, hint: "180－30。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "Palantir 的核心不是哪一個軟體，而是「資料→本體→動作」這條路；開源工具可以把這條路鋪出來。" },
      { h: "FDE 的工作方式", b: "先修一條能解決眼前問題的「小路」，再從多個案例抽出共通需求，變成可重複使用的產品。" },
      { h: "這一步你做到了", b: "四個服務在本機運作，接下來每一步都會往上疊。" }
    ],
    quiz: [
      { q: "在輕量版平台中，哪個工具扮演 Palantir「本體」的角色？", o: ["n8n", "Neo4j", "Ollama", "PostgreSQL"], a: 1, w: "Neo4j 存放物件與關係的圖，是本體的落地處；PostgreSQL 存原始表格，n8n 負責搬資料，Ollama 提供模型。" },
      { q: "docker compose 的 profile 有什麼用？", o: ["加速下載映像", "把服務分組、需要時才啟動", "備份資料", "設定密碼"], a: 1, w: "profile 讓你只開這一步需要的服務，節省記憶體。" },
      { q: "下列哪一項不是 FDE 的主要產出？", o: ["可上線運作的軟體", "評估框架與標準答案", "只有簡報的策略報告", "從案例抽出的共通需求"], a: 2, w: "FDE 交付的是能運作的系統，不是只有簡報。" }
    ],
    next: "平台架好了，但還不知道要解決什麼問題。下一步到日光茶咖現場，用訪談畫出真正的報修流程。"
  },
  // ---------------------------------------------------------- 步驟 02
  {
    no: 2, id: "u02", phase: 1, tier: "入門｜現場訪談",
    title: "FDE 現場訪談：找出值得做的流程",
    hook: "同樣是「自動化」，哪些該寫程式、哪些該交給 AI、哪些一定要留給人？",
    tags: "流程盤點、BPMN、Mermaid、訪談、Function／Workflow／Agent",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "用訪談和流程圖盤點日光茶咖的報修流程，判斷每個環節該用程式、Workflow、Agent 還是人。",
    build: "報修流程 BPMN 圖、Mermaid 流程圖、訪談問題清單、Function／Workflow／Agent 判斷表。",
    folder: "steps/step02-discovery",
    tools: ["bpmn-io", "mermaid", "excalidraw"],
    xp: 100,
    sections: [
      { t: 0, title: "FDE 進駐的第一週在做什麼" },
      { t: 112, title: "訪談店長、維修、倉管、總部" },
      { t: 245, title: "用 bpmn.io 畫出報修流程" },
      { t: 395, title: "找出痛點：哪裡在等、哪裡在猜" },
      { t: 488, title: "三分法：程式、Agent、人" },
      { t: 700, title: "寫下成功標準與評估方式" }
    ],
    formula: "規律明確＋輸入可預期 → 程式｜規律明確＋輸入多變 → Agent｜需要領域判斷 → 人",
    commands: [
      "# 用 https://demo.bpmn.io 開啟 steps/step02-discovery/repair_flow.bpmn",
      "# 把 repair_flow.mmd 貼到 https://mermaid.live",
      "open steps/step02-discovery/interview_questions.md",
      "open steps/step02-discovery/judgement_table.md",
      "bash steps/step02-discovery/check.sh"
    ],
    checks: [
      "repair_flow.bpmn 能在 bpmn.io 開啟，含 5 個以上任務",
      "判斷表至少列出 8 個環節並標好程式／Workflow／Agent／人",
      "寫下一個可量化的成功標準（例如：批次異常發現時間從 3 週縮到 1 天）"
    ],
    pitfalls: [
      "只訪談老闆：真正的流程在店長和維修師傅腦中，每個角色都要談。",
      "一開始就想用 Agent 做全部：先找規律明確的部分寫成程式，便宜又穩定。",
      "沒有定義成功標準：之後無法證明平台有價值，也拿不到主管信任。"
    ],
    pre: [
      { q: "為什麼 FDE 要先花幾週在現場，而不是直接寫程式？", a: "每家企業流程不同，不先理解實際工作方式，做出來的系統不會被使用。" },
      { q: "處理格式不一的報修訊息，適合寫程式還是交給 Agent？", a: "規律明確但輸入多變，適合交給 Agent 理解後再走固定流程。" },
      { q: "什麼樣的工作應該保留給人？", a: "需要領域判斷與承擔責任的決策，例如是否召回整批設備。" }
    ],
    terms: [
      { zh: "業務流程模型標記法", en: "BPMN", m: "", d: "畫業務流程的國際標準圖示，有開始、任務、閘道、結束等元素。" },
      { zh: "函式／工作流程／代理", en: "Function / Workflow / Agent", m: "", d: "三種自動化層級：固定邏輯、固定步驟串接、由模型自行決定步驟。" },
      { zh: "成功標準", en: "Success Criteria", m: "", d: "上線前就約定好、可量化的業務指標，用來證明投入有價值。" }
    ],
    practice: {
      intro: "日光茶咖每月約 60 張報修單。訪談發現：每張單平均花店長 20 分鐘在 LINE 來回確認設備型號與保固。",
      items: [
        { q: "每月花在確認上的時間共幾小時？", a: 20, tol: 0.1, hint: "60×20 分鐘＝1,200 分鐘。" },
        { q: "若平台自動帶出型號與保固，確認時間降到每張 5 分鐘，每月省下幾小時？", a: 15, tol: 0.1, hint: "60×(20－5)＝900 分鐘。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "先畫流程、再談工具；先寫程式、再上 Agent。" },
      { h: "評估是信任的基礎", b: "把人類解題步驟拆開、逐步評分，建立標準答案樣本，之後用來評估 AI 輸出。" },
      { h: "Echo 與 Delta", b: "懂業務的人負責定義問題、懂工程的人負責快速做原型；中小企業常是同一個人，兩種帽子要輪流戴。" }
    ],
    quiz: [
      { q: "「把 POS 每日營收寫進資料庫」最適合哪種做法？", o: ["Agent", "程式或固定 Workflow", "人工", "本體推理"], a: 1, w: "規律明確、輸入可預期，寫程式最便宜穩定。" },
      { q: "「讀懂店長用口語描述的故障，對應到設備與故障類型」適合？", o: ["固定程式", "Agent", "不需要處理", "人工逐筆輸入"], a: 1, w: "規律明確但輸入多變，正是 Agent 的強項。" },
      { q: "BPMN 中的「閘道」代表什麼？", o: ["資料表", "流程分岔或合流的判斷點", "外部系統", "結束點"], a: 1, w: "閘道表示依條件走不同路徑，例如「是否在保固內」。" }
    ],
    next: "知道要解決什麼了。下一步用 n8n 把 POS 銷售和報修表單自動收進資料庫。"
  },
  // ---------------------------------------------------------- 步驟 03
  {
    no: 3, id: "u03", phase: 1, tier: "入門｜資料整合",
    title: "資料整合：用 n8n 把資料收進來",
    hook: "資料散在 POS、Excel、LINE 群組，第一步不是 AI，而是把資料接起來。",
    tags: "n8n、PostgreSQL、ETL、Webhook、CSV、資料品質",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "用 n8n 建立兩條資料管線：POS 銷售 CSV 匯入，以及用 Webhook 接收報修表單，全部寫進 PostgreSQL。",
    build: "PostgreSQL 裡的門店、設備、工單、零件、銷售資料表，以及兩條可重複執行的 n8n 工作流程。",
    folder: "steps/step03-ingest",
    tools: ["n8n", "postgresql"],
    xp: 150,
    sections: [
      { t: 0, title: "資料在哪裡：盤點資料來源" },
      { t: 166, title: "在 PostgreSQL 建立資料表" },
      { t: 296, title: "n8n 入門：節點、連線、執行" },
      { t: 435, title: "管線一：匯入 POS 銷售 CSV" },
      { t: 584, title: "管線二：Webhook 接收報修表單" },
      { t: 728, title: "檢查資料品質與筆數" }
    ],
    formula: "擷取（Extract）→ 轉換（Transform）→ 載入（Load）＋品質檢查",
    commands: [
      "docker compose exec -T postgres psql -U rizhao -d rizhao < steps/step03-ingest/schema.sql",
      "docker compose exec -T n8n n8n import:workflow --input=/workflows/wf_pos_ingest.json",
      "docker compose exec -T n8n n8n publish:workflow --id=wfRepairTicket001 && docker compose restart n8n",
      ".venv/bin/python steps/step03-ingest/post_tickets.py  # 對 Webhook 送 60 張報修單",
      "bash steps/step03-ingest/check.sh"
    ],
    checks: [
      "daily_sales 表有 8,736 列（91 天 × 12 店 × 8 品項）",
      "work_orders 表 60 筆，含批次 B2026-07 的 5 張「出水量變小」工單",
      "對 Webhook 送一筆測試報修，資料表多一筆"
    ],
    pitfalls: [
      "CSV 編碼是 Big5：先轉成 UTF-8，否則中文變亂碼。",
      "日期格式混用（2026/9/1 與 2026-09-01）：在 n8n 的轉換節點統一。",
      "n8n 在容器內連 Postgres 要用服務名稱 postgres，不是 localhost。"
    ],
    pre: [
      { q: "為什麼不直接讓 AI 讀 Excel？", a: "資料分散、格式不一、沒有關聯，AI 每次讀到的內容不一致；先整合成乾淨的表，後面才能穩定。" },
      { q: "n8n 和寫 Python 腳本比，優點是什麼？", a: "視覺化、可重複執行、錯誤看得到，非工程人員也能看懂和維護。" },
      { q: "Webhook 是什麼？", a: "一個網址，外部系統把資料送到這裡就會觸發流程。" }
    ],
    terms: [
      { zh: "擷取、轉換、載入", en: "ETL", m: "", d: "把資料從來源取出、整理格式、寫入目標資料庫的過程。" },
      { zh: "網路掛鉤", en: "Webhook", m: "", d: "收到 HTTP 請求就觸發流程的網址。" },
      { zh: "資料品質", en: "Data Quality", m: "", d: "完整性、一致性、正確性；例如必填欄位不可空、日期格式統一。" }
    ],
    practice: {
      intro: "POS 匯出 12 家門店、91 天（9/1–11/30）、每天 8 個品項的銷售資料。",
      items: [
        { q: "daily_sales 表應該有幾筆？", a: 8736, tol: 0, hint: "12×91×8。" },
        { q: "若匯入後只有 8,640 筆，缺了幾天份的單一門店資料？", a: 12, tol: 0, hint: "(8736－8640)÷8＝12。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "AI 的上限由資料決定：沒整合好的資料，本體與 Agent 都做不起來。" },
      { h: "從小處開始", b: "在既有系統上逐步加一層 API 或 AI，而不是大規模搬遷或替換資料庫。" },
      { h: "授權提醒", b: "n8n 採 Sustainable Use License，企業自用沒問題，但不能拿來轉售成 SaaS。" }
    ],
    quiz: [
      { q: "n8n 容器要連同一個 compose 的 Postgres，主機名稱應填？", o: ["localhost", "127.0.0.1", "postgres（服務名稱）", "0.0.0.0"], a: 2, w: "同一個 compose 網路裡，服務彼此用服務名稱連線。" },
      { q: "哪一項屬於「轉換（Transform）」？", o: ["從 POS 下載 CSV", "把日期統一成 YYYY-MM-DD", "寫入 Postgres", "排程每天執行"], a: 1, w: "格式整理屬於轉換。" },
      { q: "報修表單最適合用哪種觸發方式？", o: ["每月手動匯入", "Webhook 即時觸發", "人工抄寫", "每年備份"], a: 1, w: "報修需要即時處理，用 Webhook。" }
    ],
    next: "表格資料進來了，但維修手冊和報價單還是 PDF。下一步用 Docling 讓文件也變成可查的知識。"
  },
  // ---------------------------------------------------------- 步驟 04
  {
    no: 4, id: "u04", phase: 2, tier: "實戰｜文件解析",
    title: "文件解析：讓 PDF 變成可查的知識",
    hook: "維修手冊寫了怎麼修，但 AI 讀不到 PDF 裡的表格，怎麼辦？",
    tags: "Docling、PDF、表格擷取、切塊、Embedding、pgvector",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "用 Docling 解析設備維修手冊與供應商報價單，保留標題與表格結構，切塊後存進 pgvector。",
    build: "manual_chunks 向量表，以及從報價單擷取出的零件價格表。",
    folder: "steps/step04-documents",
    tools: ["docling", "pgvector", "ollama"],
    xp: 150,
    sections: [
      { t: 0, title: "非結構化資料是企業最大的寶藏" },
      { t: 148, title: "Docling 是什麼、怎麼安裝" },
      { t: 264, title: "解析維修手冊：標題、段落、步驟" },
      { t: 388, title: "解析報價單：表格變資料列" },
      { t: 513, title: "切塊與向量化（nomic-embed-text）" },
      { t: 662, title: "相似度查詢：找出相關段落" }
    ],
    formula: "PDF → 結構化文件（標題／段落／表格）→ 切塊 → 向量 → 可檢索",
    commands: [
      "docker compose exec -T postgres psql -U rizhao -d rizhao < steps/step04-documents/schema.sql",
      ".venv/bin/python steps/step04-documents/ingest_docs.py  # Docling 解析＋切塊＋向量化",
      "bash steps/step04-documents/check.sh"
    ],
    checks: [
      "維修手冊解析出「出水量變小」排除步驟段落",
      "報價單表格轉成零件、單價、交期的資料列",
      "向量查詢「出水變小」第一名是正確段落"
    ],
    pitfalls: [
      "掃描檔 PDF 沒有文字層：要開 OCR，速度會慢很多。",
      "切塊太大：檢索不準；太小：失去上下文。手冊以小標題為單位切最穩。",
      "Embedding 模型換了，舊向量要全部重算。"
    ],
    pre: [
      { q: "為什麼不直接把整份 PDF 丟給模型？", a: "內容太長、成本高、容易忽略細節，而且每次都要重讀；先解析切塊，只取相關段落。" },
      { q: "表格為什麼特別難？", a: "一般文字擷取會把表格打散成一串文字，失去欄位對應。" },
      { q: "向量查詢解決什麼問題？", a: "用意思而不是關鍵字找段落，「出水變小」也能找到「流量不足」。" }
    ],
    terms: [
      { zh: "文件解析", en: "Document Parsing", m: "", d: "把 PDF、Word 等文件轉成有結構的文字與表格。" },
      { zh: "切塊", en: "Chunking", m: "", d: "把長文件切成適合檢索的小段。" },
      { zh: "向量嵌入", en: "Embedding", m: "", d: "把文字轉成一串數字，意思相近的文字數字也相近。" },
      { zh: "pgvector", en: "pgvector", m: "", d: "PostgreSQL 的向量擴充，讓資料庫能做相似度查詢。" }
    ],
    practice: {
      intro: "維修手冊共 24 頁，每頁約 600 字。切塊設定為每塊 400 字、重疊 100 字。",
      items: [
        { q: "全文約幾字？", a: 14400, tol: 0, hint: "24×600。" },
        { q: "每塊實際前進 300 字，大約會切成幾塊（無條件進位）？", a: 48, tol: 0, hint: "14400÷300＝48。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "文件解析做得好，後面的 RAG 與本體才有乾淨的原料。" },
      { h: "保留來源", b: "每個切塊都記錄檔名與頁碼，之後 AI 回答才能附上出處。" },
      { h: "RAG 不是終點", b: "RAG 像圖書館員幫你找資料，但它不懂「這台機器屬於哪家店、在不在保固」，那是本體的工作。" }
    ],
    quiz: [
      { q: "Docling 相對於一般 PDF 轉文字，最大優勢是？", o: ["比較快", "保留版面結構與表格", "可以翻譯", "可以生成圖片"], a: 1, w: "Docling 會辨識標題、段落、表格的結構。" },
      { q: "每個切塊都存檔名與頁碼，目的是？", o: ["節省空間", "讓答案可追溯", "加快向量計算", "壓縮檔案"], a: 1, w: "可追溯是企業最重視的能力之一。" },
      { q: "換了 Embedding 模型後要做什麼？", o: ["什麼都不用", "重新計算所有向量", "刪掉資料庫", "改 PDF"], a: 1, w: "不同模型的向量空間不相容。" }
    ],
    next: "資料和文件都有了，但它們之間沒有關係。下一步定義日光茶咖的本體：物件、關係、規則與動作。"
  },
  // ---------------------------------------------------------- 步驟 05
  {
    no: 5, id: "u05", phase: 2, tier: "實戰｜本體建模",
    title: "本體建模：定義業務的物件、關係與規則",
    hook: "「門店擁有咖啡機、工單需要水泵、水泵放在北倉」：怎麼讓 AI 也懂這句話？",
    tags: "Ontology、LinkML、物件、關係、規則、動作、Protégé",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "用 LinkML 寫下日光茶咖的本體：10 種物件、它們的關係、3 條業務規則與 4 個動作，並自動產生 Neo4j 約束。",
    build: "ontology/rizhao.yaml 本體定義檔，以及產生出來的 Neo4j 約束 Cypher。",
    folder: "steps/step05-ontology",
    tools: ["linkml", "protege", "neo4j"],
    xp: 200,
    sections: [
      { t: 0, title: "本體的三要素：物件、關係、規則與動作" },
      { t: 144, title: "從訪談結果找出物件" },
      { t: 252, title: "用 LinkML 寫物件與屬性" },
      { t: 371, title: "定義關係：擁有、需要、存放於" },
      { t: 492, title: "寫下規則與動作" },
      { t: 630, title: "驗證本體、產生 Neo4j 約束" }
    ],
    formula: "本體 ＝ 物件（名詞）＋ 關係（連結）＋ 規則（條件）＋ 動作（動詞）",
    commands: [
      "open ontology/rizhao.yaml  # 讀本體定義",
      ".venv/bin/python steps/step05-ontology/gen_ontology.py",
      "bash steps/step05-ontology/run.sh  # LinkML 驗證＋套用 Neo4j 約束",
      "bash steps/step05-ontology/check.sh"
    ],
    checks: [
      "本體通過 LinkML 驗證",
      "包含 Store、Equipment、Batch、WorkOrder、Part、Warehouse 等物件",
      "規則「同批次 30 天 ≥3 張工單 → 升級品保」寫在本體裡",
      "產生的約束 Cypher 能在 Neo4j 執行"
    ],
    pitfalls: [
      "把本體做成資料表的翻版：本體要描述業務語意，不是複製欄位。",
      "一開始就想涵蓋全公司：先只做報修這一條業務線，能跑再擴充。",
      "關係名稱不一致（has、擁有、owns 混用）：先定命名規則。"
    ],
    pre: [
      { q: "資料庫的外鍵和本體的關係有什麼不同？", a: "外鍵只說兩張表有關聯；本體關係有業務意義（擁有、需要、供應），並且能被規則和動作使用。" },
      { q: "為什麼規則要寫進本體，而不是寫在程式裡？", a: "寫在本體裡，業務人員看得懂、AI 也讀得到，規則改了不必改每支程式。" },
      { q: "中小企業一定要做本體嗎？", a: "不一定。流程簡單時用 Agent 加技能就夠；跨多個系統、需要多步推理與追溯時才值得做。" }
    ],
    terms: [
      { zh: "物件類型", en: "Object Type", m: "", d: "業務中的名詞，如門店、設備、工單。" },
      { zh: "連結類型", en: "Link Type", m: "", d: "物件之間有業務意義的關係，如「門店擁有設備」。" },
      { zh: "動作類型", en: "Action Type", m: "", d: "可以對物件執行、會改變狀態的操作，如「建立工單」。" },
      { zh: "LinkML", en: "Linked Data Modeling Language", m: "", d: "用 YAML 寫資料模型，可轉成 JSON Schema、SQL、圖資料庫等格式。" }
    ],
    practice: {
      intro: "日光茶咖有 12 家門店，每家平均 4 台設備；每台設備屬於一個批次，全公司共 9 個批次。",
      items: [
        { q: "「門店擁有設備」關係共有幾條？", a: 48, tol: 0, hint: "12×4。" },
        { q: "「設備屬於批次」關係共有幾條？", a: 48, tol: 0, hint: "每台設備一條。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "資料庫記錄發生了什麼；本體說明這代表什麼、下一步該做什麼。" },
      { h: "本體是老員工的經驗", b: "把散在系統和老員工腦中的業務知識整理成結構，新人和 AI 都能更快上手。" },
      { h: "四層選型", b: "分類表（Taxonomy）→ 語意層（Semantic Layer）→ 本體（Ontology）→ 知識圖譜（Knowledge Graph），依需要往上加，不是一次做滿。" }
    ],
    quiz: [
      { q: "「保固期內免費更換」屬於本體的哪個要素？", o: ["物件", "關係", "規則", "屬性"], a: 2, w: "這是業務條件判斷，屬於規則。" },
      { q: "「調撥零件」屬於？", o: ["物件", "動作", "關係", "資料表"], a: 1, w: "會改變狀態的操作是動作。" },
      { q: "為什麼先只做報修這條業務線？", o: ["工具限制", "先證明價值再擴充，降低風險", "本體只能有一條", "法規要求"], a: 1, w: "從最小可用範圍開始，驗證後再擴大。" }
    ],
    next: "本體定義好了。下一步把 PostgreSQL 的表格真的變成 Neo4j 裡會說業務語言的物件。"
  },
  // ---------------------------------------------------------- 步驟 06
  {
    no: 6, id: "u06", phase: 2, tier: "實戰｜表格變物件",
    title: "從表格到物件：把資料映射進知識圖譜",
    hook: "Palantir 怎麼把一堆檔案變成物件？我們用 60 行 Python 做一次。",
    tags: "Neo4j、Cypher、資料映射、知識圖譜、資料血緣",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "寫一條管線，依本體把 PostgreSQL 的表格映射成 Neo4j 的節點與關係，並用 Cypher 沿著關係查詢。",
    build: "Neo4j 中完整的日光茶咖知識圖譜：門店、設備、批次、工單、零件、倉庫、供應商。",
    folder: "steps/step06-objects",
    tools: ["neo4j", "postgresql", "n8n"],
    xp: 200,
    sections: [
      { t: 0, title: "Foundry 的「檔案變物件」在做什麼" },
      { t: 146, title: "映射設定：哪個欄位變哪個屬性" },
      { t: 264, title: "寫入節點：MERGE 避免重複" },
      { t: 391, title: "寫入關係" },
      { t: 515, title: "Cypher 查詢：從中山店走到北倉水泵" },
      { t: 648, title: "在 Neo4j Browser 看見批次 B2026-07" }
    ],
    formula: "資料表的列 → 物件；外鍵 → 關係；欄位 → 屬性；每個物件記住它的來源",
    commands: [
      ".venv/bin/python steps/step06-objects/build_graph.py",
      "open http://localhost:7474  # Neo4j Browser",
      "# MATCH p=(:Store {name:'中山店'})<-[:INSTALLED_AT]-(:Equipment)-[:OF_BATCH]->(:Batch) RETURN p",
      "bash steps/step06-objects/check.sh"
    ],
    checks: [
      "Neo4j 有 12 個 Store 節點與對應的 Equipment",
      "能從「中山店」經設備走到批次 B2026-07",
      "能查到北倉的水泵庫存",
      "重跑管線不會產生重複節點"
    ],
    pitfalls: [
      "用 CREATE 不用 MERGE：重跑一次節點就加倍。",
      "沒先建唯一約束：MERGE 會很慢，也可能重複。",
      "忘了記錄來源表與時間：出錯時追不回資料從哪裡來。"
    ],
    pre: [
      { q: "為什麼用圖資料庫存本體，而不是繼續用關聯式資料庫？", a: "多層關係查詢（門店→設備→批次→其他門店）在圖資料庫裡直觀又快。" },
      { q: "MERGE 和 CREATE 差在哪？", a: "MERGE 先找、找不到才建立，重跑不會重複；CREATE 每次都新增。" },
      { q: "資料血緣（lineage）有什麼用？", a: "知道每個物件來自哪張表、哪次匯入，出錯時能定位問題。" }
    ],
    terms: [
      { zh: "知識圖譜", en: "Knowledge Graph", m: "", d: "用節點和關係表示實體與它們之間連結的資料結構。" },
      { zh: "Cypher", en: "Cypher", m: "", d: "Neo4j 的查詢語言，用 (a)-[:REL]->(b) 描述圖形樣式。" },
      { zh: "資料血緣", en: "Data Lineage", m: "", d: "資料從來源到目前狀態的完整路徑紀錄。" }
    ],
    practice: {
      intro: "批次 B2026-07 共有 6 台 X2 咖啡機，分在 6 家門店。最近 30 天有 4 家門店報修共 5 張工單。",
      items: [
        { q: "這個批次有幾家門店的機器還沒報修？", a: 2, tol: 0, hint: "6－4。" },
        { q: "若規則門檻是 30 天內 ≥3 張工單，超過門檻幾張？", a: 2, tol: 0, hint: "5－3。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "表格告訴你有哪些資料；圖告訴你資料之間怎麼走。" },
      { h: "多步推理", b: "門店 → 設備 → 型號、批次、保固 → 歷史工單 → 零件 → 倉庫庫存，這條路就是 Agent 要走的路。" },
      { h: "這一步你做到了", b: "你親手做了一次 Foundry 的核心動作：把原始資料變成有業務語意的物件。" }
    ],
    quiz: [
      { q: "要找「同批次的其他門店」，最適合的查詢方式是？", o: ["全文搜尋", "沿著圖的關係走", "向量相似度", "人工翻 Excel"], a: 1, w: "門店→設備→批次→設備→門店，是典型的圖查詢。" },
      { q: "重跑匯入管線後節點數變兩倍，最可能的原因？", o: ["Neo4j 壞了", "用了 CREATE 而不是 MERGE", "資料太多", "密碼錯誤"], a: 1, w: "MERGE 才能保證重跑結果一致。" },
      { q: "唯一約束的作用是？", o: ["加密資料", "保證某屬性不重複並加速查找", "備份", "壓縮"], a: 1, w: "約束同時帶來索引，MERGE 會快很多。" }
    ],
    next: "知識圖譜完成。下一步請本地 LLM 沿著本體回答問題，而且每個答案都附上出處。"
  },
  // ---------------------------------------------------------- 步驟 07
  {
    no: 7, id: "u07", phase: 3, tier: "實戰｜本地 LLM＋GraphRAG",
    title: "本地 LLM＋GraphRAG：會附出處的 AI 助理",
    hook: "同樣問「中山店咖啡機出水變小怎麼辦」，沒有本體的 AI 叫你清濾網，有本體的 AI 叫你換水泵。",
    tags: "Ollama、GraphRAG、Cypher 範本、可追溯、Llama 3.2",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "做一個問答程式：從問題找出實體、用 Cypher 範本取子圖、加上手冊段落，交給本地模型回答並附上引用的物件 ID。",
    build: "ask.py 問答程式，回答附出處（工單、批次、手冊頁碼）。",
    folder: "steps/step07-graphrag",
    tools: ["ollama", "neo4j", "pgvector", "neo4j-graphrag"],
    xp: 250,
    sections: [
      { t: 0, title: "沒有本體的 AI 會怎麼回答" },
      { t: 120, title: "GraphRAG 的四個步驟" },
      { t: 270, title: "找實體：從問題對應到門店與設備" },
      { t: 420, title: "取子圖：用固定 Cypher 範本" },
      { t: 570, title: "組合提示詞、呼叫本地模型" },
      { t: 720, title: "驗證：答案附上可追溯的出處" }
    ],
    formula: "問題 → 實體 → 子圖（＋手冊段落）→ 模型 → 附出處的答案",
    commands: [
      ".venv/bin/python steps/step07-graphrag/ask.py \"中山店 X2 出水變小怎麼辦？\"",
      ".venv/bin/python steps/step07-graphrag/ask.py \"B2026-07 有哪些工單？\" --no-llm  # 只看取回的子圖",
      "bash steps/step07-graphrag/check.sh"
    ],
    checks: [
      "回答提到保固狀態與北倉水泵庫存",
      "回答附上引用的工單 ID 或批次 ID",
      "回答附上手冊段落與頁碼"
    ],
    pitfalls: [
      "讓模型自由產生 Cypher：小模型常寫錯；先用固定範本，穩定後再開放。",
      "子圖太大塞爆上下文：只取兩層內、與問題相關的節點。",
      "模型編造工單編號：提示詞要求只能引用給定的 ID，並在程式端核對。"
    ],
    pre: [
      { q: "為什麼要用本地模型？", a: "資料不出公司，符合個資與營業秘密要求，成本也固定。" },
      { q: "GraphRAG 和一般 RAG 差在哪？", a: "一般 RAG 找相似段落；GraphRAG 沿著物件關係取得結構化事實，能做多步推理。" },
      { q: "「可追溯」為什麼重要？", a: "企業要能檢查 AI 查了哪些資料、依據是什麼，出錯時才能定位。" }
    ],
    terms: [
      { zh: "檢索增強生成", en: "RAG", m: "", d: "先檢索相關資料，再交給模型生成答案。" },
      { zh: "圖檢索增強生成", en: "GraphRAG", m: "", d: "以知識圖譜的子圖作為模型的檢索來源。" },
      { zh: "本地推論", en: "Local Inference", m: "", d: "模型在自己的電腦或伺服器上執行，資料不送到外部。" },
      { zh: "臺灣在地模型", en: "TAIDE / Breeze", m: "", d: "國科會 TAIDE 與聯發科創新基地 Breeze，以繁體中文與台灣語境強化的開放模型。" }
    ],
    practice: {
      intro: "本地模型每秒產生 25 個 token；一個回答平均 300 個 token，加上讀取提示詞約 2 秒。",
      items: [
        { q: "一個回答大約要幾秒？", a: 14, tol: 0.1, hint: "300÷25＋2。" },
        { q: "店長們每天共問 50 題，模型每天總共運算幾分鐘？", a: 11.67, tol: 0.1, hint: "50×14÷60。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "本體讓 AI 從「給通用建議」變成「依你公司的事實給建議」。" },
      { h: "本體的五個好處", b: "理解業務、多步關聯推理、在範圍內降低臆測、提出建議或執行動作、追溯處理歷程。" },
      { h: "模型選擇", b: "先用小模型把流程做對；需要更好的中文時換 TAIDE、Breeze 或更大的模型，流程不用改。" }
    ],
    quiz: [
      { q: "GraphRAG 的第一步是？", o: ["呼叫模型", "從問題找出實體", "畫圖", "訓練模型"], a: 1, w: "先知道問題在講哪家店、哪台機器，才能取子圖。" },
      { q: "為什麼先用固定 Cypher 範本？", o: ["比較好看", "小模型自由產生查詢容易出錯", "Neo4j 規定", "比較快下載"], a: 1, w: "固定範本讓結果穩定可測試。" },
      { q: "程式端核對模型引用的 ID，是為了防止？", o: ["當機", "模型編造不存在的工單", "網路中斷", "記憶體不足"], a: 1, w: "這是降低幻覺、保證可追溯的關鍵。" }
    ],
    next: "AI 會回答了。下一步讓它動手：透過 MCP 提出「建工單、調零件、升級品保」，人審核後才執行。"
  },
  // ---------------------------------------------------------- 步驟 08
  {
    no: 8, id: "u08", phase: 3, tier: "進階｜Agent 與動作",
    title: "Agent 與動作：會提案、等人審核的 AI",
    hook: "讓 AI 建工單、調零件很可怕？關鍵在「提案」和「審核」分開。",
    tags: "MCP、Agent、Tool Calling、Human-in-the-loop、稽核紀錄、規則引擎",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "寫一個 MCP server，把本體動作變成 AI 可呼叫的工具；動作預設只提案，人審核後才寫入，並全程留下稽核紀錄。",
    build: "MCP server（查詢與四個動作）、Agent 迴圈、批次異常規則引擎、稽核紀錄表。",
    folder: "steps/step08-agent-actions",
    tools: ["mcp", "pydantic-ai", "ollama", "neo4j"],
    xp: 300,
    sections: [
      { t: 0, title: "從回答問題到採取行動" },
      { t: 120, title: "MCP：讓 AI 用標準方式呼叫工具" },
      { t: 270, title: "把本體動作寫成 MCP 工具" },
      { t: 450, title: "提案模式與人工審核" },
      { t: 600, title: "規則引擎：自動抓出批次 B2026-07" },
      { t: 750, title: "稽核紀錄：誰、何時、做了什麼" }
    ],
    formula: "觀察 → 提案 → 人審核 → 執行 → 記錄（每一步都可追溯）",
    commands: [
      ".venv/bin/python steps/step08-agent-actions/rule_engine.py  # 掃描批次異常、產生提案",
      ".venv/bin/python steps/step08-agent-actions/agent.py \"查詢零件 PT01 的庫存\"",
      ".venv/bin/python steps/step08-agent-actions/approve.py approve 1 --by 品保-王經理  # 人工核准",
      "bash steps/step08-agent-actions/check.sh"
    ],
    checks: [
      "規則引擎偵測到 B2026-07 並產生升級品保提案",
      "Agent 呼叫 create_work_order 時只產生提案，未審核前資料不變",
      "審核通過後工單寫入，稽核表留下紀錄"
    ],
    pitfalls: [
      "一開始就給 Agent 寫入權限：先只讀、再提案、最後才逐步開放自動執行。",
      "工具說明寫得太模糊：模型會選錯工具；每個工具寫清楚何時用、參數意義。",
      "稽核紀錄只記結果：要記下輸入、呼叫的工具、參數與審核者。"
    ],
    pre: [
      { q: "MCP 解決了什麼問題？", a: "提供統一的方式讓各種模型與應用呼叫工具，不用為每個模型各寫一套串接。" },
      { q: "為什麼動作要先「提案」？", a: "讓人保有最終決定權，在信任建立前避免錯誤直接影響營運。" },
      { q: "規則引擎和 Agent 有什麼分工？", a: "明確條件（30 天 ≥3 張）用規則引擎穩定偵測；需要理解語言與判斷時才交給 Agent。" }
    ],
    terms: [
      { zh: "模型情境協定", en: "Model Context Protocol, MCP", m: "", d: "讓 AI 應用以標準方式連接工具與資料來源的開放協定。" },
      { zh: "工具呼叫", en: "Tool Calling", m: "", d: "模型輸出結構化的工具名稱與參數，由程式實際執行。" },
      { zh: "人在迴路中", en: "Human-in-the-loop", m: "", d: "關鍵步驟由人確認後才執行。" },
      { zh: "稽核紀錄", en: "Audit Log", m: "", d: "完整記錄誰在何時以什麼依據做了什麼。" }
    ],
    practice: {
      intro: "上線第一個月，Agent 共產生 40 個提案，店長核准 34 個、退回 6 個。",
      items: [
        { q: "核准率是幾 %？", a: 85, tol: 0.1, hint: "34÷40。" },
        { q: "若要求核准率 ≥95% 才開放自動執行，40 個提案中最多能被退回幾個？", a: 2, tol: 0, hint: "40×5%＝2。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "從最小自主單元開始：先證明會讀、再讓它提案、最後才逐步授權執行。" },
      { h: "七種設計模式", b: "提示鏈、路由、平行化、協調者與執行者、評估與優化、自主 Agent、多 Agent；能用簡單模式就不用複雜的。" },
      { h: "這一步你做到了", b: "平台第一次能「做事」，而且每件事都留下紀錄。" }
    ],
    quiz: [
      { q: "在本課程中，Agent 呼叫 create_work_order 後會發生什麼？", o: ["立刻寫入資料庫", "產生提案，等人審核", "直接通知廠商", "什麼都不做"], a: 1, w: "提案與執行分開，是人在迴路中的設計。" },
      { q: "「同批次 30 天 ≥3 張工單」最適合由誰偵測？", o: ["大型模型", "規則引擎", "店長手動", "客戶"], a: 1, w: "明確條件用規則，穩定又便宜。" },
      { q: "稽核紀錄至少要包含？", o: ["只有結果", "輸入、工具、參數、審核者與時間", "只有時間", "只有使用者名稱"], a: 1, w: "完整紀錄才能追溯與究責。" }
    ],
    next: "平台會思考也會提案了。下一步做店長看得到的介面，並用 LINE 通知相關人員。"
  },
  // ---------------------------------------------------------- 步驟 09
  {
    no: 9, id: "u09", phase: 4, tier: "實戰｜介面與通知",
    title: "介面與通知：讓店長真的用得到",
    hook: "做得再好，店長不打開就等於沒有。介面要放在他們每天會看的地方。",
    tags: "NocoDB、Metabase、LINE Messaging API、儀表板、通知",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "用 NocoDB 做店長的工單表單介面、用 Metabase 做總部儀表板，並用 LINE Messaging API 推播升級通知。",
    build: "店長工單介面、總部營運儀表板、LINE 推播腳本（預設試跑模式）。",
    folder: "steps/step09-apps",
    tools: ["nocodb", "metabase", "line-messaging-api", "n8n"],
    xp: 200,
    sections: [
      { t: 0, title: "誰會用、在哪裡用、多久用一次" },
      { t: 120, title: "NocoDB：把資料表變成好用的表單" },
      { t: 300, title: "Metabase：銷售與工單儀表板" },
      { t: 480, title: "LINE 官方帳號與 Messaging API" },
      { t: 630, title: "用 n8n 把提案送到店長 LINE" },
      { t: 780, title: "試跑模式與正式上線" }
    ],
    formula: "對的人 × 對的時間 × 對的地方 ＝ 會被使用的系統",
    commands: [
      "docker compose --profile core --profile apps up -d",
      ".venv/bin/python steps/step09-apps/setup_apps.py",
      "open http://localhost:8081  # NocoDB",
      "open http://localhost:3000  # Metabase",
      ".venv/bin/python steps/step09-apps/line_push.py batch_alert  # 沒有 token 時只印出 payload",
      "bash steps/step09-apps/check.sh"
    ],
    checks: [
      "NocoDB 連上 Postgres，看得到工單表",
      "Metabase 儀表板顯示各店銷售與工單數",
      "LINE 推播試跑印出正確訊息內容"
    ],
    pitfalls: [
      "LINE Notify 已停止服務：改用 LINE 官方帳號的 Messaging API。",
      "channel token 寫進程式碼：一律放 .env，不要進版本控制。",
      "儀表板塞太多圖：每個角色只放三個最重要的數字。"
    ],
    pre: [
      { q: "為什麼通知要用 LINE？", a: "台灣店長每天都在用 LINE，訊息送到他們本來就會看的地方，採用率最高。" },
      { q: "NocoDB 和 Metabase 分工？", a: "NocoDB 讓人填寫與編輯資料；Metabase 專門做查詢與圖表。" },
      { q: "為什麼要有試跑模式？", a: "開發測試時不會真的發訊息打擾店長。" }
    ],
    terms: [
      { zh: "LINE 訊息 API", en: "LINE Messaging API", m: "", d: "LINE 官方帳號用來主動推播與接收訊息的介面。" },
      { zh: "儀表板", en: "Dashboard", m: "", d: "把關鍵指標集中呈現的頁面。" },
      { zh: "試跑模式", en: "Dry Run", m: "", d: "完整執行流程但不產生實際副作用。" }
    ],
    practice: {
      intro: "LINE 官方帳號免費方案每月可發 200 則推播訊息。日光茶咖每月約 60 張工單，每張平均通知 3 人。",
      items: [
        { q: "每月需要幾則推播？", a: 180, tol: 0, hint: "60×3。" },
        { q: "離免費額度還剩幾則？", a: 20, tol: 0, hint: "200－180；方案內容以 LINE 官方公告為準。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "把系統放進使用者既有的習慣裡，而不是要使用者改習慣。" },
      { h: "角色化介面", b: "店長看自己店的工單、區經理看區域趨勢、品保看批次異常、總部看全公司。" },
      { h: "這一步你做到了", b: "平台從工程師的玩具，變成店長每天會用的工具。" }
    ],
    quiz: [
      { q: "要讓店長填寫與修改工單，最適合哪個工具？", o: ["Metabase", "NocoDB", "Neo4j Browser", "Ollama"], a: 1, w: "NocoDB 把資料表變成像試算表的介面。" },
      { q: "LINE channel token 應該放在哪裡？", o: ["程式碼裡", ".env 環境變數", "網站首頁", "LINE 群組"], a: 1, w: "機密一律放環境變數，不進版本控制。" },
      { q: "儀表板設計原則是？", o: ["越多圖越好", "每個角色只放最重要的幾個數字", "全部用表格", "只給工程師看"], a: 1, w: "少即是多，讓人一眼看懂。" }
    ],
    next: "最後一步：權限、追蹤、評測與個資檢查。做完就能交付給日光茶咖。"
  },
  // ---------------------------------------------------------- 步驟 10
  {
    no: 10, id: "u10", phase: 4, tier: "進階｜治理與交付",
    title: "治理、評測與交付：讓主管放心上線",
    hook: "主管最後只問三件事：安不安全？準不準？值不值得？",
    tags: "Keycloak、Arize Phoenix、promptfoo、Langfuse、個資法、交付清單、ROI",
    status: "planned", estDur: "約 15 分鐘", segWord: "步驟",
    goal: "加上角色權限、Agent 呼叫追蹤、自動化評測與個資掃描，整理交付清單並計算投資報酬。",
    build: "Keycloak 角色（店長、區經理、品保、FDE）、Phoenix 追蹤、promptfoo 評測報告、個資掃描、交付清單。",
    folder: "steps/step10-governance",
    tools: ["keycloak", "phoenix", "promptfoo", "langfuse"],
    xp: 300,
    sections: [
      { t: 0, title: "主管的三個問題" },
      { t: 120, title: "Keycloak：誰能看什麼、做什麼" },
      { t: 300, title: "Phoenix：看見 Agent 的每一步" },
      { t: 450, title: "promptfoo：用標準答案自動評測" },
      { t: 600, title: "個資掃描與遮罩" },
      { t: 720, title: "交付清單與投資報酬" }
    ],
    formula: "可上線 ＝ 權限 ＋ 可追蹤 ＋ 可評測 ＋ 合規 ＋ 算得出 ROI",
    commands: [
      "docker compose --profile core --profile gov up -d",
      "open http://localhost:8180  # Keycloak",
      "TRACING=1 .venv/bin/python steps/step08-agent-actions/agent.py \"查詢零件 PT01 的庫存\"",
      "open http://localhost:6006  # Phoenix 追蹤",
      "cd steps/step10-governance && npx promptfoo@latest eval -c promptfooconfig.yaml --no-cache && cd -",
      ".venv/bin/python steps/step10-governance/pii_scan.py gate",
      "bash steps/step10-governance/check.sh"
    ],
    checks: [
      "Keycloak realm 有四個角色：店長、區經理、品保、FDE",
      "Phoenix 看得到 Agent 每次呼叫的工具與耗時",
      "promptfoo 至少 5 個測試案例全部通過",
      "個資掃描沒有未遮罩的手機號碼或身分證字號",
      "DELIVERY_CHECKLIST.md 每一項都打勾"
    ],
    pitfalls: [
      "評測只測「答得好不好」：也要測「不該做的事有沒有拒絕」。",
      "追蹤紀錄裡存了個資：送進追蹤系統前先遮罩。",
      "交付後沒人維護：交付清單要寫明負責人、更新頻率與備份方式。"
    ],
    pre: [
      { q: "為什麼權限要細到門店？", a: "店長只該看自己店的資料，這是個資保護與營業秘密的基本要求。" },
      { q: "評測框架為什麼是取得主管信任的關鍵？", a: "用標準答案量化 AI 表現，主管看到的是數字，而不是感覺。" },
      { q: "台灣企業導入 AI 要注意哪條法規？", a: "個人資料保護法：蒐集、處理、利用個資要有特定目的，並做好安全維護。" }
    ],
    terms: [
      { zh: "身分與存取管理", en: "IAM", m: "", d: "管理使用者身分、角色與權限的系統，例如 Keycloak。" },
      { zh: "可觀測性", en: "Observability", m: "", d: "從追蹤、紀錄與指標了解系統內部發生了什麼。" },
      { zh: "評測", en: "Evaluation", m: "", d: "用固定測試案例與標準答案，量化 AI 系統的表現。" },
      { zh: "投資報酬率", en: "ROI", m: "", d: "（效益－成本）÷ 成本。" }
    ],
    practice: {
      intro: "平台第一年成本 30 萬元。效益：每月省下店長 15 小時（時薪 300 元），批次異常提早發現每年避免 40 萬元損失。",
      items: [
        { q: "一年省下的人力成本是多少萬元？", a: 5.4, tol: 0.05, hint: "15×300×12＝54,000 元。" },
        { q: "第一年 ROI 是幾 %？", a: 51.33, tol: 0.5, hint: "(5.4＋40－30)÷30。" }
      ]
    },
    notes: [
      { h: "一句話記住", b: "能上線的 AI 不只要聰明，還要安全、可追蹤、可評測、算得出價值。" },
      { h: "讓自己可以被取代", b: "好的 FDE 把知識留在平台、文件與交付清單裡，客戶團隊自己就能維護。" },
      { h: "恭喜完成", b: "你已經從零蓋出一座輕量版 Palantir，並具備把它交付給客戶的能力。" }
    ],
    quiz: [
      { q: "下列哪個工具負責「誰能看什麼」？", o: ["promptfoo", "Keycloak", "Phoenix", "Ollama"], a: 1, w: "Keycloak 負責身分與權限。" },
      { q: "評測案例除了正確答案，還應該測？", o: ["字型", "不該做的事是否會拒絕", "顏色", "下載速度"], a: 1, w: "安全邊界也是評測的一部分。" },
      { q: "送資料進追蹤系統前應該先？", o: ["壓縮", "遮罩個資", "翻譯", "刪除全部"], a: 1, w: "追蹤紀錄也是資料，同樣受個資法規範。" }
    ],
    next: "課程完成！回到能力地圖，看看哪些能力還沒點亮，挑一個深入練習，或換成你自己的公司情境再做一次。"
  }
];
