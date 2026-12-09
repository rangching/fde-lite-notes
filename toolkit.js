window.TOOLKIT = {
  "updated": "2026-12-09",
  "layers": [
    {
      "id": "infra",
      "name": "基礎設施",
      "palantir": "Apollo",
      "icon": "🏗️",
      "desc": "把整套平台用容器打包、加密連線並穩定部署到門市與總部機器上。"
    },
    {
      "id": "integrate",
      "name": "資料整合與自動化",
      "palantir": "Data Connection、Pipeline Builder",
      "icon": "🔌",
      "desc": "從 POS、Excel、表單與 LINE 等來源把資料接進來，並用工作流程自動搬運與通知。"
    },
    {
      "id": "store",
      "name": "儲存與轉換",
      "palantir": "Datasets",
      "icon": "🗄️",
      "desc": "存放營運資料，並用 SQL 轉換成乾淨、可重複產生的資料集。"
    },
    {
      "id": "docs",
      "name": "文件解析",
      "palantir": "非結構化資料擷取",
      "icon": "📄",
      "desc": "把 PDF、掃描檔與 SOP 轉成結構化文字與表格，供後續建模與檢索。"
    },
    {
      "id": "ontology",
      "name": "本體與知識圖譜",
      "palantir": "Ontology",
      "icon": "🕸️",
      "desc": "定義門市、品項、供應商等物件與關係，並存成可查詢的知識圖譜。"
    },
    {
      "id": "semantic",
      "name": "語意層與指標",
      "palantir": "Ontology 指標／函式",
      "icon": "📐",
      "desc": "把營收、毛利、報廢率等指標定義一次，讓報表與 AI 都用同一套口徑。"
    },
    {
      "id": "models",
      "name": "模型與推論",
      "palantir": "AIP 模型層",
      "icon": "🧠",
      "desc": "在本機或內網執行開放權重模型，資料不必送出公司。"
    },
    {
      "id": "retrieve",
      "name": "向量檢索",
      "palantir": "—",
      "icon": "🔎",
      "desc": "把文件與資料切片後做向量索引，支援語意搜尋與 RAG。"
    },
    {
      "id": "agent",
      "name": "Agent 與工具呼叫",
      "palantir": "AIP Logic、Actions",
      "icon": "🤖",
      "desc": "讓 LLM 透過受控的工具與動作查資料、改資料、觸發流程。"
    },
    {
      "id": "apps",
      "name": "應用介面",
      "palantir": "Workshop、Quiver、Contour",
      "icon": "🖥️",
      "desc": "給店長與總部用的表單、看板與分析介面。"
    },
    {
      "id": "govern",
      "name": "治理、評測與可觀測",
      "palantir": "權限、Lineage、AIP Evals",
      "icon": "🛡️",
      "desc": "管理誰能看什麼、追蹤資料血緣，並評測與監控 AI 的品質。"
    },
    {
      "id": "design",
      "name": "訪談與設計",
      "palantir": "FDE 現場工作",
      "icon": "✏️",
      "desc": "在現場把流程畫出來、對齊需求，再轉成系統設計。"
    }
  ],
  "tools": [
    {
      "id": "docker-compose",
      "name": "Docker Compose",
      "layer": "infra",
      "role": "用一份 compose.yaml 同時啟動日光茶咖平台的 Postgres、n8n、Neo4j、Ollama 等所有服務。",
      "desc": "用 YAML 定義並一鍵啟停多容器應用的工具。",
      "url": "https://docs.docker.com/compose/",
      "docs": "https://docs.docker.com/compose/",
      "github": "https://github.com/docker/compose",
      "license": "Apache-2.0",
      "origin": "Docker, Inc.（美國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        1
      ],
      "alt": [
        "Podman Compose",
        "Kubernetes"
      ],
      "note": "Compose 規格與 CLI 為開源；Docker Desktop 對大型企業（員工 250 人以上或年營收逾 1,000 萬美元）需付費訂閱，中小企業多半免費，但請自行確認。可改用 Docker Engine 或 Podman。"
    },
    {
      "id": "caddy",
      "name": "Caddy",
      "layer": "infra",
      "role": "為內部網頁（n8n、Metabase、NocoDB）提供自動 HTTPS 的反向代理。",
      "desc": "預設自動申請與續期憑證的 Web 伺服器與反向代理。",
      "url": "https://caddyserver.com/",
      "docs": "https://caddyserver.com/docs/",
      "github": "https://github.com/caddyserver/caddy",
      "license": "Apache-2.0",
      "origin": "Stack Holdings GmbH 與社群（原創者 Matt Holt，美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Traefik",
        "Nginx"
      ],
      "note": ""
    },
    {
      "id": "tailscale",
      "name": "Tailscale",
      "layer": "infra",
      "role": "讓總部與各門市的電腦用加密私網互通，不必開對外連接埠。",
      "desc": "以 WireGuard 為基礎的零設定 VPN 網狀網路。",
      "url": "https://tailscale.com/",
      "docs": "https://tailscale.com/kb",
      "github": "https://github.com/tailscale/tailscale",
      "license": "BSD-3-Clause（用戶端；協調伺服器為商業服務）",
      "origin": "Tailscale Inc.（加拿大）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Headscale",
        "WireGuard"
      ],
      "note": "用戶端開源，但預設的協調伺服器是商業 SaaS（個人免費、商用依方案）；想完全自管可用社群專案 Headscale。"
    },
    {
      "id": "postgresql",
      "name": "PostgreSQL",
      "layer": "infra",
      "role": "日光茶咖平台的主資料庫，存門市、訂單、庫存與向量。",
      "desc": "功能完整的開源關聯式資料庫。",
      "url": "https://www.postgresql.org/",
      "docs": "https://www.postgresql.org/docs/",
      "github": "https://github.com/postgres/postgres",
      "license": "PostgreSQL License",
      "origin": "PostgreSQL Global Development Group（全球社群）",
      "difficulty": 1,
      "core": true,
      "steps": [
        1,
        3
      ],
      "alt": [
        "MySQL／MariaDB",
        "SQLite"
      ],
      "note": ""
    },
    {
      "id": "n8n",
      "name": "n8n",
      "layer": "integrate",
      "role": "串接 POS 匯出檔、Google 試算表與 LINE，並排程執行資料清理與通知。",
      "desc": "可自架的視覺化工作流程自動化平台。",
      "url": "https://n8n.io/",
      "docs": "https://docs.n8n.io/",
      "github": "https://github.com/n8n-io/n8n",
      "license": "Sustainable Use License（含 Enterprise 部分）",
      "origin": "n8n GmbH（德國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        1,
        3,
        6
      ],
      "alt": [
        "Node-RED",
        "Apache Hop",
        "Apache Airflow"
      ],
      "note": "n8n 屬 fair-code，並非 OSI 定義的開源；自用或內部使用可免費，但不得把它當成產品轉售給客戶託管。FDE 替客戶部署前請先讀授權條款。"
    },
    {
      "id": "airbyte",
      "name": "Airbyte",
      "layer": "integrate",
      "role": "需要從多個 SaaS 或資料庫定期同步到 Postgres 時使用的連接器平台。",
      "desc": "擁有大量連接器的資料搬運（ELT）平台。",
      "url": "https://airbyte.com/",
      "docs": "https://docs.airbyte.com/",
      "github": "https://github.com/airbytehq/airbyte",
      "license": "Elastic License 2.0（核心）與 MIT（部分連接器）",
      "origin": "Airbyte, Inc.（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "dlt",
        "n8n"
      ],
      "note": "核心平台為 ELv2，非 OSI 開源；不得把它當託管服務提供給第三方。"
    },
    {
      "id": "dlt",
      "name": "dlt",
      "layer": "integrate",
      "role": "用幾行 Python 把 POS 的 API 資料載入 Postgres，並自動處理結構變動。",
      "desc": "輕量的 Python 資料載入函式庫。",
      "url": "https://dlthub.com/",
      "docs": "https://dlthub.com/docs",
      "github": "https://github.com/dlt-hub/dlt",
      "license": "Apache-2.0",
      "origin": "dltHub（德國柏林、美國紐約）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Airbyte",
        "n8n"
      ],
      "note": ""
    },
    {
      "id": "apache-hop",
      "name": "Apache Hop",
      "layer": "integrate",
      "role": "給偏好圖形介面的資料人員設計大型 ETL 流程。",
      "desc": "以視覺化設計 ETL 管線與工作流程的 Apache 專案。",
      "url": "https://hop.apache.org/",
      "docs": "https://hop.apache.org/manual/latest/",
      "github": "https://github.com/apache/hop",
      "license": "Apache-2.0",
      "origin": "Apache Software Foundation（美國，社群治理）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "n8n",
        "Node-RED"
      ],
      "note": ""
    },
    {
      "id": "node-red",
      "name": "Node-RED",
      "layer": "integrate",
      "role": "連接門市的 IoT 感測器（冰箱溫度、咖啡機）並轉成事件。",
      "desc": "以流程圖連接硬體、API 與服務的低程式碼工具。",
      "url": "https://nodered.org/",
      "docs": "https://nodered.org/docs/",
      "github": "https://github.com/node-red/node-red",
      "license": "Apache-2.0",
      "origin": "OpenJS Foundation（美國；原由 IBM 發起）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "n8n",
        "Apache Hop"
      ],
      "note": ""
    },
    {
      "id": "line-messaging-api",
      "name": "LINE Messaging API",
      "layer": "integrate",
      "role": "把庫存警示與每日報告推播給店長的 LINE 群組或官方帳號。",
      "desc": "LINE 官方帳號的訊息收發介面，支援推播與 Webhook。",
      "url": "https://developers.line.biz/en/services/messaging-api/",
      "docs": "https://developers.line.biz/en/docs/messaging-api/",
      "github": "https://github.com/line/line-bot-sdk-python",
      "license": "專有服務（SDK 為 Apache-2.0）",
      "origin": "LY Corporation（日本）",
      "difficulty": 2,
      "core": true,
      "steps": [
        9
      ],
      "alt": [
        "Email／SMTP",
        "Telegram Bot API"
      ],
      "note": "LINE Notify 已於 2025 年 3 月 31 日終止服務，請改用官方帳號的 Messaging API；推播有每月免費則數限制，超量需付費，並非開源服務。"
    },
    {
      "id": "postgresql-store",
      "name": "PostgreSQL（資料集）",
      "layer": "store",
      "role": "存放經清理的訂單、庫存與商品表，作為平台的資料集層。",
      "desc": "同上，這裡扮演資料集與分析儲存。",
      "url": "https://www.postgresql.org/",
      "docs": "https://www.postgresql.org/docs/",
      "github": "https://github.com/postgres/postgres",
      "license": "PostgreSQL License",
      "origin": "PostgreSQL Global Development Group（全球社群）",
      "difficulty": 1,
      "core": true,
      "steps": [
        3,
        6
      ],
      "alt": [
        "DuckDB",
        "MariaDB"
      ],
      "note": ""
    },
    {
      "id": "duckdb",
      "name": "DuckDB",
      "layer": "store",
      "role": "在筆電上直接用 SQL 分析各門市匯出的大型 CSV 或 Parquet。",
      "desc": "嵌入式的分析型資料庫。",
      "url": "https://duckdb.org/",
      "docs": "https://duckdb.org/docs/",
      "github": "https://github.com/duckdb/duckdb",
      "license": "MIT",
      "origin": "DuckDB Foundation 與 DuckDB Labs（荷蘭）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "PostgreSQL",
        "ClickHouse"
      ],
      "note": ""
    },
    {
      "id": "dbt-core",
      "name": "dbt Core",
      "layer": "store",
      "role": "用 SQL 模型把原始 POS 資料轉成日營收、品項毛利等乾淨資料表。",
      "desc": "以 SQL 與版本控制管理資料轉換的框架。",
      "url": "https://www.getdbt.com/",
      "docs": "https://docs.getdbt.com/",
      "github": "https://github.com/dbt-labs/dbt-core",
      "license": "Apache-2.0",
      "origin": "dbt Labs（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "SQLMesh",
        "純 SQL 檢視表"
      ],
      "note": "dbt Core 開源；dbt Cloud 與新一代 Fusion 引擎另有商業授權，請只採用 dbt Core。"
    },
    {
      "id": "docling",
      "name": "Docling",
      "layer": "docs",
      "role": "把供應商 PDF 報價單與門市 SOP 轉成 Markdown 與表格。",
      "desc": "可離線執行的文件解析函式庫，支援版面與表格辨識。",
      "url": "https://www.docling.ai/",
      "docs": "https://docling-project.github.io/docling/",
      "github": "https://github.com/docling-project/docling",
      "license": "MIT",
      "origin": "IBM Research（瑞士蘇黎世），現由 Linux Foundation 託管",
      "difficulty": 2,
      "core": true,
      "steps": [
        4
      ],
      "alt": [
        "Unstructured",
        "Apache Tika"
      ],
      "note": "對中文掃描檔的 OCR 品質需自行實測；必要時改用 Tesseract 或其他 OCR 引擎。"
    },
    {
      "id": "unstructured",
      "name": "Unstructured",
      "layer": "docs",
      "role": "處理更多種檔案格式（Word、PPT、Email）時的備選。",
      "desc": "通用的非結構化文件前處理函式庫。",
      "url": "https://unstructured.io/",
      "docs": "https://docs.unstructured.io/",
      "github": "https://github.com/Unstructured-IO/unstructured",
      "license": "Apache-2.0",
      "origin": "Unstructured Technologies, Inc.（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Docling",
        "Apache Tika"
      ],
      "note": "部分進階功能走商業 API；本課程只使用開源函式庫。"
    },
    {
      "id": "apache-tika",
      "name": "Apache Tika",
      "layer": "docs",
      "role": "從上千種檔案格式抽出純文字與中繼資料。",
      "desc": "老牌的內容偵測與文字擷取工具組。",
      "url": "https://tika.apache.org/",
      "docs": "https://tika.apache.org/3.2.0/index.html",
      "github": "https://github.com/apache/tika",
      "license": "Apache-2.0",
      "origin": "Apache Software Foundation（美國，社群治理）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Docling",
        "Unstructured"
      ],
      "note": ""
    },
    {
      "id": "neo4j",
      "name": "Neo4j",
      "layer": "ontology",
      "role": "儲存門市、品項、供應商、訂單之間的關係，支援圖形查詢與 GraphRAG。",
      "desc": "最廣為使用的原生圖形資料庫。",
      "url": "https://neo4j.com/",
      "docs": "https://neo4j.com/docs/",
      "github": "https://github.com/neo4j/neo4j",
      "license": "GPL-3.0（社群版）；企業版為商業授權",
      "origin": "Neo4j, Inc.（美國，營運據點含瑞典）",
      "difficulty": 2,
      "core": true,
      "steps": [
        1,
        6,
        7
      ],
      "alt": [
        "Apache Jena Fuseki",
        "Memgraph",
        "PostgreSQL＋Apache AGE"
      ],
      "note": "社群版為 GPLv3，且僅支援單機單一資料庫，不含叢集、進階權限與線上備份；規模變大須付費升級企業版。"
    },
    {
      "id": "protege",
      "name": "Protégé",
      "layer": "ontology",
      "role": "用圖形介面檢視與討論日光茶咖的本體概念與關係。",
      "desc": "史丹佛大學開發的本體編輯器。",
      "url": "https://protege.stanford.edu/",
      "docs": "https://protegewiki.stanford.edu/wiki/Main_Page",
      "github": "https://github.com/protegeproject/protege",
      "license": "BSD-2-Clause",
      "origin": "史丹佛大學 BMIR（美國）",
      "difficulty": 2,
      "core": true,
      "steps": [
        5
      ],
      "alt": [
        "WebProtégé",
        "LinkML"
      ],
      "note": ""
    },
    {
      "id": "linkml",
      "name": "LinkML",
      "layer": "ontology",
      "role": "用 YAML 定義物件結構，並產生 JSON Schema、SQL DDL 與 Pydantic 模型。",
      "desc": "以 YAML 撰寫資料模型並轉出多種格式的建模語言。",
      "url": "https://linkml.io/",
      "docs": "https://linkml.io/linkml/",
      "github": "https://github.com/linkml/linkml",
      "license": "Apache-2.0",
      "origin": "LinkML 開源社群（美國，主要貢獻者來自勞倫斯柏克萊國家實驗室）",
      "difficulty": 2,
      "core": true,
      "steps": [
        5
      ],
      "alt": [
        "Protégé",
        "JSON Schema"
      ],
      "note": ""
    },
    {
      "id": "jena-fuseki",
      "name": "Apache Jena Fuseki",
      "layer": "ontology",
      "role": "若需要標準 RDF／SPARQL 端點時使用的三元組儲存。",
      "desc": "Apache Jena 的 SPARQL 伺服器。",
      "url": "https://jena.apache.org/",
      "docs": "https://jena.apache.org/documentation/fuseki2/",
      "github": "https://github.com/apache/jena",
      "license": "Apache-2.0",
      "origin": "Apache Software Foundation（美國，社群治理）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Neo4j＋n10s",
        "Oxigraph"
      ],
      "note": ""
    },
    {
      "id": "neosemantics",
      "name": "neosemantics (n10s)",
      "layer": "ontology",
      "role": "讓 Neo4j 匯入與匯出 RDF／OWL，銜接 Protégé 設計出的本體。",
      "desc": "Neo4j 的 RDF 與語意技術外掛。",
      "url": "https://neo4j.com/labs/neosemantics/",
      "docs": "https://neo4j.com/labs/neosemantics/",
      "github": "https://github.com/neo4j-labs/neosemantics",
      "license": "Apache-2.0",
      "origin": "Neo4j Labs（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Apache Jena Fuseki"
      ],
      "note": "屬 Neo4j Labs 專案，官方不保證長期支援；版本需與 Neo4j 對應。"
    },
    {
      "id": "cube",
      "name": "Cube",
      "layer": "semantic",
      "role": "把「營收」「客單價」定義成共用指標，供儀表板與 AI 一致查詢。",
      "desc": "開源的無頭 BI／語意層。",
      "url": "https://cube.dev/",
      "docs": "https://cube.dev/docs",
      "github": "https://github.com/cube-js/cube",
      "license": "Apache-2.0（核心）與 MIT（客戶端）",
      "origin": "Cube Dev, Inc.（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "dbt MetricFlow",
        "Metabase 模型"
      ],
      "note": ""
    },
    {
      "id": "dbt-metricflow",
      "name": "dbt MetricFlow",
      "layer": "semantic",
      "role": "在 dbt 專案內以 YAML 定義指標，由 MetricFlow 產生 SQL。",
      "desc": "dbt 的指標框架與語意層引擎。",
      "url": "https://docs.getdbt.com/docs/build/about-metricflow",
      "docs": "https://docs.getdbt.com/docs/build/about-metricflow",
      "github": "https://github.com/dbt-labs/metricflow",
      "license": "Apache-2.0",
      "origin": "dbt Labs（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Cube"
      ],
      "note": "2025 年起 MetricFlow 以 Apache-2.0 開源；dbt Cloud 的 Semantic Layer 服務為商業產品。"
    },
    {
      "id": "ollama",
      "name": "Ollama",
      "layer": "models",
      "role": "在店內或總部電腦本機執行 LLM 與嵌入模型，資料不出門。",
      "desc": "一行指令下載並執行開放權重模型的工具。",
      "url": "https://ollama.com/",
      "docs": "https://docs.ollama.com/",
      "github": "https://github.com/ollama/ollama",
      "license": "MIT",
      "origin": "Ollama, Inc.（美國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        1,
        7
      ],
      "alt": [
        "llama.cpp",
        "vLLM",
        "LM Studio"
      ],
      "note": "Ollama 本身為 MIT，但每個模型有各自授權，使用前要逐一確認。"
    },
    {
      "id": "llama-cpp",
      "name": "llama.cpp",
      "layer": "models",
      "role": "需要更細緻控制量化與記憶體時，直接用它執行 GGUF 模型。",
      "desc": "C／C++ 實作的高效能本機推論引擎。",
      "url": "https://github.com/ggml-org/llama.cpp",
      "docs": "https://github.com/ggml-org/llama.cpp/tree/master/docs",
      "github": "https://github.com/ggml-org/llama.cpp",
      "license": "MIT",
      "origin": "ggml-org（創辦人 Georgi Gerganov，保加利亞；社群專案）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Ollama",
        "vLLM"
      ],
      "note": ""
    },
    {
      "id": "litellm",
      "name": "LiteLLM",
      "layer": "models",
      "role": "用統一的 OpenAI 相容介面呼叫本機與雲端模型，並做用量記錄與換模型。",
      "desc": "LLM 的統一閘道與 Python SDK。",
      "url": "https://www.litellm.ai/",
      "docs": "https://docs.litellm.ai/",
      "github": "https://github.com/BerriAI/litellm",
      "license": "MIT（企業功能目錄另有商業授權）",
      "origin": "BerriAI（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "OpenRouter（託管）",
        "Portkey"
      ],
      "note": "enterprise 目錄內的功能（如 SSO、進階預算）需商業授權。"
    },
    {
      "id": "vllm",
      "name": "vLLM",
      "layer": "models",
      "role": "若日後有 GPU 伺服器，用它提供高吞吐量的多人共用推論服務。",
      "desc": "高吞吐量的 LLM 推論與服務引擎。",
      "url": "https://vllm.ai/",
      "docs": "https://docs.vllm.ai/",
      "github": "https://github.com/vllm-project/vllm",
      "license": "Apache-2.0",
      "origin": "UC Berkeley Sky Computing Lab 發起，現屬 PyTorch Foundation（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Ollama",
        "llama.cpp"
      ],
      "note": "主要面向 NVIDIA／AMD GPU 伺服器，不適合一般門市電腦。"
    },
    {
      "id": "llama",
      "name": "Llama",
      "layer": "models",
      "role": "通用的本機對話與抽取模型選項。",
      "desc": "Meta 的開放權重大型語言模型系列。",
      "url": "https://www.llama.com/",
      "docs": "https://www.llama.com/docs/overview/",
      "github": "https://github.com/meta-llama/llama-models",
      "license": "Llama Community License（自訂授權）",
      "origin": "Meta Platforms（美國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Gemma",
        "Mistral",
        "Granite"
      ],
      "note": "不是 OSI 開源；月活躍用戶超過 7 億須另向 Meta 申請，並有使用政策與命名要求。"
    },
    {
      "id": "gemma",
      "name": "Gemma",
      "layer": "models",
      "role": "在一般筆電上可跑的輕量模型，做分類與摘要。",
      "desc": "Google 的輕量開放權重模型系列。",
      "url": "https://ai.google.dev/gemma",
      "docs": "https://ai.google.dev/gemma/docs",
      "github": "https://github.com/google-deepmind/gemma",
      "license": "Gemma Terms of Use（自訂授權）",
      "origin": "Google DeepMind（美國／英國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        7
      ],
      "alt": [
        "Llama",
        "Phi",
        "Granite"
      ],
      "note": "非 OSI 開源，須遵守 Gemma 使用條款與禁止用途政策。"
    },
    {
      "id": "mistral",
      "name": "Mistral",
      "layer": "models",
      "role": "歐洲開放權重模型，中小模型多數採 Apache-2.0，商用限制少。",
      "desc": "Mistral AI 釋出的開放權重模型系列。",
      "url": "https://mistral.ai/",
      "docs": "https://docs.mistral.ai/",
      "github": "https://github.com/mistralai",
      "license": "依模型而定（多為 Apache-2.0，部分為研究或商業授權）",
      "origin": "Mistral AI（法國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Llama",
        "Gemma"
      ],
      "note": "各模型授權不同，部分旗艦模型不是 Apache-2.0，下載前先看模型卡。"
    },
    {
      "id": "phi",
      "name": "Phi",
      "layer": "models",
      "role": "小參數、低記憶體需求，適合門市端的簡單任務。",
      "desc": "Microsoft 的小型語言模型系列。",
      "url": "https://azure.microsoft.com/en-us/products/phi",
      "docs": "https://huggingface.co/microsoft/phi-4",
      "github": "https://github.com/microsoft/PhiCookBook",
      "license": "MIT（多數版本）",
      "origin": "Microsoft（美國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Gemma",
        "Llama"
      ],
      "note": "中文能力偏弱，需先用本課程評測集實測。"
    },
    {
      "id": "gpt-oss",
      "name": "gpt-oss",
      "layer": "models",
      "role": "OpenAI 開放權重推理模型，適合需要工具呼叫與較強推理的本機任務。",
      "desc": "OpenAI 於 2025 年釋出的開放權重模型（20B 與 120B）。",
      "url": "https://openai.com/index/introducing-gpt-oss/",
      "docs": "https://github.com/openai/gpt-oss",
      "github": "https://github.com/openai/gpt-oss",
      "license": "Apache-2.0（附額外使用政策）",
      "origin": "OpenAI（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Llama",
        "Gemma"
      ],
      "note": "20B 版約需 16GB 記憶體，120B 版需單張 80GB 等級 GPU。"
    },
    {
      "id": "granite",
      "name": "IBM Granite",
      "layer": "models",
      "role": "企業導向、授權清楚的模型，附有文件解析與嵌入的子系列。",
      "desc": "IBM 的開放權重企業模型系列。",
      "url": "https://www.ibm.com/granite",
      "docs": "https://www.ibm.com/granite/docs/",
      "github": "https://github.com/ibm-granite",
      "license": "Apache-2.0",
      "origin": "IBM（美國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Gemma",
        "Mistral"
      ],
      "note": ""
    },
    {
      "id": "taide",
      "name": "TAIDE",
      "layer": "models",
      "role": "由臺灣團隊訓練、對繁體中文與臺灣語境較貼近的模型。",
      "desc": "國科會推動的可信任生成式 AI 對話引擎計畫所釋出的模型。",
      "url": "https://taide.tw/",
      "docs": "https://huggingface.co/taide",
      "github": "https://huggingface.co/taide",
      "license": "TAIDE 社群授權條款（非 OSI 開源）",
      "origin": "國家科學及技術委員會 TAIDE 計畫（臺灣）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Breeze",
        "Llama"
      ],
      "note": "採自訂授權，商用前需確認條款與申請流程；基底模型來自 Llama，另受其授權約束。"
    },
    {
      "id": "breeze",
      "name": "Breeze",
      "layer": "models",
      "role": "聯發科創新基地釋出的繁體中文優化模型。",
      "desc": "MediaTek Research 的繁體中文開放權重模型系列。",
      "url": "https://huggingface.co/MediaTek-Research",
      "docs": "https://huggingface.co/MediaTek-Research",
      "github": "https://github.com/mtkresearch/BreezeApp",
      "license": "依模型而定（多為 Apache-2.0，基底模型授權需另查）",
      "origin": "聯發科創新基地 MediaTek Research（臺灣）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "TAIDE",
        "Llama"
      ],
      "note": "請查各版本模型卡的授權與基底模型條款。"
    },
    {
      "id": "pgvector",
      "name": "pgvector",
      "layer": "retrieve",
      "role": "把文件片段與商品描述的向量直接存在 Postgres，與業務資料一起查詢。",
      "desc": "PostgreSQL 的向量相似度搜尋擴充套件。",
      "url": "https://github.com/pgvector/pgvector",
      "docs": "https://github.com/pgvector/pgvector#readme",
      "github": "https://github.com/pgvector/pgvector",
      "license": "PostgreSQL License",
      "origin": "Andrew Kane 與社群（美國）",
      "difficulty": 2,
      "core": true,
      "steps": [
        7
      ],
      "alt": [
        "Qdrant"
      ],
      "note": ""
    },
    {
      "id": "qdrant",
      "name": "Qdrant",
      "layer": "retrieve",
      "role": "資料量變大、需要更高向量檢索效能時的專用向量資料庫。",
      "desc": "以 Rust 寫成的開源向量資料庫。",
      "url": "https://qdrant.tech/",
      "docs": "https://qdrant.tech/documentation/",
      "github": "https://github.com/qdrant/qdrant",
      "license": "Apache-2.0",
      "origin": "Qdrant Solutions GmbH（德國柏林）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "pgvector"
      ],
      "note": ""
    },
    {
      "id": "mcp",
      "name": "Model Context Protocol",
      "layer": "agent",
      "role": "把「查庫存」「建立叫貨單」包成 MCP 工具，讓不同 LLM 用同一方式安全呼叫。",
      "desc": "讓 LLM 應用以標準方式連接工具與資料的開放協定。",
      "url": "https://modelcontextprotocol.io/",
      "docs": "https://modelcontextprotocol.io/docs/",
      "github": "https://github.com/modelcontextprotocol/python-sdk",
      "license": "MIT（SDK；新貢獻轉為 Apache-2.0）",
      "origin": "Anthropic（美國）發起，現由 Linux Foundation 旗下 Agentic AI Foundation 託管",
      "difficulty": 2,
      "core": true,
      "steps": [
        8
      ],
      "alt": [
        "OpenAPI 工具呼叫",
        "LangChain tools"
      ],
      "note": ""
    },
    {
      "id": "langgraph",
      "name": "LangGraph",
      "layer": "agent",
      "role": "把「查詢、核對、請人確認、執行」寫成有狀態的多步驟 Agent 流程。",
      "desc": "以圖狀態機編排 Agent 的框架。",
      "url": "https://www.langchain.com/langgraph",
      "docs": "https://langchain-ai.github.io/langgraph/",
      "github": "https://github.com/langchain-ai/langgraph",
      "license": "MIT",
      "origin": "LangChain, Inc.（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [
        8
      ],
      "alt": [
        "Pydantic AI",
        "LlamaIndex Workflows"
      ],
      "note": "LangGraph Platform／LangSmith 為商業服務；函式庫本身為 MIT。"
    },
    {
      "id": "pydantic-ai",
      "name": "Pydantic AI",
      "layer": "agent",
      "role": "用型別安全的方式寫 Agent，輸出直接符合 LinkML 產生的模型。",
      "desc": "以 Pydantic 為核心的 Python Agent 框架。",
      "url": "https://ai.pydantic.dev/",
      "docs": "https://ai.pydantic.dev/",
      "github": "https://github.com/pydantic/pydantic-ai",
      "license": "MIT",
      "origin": "Pydantic Services Inc.（英國／美國）",
      "difficulty": 2,
      "core": true,
      "steps": [
        8
      ],
      "alt": [
        "LangGraph",
        "LlamaIndex"
      ],
      "note": ""
    },
    {
      "id": "llamaindex",
      "name": "LlamaIndex",
      "layer": "agent",
      "role": "快速搭建文件問答與資料代理，備選的 RAG 框架。",
      "desc": "以資料連接與檢索為核心的 LLM 應用框架。",
      "url": "https://www.llamaindex.ai/",
      "docs": "https://docs.llamaindex.ai/",
      "github": "https://github.com/run-llama/llama_index",
      "license": "MIT",
      "origin": "LlamaIndex, Inc.（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "Haystack",
        "Pydantic AI"
      ],
      "note": "LlamaCloud／LlamaParse 為商業服務。"
    },
    {
      "id": "haystack",
      "name": "Haystack",
      "layer": "agent",
      "role": "以管線元件組裝 RAG 與搜尋應用的框架。",
      "desc": "deepset 開發的開源 LLM 應用框架。",
      "url": "https://haystack.deepset.ai/",
      "docs": "https://docs.haystack.deepset.ai/",
      "github": "https://github.com/deepset-ai/haystack",
      "license": "Apache-2.0",
      "origin": "deepset GmbH（德國柏林）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "LlamaIndex",
        "LangGraph"
      ],
      "note": ""
    },
    {
      "id": "neo4j-graphrag",
      "name": "Neo4j GraphRAG Python",
      "layer": "agent",
      "role": "把知識圖譜與向量一起檢索，回答「某供應商延遲會影響哪些門市」這類關係問題。",
      "desc": "Neo4j 官方的 GraphRAG Python 套件。",
      "url": "https://neo4j.com/docs/neo4j-graphrag-python/current/",
      "docs": "https://neo4j.com/docs/neo4j-graphrag-python/current/",
      "github": "https://github.com/neo4j/neo4j-graphrag-python",
      "license": "Apache-2.0",
      "origin": "Neo4j, Inc.（美國）",
      "difficulty": 3,
      "core": true,
      "steps": [
        7
      ],
      "alt": [
        "LlamaIndex",
        "LangChain Neo4j"
      ],
      "note": ""
    },
    {
      "id": "open-webui",
      "name": "Open WebUI",
      "layer": "agent",
      "role": "給同事用的本機聊天介面，可連 Ollama 並掛上 MCP 工具。",
      "desc": "可自架的 LLM 對話介面。",
      "url": "https://openwebui.com/",
      "docs": "https://docs.openwebui.com/",
      "github": "https://github.com/open-webui/open-webui",
      "license": "Open WebUI License（以 BSD-3 為基礎，附品牌保留條款）",
      "origin": "Open WebUI, Inc.（創辦人 Timothy J. Baek，美國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "LibreChat",
        "AnythingLLM"
      ],
      "note": "v0.6.6 起授權加入品牌保留條款，非 OSI 開源；超過 50 位用戶的部署若要改標誌需企業授權。"
    },
    {
      "id": "nocodb",
      "name": "NocoDB",
      "layer": "apps",
      "role": "把 Postgres 的訂單與庫存表變成像 Airtable 的表格介面，讓店長直接編修與審核。",
      "desc": "開源的 Airtable 替代品，可疊在現有資料庫上。",
      "url": "https://nocodb.com/",
      "docs": "https://nocodb.com/docs",
      "github": "https://github.com/nocodb/nocodb",
      "license": "Sustainable Use License（2026 年 1 月起；先前為 AGPL-3.0）",
      "origin": "NocoDB Inc.（美國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        9
      ],
      "alt": [
        "Baserow",
        "Appsmith"
      ],
      "note": "2026 年 1 月（v0.301.0）起由 AGPL-3.0 改為 Sustainable Use License，非 OSI 開源；自架與內部使用可，但不得作為託管服務提供給外部客戶。"
    },
    {
      "id": "appsmith",
      "name": "Appsmith",
      "layer": "apps",
      "role": "需要客製表單與按鈕觸發動作的內部工具時使用。",
      "desc": "開源的內部工具低程式碼平台。",
      "url": "https://www.appsmith.com/",
      "docs": "https://docs.appsmith.com/",
      "github": "https://github.com/appsmithorg/appsmith",
      "license": "Apache-2.0（社群版）",
      "origin": "Appsmith Inc.（美國，研發團隊在印度）",
      "difficulty": 2,
      "core": false,
      "steps": [],
      "alt": [
        "NocoDB",
        "Retool（商業）"
      ],
      "note": ""
    },
    {
      "id": "metabase",
      "name": "Metabase",
      "layer": "apps",
      "role": "店長與老闆自助查看日營收、毛利與報廢率的儀表板。",
      "desc": "以拖拉方式做商業智慧報表的工具。",
      "url": "https://www.metabase.com/",
      "docs": "https://www.metabase.com/docs/latest/",
      "github": "https://github.com/metabase/metabase",
      "license": "AGPL-3.0（開源版）；進階功能為商業授權",
      "origin": "Metabase, Inc.（美國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        9
      ],
      "alt": [
        "Apache Superset",
        "Streamlit"
      ],
      "note": "AGPL：若把 Metabase 修改後以網路服務提供給他人，須釋出修改後原始碼；內嵌分享功能在開源版有限制。"
    },
    {
      "id": "streamlit",
      "name": "Streamlit",
      "layer": "apps",
      "role": "用幾十行 Python 做 Agent 的試用介面與內部小工具。",
      "desc": "把 Python 腳本變成互動網頁應用的框架。",
      "url": "https://streamlit.io/",
      "docs": "https://docs.streamlit.io/",
      "github": "https://github.com/streamlit/streamlit",
      "license": "Apache-2.0",
      "origin": "Snowflake Inc.（美國）",
      "difficulty": 1,
      "core": false,
      "steps": [],
      "alt": [
        "Gradio",
        "Appsmith"
      ],
      "note": ""
    },
    {
      "id": "superset",
      "name": "Apache Superset",
      "layer": "apps",
      "role": "資料分析師需要更強的圖表與 SQL 編輯能力時的 BI 選項。",
      "desc": "Apache 基金會的商業智慧與資料探索平台。",
      "url": "https://superset.apache.org/",
      "docs": "https://superset.apache.org/docs/intro",
      "github": "https://github.com/apache/superset",
      "license": "Apache-2.0",
      "origin": "Apache Software Foundation（美國；主要貢獻者 Preset, Inc.）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Metabase"
      ],
      "note": ""
    },
    {
      "id": "keycloak",
      "name": "Keycloak",
      "layer": "govern",
      "role": "統一登入與角色權限：總部、區經理、店長看到不同的資料與動作。",
      "desc": "開源的身分識別與存取管理（SSO）系統。",
      "url": "https://www.keycloak.org/",
      "docs": "https://www.keycloak.org/documentation",
      "github": "https://github.com/keycloak/keycloak",
      "license": "Apache-2.0",
      "origin": "Red Hat（美國）捐贈予 CNCF",
      "difficulty": 3,
      "core": true,
      "steps": [
        10
      ],
      "alt": [
        "Authentik",
        "Zitadel"
      ],
      "note": ""
    },
    {
      "id": "langfuse",
      "name": "Langfuse",
      "layer": "govern",
      "role": "記錄每次 LLM 呼叫的成本、延遲與提示詞版本，供評測與除錯。",
      "desc": "開源的 LLM 可觀測與提示詞管理平台。",
      "url": "https://langfuse.com/",
      "docs": "https://langfuse.com/docs",
      "github": "https://github.com/langfuse/langfuse",
      "license": "MIT（核心）；enterprise 目錄為商業授權",
      "origin": "Langfuse GmbH（德國柏林），2026 年 1 月起併入 ClickHouse, Inc.（美國）",
      "difficulty": 2,
      "core": false,
      "steps": [
        10
      ],
      "alt": [
        "Arize Phoenix"
      ],
      "note": "部分企業功能（SCIM、稽核日誌等）為商業授權；2026 年 1 月被 ClickHouse 收購，官方表示核心維持 MIT。"
    },
    {
      "id": "phoenix",
      "name": "Arize Phoenix",
      "layer": "govern",
      "role": "追蹤 Agent 與檢索的每一步（trace），並做 LLM 評審式評測。",
      "desc": "開源的 AI 可觀測與評測工具。",
      "url": "https://phoenix.arize.com/",
      "docs": "https://arize.com/docs/phoenix",
      "github": "https://github.com/Arize-ai/phoenix",
      "license": "Elastic License 2.0（主倉庫）",
      "origin": "Arize AI, Inc.（美國）",
      "difficulty": 2,
      "core": true,
      "steps": [
        10
      ],
      "alt": [
        "Langfuse"
      ],
      "note": "主倉庫授權為 ELv2（部分用戶端套件另有授權），非 OSI 開源；自用免費，但不得把它當託管服務轉售。"
    },
    {
      "id": "promptfoo",
      "name": "promptfoo",
      "layer": "govern",
      "role": "用測試集與斷言，自動比較不同模型與提示詞在日光茶咖任務上的表現。",
      "desc": "開源的 LLM 評測與紅隊測試命令列工具。",
      "url": "https://www.promptfoo.dev/",
      "docs": "https://www.promptfoo.dev/docs/intro/",
      "github": "https://github.com/promptfoo/promptfoo",
      "license": "MIT",
      "origin": "Promptfoo, Inc.（美國）",
      "difficulty": 2,
      "core": true,
      "steps": [
        10
      ],
      "alt": [
        "Arize Phoenix",
        "Ragas"
      ],
      "note": ""
    },
    {
      "id": "openmetadata",
      "name": "OpenMetadata",
      "layer": "govern",
      "role": "盤點資料表、欄位說明與血緣，回答「這份報表的數字從哪來」。",
      "desc": "開源的資料目錄與資料治理平台。",
      "url": "https://open-metadata.org/",
      "docs": "https://docs.open-metadata.org/",
      "github": "https://github.com/open-metadata/OpenMetadata",
      "license": "Apache-2.0",
      "origin": "Collate, Inc.（美國）",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "DataHub",
        "Amundsen"
      ],
      "note": "部署需要 Elasticsearch／OpenSearch 與資料庫，對小公司較吃資源。"
    },
    {
      "id": "opa",
      "name": "Open Policy Agent",
      "layer": "govern",
      "role": "把「店長只能核准自己門市、金額低於上限」這類規則寫成可測試的政策。",
      "desc": "通用的政策即程式碼引擎。",
      "url": "https://www.openpolicyagent.org/",
      "docs": "https://www.openpolicyagent.org/docs/latest/",
      "github": "https://github.com/open-policy-agent/opa",
      "license": "Apache-2.0",
      "origin": "CNCF 畢業專案（美國）；原由 Styra 創立，核心維護者 2025 年 8 月轉任 Apple",
      "difficulty": 3,
      "core": false,
      "steps": [],
      "alt": [
        "Keycloak 授權服務",
        "Cerbos"
      ],
      "note": ""
    },
    {
      "id": "bpmn-io",
      "name": "bpmn.io",
      "layer": "design",
      "role": "在現場訪談時即時畫出訂貨、盤點、報廢流程的 BPMN 圖。",
      "desc": "Camunda 維護的 BPMN／DMN 瀏覽器端建模工具組。",
      "url": "https://bpmn.io/",
      "docs": "https://bpmn.io/toolkit/bpmn-js/",
      "github": "https://github.com/bpmn-io/bpmn-js",
      "license": "bpmn.io License（MIT 加上不得移除浮水印的條款）",
      "origin": "Camunda Services GmbH（德國）",
      "difficulty": 1,
      "core": true,
      "steps": [
        2
      ],
      "alt": [
        "draw.io",
        "Mermaid"
      ],
      "note": "授權要求保留畫布上的 bpmn.io 浮水印，不得移除。"
    },
    {
      "id": "excalidraw",
      "name": "Excalidraw",
      "layer": "design",
      "role": "手繪風白板，與店長一起草擬門市動線與資料流。",
      "desc": "可共同編輯的手繪風虛擬白板。",
      "url": "https://excalidraw.com/",
      "docs": "https://docs.excalidraw.com/",
      "github": "https://github.com/excalidraw/excalidraw",
      "license": "MIT",
      "origin": "Excalidraw 開源社群（創辦人 Christopher Chedeau 等，歐美）",
      "difficulty": 1,
      "core": true,
      "steps": [
        2
      ],
      "alt": [
        "tldraw",
        "draw.io"
      ],
      "note": ""
    },
    {
      "id": "mermaid",
      "name": "Mermaid",
      "layer": "design",
      "role": "用文字描述流程圖與 ER 圖，直接放進文件與版本控制。",
      "desc": "以文字產生圖表的 JavaScript 工具。",
      "url": "https://mermaid.js.org/",
      "docs": "https://mermaid.js.org/intro/",
      "github": "https://github.com/mermaid-js/mermaid",
      "license": "MIT",
      "origin": "Mermaid 開源社群（創辦人 Knut Sveidqvist，瑞典）",
      "difficulty": 1,
      "core": true,
      "steps": [
        2
      ],
      "alt": [
        "PlantUML",
        "bpmn.io"
      ],
      "note": ""
    }
  ],
  "excluded": [
    {
      "name": "Dify",
      "reason": "開發公司 LangGenius 總部在中國（蘇州／深圳），主要團隊在中國。",
      "instead": "n8n＋LangGraph／Pydantic AI"
    },
    {
      "name": "RAGFlow",
      "reason": "由中國公司 InfiniFlow（無問芯穹）開發。",
      "instead": "Docling＋pgvector＋Neo4j GraphRAG"
    },
    {
      "name": "FastGPT",
      "reason": "由中國公司 labring（環界雲計算）開發。",
      "instead": "Open WebUI＋Pydantic AI"
    },
    {
      "name": "MaxKB",
      "reason": "由中國公司飛致雲（FIT2CLOUD）開發。",
      "instead": "Open WebUI＋pgvector"
    },
    {
      "name": "Coze（扣子）",
      "reason": "字節跳動（中國）產品。",
      "instead": "n8n＋MCP"
    },
    {
      "name": "Milvus",
      "reason": "由中國公司 Zilliz（創辦團隊與主要研發在中國）主導。",
      "instead": "pgvector／Qdrant"
    },
    {
      "name": "MinerU",
      "reason": "由上海人工智慧實驗室（中國）開發。",
      "instead": "Docling"
    },
    {
      "name": "Qwen（通義千問）",
      "reason": "阿里雲（中國）開發的模型系列。",
      "instead": "Gemma、Llama、Mistral、Granite、TAIDE"
    },
    {
      "name": "DeepSeek",
      "reason": "深度求索（中國）開發。",
      "instead": "gpt-oss、Gemma"
    },
    {
      "name": "GLM／智譜",
      "reason": "北京智譜華章（中國）開發。",
      "instead": "Mistral、Granite"
    },
    {
      "name": "Kimi／Moonshot",
      "reason": "月之暗面（中國）開發。",
      "instead": "gpt-oss、Llama"
    },
    {
      "name": "Yi（零一萬物）",
      "reason": "零一萬物（中國）開發。",
      "instead": "Llama、Gemma"
    },
    {
      "name": "Baichuan（百川）",
      "reason": "百川智能（中國）開發。",
      "instead": "TAIDE、Breeze"
    },
    {
      "name": "OceanBase",
      "reason": "螞蟻集團（中國）開發。",
      "instead": "PostgreSQL"
    },
    {
      "name": "TiDB",
      "reason": "PingCAP 研發團隊與創辦人在中國。",
      "instead": "PostgreSQL"
    },
    {
      "name": "Apache Doris",
      "reason": "主要貢獻者與商業公司 SelectDB 在中國。",
      "instead": "DuckDB／PostgreSQL"
    }
  ]
};
