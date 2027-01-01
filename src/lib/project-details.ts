export interface ArchNode {
  id: string;
  label: string;
  detail: string;
}

export interface ArchLayer {
  title: string;
  nodes: ArchNode[];
}

export interface Screenshot {
  src: string;
  alt: string;
  caption?: string;
  /** "full" spans both columns, "half" takes one column, "tall" takes one column and two rows (for long pages). Default: "half" */
  span?: "full" | "half" | "tall";
  /** CSS object-fit value. Default: "cover" */
  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
}

export interface ProjectDetail {
  narrative: string[];
  screenshots?: Screenshot[];
  architecture: ArchLayer[];
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  friday: {
    screenshots: [
      { src: "/projects/friday/converty-home.webp", alt: "The Converty dashboard home, with Friday at the centre", caption: "Friday is the dashboard's front door: every seller's home page opens on it", span: "full" },
      { src: "/projects/friday/store-live.webp", alt: "The demo store after Friday's brand kit was published", caption: "The published result: a demo store branded end to end by Friday, with real categories in the menu", span: "full" },
      { src: "/projects/friday/brandkit-logos.webp", alt: "Three generated logo candidates", caption: "Three logo candidates generated from the seller's answers and product photos" },
      { src: "/projects/friday/brandkit-hero.webp", alt: "Generated hero banner featuring the seller's real products", caption: "Hero banner built around the seller's actual products, sized for the theme" },
      { src: "/projects/friday/brandkit-preview.webp", alt: "Friday previewing a generated brand kit in the live theme editor", caption: "Brand kit from one chat message: logo, palette, banners and store copy, previewed on the seller's own theme before publishing", span: "full" },
      { src: "/projects/friday/lifestyle-shot.webp", alt: "Generated lifestyle photo of an olive oil product", caption: "Lifestyle shot from a single product photo, checked against the original before delivery" },
      { src: "/projects/friday/virtual-tryon.webp", alt: "Virtual try-on: a model photo and the generated result wearing the product", caption: "Virtual try-on: a model photo in, the same model wearing the seller's jacket out" },
      { src: "/projects/friday/category-banners.webp", alt: "Three generated category banners and the live storefront", caption: "Category banners generated in the brand palette, desktop and mobile, then applied to the live categories" },
      { src: "/projects/friday/batch-card.webp", alt: "One batch card hiding nine products", caption: "One reviewable batch card instead of nine separate edits" },
      { src: "/projects/friday/store-builder.webp", alt: "A whole store theme built by Friday, open in the store builder", caption: "A whole store built from one request: 128 layers across home, product and category pages, saved as a draft", span: "full" },
      { src: "/projects/friday/drafts-into-forms.webp", alt: "Friday drafting a product into the real product form", caption: "Friday drafts into the real dashboard form; the seller reviews the highlighted fields and saves" },
      { src: "/projects/friday/ecom-consultant.webp", alt: "Friday answering a profitability question in French", caption: "E-commerce advisor: break-even math and a pack recommendation, in French" },
      { src: "/projects/friday/derja.webp", alt: "Friday replying in Tunisian Derja", caption: "Tunisian Derja, right to left, with guided next steps" },
      { src: "/projects/friday/interview.webp", alt: "Friday interviewing the seller before a brand kit", caption: "A short interview before any paid work starts, with the cost shown up front" },
    ],
    narrative: [
      "Friday is the AI seller assistant inside every Converty dashboard, and the biggest thing I've built. I conceived it and built its core, from the URANUS framework it runs on to the agent specifics: the tool system, the drafts, the caching, the guardrails. The rest of its roughly 114K lines are features other engineers built on top of that core, and they could only be built because it was there. It went live for every seller on December 23, 2026. In its first 10 days, 2,716 stores sent it 30,537 messages.",
      "The goal was never a chatbot in a corner. Friday does everything a seller can do on Converty, and does it better: it runs the store, designs it one element at a time, answers questions like a support agent, and advises like an e-commerce marketing and SEO specialist, all in one assistant. 141 tools reach every area except a few sensitive, security-gated actions: products, orders, categories, coupons, upsells, bundles, A/B tests, delivery, statistics, SEO, the blog, pages, domains, fraud protection, themes and the store builder. A seller can say \"hide everything out of stock and put 15% off the rest of the summer collection\" and get one batch card to approve, not forty.",
      "It designs the store too. Ask for a brand and Friday interviews the seller, then delivers a full kit: three logo candidates, a 15-colour palette, banners sized for the store's theme and linked to its real categories, storefront copy and a tagline. The seller previews it on their own store and publishes or undoes it in one click. It regenerates logos and banners, makes desktop and mobile category banners, and edits the theme itself.",
      "Its image generation keeps the seller's product exactly as it is. From one product photo it makes studio shots, lifestyle scenes, promo visuals and banner backgrounds; add a photo of a model and it dresses them in the product for a virtual try-on, and a vision judge checks every result against the original product before it's delivered. In the first 10 days Friday delivered 1,694 paid creatives: 965 image sets, 241 brand kits, 167 landing pages, 149 theme banners and 78 full store builds, at 99% success, with failed runs refunded automatically.",
      "It can build a whole store. In Converty's new store builder, Friday plans the look and composes the header, home, product, category and footer pages from a section library. Then the seller keeps shaping it by conversation: a section, a headline, an image, a font, a whole new page. 4,994 of those first 30,537 messages came from inside the builder. The builder app itself was built by my teammate Fady Zaafrane, with me reviewing the work; the agent engine that runs inside it is the same one I wrote for Friday.",
      "It's also the seller's support agent and their marketing and SEO specialist. It answers how-to questions from the help center, and twenty playbooks walk a seller through launching a product, running a flash sale, clearing end-of-season stock, building bundles, stopping fake orders, fixing SEO or starting a store from zero, one confirmed step at a time. It calculates profit and break-even cost per lead, audits SEO page by page, researches keywords, checks what's left before a store can sell, and suggests the next useful step after every action. Its advice is grounded in the seller's live data and in help-center retrieval (Qdrant, dense + BM25).",
      "Trust is engineered, not prompted. Drafts land inside the real form with the changed fields highlighted, and one save path per entity is shared by the form, the chat card and the tool, so Friday can never save something the dashboard couldn't. Writes go through confirm cards, the same action on many records is always one batch card, deletes are soft, and 24 behaviour rules run in code. 36 of 72,528 turns failed in the first 10 days.",
      "Cost and speed come from the architecture. Just-in-time tool search keeps hot tools resident and loads the rest on demand. History is append-only and tool definitions never change mid-conversation, which held prompt-cache hits at 93% across 8.5 billion input tokens in 10 days. Typical time to first token is 2.4 seconds. Old reads are cleared at 100K tokens and conversations are compacted on the server at 150K.",
      "It speaks the seller's language: 46% of replies are in Arabic (Tunisian Derja and Modern Standard), 29% in French and 21% in English, with full right-to-left layout and an interface translated into 20 languages. 173 eval scenarios and 162 test files guard behaviour that's easy to break by accident.",
      "The UI ships as its own package, @converty/rafiq-ui, which the store builder app consumes through a host adapter. One assistant, more than one product.",
    ],
    architecture: [
      {
        title: "Seller Surface",
        nodes: [
          { id: "dock", label: "Dock + Home", detail: "Chat on every dashboard page · Full-page home · Voice · @mentions · Uploads" },
          { id: "cards", label: "Cards", detail: "Confirm · Batch · Paid task · Question · Plan checklist · Receipts" },
          { id: "drafts", label: "Form Drafts", detail: "Drafts into the real form · Highlighted fields · One save path per entity" },
        ],
      },
      {
        title: "Turn Engine",
        nodes: [
          { id: "stream", label: "Streaming Turns", detail: "Server-owned threads · SSE with heartbeat · Resume on retry · 2.4s to first token" },
          { id: "jit", label: "JIT Tool Search", detail: "Hot tools resident · Deferred tools loaded on demand · Cache-stable definitions" },
          { id: "context", label: "Context Engine", detail: "Append-only history · Clear reads at 100K · Compaction at 150K · 93% cache hits" },
          { id: "rules", label: "24 Behaviour Rules", detail: "Batch guard · Tool repair · Language pinning · Plan continuation" },
        ],
      },
      {
        title: "Runs the Store",
        nodes: [
          { id: "tools", label: "141 Tools", detail: "Products · Orders · Coupons · Delivery · Stats · SEO · Pages · Domains · Protection" },
          { id: "playbooks", label: "20 Playbooks", detail: "Launch product · Flash sale · Clearance · Bundles · Stop fake orders · SEO · Start a store" },
          { id: "rag", label: "E-com Expertise", detail: "Help-center RAG · Profit calculator · SEO audit · Keyword research · Next steps" },
        ],
      },
      {
        title: "Designs the Store",
        nodes: [
          { id: "brand", label: "Brand Kits", detail: "3 logos · 15-colour palette · Theme-sized banners · Copy · Preview, publish, undo" },
          { id: "images", label: "Image Generation", detail: "Product shots · Lifestyle scenes · Virtual try-on · Promo visuals · Category banners · Vision-judged" },
          { id: "builder", label: "Store Builder", detail: "Whole stores from a prompt · Pages composed from sections · Edit by conversation" },
          { id: "lp", label: "Landing Pages", detail: "AI sales pages · Builder landing pages · Attach to product" },
        ],
      },
      {
        title: "Foundation",
        nodes: [
          { id: "uranus", label: "URANUS", detail: "Runner + hook pipeline · Credit ledger · Rate limits · Caching" },
          { id: "opacity", label: "Opacity Layer", detail: "No model, token or internal id reaches the browser" },
          { id: "pkg", label: "@converty/rafiq-ui", detail: "Shared package · Host adapter · Reused by the store builder" },
          { id: "evals", label: "Quality", detail: "173 eval scenarios · 162 test files · Turn and cost bench" },
        ],
      },
    ],
  },
  tally: {
    screenshots: [
      {
        src: "/projects/tally/shot-home.png",
        alt: "Tally home screen",
        caption: "Home: safe-to-spend hero, balance vs net worth, accounts rail",
        fit: "contain",
      },
      {
        src: "/projects/tally/shot-home-ar.png",
        alt: "Tally home in Arabic",
        caption: "The same screen in Arabic, full right-to-left layout",
        fit: "contain",
      },
      {
        src: "/projects/tally/shot-debts.png",
        alt: "Debts and people",
        caption: "Debts tracked on person accounts, beside your money, not inside it",
        fit: "contain",
      },
      {
        src: "/projects/tally/shot-forgive.png",
        alt: "Forgiving a debt",
        caption: "Forgiveness books a write-off as real spending, cash untouched",
        fit: "contain",
      },
      {
        src: "/projects/tally/shot-transfer-fx.png",
        alt: "Cross-currency transfer",
        caption: "Cross-currency transfer: flip the quote, type either side, keep the booked rate",
        fit: "contain",
      },
      {
        src: "/projects/tally/shot-budgets.png",
        alt: "Budgets",
        caption: "Budgets with pace projection and the Everything else row",
        fit: "contain",
      },
    ],
    narrative: [
      "Tally started from a simple observation: every finance app I tried assumes a convertible currency, connected banks, and a subscription. Tunisia has none of those. The dinar is non-convertible with a street rate that drifts from the official one, Zakat is a real yearly calculation, remittances are a meaningful share of the economy, and amounts carry three decimals because millimes exist. So I built the app around that reality instead of fighting it.",
      "The architecture is local-first all the way down. On launch the whole ledger is read from on-device SQLite into memory; every edit writes straight back to disk. On the web the exact same engine runs on SQLite compiled to WebAssembly, persisted in the browser's origin-private file system, which makes the installable PWA fully offline-capable. Cloud sync through Supabase exists as an opt-in, and the sync path is built to fail safe: a pending-sync flag guarantees an unsynced edit is never overwritten by a stale server copy.",
      "The core is a pure TypeScript money engine, kept free of React and platform imports, covered by 481 unit tests. Its proudest invariant is the monthly cash-ledger identity: balance at month end equals brought-forward plus income minus expenses plus corrections plus debt flow, to the millime. Every feature that touches money has to preserve that identity, and the tests enforce it.",
      "Debts were the hardest modeling problem. Money you lend leaves your account the day you lend it, but what a person owes you is not spending, so debts live on hidden person accounts: balance stays honest, net worth folds in what you are owed and what you owe. Forgiving a debt posts the write-off on the person account itself, so it becomes a categorized expense or income in your stats while your cash is never drained twice.",
      "The interface is a custom design system called Warm Ledger: parchment surfaces, hairline borders, one serif voice (Fraunces) reserved for money, and a rationed terracotta accent. It ships in English, French, and Arabic with full right-to-left layout, light and dark, and a conventions test that greps the source tree so closed bug classes, like ad hoc account filters, can never quietly return.",
      "Tally is open source and versioned; the repo includes the architecture map and the full Jest suite. It runs today as an Android app and an installable web app.",
    ],
    architecture: [
      {
        title: "Interface",
        nodes: [
          { id: "screens", label: "Screens (RN + RN-Web)", detail: "One file per screen; hand-rolled typed overlay navigation" },
          { id: "warmledger", label: "Warm Ledger design system", detail: "Custom primitives, serif money voice, light/dark, 3 languages with RTL" },
          { id: "widgets", label: "Android widgets", detail: "Quick add, this month, budgets, net worth, fed by a snapshot bridge" },
        ],
      },
      {
        title: "Pure core",
        nodes: [
          { id: "engine", label: "Money engine", detail: "Balance vs net worth, cash-ledger identity, multi-currency conversion" },
          { id: "domains", label: "Domain logic", detail: "Budgets, debts and forgiveness, recurring, insights, Zakat, forecasting" },
          { id: "tests", label: "481 unit tests", detail: "Ledger invariants plus a conventions test over the source tree" },
        ],
      },
      {
        title: "Data",
        nodes: [
          { id: "store", label: "Store", detail: "React context over module state; per-row write-through to disk" },
          { id: "sqlite", label: "SQLite", detail: "Native on Android; WASM + OPFS on web for a fully offline PWA" },
          { id: "backup", label: "Backup & recovery", detail: "Versioned envelopes, safe restore, storage-eviction recovery gate" },
        ],
      },
      {
        title: "Optional cloud",
        nodes: [
          { id: "supabase", label: "Supabase", detail: "Postgres + Auth; row-level security, one owner policy per table" },
          { id: "sync", label: "Fail-safe sync", detail: "Local mirror always kept; pendingSync flag so no edit is ever lost" },
        ],
      },
    ],
  },
  uranus: {
    screenshots: [
      { src: "/projects/URANUS/framework-diagram.webp", alt: "URANUS architecture: 46 agents, one runner and hook pipeline, and the shared infrastructure every agent inherits", caption: "46 agents plug into one runner and inherit credit billing, rate limits, caching and security without extra code", span: "full" },
      { src: "/projects/URANUS/credit-ledger.webp", alt: "AI credits price list and transaction ledger", caption: "One price list for every AI action, and a ledger entry for every charge", span: "full" },
      { src: "/projects/URANUS/refund-guarantee.webp", alt: "Friday stating credits are refunded if a build fails", caption: "The billing rule as sellers see it: the charge lands only if the work delivers" },
      { src: "/projects/URANUS/uranus-config.png", alt: "Storefront agent configuration", caption: "Agent configuration screen" },
    ],
    narrative: [
      "URANUS is the AI backbone of Converty. Not a single chatbot, it's the foundational infrastructure that all current and future AI integrations at Converty run on. Every agent inherits production-grade billing, security, rate limiting, and caching from the core.",
      "The core contribution isn't any single agent, it's the framework-level infrastructure. New agents self-register via registerAgent() and inherit the full hook pipeline, billing engine, and security stack. No central wiring needed. Adding a new provider means installing an SDK package and uncommenting one line.",
      "All costs are computed in nanoUSD, integer arithmetic at 10^9 scale, to eliminate floating-point accumulation errors. Preflight estimation uses script-aware heuristics (Latin ~4 chars/token, Arabic/CJK ~1.5), and post-flight reconciliation corrects drift via atomic Redis Lua scripts.",
      "The rule is simple: the charge lands only if the work delivers. Spending runs through a credit ledger with a reserve, settle, void lifecycle. Every run reserves credits atomically, the store balance and the ledger row move together inside one MongoDB transaction, then settles in-band with its own product write so the two commit as a single unit. If a run stalls or the process dies mid-flight, a recovery cron sweeps every 30 seconds and refunds the reservation, with claim-first arbitration guaranteeing a run can never be double-refunded. Usage rolls up into per-store invoices broken down by agent, model, and modality.",
      "Credits are a product of their own: four packs sold from the store wallet, percent-off coupons that never mint free credits, admin refunds that reverse a purchase in one transaction, a reconciliation view that checks the ledger against balances, and one shared out-of-credits popup that lets a seller top up in place without losing their work.",
      "The system has made it trivial for us, at Converty, to add AI features at will. It now powers 46 agents in 17 families, from Friday and brand kits to landing pages, the store builder, storefront chat, product imports, SEO and translation. The unified runner/hook pipeline means every agent benefits from the same security, billing, and rate limiting features without extra work, a force multiplier for our AI development velocity.",
      "The whole system is deployed on a Kubernetes cluster (k3s). Startup, readiness, and liveness probes ensure zero-downtime deploys. Resource limits and security hardening are baked into the deployment manifests, not bolted on after the fact.",
      "If you'd like to see more of it in action, check out Converty's Platform. If it's AI-powered, chances are it's running on URANUS.",
    ],
    architecture: [
      {
        title: "Incoming Request",
        nodes: [
          { id: "auth", label: "JWT Auth", detail: "JWT with Redis-based token invalidation · Admin endpoint protection" },
          { id: "ssrf", label: "SSRF Hardening", detail: "URL validation · Input sanitization · Data-only sandboxing for OCR/seller content" },
        ],
      },
      {
        title: "Infrastructure Layer",
        nodes: [
          { id: "security", label: "Security", detail: "Prompt injection defense · Identity lock · Authority impersonation blocks · Tool-call integrity" },
          { id: "ratelimit", label: "Rate Limiting", detail: "3 layers · IP (1000/min) · Session (30 RPM, $0.50/day) · Per-agent budgets" },
          { id: "caching", label: "Caching", detail: "4 tiers · Shared cacheable prompt prefixes · Response cache · Embedding cache · Conversation state" },
          { id: "billing", label: "Billing", detail: "nanoUSD precision (10^9 scale) · Modality-aware pricing · 248 billing tests · Drift reconciliation" },
          { id: "ledger", label: "Credit Ledger", detail: "Reserve → settle → void · Atomic balance + ledger row in one transaction · 30s recovery cron auto-refunds stalled runs · Per-store invoices" },
          { id: "resilience", label: "Resilience", detail: "Redis graceful degradation · Stream disconnect detection · RabbitMQ async persistence" },
        ],
      },
      {
        title: "Hook Pipeline",
        nodes: [
          { id: "prehook", label: "Pre-Hook", detail: "Request policy guard · Session rate limit guard · Budget reservation · Blocking mode" },
          { id: "execute", label: "Execute", detail: "Agent invocation · Streaming SSE · Provider-agnostic via Vercel AI SDK" },
          { id: "posthook", label: "Post-Hook", detail: "Cost reconciliation · Invoice persistence · Usage logging · Non-blocking fire-and-forget" },
        ],
      },
      {
        title: "Agent Families",
        nodes: [
          { id: "friday", label: "Friday (7)", detail: "Dashboard assistant · Suggestions · Tool repair · Web reader · Voice" },
          { id: "brandkit", label: "Brand Kit (8)", detail: "Identity · Concepts · Logos · Image judge · Product match" },
          { id: "lpg", label: "Landing Pages (14)", detail: "LPG image pipeline (7) · LP builder (4) · LP visuals (3)" },
          { id: "builder", label: "Store & Editor (7)", detail: "Store builder · Store look · Compose, section, rewrite · Image · Translate" },
          { id: "storefront", label: "Storefront (1)", detail: "AI salesman · 10 Arabic dialects · 8 tools · Qdrant search" },
          { id: "catalog", label: "Catalog & More (9)", detail: "Descriptions (3) · Product import · URL filter · Order extraction · SEO · Translation · Category banners" },
        ],
      },
      {
        title: "Deployment",
        nodes: [
          { id: "k8s", label: "Kubernetes (k3s)", detail: "Startup/readiness/liveness probes · Resource limits · Zero-downtime deploys" },
          { id: "security-hardening", label: "Security Hardening", detail: "Network policies · Pod security · Hardened deployment manifests" },
          { id: "infra-ops", label: "CI/CD & Infra", detail: "Automated deployments · Shell tooling · Response cache management" },
        ],
      },
    ],
  },

  "excalidraw-atelier": {
    screenshots: [
      {
        src: "/projects/Atelier/atelier-lpg-scene.webp",
        alt: "Landing page generator architecture drawn in Excalidraw Atelier",
        caption: "A real working scene: the landing page generator's pipeline, planned in Atelier",
        span: "full"
      },
      { 
        src: "/projects/Atelier/atelier-home.png", 
        alt: "Excalidraw Atelier drawing editor", 
        caption: "Drawing editor with Editorial Atelier design language", 
        span: "full"
      },
      { 
        src: "/projects/Atelier/atelier-docs.png", 
        alt: "Excalidraw Atelier document editor", 
        caption: "TipTap document editor with custom extensions, powering a docs interface" 
      },
      { 
        src: "/projects/Atelier/atelier-kanban.png", 
        alt: "Excalidraw Atelier kanban board", 
        caption: "Kanban board with priorities, dependencies, and analytics" 
      },
    ],
    narrative: [
      "The name \"excalidraw-persistence\" tells the origin story. It started as a way to save Excalidraw drawings, just persistence, nothing more. A simple backend to store scenes in MongoDB, a login screen so they'd be private. That was the whole idea.",
      "But each solved problem revealed the next one. Saving led to autosave, autosave needed crash safety (WAL-backed recovery), sharing led to permissions, multiple drawings led to folders, folders needed search, and then the team needed more than just drawings. Documents arrived via TipTap with 6 custom extensions. Kanban boards followed with full project management capabilities.",
      "78,415 lines later, it's a full collaborative workspace with realtime collaboration, ClickUp bidirectional sync, an MCP server for Claude integration, and a tamagotchi pet with 8-directional eye tracking, because we are professionals at Converty.",
    ],
    architecture: [
      {
        title: "Frontend, 3 Content Types",
        nodes: [
          { id: "drawing", label: "Drawing Editor", detail: "Excalidraw 0.17.6 · Real-time canvas · Delta saves · Rolling int32 hash change detection" },
          { id: "document", label: "Document Editor", detail: "TipTap with 6 custom extensions · Callouts, toggles, bookmarks, @mentions, comments, templates" },
          { id: "kanban", label: "Kanban Board", detail: "Drag-drop · 4 priority levels · Dependencies with circular prevention · Board analytics" },
        ],
      },
      {
        title: "Collaboration Engine",
        nodes: [
          { id: "websocket", label: "WebSocket", detail: "Socket.IO · Cursor presence · Ghost mode after 30s idle · Solo optimization" },
          { id: "sync", label: "Delta Sync", detail: "Element reconciliation (union by ID, version+nonce tiebreak) · Adaptive debounce 200-500ms" },
          { id: "offline", label: "Offline Resilience", detail: "Exponential backoff 2s-30s · WAL guard on beforeunload · Visibility change handler" },
        ],
      },
      {
        title: "Backend Services",
        nodes: [
          { id: "auth", label: "Auth & Roles", detail: "4-tier: user → team-lead → admin → dev · JWT 30-day · Disabled user enforcement (HTTP + WS)" },
          { id: "persist", label: "Persistence", detail: "Delta saves (only changed elements) · WAL crash recovery · 5-minute snapshot versioning" },
          { id: "clickup", label: "ClickUp Sync", detail: "Bidirectional · AES-256-GCM encrypted tokens · Conflict detection · Rich import" },
          { id: "mcp", label: "MCP Server", detail: "13 resources · 14+ tools · 5 prompts · Claude Desktop/Code integration" },
        ],
      },
      {
        title: "Infrastructure",
        nodes: [
          { id: "mongo", label: "MongoDB", detail: "Replica set · Scenes, users, activity log · 90-day TTL auto-expire" },
          { id: "k8s", label: "Kubernetes", detail: "k3s · PodDisruptionBudget · Startup/readiness/liveness probes · Resource limits" },
          { id: "ci", label: "CI/CD", detail: "11 smoke test suites · GitHub Actions on self-hosted runner · Docker Compose for dev" },
        ],
      },
    ],
  },

  lpg: {
    screenshots: [
      { src: "/projects/lpg/full-page.webp", alt: "The complete generated landing page for Deglet Nour dates, shown in two columns", caption: "The full page, top to bottom: hook, benefits with the real pack sizes, price and call to action, all in Derja", span: "tall" },
      { src: "/projects/lpg/photo-to-page.webp", alt: "One product photo turned into a full sales page", caption: "One product photo in, a full sales page out, written in Tunisian Derja with the real price and pack sizes", span: "half" },
      { src: "/projects/lpg/edit-before-after.webp", alt: "Landing page headline before and after an edit", caption: "Targeted edit: one word in the headline changed, the rest of the page kept as it was" },
    ],
    narrative: [
      "The Landing Page Generator answers one question for a Converty seller: I have a product, now give me something that sells it. A few product photos go in, a finished landing page creative comes out. No templates to wrestle with, no designer to brief.",
      "It is live in production and paid. It drove over 1,000 generations in its first month and 6,370 since June 2026; in the last 30 days it made 862 pages for 396 stores at a 97.9% success rate, with every failed run refunded. One in five of those pages was launched by Friday from a chat.",
      "The output is an image, not code. Rather than assemble HTML, the pipeline drives image-generation models (Gemini 3 Pro Image, with an optional OpenAI path) to render the landing page directly as a polished visual creative, exported as WebP for display with lossless PNG masters kept for clean regeneration.",
      "Under the hood it is a multi-agent pipeline, not a single prompt. A skeleton agent turns the product input into a structured page layout, then image agents render that layout: either section by section with a hero-anchored style, or as a single full-page shot for the faster modes. Sharp stitches the pieces into one tall creative.",
      "There are three live modes, each a different creative posture: a quick-shot single-pass mode for fast, conversion-first creatives, an editorial mode for a more designed look, and a section-by-section creative-director mode for maximum control. None is a legacy fallback, sellers pick the voice that fits the product.",
      "Copy is dialect-aware. Arabic rendered into the creative follows per-market conventions: Maghreb and Modern Standard markets get Western numerals, Mashreq and Egyptian markets get Eastern Arabic numerals, and Latin proper nouns are preserved rather than transliterated. A creative for a Tunisian store reads like it was written in Tunis, not machine-translated.",
      "Sellers choose the persuasion structure as well as the look. Six copywriting frameworks (AIDA, PAS, PSPO, BAB, FAB, 4Ps) shape the page, and pages can run as tall as 1:8 in a single call; editorial pages render as segments with seam directives and are stitched together with Sharp.",
      "Editing is by drawing. The seller circles or scribbles on the page and an interpreter agent turns the marks into targeted regenerations. In the last 30 days sellers made 427 edits and kept 62% of them.",
      "The pipeline runs on the URANUS infrastructure, so it inherits billing, rate limiting, caching, and security for free. Every generation is metered in credits against the seller's balance, reserved before the run and settled when the final image lands.",
    ],
    architecture: [
      {
        title: "Input",
        nodes: [
          { id: "product", label: "Product Input", detail: "Single product, name, description, images, as the only required input" },
          { id: "mode", label: "Creative Mode", detail: "3 live modes · V3 quick-shot · Editorial · V1 creative · Market + dialect selection" },
        ],
      },
      {
        title: "Generation Pipeline",
        nodes: [
          { id: "skeleton", label: "Skeleton", detail: "Product photos → structured page layout · Gemini 3 Flash · Section planning · Dialect-aware copy rules" },
          { id: "image", label: "Image Generation", detail: "Gemini 3 Pro Image · Section-by-section or single full-page · Hero-anchored style · Optional OpenAI path" },
          { id: "stitch", label: "Stitch & Export", detail: "Sharp vertical stitching · WebP creative + PNG master + thumbnail · CDN upload · Per-section regeneration" },
        ],
      },
      {
        title: "Inherited from URANUS",
        nodes: [
          { id: "billing", label: "Billing", detail: "nanoUSD per-request costing · Per-session budgets · Per-agent budget caps" },
          { id: "ratelimit", label: "Rate Limiting", detail: "IP + session limits · Pre-hook policy and rate limit guards" },
          { id: "caching", label: "Caching", detail: "Vertex context cache · Response cache · Embedding cache" },
          { id: "security", label: "Security", detail: "Prompt injection defense · SSRF hardening · Data-only sandboxing for seller content" },
        ],
      },
    ],
  },

  "converty-mcp": {
    screenshots: [
      { src: "/projects/converty-mcp/mcp-session.webp", alt: "Claude creating a coupon on a Converty demo store through the MCP server and working out the margin", caption: "One request in Claude: it looks up the product and existing coupons, creates RAMADAN10 on the store, and works out the margin from the seller's saved costs", span: "full" },
      { src: "/projects/converty-mcp/connect-page.webp", alt: "The MCP Server page in a seller's Converty dashboard", caption: "What sellers see: one server link, step-by-step setup for Claude and ChatGPT, and a promise that risky changes always need their approval", span: "full" },
    ],
    narrative: [
      "The Converty MCP Server brings a seller's store into the chat. It is a Model Context Protocol server that lets an AI assistant read and manage a Converty store, orders, products, categories, statistics, and store settings, through a safe, well-scoped surface.",
      "It has been attacked for real. In December an outside researcher spent about two weeks going at Converty with an AI pentest agent, six stores of his own and 32 registered MCP clients. Every attempt to reach another store, get around a scope or traverse paths through the MCP was refused, and none of his findings were in the MCP's tools or its tenant isolation.",
      "Every session is scoped to a single authenticated store. The assistant never passes a store id and can never reach across tenants: the OAuth service resolves identity once, and every tool call inherits that boundary. One store per session, no exceptions.",
      "All data is sourced through the OAuth service, not the database. The MCP is a consumer of one served surface, with no direct DB coupling. When a tool needs a field the served surface does not expose yet, the fix lives in oauth's response, not in a patch inside the MCP. That keeps the boundary honest and the blast radius small.",
      "Access is scoped per tool. Each tool declares the OAuth scope it needs, and if the seller did not grant it, the tool surfaces a clear insufficient-permission error naming the missing scope instead of failing silently or leaking data. The assistant tells the seller exactly what to grant.",
      "Staff management is read-only by design. Create, update, and delete on staff were deliberately removed from the OAuth and MCP surface: unbounded staff permissions were a privilege-escalation path, so the MCP can read the staff roster but never mutate it. Some doors stay closed on purpose.",
      "It is used for real: 423,187 tool calls from 609 stores since late November 2026, about 99% of them successful, and 82% of those stores came back on another day. Claude accounts for 197K calls and ChatGPT for 107K, with Claude Code, Gemini, Codex, Cursor and Manus behind them.",
      "Sellers connect from wherever they already work: Claude, ChatGPT, Cursor, Lovable, Antigravity. The server is its own OAuth 2.1 + PKCE authorization server with dynamic client registration, and underneath it is an ordinary OAuth client of Converty's API, so neither layer has to trust the other's tokens.",
      "Every call is measured. Calls and failures stream into ClickHouse and feed an internal dashboard of usage by tool and client, and a report_issue tool lets the assistant itself flag what it couldn't do. Failed calls in production became the backlog.",
      "Risky actions are confirmed by the server, not by the prompt. Twelve tools, such as DNS changes and store protection, first return a preview and a signed token, and the change only happens on a second call with identical parameters. Tokens are encrypted at rest, tool handlers only ever see a hash of the access token, and customer-written text reaches the model marked as untrusted, so an order note can't talk the assistant into anything.",
    ],
    architecture: [
      {
        title: "AI Assistant",
        nodes: [
          { id: "mcp", label: "MCP Transport", detail: "Model Context Protocol · Tool discovery · One store per session · No store id passed by the client" },
        ],
      },
      {
        title: "Access Control",
        nodes: [
          { id: "oauth", label: "OAuth Scoping", detail: "Identity resolved once · Single authenticated store · Per-tool scope requirements" },
          { id: "perms", label: "Permission Surfacing", detail: "Insufficient-permission errors name the missing scope · No silent failure · No data leak" },
          { id: "readonly", label: "Read-only Staff", detail: "Staff create/update/delete removed · Privilege-escalation boundary · Read-only roster" },
        ],
      },
      {
        title: "Served Surface, via OAuth",
        nodes: [
          { id: "orders", label: "Orders", detail: "List, read, and manage orders · Status vocabulary · Reference vs internal id" },
          { id: "products", label: "Products & Categories", detail: "Catalog items, stock, variants, bundles · Category tree" },
          { id: "stats", label: "Statistics", detail: "Store performance · Custom breakdowns · Aggregated metrics" },
          { id: "settings", label: "Store Settings", detail: "Store info · Configuration · Currency and delivery context" },
          { id: "more", label: "And More", detail: "Delivery · Dispatch · Coupons · Upsells · Budgets · DNS · A/B tests · Store design" },
        ],
      },
      {
        title: "Observability",
        nodes: [
          { id: "events", label: "Call Events", detail: "Every call and failure in ClickHouse · Client family detection" },
          { id: "dash", label: "Usage Dashboard", detail: "Usage by tool and client · Failed calls panel · report_issue" },
        ],
      },
    ],
  },

  "storefront-chatbot": {
    screenshots: [
      { src: "/projects/storefront-chatbot/derja-answer.webp", alt: "Storefront assistant answering a shopper in Tunisian Derja", caption: "A shopper asks in Derja; the assistant answers with real prices, pack sizes and delivery to their city", span: "full" },
      { src: "/projects/storefront-chatbot/order-in-chat.webp", alt: "Order confirmed inside the chat", caption: "Variant picker, checkout and order confirmation without leaving the chat" },
      { src: "/projects/storefront-chatbot/setup-by-friday.webp", alt: "Friday setting up the storefront assistant", caption: "Set up by Friday: dialect, greeting, brand colour and FAQ drafted into the app's settings" },
    ],
    narrative: [
      "Every Converty store gets its own AI salesman. Not a generic chatbot widget, a production shopping assistant that understands the store's catalog, speaks the customer's language, and manages their cart in real time.",
      "In the last 30 days it held 11,627 conversations across 452 stores and placed 653 orders straight from the chat, a 5.6% conversion rate. It quotes the price, bundles and image of whichever A/B-test variant the shopper was assigned, and its cart understands bundles: three units become two pack entries and are announced as three.",
      "I chose to feature this agent because it represents the work I do at Converty. Behind it sit dozens of other agents, description generators that turn audio, images, and URLs into product copy; a 7-agent landing page pipeline; an order extractor that reads WhatsApp screenshots. They all run on the same URANUS infrastructure, but the storefront is where everything comes together: vector search, tool orchestration, multilingual understanding, and streaming responses.",
      "The agent has 8 tools at its disposal, Qdrant vector search for semantic product discovery, FAQ retrieval, catalog browsing, and full cart management (add, remove, update, checkout). Tools are conditionally registered based on the store's checkout mode, so an express-checkout store won't expose cart operations.",
      "Language support covers 13 languages including 10 Arabic dialects. The system prompt is dynamically assembled from the store's checkout type, name, and detected language, a Tunisian customer gets Tunisian Arabic, not Modern Standard.",
      "Sellers get extensive customization to make the chatbot truly theirs. They manage their own FAQ knowledge base, the agent retrieves answers via Qdrant vector search, so it handles phrasing variations naturally. Product descriptions feed directly into the semantic search layer. Beyond behavior, every visual aspect of the chat widget is configurable: colors, positioning, chat bubble style, welcome messages, and avatar, so it blends into the store's branding rather than looking like a bolted-on third-party widget.",
    ],
    architecture: [
      {
        title: "Customer Request",
        nodes: [
          { id: "sse", label: "Streaming SSE", detail: "Real-time token streaming · Tool call visibility · Connection resilience" },
          { id: "lang", label: "Language Detection", detail: "13 languages · 10 Arabic dialects (Tunisian, Egyptian, Levantine, Gulf, etc.)" },
        ],
      },
      {
        title: "Agent Core",
        nodes: [
          { id: "prompt", label: "Dynamic Prompt", detail: "Assembled per request · Shared cacheable prefix · Session state in the user turn" },
          { id: "model", label: "Gemini 3 Flash", detail: "384-token output cap · Max 4 tool steps per turn · Temperature tuned for sales" },
        ],
      },
      {
        title: "Tool Suite, 8 Tools",
        nodes: [
          { id: "search", label: "Product Search", detail: "querySimilarProducts · Qdrant vector search · Semantic product discovery" },
          { id: "browse", label: "Browse & FAQ", detail: "browseProducts · queryStoreFaqs (Qdrant FAQ search) · Catalog navigation" },
          { id: "cart", label: "Cart Management", detail: "addToCart · removeFromCart · updateCartItem · Conditionally registered per checkout mode" },
          { id: "order", label: "Order Creation", detail: "createOrderFromCart · createOrderForSingleProduct · Express + cart checkout paths" },
        ],
      },
      {
        title: "Inherited from URANUS",
        nodes: [
          { id: "billing", label: "Billing", detail: "nanoUSD per-request costing · Session budget ($0.50/day) · Per-agent budget caps" },
          { id: "security", label: "Security", detail: "Prompt injection defense · SSRF hardening · Data-only sandboxing for seller content" },
          { id: "ratelimit", label: "Rate Limiting", detail: "IP (1000/min) · Session (30 RPM) · Pre-hook policy + rate limit guards" },
          { id: "cache", label: "Caching", detail: "Shared prompt prefix · Response cache · Embedding cache" },
        ],
      },
    ],
  },

  "trading-pipeline": {
    screenshots: [
      { src: "/projects/trading-pipeline/trading-architecture.png", alt: "Trading pipeline architecture", caption: "Trading pipeline architecture", span: "full" },
      { src: "/projects/trading-pipeline/tading-dashboard-one.png", alt: "Grafana trading dashboard", caption: "Grafana trading dashboard", fit: "contain" },
      { src: "/projects/trading-pipeline/forecast-dashboard.png", alt: "Grafana forecast dashboard", caption: "Grafana forecast dashboard", fit: "contain" },
    ],
    narrative: [
      "An end-to-end data engineering project, ingest, process, forecast, visualize, all containerized with CI/CD. Real-time crypto data flows from exchanges through Kafka, gets transformed by Spark, forecasted by Prophet, and lands in Grafana dashboards.",
      "The pipeline includes two ML models: Prophet for time-series price predictions and GPT-2 for generating natural language market insights from the processed data. Everything indexes into Elasticsearch for fast querying and live visualization.",
    ],
    architecture: [
      {
        title: "Data Ingestion",
        nodes: [
          { id: "kafka", label: "Kafka", detail: "Real-time crypto data streaming · Exchange API connectors · Topic partitioning" },
        ],
      },
      {
        title: "Processing & ML",
        nodes: [
          { id: "spark", label: "Spark", detail: "Large-scale data transformation · Batch + streaming modes · Feature engineering" },
          { id: "prophet", label: "Prophet", detail: "Time-series forecasting · Price predictions · Trend + seasonality decomposition" },
          { id: "gpt2", label: "GPT-2", detail: "Market insights generation · Natural language summaries from processed data" },
        ],
      },
      {
        title: "Storage & Visualization",
        nodes: [
          { id: "elastic", label: "Elasticsearch", detail: "Indexed data storage · Fast aggregation queries · Time-series optimized" },
          { id: "grafana", label: "Grafana", detail: "Live dashboards · Real-time price charts · Forecast overlays · Alert rules" },
        ],
      },
      {
        title: "Infrastructure",
        nodes: [
          { id: "docker", label: "Docker", detail: "Containerized services · Docker Compose orchestration · Environment parity" },
          { id: "ghactions", label: "GitHub Actions", detail: "CI/CD pipeline · Automated testing · Container builds · Deployment" },
        ],
      },
    ],
  },

  "profile-matching": {
    screenshots: [
      { 
        src: "/projects/profile-matching/profile-global-archi.png", 
        alt: "Profile Matching platform", 
        caption: "Global architecture diagram", 
        span: "full", 
        fit: "fill" 
      },
    ],
    narrative: [
      "A 7-month capstone project at Amaris Consulting that grew into a full AI recruitment platform. The core problem: match candidates to job postings semantically, not just keyword overlap, but real understanding of skills, experience, and role fit.",
      "LLMs handle the semantic matching with configurable evaluation axes and transparent scoring, recruiters see why a candidate ranked where they did. An automated CV parsing module extracts structured data from PDFs and LinkedIn profiles, feeding the matching pipeline.",
      "Under the hood, it's a microservices architecture split across 4 repositories, SQL (PostgreSQL) for authentication, NoSQL for AI processing and async jobs. The DevOps backbone mirrors production patterns: Docker Swarm orchestration, CI/CD pipelines across 3 environments, Nginx reverse proxy, and a full monitoring stack.",
    ],
    architecture: [
      {
        title: "AI Layer",
        nodes: [
          { id: "matching", label: "Semantic Matching", detail: "LLM-based candidate-job pairing · Configurable evaluation axes · Transparent scoring" },
          { id: "parsing", label: "CV Parsing", detail: "Automated extraction from PDFs and LinkedIn · Structured data output · Profile normalization" },
        ],
      },
      {
        title: "Application",
        nodes: [
          { id: "api", label: "API (Python)", detail: "Core backend · Matching engine · Candidate & job management · REST endpoints" },
          { id: "client", label: "Client (TypeScript)", detail: "Recruiter dashboard · Candidate profiles · Match results with score breakdowns" },
          { id: "server", label: "Web Server (Python)", detail: "Request routing · Session management · API gateway" },
        ],
      },
      {
        title: "Data Layer",
        nodes: [
          { id: "sql", label: "PostgreSQL", detail: "Authentication · User management · Role-based access" },
          { id: "nosql", label: "MongoDB", detail: "AI processing results · Async job state · Parsed profiles · Match history" },
        ],
      },
      {
        title: "Infrastructure",
        nodes: [
          { id: "swarm", label: "Docker Swarm", detail: "Service orchestration · Automatic scaling · Rolling updates · Health checks" },
          { id: "cicd", label: "CI/CD Pipeline", detail: "3 environments (dev → staging → prod) · Automated testing · Deployment gates" },
          { id: "nginx", label: "Nginx", detail: "Reverse proxy · Load balancing · Security hardening" },
          { id: "monitoring", label: "Monitoring", detail: "Service health · Resource utilization · Alert rules" },
        ],
      },
    ],
  },
};
