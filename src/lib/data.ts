import type {
  Project,
  Experience,
  Education,
  Certification,
  SkillGroup,
  Service,
  CommunityItem,
  Language,
  AboutData,
} from "./types";

export function getFeaturedProjects(): Project[] {
  return [
    {
      slug: "friday",
      title: "Friday",
      subtitle: "AI Seller Assistant, live in production",
      description:
        "Everything a seller can do on Converty, Friday does from one chat, and does better: it runs the store (products, orders, coupons, delivery, stats, pages), designs the storefront one element at a time (brand kits, themes, banners, category creatives, product and lifestyle shots, virtual try-on, landing pages, whole stores in the builder), answers sellers like a support agent, and advises them like an e-commerce marketing and SEO specialist. All in one assistant, in Tunisian Derja, Arabic, French or English. Live for every seller since December 23, 2026.",
      angle:
        "Anything a seller can do on Converty, Friday does better. It runs the store, designs it element by element, answers sellers' questions, and coaches them on marketing and SEO like a seasoned pro. I conceived it and built its core, from the URANUS framework it runs on to the agent itself; everything else in it is built on top of that. In its first 10 days live, 2,716 stores sent it 30,537 messages and it delivered 1,694 paid creatives.",
      stats: [
        { value: "2,716", label: "stores in 10 days" },
        { value: "30.5K", label: "seller messages" },
        { value: "141", label: "tools" },
        { value: "93%", label: "prompt cache hits" },
      ],
      summary:
        "Anything a seller can do on Converty, Friday does better. It runs the store, designs it element by element, answers sellers' questions, and coaches them on marketing and SEO like a seasoned pro.",
      keyPoints: [
        "I conceived it and built its core, from the URANUS framework it runs on to the agent itself",
        "Brand kits, product and lifestyle shots, virtual try-on, category banners and whole stores in the builder",
        "1,694 paid creatives in its first 10 days, with 36 failed turns out of 72,528",
      ],
      highlights: [
        "Does everything a seller can do in the dashboard, except a few sensitive, security-gated actions, through 141 tools: products, orders, categories, coupons, upsells, bundles, A/B tests, delivery, statistics, SEO, blog, pages, domains, fraud protection, themes and the store builder",
        "Designs the store one element at a time, not just the catalogue: full brand kits (3 logo candidates, a 15-colour palette, banners sized for the theme and linked to real categories, storefront copy, tagline) with preview-on-my-store and one-click undo",
        "Builds whole stores: drives Converty's new store builder to plan and compose the header, home, product, category and footer pages, then edits any section, text, image or font by conversation. The builder app is Fady Zaafrane's; the agent engine underneath it is the same one I wrote for Friday, and I reviewed the builder work",
        "Image generation that keeps the seller's product exactly as it is: studio product shots, lifestyle scenes, virtual try-on from a product and a model photo, promo visuals, banner backgrounds and category banners, each checked by a vision judge before delivery",
        "A support agent and an e-commerce marketing and SEO specialist in the same chat: answers how-to questions from the help center, plus 20 playbooks (launch a product, flash sale, clearance, bundles, stop fake orders, SEO, brand kit, build a store), a profit and break-even calculator, SEO audits and keyword research, all grounded in the seller's live data and help-center retrieval",
        "Live for every seller since December 23, 2026: 2,716 stores and 30,537 messages in the first 10 days, with 36.7% of stores coming back on another day",
        "1,694 paid creatives delivered in 10 days (965 image sets, 241 brand kits, 167 landing pages, 149 theme banners, 78 full store builds) at 99% success, with failed runs refunded automatically and nothing left on hold",
        "Drafts land in the real form with the changed fields highlighted; one save path per entity is shared by the form, the chat card and the tool, so Friday can never save something the dashboard wouldn't",
        "Just-in-time tool loading and append-only history hold prompt-cache hits at 93% across 8.5B input tokens in 10 days; typical first token in 2.4s",
        "36 failed turns out of 72,528; 173 eval scenarios and 162 test files guard behaviour that is easy to break by accident",
        "Replies in Arabic (Derja and MSA) 46% of the time, French 29%, English 21%, with full RTL; interface translated into 20 languages",
        "Ships as its own package, @converty/rafiq-ui, reused by the store builder app through a host adapter",
      ],
      tech: [
        "Vercel AI SDK",
        "TypeScript",
        "React",
        "Qdrant",
        "Redis",
        "MongoDB",
        "SSE",
        "WebSockets",
        "Zod",
      ],
      featured: true,
      visualOpportunity:
        "A conversation that drafts into the real product form, a brand kit landing on the store, and a store built in the builder",
    },
    {
      slug: "converty-mcp",
      title: "Converty MCP Server",
      subtitle: "Run Your Store from Claude or ChatGPT",
      description:
        "A production MCP server that lets sellers run their Converty store from Claude, ChatGPT, Claude Code, Gemini, Cursor or any MCP client: 102 tools over orders, products, statistics, delivery, coupons, content, design, DNS and A/B tests, every call scoped to one store through OAuth 2.1.",
      angle:
        "An outside researcher spent about two weeks attacking it with an AI pentest agent, 6 stores and 32 registered clients, and didn't find a single gap in it: every attempt to cross stores, get around a scope or traverse paths through the MCP was refused. Meanwhile it served 378,953 tool calls from 562 stores in the last 30 days, 99% of them successful, and 81.5% of those stores came back.",
      stats: [
        { value: "423K", label: "tool calls" },
        { value: "609", label: "stores" },
        { value: "0", label: "gaps in 2 weeks of attack" },
        { value: "99%", label: "calls succeed" },
      ],
      summary:
        "Sellers run their store from Claude, ChatGPT, Cursor or any MCP client: 102 tools, every call scoped to one store through OAuth 2.1.",
      keyPoints: [
        "An outside researcher attacked it for about two weeks with an AI pentest agent and 32 clients: nothing got through",
        "Risky actions are confirmed by the server, not the prompt: a signed preview token has to come back before they run",
        "81.5% of the stores that used it in the last 30 days came back",
      ],
      highlights: [
        "Held up under about two weeks of attack by an outside researcher with an AI pentest agent, 6 stores and 32 registered clients: no cross-store access, scope bypass or path traversal got through the MCP",
        "423,187 tool calls from 609 stores since late November 2026: Claude 197K, ChatGPT 107K, plus Claude Code, Gemini, Codex, Cursor and Manus",
        "102 tools (50 reads, 52 writes): orders with bulk updates, custom breakdowns and dispatch, products, categories, coupons, upsells, bundles, versioned page content, blog, themes, DNS, domains, carriers, A/B tests, marketing, team and invoices",
        "Two-layer OAuth: its own OAuth 2.1 + PKCE server with dynamic client registration gated by a callback allowlist, and an ordinary client of Converty's public API underneath, the API marketplace's first customer",
        "Confirmation enforced by the server, not the prompt: 12 risky tools return a preview and a signed token, and the action only runs on a second call with identical parameters",
        "Tokens encrypted at rest (AES-256-GCM); tool handlers only ever see a hash of the access token",
        "Customer-written text reaches the model marked as untrusted, so a prompt injection in an order note can't steer the assistant",
        "Fast and bounded: order reads in 25ms typical, lists capped at 50, heavy analyses queued one at a time per store, 100 calls a minute per store",
        "Every failed call is classified and stored in ClickHouse, feeding an internal usage dashboard and a report_issue tool that assistants use to flag what they couldn't do",
        "Session handling rebuilt after a production memory incident: 11x less memory per session, idle eviction after 10 minutes, a 2,000-session LRU cap",
      ],
      tech: [
        "MCP",
        "TypeScript",
        "OAuth 2.1",
        "Node.js",
        "MongoDB",
        "Redis",
        "ClickHouse",
        "Go",
        "Zod",
      ],
      featured: true,
      visualOpportunity:
        "An assistant answering a seller's question through the connector, with the tool calls visible",
    },
    {
      slug: "uranus",
      title: "URANUS",
      subtitle: "Converty's AI Framework",
      description:
        "The AI backbone of Converty. 46 agents in 17 families (Friday, brand kits, landing pages, the store builder, storefront chat, product descriptions, imports, SEO, translation) run through one runner and hook pipeline, and every one inherits credit billing, rate limits, caching and security from the core.",
      angle:
        "One infrastructure layer, any agent, any model. URANUS is the framework every Converty AI feature is built on, and its billing is built so the charge lands only if the work delivers: credits are reserved up front and settled in the same transaction as the delivered artifact. I architected it and lead it, with 702 of its 1,352 commits.",
      stats: [
        { value: "46", label: "AI agents" },
        { value: "17", label: "agent families" },
        { value: "248", label: "billing tests" },
        { value: "3", label: "model families" },
      ],
      summary:
        "The AI backbone of Converty. 46 agents in 17 families run through one runner, and every one inherits billing, rate limits, caching and security from the core.",
      keyPoints: [
        "The charge lands only if the work delivers: credits are reserved up front and settled with the artifact in one transaction",
        "Stalled runs are refunded by a sweep every 30 seconds, and a run can never be refunded twice",
        "I architected it and lead it, with 702 of its 1,352 commits",
      ],
      highlights: [
        "46 agents across 17 families, each self-registering into one runner and hook pipeline: Friday, brand kit, LPG, LP builder, LP visuals, editor, descriptions, store builder, storefront, order extraction, product import, SEO, translation",
        "Model agnostic: Gemini and Claude through Vertex AI and OpenAI image models, priced per token with cache-read and cache-write rates; adding a provider is an SDK install plus a line",
        "The charge lands only if the work delivers: credits are reserved atomically and settled in the same MongoDB transaction as the delivered page, image or kit",
        "A 30-second recovery cron refunds stalled runs with claim-first arbitration, so nothing is charged twice or refunded twice; after Friday's first 10 days, 0 credits were left on hold",
        "nanoUSD billing engine: integer cost accounting at 10^9 scale with pre-flight estimates and post-flight reconciliation, covered by 248 billing tests",
        "Credits as a product, live in production: 4 packs bought from the store wallet, percent-off coupons, one-transaction admin refunds, and an on-demand ledger health check (balance equals ledger, holds, refund pairing)",
        "Hook pipeline: pre-hook, execute, post-hook, with blocking and non-blocking modes, reused by every billable feature",
        "Rate limits and budgets at every layer: IP, session, store and per-request spend caps in Redis, with an in-memory fallback",
        "Hardened after outside security testing: a shared guarded headless browser for every server-side page fetch, exact-match OAuth redirects, CSRF and XSS fixes",
        "Deployed on Kubernetes (k3s) with startup, readiness and liveness probes, resource limits and security hardening",
      ],
      tech: [
        "Vertex AI",
        "Gemini",
        "Claude",
        "Qdrant",
        "Redis",
        "RabbitMQ",
        "Vercel AI SDK",
        "TypeScript",
        "MongoDB",
        "Kubernetes",
        "Zod",
      ],
      featured: true,
      visualOpportunity:
        "Architecture diagram: agents, hook pipeline, credit ledger",
    },
    {
      slug: "lpg",
      title: "Landing Page Generator",
      subtitle: "Product Photos In, Sales Page Out",
      description:
        "Turn a few product photos into a finished, ready-to-sell landing page. A multi-agent image pipeline live on Converty as a paid feature: 6,370 generations since June 2026, including 862 pages for 396 stores in the last 30 days.",
      angle:
        "Sellers upload product photos, pick a copywriting framework and a dialect, and get back a full-length sales page rendered as one image, up to 1:8 tall. 97.9% of generations succeed and every failure is refunded. When they want changes they draw on the page and an interpreter agent turns the marks into edits.",
      stats: [
        { value: "6,370", label: "generations" },
        { value: "97.9%", label: "success" },
        { value: "6", label: "copy frameworks" },
        { value: "7", label: "agents" },
      ],
      highlights: [
        "862 pages for 396 stores in the last 30 days at 97.9% success; every failed run refunded",
        "3 modes: Editorial (79% of pages), Quick Shot and Creative AI section-by-section direction",
        "6 copywriting frameworks: AIDA, PAS, PSPO, BAB, FAB and 4Ps",
        "Extreme aspect ratios down to 1:8 in a single call; editorial pages render as segments with seam directives, then stitched with Sharp",
        "Edit by drawing: an interpreter agent turns the seller's pen marks into targeted regenerations; 427 edits in 30 days, 62% kept",
        "Dialect-aware copy rendered into the visuals: 89% of pages are in Tunisian Arabic, plus French, English, Algerian, Moroccan and Libyan",
        "Resilience built in: a fallback to a separate quota bucket on rate limits, safety-block detection with retries, and a diagnostic replay for pages that miss their shape",
        "20% of pages are now launched by Friday from a chat, the rest from the product page",
        "7 specialised agents on URANUS, inheriting billing, rate limits, caching and security",
      ],
      tech: [
        "Vertex AI",
        "Gemini 3 Pro Image",
        "Sharp",
        "TypeScript",
        "MongoDB",
        "Redis",
      ],
      featured: true,
      visualOpportunity:
        "Product photos in, finished tall landing page out, with a pen-annotation edit",
    },
    {
      slug: "storefront-chatbot",
      title: "Storefront AI Salesman",
      subtitle: "Multilingual Shopping Assistant",
      description:
        "The customer-facing AI salesman on Converty stores. It finds products, fills the cart and places the order inside the chat, in the shopper's own dialect, and it knows the store's live prices, bundles and A/B-test variants.",
      angle:
        "In the last 30 days it held 11,627 conversations (51,548 messages) across 452 stores and placed 653 orders straight from the chat, a 5.6% conversion rate. It answers in 10 Arabic dialects plus French and English, and it is built to stay in the shopper's dialect instead of drifting into textbook Arabic.",
      stats: [
        { value: "71K+", label: "conversations" },
        { value: "653", label: "orders from chat" },
        { value: "5.6%", label: "conversion" },
        { value: "10", label: "Arabic dialects" },
      ],
      highlights: [
        "71,121 conversations since April 2026; in the last 30 days alone, 11,627 conversations, 51,548 messages and 653 orders placed from the chat across 452 stores",
        "8 tools: vector product search (Qdrant), FAQ search, browse, add, remove and update cart, order from the cart or a single product",
        "13 languages including 10 Arabic dialects (Tunisian, Algerian, Moroccan, Libyan, Egyptian, Levantine, Iraqi, Gulf, Sudanese, Yemeni), with approved greetings per dialect",
        "A/B-test aware: quotes the price, bundles and image of the variant that shopper was assigned",
        "Bundle-aware cart: three units become two pack entries and are announced as three units",
        "Reads live product facts instead of stale search results, and knows delivery presets and policy for Tunisia, Algeria and Libya",
        "Prompt built as a shared cacheable prefix, with session state moved into the user turn so the cache survives across stores",
        "Injection-safe: forged session-state tags are neutralised and the state block is data only",
        "Budgets per request, session and store, a 384-token reply cap and at most 4 tool steps per turn",
        "Landing-page mode: express checkout only, with the product seeded into the prompt",
      ],
      tech: [
        "Gemini",
        "Qdrant",
        "Vertex AI",
        "Vercel AI SDK",
        "TypeScript",
        "Redis",
        "Zod",
      ],
      featured: true,
      visualOpportunity:
        "A Derja conversation on a storefront: product cards, a bundle in the cart, an order placed",
    },
    {
      slug: "excalidraw-atelier",
      title: "Excalidraw Atelier",
      subtitle: "Collaborative Workspace",
      description:
        "What started as 'I just want to save my drawings' became 78,415 lines of production code. A full collaborative workspace with three content types, realtime collaboration, and a distinctive Editorial Atelier design language. Used daily by ~30 people.",
      angle:
        "It started as \"excalidraw-persistence\", just a way to save drawings. Then each solved problem revealed the next. 78,415 lines later, it's a full collaborative workspace used daily by ~30 people. Yes, it has a tamagotchi pet because we are professionals at Converty!",
      stats: [
        { value: "78,415", label: "lines of code" },
        { value: "3", label: "content types" },
        { value: "~30", label: "daily users" },
        { value: "11", label: "test suites" },
      ],
      highlights: [
        "78,415 lines of production TypeScript",
        "3 content types: drawings, documents (TipTap with 6 custom extensions), kanban boards",
        "Realtime collaboration with element reconciliation (union by ID, version + nonce tiebreak)",
        "ClickUp bidirectional sync with AES-256-GCM encrypted tokens",
        "Editorial Atelier design language: cream paper, Instrument Serif, gold accents, paper grain",
        "Tamagotchi pet with 8-directional eye tracking, 7 moods, drag-and-drop interactions",
        "MCP server: 13 resources, 14+ tools, 5 prompts for Claude Desktop/Code",
        "11 smoke test suites, Kubernetes deployment, WAL-backed crash recovery",
      ],
      tech: [
        "TypeScript",
        "React",
        "Socket.IO",
        "MongoDB",
        "Kubernetes",
        "TipTap",
        "Excalidraw",
        "Docker",
      ],
      link: "https://github.com/EdamH/excalidraw-atelier",
      featured: true,
      visualOpportunity:
        "Screenshots of the Editorial Atelier UI, before/after evolution",
    },
    {
      slug: "tally",
      title: "Tally",
      subtitle: "Local-First Money Manager for Tunisia & MENA",
      description:
        "A privacy-first personal finance app built from Tunisian reality: a non-convertible dinar, Zakat, remittances, and three-decimal millimes. The whole ledger lives on-device in SQLite, native on Android and WebAssembly + OPFS on the web, so the installable PWA works fully offline. Cloud sync exists, but only if you turn it on.",
      angle:
        "Full product ownership, solo: domain model, design system, engineering, tests, and shipping. The heart is a pure, unit-tested money engine where balance and net worth are two honest numbers and every month ties to an exact cash-ledger identity. On top sits a custom 'Warm Ledger' design system in three languages with full Arabic RTL.",
      stats: [
        { value: "481", label: "unit tests" },
        { value: "3", label: "languages, full RTL" },
        { value: "2", label: "platforms" },
        { value: "23K", label: "LOC TypeScript" },
      ],
      highlights: [
        "Local-first: the ledger is read from on-device SQLite at launch and written through per row; the web build runs the same engine on SQLite WASM persisted in OPFS, so the PWA works offline",
        "Balance vs net worth modeled honestly: cash held vs what you are owed and owe, and every month's view ties to the identity balance = brought forward + income - expenses + corrections + debt flow",
        "Debts live on person accounts: lend, borrow, repay, and forgive; a forgiven debt books as real spending or income without ever double-draining the cash account",
        "Cross-currency transfers capture the rate you actually got: type either side of the exchange, flip the quote direction, and the booked rate stays on the transaction",
        "Budgets normalize mixed periods to a monthly plan and surface 'Everything else', the spending no budget covers, so nothing hides from the meter",
        "MENA-first features: Zakat tracker, remittance helper, stable-value net worth in USD/EUR/gold, English/French/Arabic with full right-to-left layout",
        "Fail-safe durability: versioned backup envelopes, storage-eviction recovery on web, and optional cloud sync that never discards an unsynced edit",
        "A conventions test greps the source tree so closed bug classes stay closed, e.g. every account picker must go through one canonical filter",
      ],
      tech: [
        "React Native",
        "Expo",
        "TypeScript",
        "SQLite",
        "WebAssembly",
        "OPFS",
        "React Native Web",
        "Supabase",
        "Jest",
      ],
      link: "https://github.com/EdamH/tally",
      demo: "https://tally-edams-projects-7732d44a.vercel.app",
      featured: true,
      visualOpportunity:
        "Phone-frame gallery: Warm Ledger design system, light and dark, Arabic RTL",
    },
    {
      slug: "store-analytics",
      title: "Store Traffic Analytics",
      subtitle: "ClickHouse Event Pipeline, Converty",
      description:
        "The real-time analytics behind every Converty store's traffic page: 4M+ storefront events a day flow through RabbitMQ into a Go consumer that batches them into ClickHouse, where materialized views roll them up into sessions and per-store metrics for traffic, retention, conversion and devices.",
      angle:
        "A production data-engineering system, not a notebook. I designed and built the original pipeline: a Go consumer that turns a RabbitMQ stream into batched ClickHouse writes (5,000 events or every 30 seconds) with materialized views doing the aggregation inside the database. December alone brought in 129.6 million events, and the sessions table passed 241 million rows. The same pipeline later took on the MCP server's call analytics.",
      stats: [
        { value: "4M+", label: "events / day" },
        { value: "129.6M", label: "events in December" },
        { value: "241M", label: "sessions since July" },
        { value: "Go", label: "RabbitMQ consumer" },
      ],
      highlights: [
        "Go consumer reads storefront events from RabbitMQ and writes them to ClickHouse in batches of 5,000 or every 30 seconds, whichever comes first",
        "Materialized views roll raw events up into sessions and per-store rollups, so dashboards read aggregates instead of scanning events",
        "Powers each seller's traffic page: visitors, sessions, retention, conversion and device breakdowns",
        "129.6 million events in December 2026 (about 4.2 million a day) and 241 million sessions recorded since July 2026",
        "Reused for the MCP server's call and failure analytics (ClickHouse mcp_events), feeding its internal usage dashboard",
        "Designed and built the original pipeline; the team has kept extending it since",
      ],
      tech: [
        "Go",
        "ClickHouse",
        "RabbitMQ",
        "React",
      ],
      featured: true,
      visualOpportunity:
        "Per-store traffic dashboard; event → session → rollup diagram",
    },
    {
      slug: "trading-pipeline",
      title: "Real-Time Trading Pipeline",
      subtitle: "End-to-End Data Engineering",
      description:
        "End-to-end data engineering: ingest, process, forecast, visualize, all containerized with CI/CD. Real-time crypto analytics with Prophet forecasting and GPT-2 market insights.",
      angle:
        "End-to-end data engineering: ingest, process, forecast, visualize, all containerized with CI/CD.",
      stats: [
        { value: "5", label: "pipeline stages" },
        { value: "2", label: "ML models" },
        { value: "Real-time", label: "streaming" },
      ],
      highlights: [
        "Kafka streaming with real-time crypto data ingestion",
        "Spark processing for large-scale data transformation",
        "Prophet forecasting for price predictions",
        "GPT-2 market insights generation",
        "Elasticsearch indexing with live Grafana dashboards",
        "Containerized with Docker, CI/CD via GitHub Actions",
      ],
      tech: [
        "Kafka",
        "Spark",
        "Elasticsearch",
        "Grafana",
        "Python",
        "Docker",
        "GitHub Actions",
      ],
      link: "https://github.com/EdamH/REAL-TIME-TRADING-DATA-FORECAST-LLM-GRAFANA",
      collaborator: "Habib Kammoun",
      collaboratorUrl: "https://github.com/habibkammoun",
      featured: true,
      visualOpportunity: "Grafana dashboard screenshots, architecture diagram",
    },
    {
      slug: "profile-matching",
      title: "Profile Matching Platform",
      subtitle: "AI Recruitment, Amaris",
      description:
        "A 4-repo AI recruitment platform built as a capstone project at Amaris Consulting. LLM-based semantic candidate-job matching with transparent scoring, automated CV parsing, and a full DevOps backbone: Docker Swarm, CI/CD pipelines, reverse proxy, and monitoring.",
      angle:
        "End-to-end AI recruitment system. LLM semantic matching on top of a full DevOps backbone with Docker Swarm, CI/CD, and monitoring.",
      stats: [
        { value: "4", label: "repositories" },
        { value: "3", label: "environments" },
        { value: "LLM", label: "matching" },
      ],
      highlights: [
        "LLM-based semantic candidate-job matching with configurable evaluation axes and transparent scoring",
        "Automated CV parsing from PDFs and LinkedIn profiles",
        "Microservices architecture with SQL for auth, NoSQL for AI and async processing",
        "Docker Swarm orchestration with automated CI/CD pipelines",
        "Nginx reverse proxy with monitoring stack",
        "4-repo system: API (Python), web server, client (TypeScript), test suite",
      ],
      tech: [
        "Python",
        "TypeScript",
        "LLMs",
        "Docker Swarm",
        "PostgreSQL",
        "MongoDB",
        "Nginx",
      ],
      featured: true,
      visualOpportunity: "Matching pipeline diagram, CI/CD infrastructure",
    },
  ];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getFeaturedProjects().find((p) => p.slug === slug);
}

export function getOtherProjects(): Project[] {
  return [
    {
      slug: "aws-water-quality",
      title: "AWS MLOps Water Quality Pipeline",
      subtitle: "End-to-end AWS",
      description:
        "Kinesis → Lambda → Glue → S3 → SageMaker → FastAPI → Grafana. End-to-end AWS pipeline.",
      angle: "End-to-end AWS MLOps pipeline",
      highlights: [],
      tech: ["AWS", "Kinesis", "SageMaker", "FastAPI", "Grafana"],
      link: "https://github.com/EdamH/AWS-MLOPS-WATER-QUALITY-INDEX-FORECAST-VISUALIZE-GRAFANA-GENAI-GPT2",
      collaborator: "Farah Elloumi",
      collaboratorUrl: "https://github.com/faraheloumi",
      featured: false,
    },
    {
      slug: "ddl-optimization",
      title: "DDL Optimization with GenAI",
      subtitle: "EY Project",
      description:
        "LangChain + LLaMA/StarCoder2 for DB schema optimization.",
      angle: "GenAI for database schema optimization",
      highlights: [],
      tech: ["LangChain", "LLaMA", "StarCoder2", "Python"],
      link: "https://github.com/EdamH/DATA-DEFINITION-LANGUAGE-OPTIMIZATION-GENAI-LANGCHAIN",
      collaborator: "Farah Elloumi",
      collaboratorUrl: "https://github.com/faraheloumi",
      featured: false,
    },
    {
      slug: "auto-centering-camera",
      title: "Auto-Centering Camera",
      subtitle: "Drone Inspection, HTWK Leipzig",
      description:
        "Drone power line inspection with marker detection. Flutter + OpenCV + embedded (Raspberry Pi, ESP32).",
      angle: "Computer vision for drone power line inspection",
      highlights: [],
      tech: ["OpenCV", "Flutter", "Raspberry Pi", "ESP32", "C++"],
      link: "https://github.com/EdamH/Auto-Centering-Camera-Marker-Detection",
      featured: false,
    },
    {
      slug: "slack-clone",
      title: "MERN Slack Clone",
      subtitle: "Docker Swarm & Jenkins CI/CD",
      description:
        "Full DevOps showcase: Jenkins CI/CD, Docker Swarm orchestration, Prometheus monitoring, deployed on Azure.",
      angle: "Full DevOps showcase. The real project is the infrastructure.",
      highlights: [],
      tech: ["MERN", "Docker Swarm", "Jenkins", "Prometheus", "Azure"],
      link: "https://github.com/EdamH/MERN-SLACK-CLONE-CICD-DOCKER-SWARM",
      featured: false,
    },
    {
      slug: "multi-agent-examples",
      title: "Multi-Agent System Examples",
      subtitle: "Python Explorations",
      description: "Python multi-agent system explorations.",
      angle: "Multi-agent system patterns",
      highlights: [],
      tech: ["Python"],
      link: "https://github.com/EdamH/MULTIAGENT-SYSTEM-EXAMPLES",
      featured: false,
    },
    {
      slug: "flight-pipeline",
      title: "Real-Time Flight Data Pipeline",
      subtitle: "Kafka/Spark/Elasticsearch",
      description:
        "Real-time flight data pipeline with CI/CD on Azure.",
      angle: "Real-time data pipeline",
      highlights: [],
      tech: ["Kafka", "Spark", "Elasticsearch", "Azure"],
      link: "https://github.com/EdamH/REAL-TIME-FLIGHT-DATA-CICD-PIPELINE",
      collaborator: "Anas Ben Amor",
      collaboratorUrl: "https://github.com/AnasBenAmor10",
      featured: false,
    },
    {
      slug: "analytify",
      title: "Analytify",
      subtitle: "AI-Driven CRM, Acteol",
      description:
        "Full-stack CRM with OpenAI/LangChain at Acteol.",
      angle: "AI-driven CRM insights",
      highlights: [],
      tech: ["JavaScript", "OpenAI", "LangChain", ".NET"],
      link: "https://github.com/EdamH/Analytify",
      featured: false,
    },
    {
      slug: "lostpaws",
      title: "lostPaws",
      subtitle: "Full-Stack JavaScript App",
      description: "Full-stack JavaScript application.",
      angle: "Full-stack web app",
      highlights: [],
      tech: ["JavaScript"],
      link: "https://github.com/EdamH/lostPaws",
      featured: false,
    },
    {
      slug: "indabax-website",
      title: "IndabaX Tunisia Website",
      subtitle: "Team-Coordinated Build",
      description: "IndabaX Tunisia website. Team-coordinated website build.",
      angle: "Conference website",
      highlights: [],
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/EdamH/indaba-website",
      featured: false,
    },
    {
      slug: "mindsdb-forecasting",
      title: "MindsDB MySQL Forecasting",
      subtitle: "Docker Compose Guide",
      description:
        "Docker Compose guide for ML predictions with MindsDB.",
      angle: "ML predictions setup guide",
      highlights: [],
      tech: ["Python", "Docker", "MindsDB", "MySQL"],
      link: "https://github.com/EdamH/mindsdb_mysql_forecast_docker_pythonsdk",
      featured: false,
    },
  ];
}

export function getExperience(): Experience[] {
  return [
    {
      period: "Oct 2025 – Present",
      company: "Converty",
      role: "Lead GenAI Software Engineer",
      location: "Remote from Bali, Indonesia",
      type: "Full-time",
      keyPoint:
        "Lead on Converty's AI and one of its software leads, reviewing the team's work. I build what I ship end to end, backend and frontend, and make the architecture and performance calls across them. Full architectural ownership of its AI: a seller assistant used by 2,716 stores in its first 10 days, an MCP server handling 400K+ tool calls, and the 46-agent AI framework and billing underneath.",
      bullets: [
        "Built Friday, the AI seller assistant live for every seller: 141 tools, 20 playbooks, brand kits and image generation, 30,537 messages from 2,716 stores in its first 10 days",
        "Shipped the Converty MCP server: 102 tools, OAuth 2.1 + PKCE, 423K tool calls from 609 stores in Claude, ChatGPT and other clients",
        "Architected and lead URANUS, the AI framework behind 46 agents, with a credit ledger that only charges when the work delivers",
        "Built the nanoUSD billing engine (248 tests) and the AI credits product on top: packs, coupons, refunds, ledger health checks",
        "Built the Landing Page Generator: 7 agents, 6 copywriting frameworks, 862 pages for 396 stores in the last 30 days",
        "Shipped fixes after outside security testing, including a shared guarded browser for every server-side fetch",
        "Created Excalidraw Atelier: 78,415 LOC collaborative workspace used daily by the team",
        "Integrated delivery providers (Megafast, DV Delivery), backend + admin UI",
      ],
    },
    {
      period: "Feb 2025 – Aug 2025",
      company: "Amaris Consulting",
      role: "AI Intern, AI-Enhanced Modular Recruitment Platform",
      location: "Ariana, Tunisia",
      type: "Internship",
      keyPoint:
        "AI recruitment platform. LLMs for semantic matching. Microservices + Docker Swarm.",
      bullets: [
        "Designed and implemented a modular recruitment platform with microservices architecture",
        "Integrated LLMs for semantic candidate-job matching with transparent scoring",
        "Built automated CV parsing module for data extraction from PDFs and LinkedIn",
        "Deployed on Docker Swarm with CI/CD pipelines, reverse proxy, and monitoring stack",
      ],
    },
    {
      period: "Sep 2024 – Jan 2025",
      company: "EY Tunisia",
      role: "Generative AI Tutored Project, Data Structure Optimization",
      location: "Tunis, Tunisia",
      type: "Internship",
      keyPoint:
        "DB schema optimization with LLaMA/StarCoder2. LangChain.",
      bullets: [
        "Automated data structure testing using ML-based schema optimization",
        "Applied LLaMA and StarCoder2 with LangChain for validation model design",
        "Enhanced database efficiency and reduced manual testing workload",
      ],
    },
    {
      period: "Jul 2024 – Sep 2024",
      company: "HTWK Leipzig",
      role: "Summer Intern, Computer Vision & Embedded Systems",
      location: "Leipzig, Germany",
      type: "Internship",
      keyPoint:
        "Computer vision + embedded systems. OpenCV, Flutter, ESP32. International experience.",
      bullets: [
        "Developed marker detection algorithm using Canny edge detection for power line inspection",
        "Built embedded servo-based controller with 3-axis correction and 3D-printed gimbal",
        "Created Flutter Android app with real-time BLE parameter modifications",
      ],
    },
    {
      period: "Jun 2023 – Aug 2023",
      company: "Acteol",
      role: "GenAI & Full-Stack Development Intern, AI-Driven CRM Insights",
      location: "Sfax, Tunisia",
      type: "Internship",
      keyPoint:
        "CRM with OpenAI/LangChain. First exposure to GenAI.",
      bullets: [
        "Built full-stack CRM application for analyzing client data from Meta platforms",
        "Integrated OpenAI API + LangChain to prompt GPT-3 with Facebook page embeddings",
        "Delivered AI-powered insights for improved CRM decision-making",
      ],
    },
  ];
}

export function getEducation(): Education[] {
  return [
    {
      institution: "SUP'COM",
      degree: "ICT Engineering Degree",
      period: "2022 – 2025",
      honors: "High Honors",
    },
    {
      institution: "IPEIS Sfax",
      degree: "Engineering Preparatory",
      period: "2020 – 2022",
      detail: "National Entrance Exam Rank: 89 / 1,831",
    },
  ];
}

export function getCertifications(): Certification[] {
  return [
    {
      name: "Building RAG Agents with LLMs",
      issuer: "NVIDIA",
      date: "Nov 2024",
      credentialId: "j2Df5LzUQ5SHZbV4YqnMKg",
      link: "https://learn.nvidia.com/certificates?id=j2Df5LzUQ5SHZbV4YqnMKg"
    },
    {
      name: "AWS Academy Data Engineering",
      issuer: "AWS",
      date: "Oct 2024",
      link: "https://www.credly.com/badges/2e04d5cf-9e40-4d95-ab31-32909608fe4d/linked_in_profile"
    },
    {
      name: "AWS Academy Machine Learning Foundations",
      issuer: "AWS",
      date: "Oct 2024",
      link: "https://www.credly.com/badges/353e3bc7-3449-457e-a822-e3b42564fc62/linked_in_profile"
    },
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "AWS",
      date: "Oct 2024",
      link: "https://www.credly.com/badges/3f678c75-1043-4139-8940-7ccd445c9ea1/linked_in_profile"
    },
    {
      name: "Machine Learning with Python",
      issuer: "freeCodeCamp",
      date: "Aug 2023",
      link: "https://freecodecamp.org/certification/EdamHamza/machine-learning-with-python-v7"
    },
    {
      name: "Data Analysis with Python",
      issuer: "freeCodeCamp",
      date: "Aug 2023",
      link: "https://freecodecamp.org/certification/EdamHamza/data-analysis-with-python-v7"
    },
    {
      name: "Scientific Computing with Python",
      issuer: "freeCodeCamp",
      date: "Aug 2023",
      link: "https://freecodecamp.org/certification/EdamHamza/scientific-computing-with-python-v7"
    },
    {
      name: "Data Visualization",
      issuer: "freeCodeCamp",
      date: "Aug 2023",
      link: "https://freecodecamp.org/certification/EdamHamza/data-visualization"
    },
    {
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "Aug 2022",
      link: "https://freecodecamp.org/certification/EdamHamza/javascript-algorithms-and-data-structures"
    },
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "Aug 2022",
      link: "https://freecodecamp.org/certification/EdamHamza/responsive-web-design"
    },
  ];
}

export function getSkills(): SkillGroup[] {
  return [
    {
      category: "Generative AI & NLP",
      skills: [
        "LLMs",
        "RAG",
        "Embeddings",
        "LangChain",
        "Prompt Engineering",
        "Qdrant",
        "Vertex AI",
        "Gemini",
        "OpenAI",
      ],
    },
    {
      category: "Full-Stack",
      skills: [
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Socket.IO",
        "TipTap",
        "Vite",
      ],
    },
    {
      category: "Data Engineering",
      skills: [
        "Kafka",
        "Spark",
        "Elasticsearch",
        "Grafana",
        "AWS Kinesis",
        "AWS Glue",
        "AWS S3",
        "AWS SageMaker",
      ],
    },
    {
      category: "DevOps & Cloud",
      skills: [
        "Docker",
        "Kubernetes",
        "Jenkins",
        "GitHub Actions",
        "Azure",
        "AWS",
        "Prometheus",
        "Nginx",
      ],
    },
    {
      category: "Embedded & CV",
      skills: [
        "OpenCV",
        "Raspberry Pi",
        "ESP32",
        "Flutter/BLE",
        "Dart",
      ],
    },
    {
      category: "Languages",
      skills: ["Python", "TypeScript", "JavaScript", "Java", "C++", "C#", "Dart", "Go"],
    },
  ];
}

export function getServices(): Service[] {
  return [
    {
      id: "ai-features",
      title: "Production AI Features",
      tagline: "From idea to a billed, monitored feature",
      description:
        "I build LLM features that survive real traffic, not weekend demos. Agents, chatbots, RAG, and generation pipelines that ship with cost accounting, rate limiting, caching, and prompt-injection defenses already wired in.",
      deliverables: [
        "Custom AI agents and multi-agent pipelines",
        "Retrieval and vector search over your own data",
        "Streaming chat and assistant UX",
        "Per-request cost tracking and usage limits",
      ],
      idealFor: "Teams who want an AI feature live and paying its way, not a proof of concept.",
    },
    {
      id: "mcp-integrations",
      title: "MCP Servers & AI Integrations",
      tagline: "Bring your product into the chat, safely",
      description:
        "I connect your platform to AI assistants through the Model Context Protocol, with per-tool scopes, tenant isolation, and clear permission boundaries. Your data reaches the model through one controlled surface, never a leaky direct hookup.",
      deliverables: [
        "MCP servers exposing your APIs to AI assistants",
        "OAuth-scoped, per-tool access control",
        "Single-tenant session isolation",
        "Read-only and least-privilege boundaries by design",
      ],
      idealFor: "Products that want to be usable from Claude and other assistants without opening the floodgates.",
    },
    {
      id: "backend-data",
      title: "Backend & Data Engineering",
      tagline: "The infrastructure your AI actually runs on",
      description:
        "The unglamorous half that decides whether any of it works. TypeScript and Node APIs, MongoDB and ClickHouse data models, real-time ingestion and analytics pipelines, containerized and deployed on Kubernetes.",
      deliverables: [
        "REST APIs with validation and clean service layers",
        "Real-time ingestion and analytics pipelines",
        "MongoDB, ClickHouse, Redis, RabbitMQ data plumbing",
        "Docker and Kubernetes deployment with CI/CD",
      ],
      idealFor: "Founders and teams who need a backend that holds up as the AI layer grows on top of it.",
    },
  ];
}

export function getLanguages(): Language[] {
  return [
    { name: "Arabic", proficiency: "Native" },
    { name: "French", proficiency: "Second" },
    { name: "English", proficiency: "Full Professional", detail: "TOEIC 990/990" },
    { name: "German", proficiency: "Elementary" },
  ];
}

export function getCommunity(): CommunityItem[] {
  return [
    {
      title: "Supervisory Board Member",
      organization: "IndabaX Tunisia 2024",
      description:
        "Organized Tunisia's chapter of the Deep Learning Indaba AI conference at SUP'COM.",
      period: "May 2024",
      hasPhoto: true,
      photo: "/indabax2024_supervisor.jpg",
    },
    {
      title: "Chair of Membership Committee",
      organization: "IEEE SupCom Student Branch",
      description: "Grew and led the membership committee for 1 year.",
      period: "Jun 2023 – Jun 2024",
      photo: "/membershipCommittee.jpg",
    },
    {
      title: "Team Leader of Project Department",
      organization: "Sup'Com Junior Entreprise",
      description: "Contributed to student enterprise projects.",
      period: "Sep 2022 – Jun 2023",
      photo: "/junior_o2.jpg",
    },
    {
      title: "Participants Coordinator",
      organization: "MTS Metaverse Tunisia Summit",
      description:
        "Involved with organizing team (IEEE SMU & IEEE SupCom Student Branch collaboration).",
      photo: "/mts.jpg",
      period: "Jun 2023 - Dec 2023",
    },
    {
      title: "Study Trip to Barcelona",
      organization: "SUP'COM",
      description:
        "Visited i2CAT Research Centre, Infor, TBS Education Barcelona, and EY.",
      photo: "/studytrip_O2.jpg",
      period: "June 2024",
    },
  ];
}

export function getAboutData(): AboutData {
  return {
    bio: "I build systems end-to-end, from the model layer to the infrastructure it runs on. My work spans generative AI, full-stack development, data engineering, DevOps, and embedded systems. Not because I hop between fields, but because the best solutions don't respect domain boundaries.",
    highlights: [
      "Tunisian engineer working remotely from Bali since September 2026, with full architectural ownership of Converty's AI across a 7-hour time difference",
      "Not just the AI: I build the backend and frontend of what I ship, and make the architecture and optimization decisions across them",
      "SUP'COM ICT Engineering, High Honors (entrance exam rank 89/1,831)",
      "Built Friday, an AI seller assistant used by 2,716 stores in its first 10 days, plus a 102-tool MCP server and a 46-agent AI framework",
      "Perfect English (TOEIC 990/990), native Arabic, bilingual French",
    ],
    languages: getLanguages(),
    education: getEducation(),
  };
}
