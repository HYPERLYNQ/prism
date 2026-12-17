/**
 * Project case-study data + a small helper for the per-project accent colour.
 *
 * Each entry powers three places:
 *   1. The hero's bottom index strip (project name → link).
 *   2. The `/work` index page (name, tagline, year, role).
 *   3. The `/work/[slug]` detail page (everything).
 *
 * **Framing rule (important):** these projects are multi-STAGE LLM pipelines / applied-AI
 * systems with human-in-the-loop. They are NOT "multi-agent" systems (no agent-to-agent
 * coordination, no supervisor pattern, no AutoGen / CrewAI / LangGraph). Keep the
 * language honest — under-sell accurately rather than over-sell and fail in interview.
 */

import { PROJECT_ACCENTS, SWATCHES, type Swatch } from "./looks";

/**
 * A visual demo embedded on the case study — proof the product actually works.
 * Recruiters spend 30–60 seconds per portfolio; a short loop is the highest-
 * leverage credibility signal for in-build/private projects (no GitHub link
 * needed). Drop the embed id / src in once recorded; the field is optional and
 * the demo slot renders nothing until a value is present.
 */
export type ProjectDemo =
  | { kind: "loom"; id: string; alt?: string }
  | { kind: "video"; src: string; poster?: string; alt?: string }
  | { kind: "image"; src: string; alt: string }
  /**
   * 2–3 product screenshots rendered as an editorial gallery: lead shot
   * full-width, the rest in a two-up grid. `caption` renders in the
   * meta-key style under each frame ("Approval queue", "Analytics", …).
   * `note` (optional) renders one quiet provenance line under the grid —
   * use it for honesty flags like "demo data" or "marketing site".
   */
  | {
      kind: "gallery";
      images: { src: string; alt: string; caption: string }[];
      note?: string;
      /**
       * Set to "portrait" for tall app windows: each frame takes the window's
       * own shape and several fit in the row. Those images ship at native size
       * (no 1920 master, no `-960` twin).
       */
      shape?: "portrait";
    };

/** One project. Keep the field set minimal; new fields here ripple through every consumer. */
export type Project = {
  /** URL slug under `/work/<slug>` — kebab-case, no spaces. */
  slug: string;
  /** Display name — usually matches the slug. */
  name: string;
  /** Single-line summary shown under the title and on the index. */
  tagline: string;
  /** Free-form year string (`"2025"`, `"2025–26"`, etc.). */
  year: string;
  /** Short role descriptor (`"Solo"`, `"Solo: design, build, ship"`, …). The resume splits it at the colon. */
  role: string;
  /** Technologies / techniques rendered as chips. */
  stack: string[];
  /** 2–4 sentence body. Split on blank lines for multiple paragraphs. */
  summary: string;
  /** 3–5 bullet highlights rendered as a list. */
  highlights: string[];
  /** Optional external link (live site / repo / writeup). */
  link?: { label: string; href: string };
  /**
   * Short proof statement (e.g. `"Live in the App Store"`, `"Open source · v1.7.6"`,
   * `"Pre-release · v0.1.5"`, `"In active build"`). Keep it punchy — it renders
   * large + accent-coloured as the lead of the meta block on the detail page, so
   * trailing detail ("· private repo", "on npm") just makes the headline wordy.
   * Honest, specific proof — no faked metrics.
   */
  status?: string;
  /**
   * Accent swatch name (must match a `SWATCHES` or `PROJECT_ACCENTS` entry in
   * `lib/looks.ts`).
   * Drives the banner gradient mesh, the work-index left-bar hover colour, and
   * the active-project highlight in the mobile sheet. Explicit per project so
   * brand-meaningful pairings (e.g. wholesale-harmony = deep-teal,
   * synaptic = chartreuse) don't drift if `PROJECTS` is reordered.
   */
  accent: string;
  /**
   * Optional short demo embedded above the case-study body. Loom screencast,
   * MP4, or static image / GIF. See ProjectDemo. Render slot stays empty until
   * a value lands here.
   */
  demo?: ProjectDemo;
  /**
   * One-line "the engineering call I'd talk about in interview." Pulled out
   * above the highlights so the strongest technical decision lands in a
   * 60-second skim, not buried in the summary paragraph.
   */
  lede?: string;
  /**
   * Source visibility — drives the "Code" cell in the project meta grid and
   * the visibility tags on the /resume page. Honest, never apologetic; private
   * repos are normal for commercial SaaS.
   */
  visibility?: "open-source" | "private";
};

/**
 * All projects, in display order.
 *
 * Order rationale: what is live or released first (posted in production,
 * open-source synaptic, App-Store-live wholesale-harmony, the live krøme site),
 * then the native desktop pair (keepers → lumen), then the in-active-build
 * cluster (sonar → fever → hotship), with juice rounding it out. Accent
 * pairings are locked to each project (not its position) so brand-meaningful
 * colours stay correct even if order changes:
 *
 *   posted             → cobalt        (messaging blue, the strongest cool note)
 *   synaptic           → chartreuse    (smart green-yellow — brand keeps its tint)
 *   wholesale-harmony  → deep-teal     (sophisticated cool blue-green)
 *   krome              → periwinkle    (the ø colour in the studio's own art)
 *   keepers            → moss          (quiet darkroom green)
 *   lumen              → orchid        (lit-LED pink — the one luminous note)
 *   sonar              → burnt-orange  (warm, outreach energy)
 *   fever              → oxblood       (heat / virality, deep red)
 *   hotship            → aubergine     (cool deep purple — distinct cool note)
 *   juice              → gold-leaf     (literal citrus — refined gold tone)
 */
export const PROJECTS: Project[] = [
  {
    slug: "posted",
    name: "posted",
    tagline:
      "An AI community manager for agencies. It answers comments and DMs on Facebook and Instagram, keeps the content calendar, and publishes what the team approves.",
    year: "2026",
    role: "Solo: design, build, ship",
    accent: "cobalt",
    stack: [
      "TypeScript",
      "Next.js 16 + React 19",
      "Claude API (Haiku triage, Opus drafts)",
      "Meta Graph API + webhooks",
      "Slack approvals",
      "Vercel Queues",
      "Prisma 7 + PostgreSQL (Neon)",
      "NextAuth",
      "Zod",
      "Vitest",
    ],
    status: "Live in production",
    visibility: "private",
    lede:
      "A fast model reads every comment and DM, a stronger one writes the reply, and each client's autonomy level decides whether it sends on its own or waits for a tap of approval, in Slack or in the app. It's one pipeline with a person at the gate.",
    summary:
      "Posted is the extra community manager I built for a social media agency. It reads every comment and DM that lands on a client's Facebook and Instagram, decides which ones need an answer, and writes the reply in that client's voice, using the client's own knowledge base and keyword rules. You choose how much freedom it gets per client. Routine replies can go out on their own, while anything sensitive waits as a card to approve, edit, skip, or take over, in Slack or in the app's own approvals queue. When Posted doesn't know something (do we ship to Canada?), it asks the team instead of guessing. Replies have run in production on the agency's own Pages since December 2026, and Meta App Review for client accounts is in progress.\n\nThis month it grew a content desk. Posts sit on a calendar you can drag around, the team reviews each one, and clients get a share link where they approve a post or pin a note to the exact spot they want changed. A scheduled job publishes approved posts to Instagram and Facebook at their slot, and tries again when a publish fails.\n\nThe brain of Posted is its production engine, and that part is in build now. It runs on my own GPU machine as a set of Claude Code agents with one job each. A librarian sorts and rates the raw footage. A trend scout writes a weekly brief for each client's niche. A strategist plans the month from those trends, the brand kit, and how past posts performed. Producers then cut the videos and lay out the carousels through each client's motion system, and a QC step checks the result before it lands on the calendar. The Posted side is ready for it, with an authenticated engine API, direct uploads for large renders, and a daily job that pulls Instagram insights for the planning. Nothing publishes until a person has reviewed it.",
    highlights: [
      "Live on Facebook and Instagram, with comments and DMs arriving through signature-verified Meta webhooks",
      "Reads, sorts, drafts, and sends replies, with the autonomy level set per client",
      "One workspace per client, with its own voice, knowledge base, and keyword rules",
      "Approvals in Slack or in the app, with one Slack thread per post or person: approve, edit, answer, skip, or take over",
      "Content calendar and team review, plus client share links with pin-on-the-post change requests",
      "Scheduled publishing to Instagram and Facebook, with retries on replies and posts alike",
      "In build: the production engine, Posted's brain. Claude Code agents (footage librarian, trend scout, strategist, producers, QC) plan and produce each client's month",
      "Ready for the engine: an authenticated API, direct uploads for large renders, and a daily Instagram insights pull",
      "Built test-first, with 200+ Vitest tests across the pipeline",
    ],
    demo: {
      kind: "gallery",
      note: "The live dashboard on the agency's own Page, with the commenter's handle blurred",
      images: [
        {
          src: "/work/posted/01-approvals.webp",
          alt: "Approvals queue: drafted replies with approve, edit, answer and take-over buttons",
          caption: "Approvals queue",
        },
        {
          src: "/work/posted/02-client-rules.webp",
          alt: "Client settings: autonomy per message type, Slack channel, keyword rules",
          caption: "Client rules",
        },
      ],
    },
  },
  {
    slug: "synaptic",
    name: "synaptic",
    tagline:
      "Long-term memory for Claude Code. A new session starts out knowing what the last one learned.",
    year: "2026",
    role: "Solo",
    accent: "chartreuse",
    stack: [
      "TypeScript",
      "@modelcontextprotocol/sdk",
      "sqlite-vec",
      "Transformers.js (embeddings)",
      "Zod",
      "Vitest",
      "Node 22+",
    ],
    status: "Open source · v1.7.6",
    visibility: "open-source",
    lede:
      "Search runs on your own machine: BM25 keywords plus semantic vectors, through sqlite-vec and Transformers.js, with zero cloud dependencies.",
    summary:
      "Close a Claude Code session and the context goes with it. Synaptic gives Claude a memory. It saves decisions, corrections, and project facts as structured records on disk, then brings the relevant ones back when the next session starts. Standing rules load every time, so a correction you made once keeps applying.\n\nIt reads your git history too. Synaptic indexes commits and tracks which files change together, and named checkpoints let you park a piece of work and pick it up in a later session. Recall is a hybrid search: BM25 for keywords and semantic vectors for meaning, both running on your machine through sqlite-vec and Transformers.js. Synaptic ships as an MCP server, lives on npm as @hyperlynq/synaptic, and has zero cloud dependencies, so your notes stay on your disk.",
    highlights: [
      "File-based long-term memory that survives across sessions and machines",
      "Standing rules and the relevant memories load at the start of each session",
      "Hybrid search: BM25 keywords plus semantic vectors, through sqlite-vec and Transformers.js",
      "Captures and recalls insights, corrections, project facts, references, and rules",
      "Git intelligence: indexes commits and tracks files that change together",
      "Named checkpoints to save a piece of work and resume it later",
      "MCP server with save, search, session, rules, and git tools",
      "Open source, published to npm, and local with zero cloud",
    ],
    link: { label: "GitHub", href: "https://github.com/HYPERLYNQ/synaptic" },
    demo: {
      kind: "gallery",
      note: "Captured from getsynaptic.dev",
      images: [
        {
          src: "/work/synaptic/02-quickstart.webp",
          alt: "Quick-start terminal: one-line plugin install",
          caption: "Quick start",
        },
        {
          src: "/work/synaptic/03-features.webp",
          alt: "Feature grid: recall, hybrid search, git intelligence, checkpoints",
          caption: "Feature grid",
        },
        {
          src: "/work/synaptic/01-hero.webp",
          alt: "synaptic landing hero: persistent memory for Claude Code",
          caption: "getsynaptic.dev",
        },
      ],
    },
  },
  {
    slug: "wholesale-harmony",
    name: "wholesale-harmony",
    tagline:
      "A Shopify app that turns a regular store into a wholesale one. Merchants approve business customers, and each customer type gets its own prices. Live in the App Store.",
    year: "2025–26",
    role: "Solo: founder and engineer, shipped to the App Store",
    accent: "deep-teal",
    stack: [
      "TypeScript",
      "React 18 + React Router 7",
      "Shopify App Bridge + Polaris",
      "Shopify App React Router framework",
      "Shopify Functions (extensions)",
      "Prisma 6 + session storage",
      "Vite 6",
    ],
    status: "Live · Shopify App Store",
    visibility: "private",
    lede:
      "Shopify Functions enforce the rules on Shopify's servers, so a customer without approval can't reach checkout, whatever happens in the browser.",
    summary:
      "Wholesale Harmony lets a Shopify store sell to businesses as well as shoppers. A merchant sets up customer types, and each type gets its own discount, minimum order, and multi-step registration form, with file uploads for things like a license or tax ID. A business applies from the storefront and lands in a pending queue. The merchant approves or rejects applicants one at a time or in bulk, or lets a type skip approval, and the emails go out on their own.\n\nOnce approved, a customer sees their own prices: the retail price struck through, a savings badge, volume tiers, and minimums. Price lists can be permanent or date-ranged, cover a whole customer type or hand-picked customers, and use a percentage, a fixed amount off, or a fixed price. Guests see \"Login for Pricing\". The app also has a quick order form for bulk buying, loyalty points with tiers, discount codes, product visibility by tag, and five languages.\n\nShopify Functions apply the discounts and block purchases on Shopify's side, so an unapproved customer can't get to checkout. The app is multi-tenant, live in the Shopify App Store, and built on the Shopify App React Router framework with Prisma session storage. The marketing site is wholesaleharmony.com.",
    highlights: [
      "Live in the Shopify App Store, multi-tenant, with paying merchants",
      "Customer types, each with its own discount, minimum order, and multi-step registration form with file uploads",
      "Approval queue with one-click and bulk approve or reject, and optional auto-approval per type",
      "Price lists with percentage, fixed-amount, and fixed-price rules, volume tiers, and date ranges",
      "Storefront blocks for registration, wholesale pricing, quick order, loyalty status, and the account button",
      "Loyalty points with tiers, discount codes, guest pricing, and product visibility by tag",
      "Shopify Functions for wholesale discounts and purchase restrictions, enforced by the platform",
      "Embedded Polaris admin app in five languages",
    ],
    link: { label: "Shopify App Store", href: "https://apps.shopify.com/wholesale-harmony" },
    demo: {
      kind: "gallery",
      note: "Admin app shown with demo merchant data · site shots from wholesaleharmony.com",
      images: [
        {
          src: "/work/wholesale-harmony/04-app-registrations.webp",
          alt: "Admin app: B2B registration approval queue with pending customers",
          caption: "Approval queue",
        },
        {
          src: "/work/wholesale-harmony/06-app-customer-types.webp",
          alt: "Admin app: customer type tiers with registration form builder",
          caption: "Customer types",
        },
        {
          src: "/work/wholesale-harmony/05-app-pricing.webp",
          alt: "Admin app: wholesale pricing rules and price lists",
          caption: "Pricing engine",
        },
        {
          src: "/work/wholesale-harmony/01-hero.webp",
          alt: "Wholesale Harmony marketing site hero",
          caption: "wholesaleharmony.com",
        },
        {
          src: "/work/wholesale-harmony/02-features.webp",
          alt: "Core features: registration, pricing, approvals, storefront",
          caption: "Core features",
        },
      ],
    },
  },
  {
    slug: "krome",
    name: "krøme",
    tagline:
      "The website for krøme, a Miami creative agency. A 3D breakfast you scroll through up top, Figma-exact case studies below, live at kromeandco.com.",
    year: "2026",
    role: "Solo: engineering, from the studio's Figma",
    accent: "periwinkle",
    stack: [
      "TypeScript",
      "React 19 + React Router 7 (prerendered)",
      "three.js",
      "GSAP + Lenis",
      "Motion",
      "Tailwind v4",
      "Vite 6",
      "Vercel",
      "Resend",
    ],
    status: "Live · kromeandco.com",
    visibility: "private",
    lede:
      "Each page prerenders to static HTML. The 3D hero is its own three.js engine laid on top, and a still image stands in on devices without WebGL.",
    summary:
      "krøme is a Miami creative agency, and this is their studio site. The home page is a 3D breakfast you scroll through. The ø from the loading screen flies into the smiley on a cereal box, the camera pulls back to a breakfast table, the cereal pours, and the krøme letters drop into the milk, where you can stir them around. I built the scene by hand in three.js, with Draco-compressed models. The Info page has a second 3D piece, a snake that follows your cursor and the scroll.\n\nThe Work page filters projects by discipline, and each one opens a long case study built to match the studio's Figma file. I measured the type against the design instead of eyeballing it. Video loops load as they near the screen and pause when they leave, and the films wait behind a play button. Under all of it the site is fast, prerendered HTML on Vercel, and the contact forms post to a serverless function that emails the studio through Resend.",
    highlights: [
      "Live at kromeandco.com, prerendered to static pages on Vercel",
      "Scroll-driven 3D breakfast scene in raw three.js, with a pour, a stir, and a still image as the fallback",
      "A second three.js engine on the Info page: a 3D snake that follows the cursor",
      "Work grid filtered by discipline, with case-study pages matched to the Figma source by measurement",
      "Video loops that load near the screen and pause off it, plus click-to-play films",
      "Contact forms with validation and a honeypot, sent through a serverless function and Resend",
    ],
    link: { label: "Live site", href: "https://kromeandco.com" },
    demo: {
      kind: "gallery",
      note: "Captured from kromeandco.com",
      images: [
        {
          src: "/work/krome/01-hero.webp",
          alt: "krøme home page: a real-time 3D cereal bowl seen from above, chrome letters spelling krøme floating in the milk, on a table of stickers",
          caption: "3D hero",
        },
        {
          src: "/work/krome/02-work.webp",
          alt: "Work page: grid of project tiles",
          caption: "Work grid",
        },
        {
          src: "/work/krome/03-case-study.webp",
          alt: "Case-study page: gold 3D GLDN wordmark hero",
          caption: "Case study",
        },
        {
          src: "/work/krome/04-info.webp",
          alt: "Info page: studio statement above a live 3D graphic",
          caption: "Info page",
        },
      ],
    },
  },
  {
    slug: "keepers",
    name: "keepers",
    tagline:
      "A native app for culling photo and video shoots. Open the card, fly through every frame with the keyboard, and keep the good ones.",
    year: "2026",
    role: "Solo: desktop app",
    accent: "moss",
    stack: [
      "Rust (2024 edition)",
      "egui / eframe on wgpu",
      "SQLite (rusqlite)",
      "blake3",
      "rawler (RAW decoding)",
      "libmpv",
      "ffmpeg (child process)",
      "rayon",
    ],
    status: "Pre-release · v1.0",
    visibility: "private",
    lede:
      "Picks live in a catalog, keyed by a content ID: a blake3 hash of each file's size plus its first and last 64 KiB. Rename the files or move them to another drive, and Keepers still knows which shots you kept.",
    summary:
      "The slow part of a shoot comes afterward, going through every frame to find the keepers. Keepers makes that pass quick. Open a folder or a camera card and the whole shoot lands on one sheet, with nothing imported or copied. From there it's all keyboard: P keeps, X strikes, 0 to 5 ranks, Z jumps to 100%, and Ctrl+Z walks back up to 64 steps. Video clips sit on the same sheet, with posters, playback, and frame-by-frame stepping.\n\nOnce the judging is done, you filter down to your keeps, group frames into projects, and export the originals or resized JPEGs, with XMP rating sidecars if you want them. Struck files go to the Recycle Bin, so a wrong call is recoverable. The app has no network code at all.\n\nI wrote it in Rust with egui on wgpu, so the GPU draws the interface and there's no web runtime underneath. A culling app reads files off failing cards, so I assume some of them will arrive broken. RAW files decode through a vendored copy of rawler, patched to cap the memory a malformed file can ask for, and each third-party parser runs behind a panic guard, so one corrupt frame can't end the session. Video plays through libmpv, with ffmpeg running as a separate process. It runs on Windows.",
    highlights: [
      "Opens a folder or card in place: one sheet, nothing imported or copied",
      "Keyboard-first judging: keep, strike, rank 0 to 5, turn, and 64 steps of undo",
      "100% view from the camera's own full-size JPEG, or a developed RAW when there isn't one",
      "Video on the same sheet: posters, libmpv playback, frame stepping, and clip markers",
      "Filters, projects, and export of originals or resized JPEGs with XMP rating sidecars",
      "SQLite catalog keyed by a blake3 content ID, so picks follow files through renames and moves",
      "RAW decoding through a vendored rawler patched to cap allocations, with parser panics caught so one corrupt file can't end a session",
      "Rust and egui on wgpu: a native UI drawn on the GPU, with no web runtime and no network code",
    ],
    demo: {
      kind: "gallery",
      note: "The app window, with sample photos",
      images: [
        {
          src: "/work/keepers/01-cull.webp",
          alt: "Keepers window: frame grid on the left, the selected photo large on the right, keep and strike controls below",
          caption: "Cull view",
        },
      ],
    },
  },
  {
    slug: "lumen",
    name: "lumen",
    tagline:
      "A small native RGB controller for Windows. One Rust app in the tray runs the lights on my GPU, memory, motherboard, mouse, and mouse mat.",
    year: "2026",
    role: "Solo: desktop app and hardware protocols",
    accent: "orchid",
    stack: [
      "Rust (7-crate workspace)",
      "egui / eframe",
      "NvAPI",
      "SMBus (PawnIO driver)",
      "USB HID (hidapi)",
      "tray-icon",
      "TOML config",
    ],
    status: "In daily use",
    visibility: "private",
    lede:
      "lumen has no render loop. It writes to the hardware when a color changes and sits idle the rest of the time, which was the whole reason to replace a heavyweight RGB suite.",
    summary:
      "lumen replaces SignalRGB on my own PC. It lives in the tray, and its window gives each device a card with a name, a color picker, and a brightness slider. Drag the picker and the hardware changes color as you move, then the setting saves when you let go. There's no Apply button. The lights go dark when the PC sleeps and come back when it wakes, and one checkbox starts lumen with Windows.\n\nUnder the window it's one resident Rust process. It talks to an RTX 5090 over NvAPI, Corsair DDR5 memory over SMBus, and an ASRock motherboard plus a Logitech mouse and charging mat over USB HID. Each device family has its own backend crate behind a shared core, so new hardware means a new crate. While you drag, lumen sends at most one write per device every 33 ms, and it sends nothing when nothing changes.\n\nI worked out the device protocols from SignalRGB's device plugins, then confirmed each one on the physical hardware. A write that returns success doesn't count until the light changes. SMBus writes are limited to known lighting addresses, so lumen can't touch a memory module's SPD or its power-management chip.",
    highlights: [
      "A card per device: rename it, pick a color, set the brightness, and watch the hardware follow as you drag",
      "No render loop: at most one write per device every 33 ms, and none when idle",
      "GPU over NvAPI, DDR5 memory over SMBus, and the motherboard (six zones), mouse, and charging mat over USB HID",
      "Seven-crate Rust workspace, with four device backends behind a shared core",
      "Protocols worked out from SignalRGB's device plugins, then verified on the physical hardware",
      "SMBus writes limited to lighting addresses, well away from SPD and power management",
      "Tray app that starts with Windows, turns the lights off for sleep, and brings them back on wake",
      "A command line for applying colors and managing the PawnIO driver",
    ],
    demo: {
      kind: "gallery",
      shape: "portrait",
      note: "The app window, captured on my own PC",
      images: [
        {
          src: "/work/lumen/01-devices.webp",
          alt: "lumen window: a color swatch and brightness slider for the GPU, two memory modules, and the motherboard",
          caption: "Main window",
        },
        {
          src: "/work/lumen/02-color-picker.webp",
          alt: "lumen window with the color picker open over the GPU row",
          caption: "Color picker",
        },
      ],
    },
  },
  {
    slug: "sonar",
    name: "sonar",
    tagline:
      "B2B intent monitoring and outreach. It watches public channels for buying signals, researches each lead, drafts the email, and waits for a human yes before anything sends.",
    year: "2026",
    role: "Solo: design, build, ship",
    accent: "burnt-orange",
    stack: [
      "Node.js",
      "Next.js 16",
      "Sonnet 4.6 (tool-use, structured output, prompt caching)",
      "multi-source ingestion",
      "HITL approval (Telegram)",
      "Smartlead",
      "SQLite",
    ],
    status: "In active build",
    visibility: "private",
    lede:
      "Claude scores each lead with tool use, structured output, and a cached prompt, and a second call writes the opener from research on the prospect's actual store. It's one pipeline, and a person approves each email before it ships.",
    summary:
      "Sonar watches the public places where companies show what they need: App Store reviews, Reddit, the Shopify Community, and job boards. On a schedule it pulls in new posts and listings, and a Sonnet 4.6 classifier (tool use, structured output, prompt caching) scores each one from 0 to 10 for buying intent. For the leads worth chasing, Sonar studies the prospect's store, finds a business email by checking the domain, contact pages, and mail records, and has a second Claude call write an opener about that specific store. A last pass strips out the phrases that give away AI writing.\n\nEach lead then arrives as a card, in Telegram or on the dashboard, to approve, edit, or skip. Approved leads go into a Smartlead campaign, reply and bounce webhooks write back to the database, and contacted or bounced addresses land on a do-not-contact list. The dashboard has the queue, a lead page with a Claude rewrite button, history, and a funnel view of the whole pipeline. A daily digest shows up in Telegram.",
    highlights: [
      "Pipeline: scrape, score, research the store, find the email, draft, approve, send",
      "Sonnet 4.6 classifier with tool use, structured output, and prompt caching, scoring intent from 0 to 10",
      "Store research feeding a second Claude call that writes a store-specific opener",
      "Email finder built on domain inference, contact pages, JSON-LD, and MX checks",
      "Human approval in Telegram or on the dashboard before any email ships",
      "Smartlead handoff with reply and bounce webhooks, plus a do-not-contact list",
      "Next.js 16 dashboard with queue, lead detail, history, and funnel analytics",
      "Five source scrapers feeding one normalized lead model in SQLite",
    ],
    demo: {
      kind: "gallery",
      note: "Live pipeline data, with lead identities blurred",
      images: [
        {
          src: "/work/sonar/01-queue.webp",
          alt: "Approval queue: scored leads with a drafted outreach email",
          caption: "Approval queue",
        },
        {
          src: "/work/sonar/02-analytics.webp",
          alt: "Analytics: 3,904 leads through the scrape-classify-draft pipeline",
          caption: "Pipeline analytics",
        },
        {
          src: "/work/sonar/03-history.webp",
          alt: "History: classified leads with intent scores",
          caption: "Lead history",
        },
      ],
    },
  },
  {
    slug: "fever",
    name: "fever",
    tagline:
      "A growth tool for YouTube creators. It pulls in your channel analytics, and Claude writes and scores your titles, descriptions, and tags before you publish.",
    year: "2026",
    role: "Solo",
    accent: "oxblood",
    stack: [
      "TypeScript",
      "Next.js 16",
      "Prisma 7 + PostgreSQL",
      "Claude API (@anthropic-ai/sdk)",
      "NextAuth + Prisma adapter",
      "googleapis (YouTube)",
      "Recharts",
      "Tailwind v4",
    ],
    status: "In active build",
    visibility: "private",
    lede:
      "Claude works as a listing co-writer with two modes: generate from a description of the video, or refine a listing you already have. Each title, description, and tag set comes back scored from 0 to 100, and you can regenerate any one piece.",
    summary:
      "Fever is a growth tool for YouTube creators. Sign in with Google and it syncs your channels, videos, and analytics: views, watch time, average view percentage, subscribers gained and lost, shares, likes, comments, and estimated revenue, with the last 30 days set against the 30 before. On the Optimize page you describe a video or paste an existing listing, and Claude returns titles, a description, and tags, each scored from 0 to 100. If the titles miss, you regenerate those alone. When the listing is ready, you upload the video and thumbnail to YouTube from inside the app.\n\nThe bigger plan is virality scoring across YouTube, Instagram, and TikTok, with trend tracking and a portfolio view across channels. Those screens are designed and run on sample data today, and their data models are in the schema. Fever is built on Next.js 16 with Prisma and Postgres, NextAuth with Google OAuth, and Recharts.",
    highlights: [
      "Google sign-in with YouTube scopes, and a sync of channels, videos, and analytics",
      "30-day comparisons across views, watch time, retention, subscribers, and revenue",
      "Claude listing co-writer: generate or refine titles, descriptions, and tags, each scored 0 to 100",
      "Regenerate any single part of a listing",
      "Upload the video and thumbnail to YouTube from the app",
      "Designed and running on sample data: virality gates, trends, and Instagram and TikTok support",
      "Next.js 16 and Tailwind v4 dashboard on Prisma 7 and Postgres, with Recharts analytics",
    ],
    demo: {
      kind: "gallery",
      images: [
        {
          src: "/work/fever/01-hero.webp",
          alt: "Fever landing hero: content virality scoring",
          caption: "Landing",
        },
        {
          src: "/work/fever/02-features.webp",
          alt: "Feature grid: content DNA, algorithm intelligence, virality prediction",
          caption: "Feature grid",
        },
        {
          src: "/work/fever/03-pricing.webp",
          alt: "Pricing: Free, Pro, Agency tiers",
          caption: "Pricing",
        },
      ],
    },
  },
  {
    slug: "hotship",
    name: "hotship",
    tagline:
      "A desktop shipping app for solo shippers who print 50+ labels a day. A purpose-built UI on top of the Shippo API.",
    year: "2026",
    role: "Solo: desktop app",
    accent: "aubergine",
    stack: [
      "Tauri 2",
      "Rust",
      "React 19 + TypeScript",
      "Vite",
      "TanStack Query",
      "Radix UI + Tailwind v4",
      "Zustand",
      "Shippo API",
      "OS keychain (keyring)",
    ],
    status: "Pre-release · v0.1.5",
    visibility: "private",
    lede:
      "I picked Tauri 2 and Rust over Electron. The binary is about 10× smaller, labels print straight to the thermal printer with no dialog, and credentials sit in the OS keychain. Buying a label takes an explicit yes each time.",
    summary:
      "Hotship is for the solo shipper who buys and prints 50+ labels a day and wants a tool built for that job in place of Shippo's web dashboard. The flow runs in one line: paste an address, Hotship parses it and verifies it through Shippo, then you rate-shop, buy, and the label prints on the default 4×6 thermal printer with no dialog. Ship abroad and the customs form appears on its own.\n\nThe client is Tauri 2 and Rust with a React 19 front end. API credentials live in the OS keychain, out of plaintext, and each billable label purchase waits for you to confirm it.",
    highlights: [
      "Tauri 2 and Rust client: fast, lean, offline-capable, about 10× smaller than Electron",
      "One flow from start to finish: paste address, verify, rate-shop, buy, silent thermal print",
      "Searchable contacts and shipment history, with tracking polled every 15 minutes, voids, and CSV export",
      "Customs forms appear on their own for non-US destinations",
      "Credentials stored in the OS keychain through Rust's `keyring` crate",
      "A confirmation guard on each label purchase, so nothing buys itself",
    ],
    demo: {
      kind: "gallery",
      note: "The desktop app, with demo shipment data",
      images: [
        {
          src: "/work/hotship/01-dashboard.webp",
          alt: "Dashboard: in-flight shipments, spend, recent activity",
          caption: "Dashboard",
        },
        {
          src: "/work/hotship/03-new-shipment.webp",
          alt: "New shipment: paste address, verify, rate-shop, buy",
          caption: "Ship a package",
        },
        {
          src: "/work/hotship/02-history.webp",
          alt: "Shipment history: tracking, void, CSV export",
          caption: "Shipment history",
        },
      ],
    },
  },
  {
    slug: "juice",
    name: "juice",
    tagline:
      "NBA betting intelligence. An ML ensemble predicts player props each day, then you shop the lines, build parlays, and track every paper bet live.",
    year: "2026",
    role: "Solo: full stack and ML",
    accent: "gold-leaf",
    stack: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy (async) + PostgreSQL",
      "Redis + Celery",
      "XGBoost + LightGBM + scikit-learn",
      "nba_api + ESPN + The Odds API",
      "React 19 + Vite + TypeScript",
    ],
    status: "In active build",
    visibility: "private",
    lede:
      "Three models vote on each prop: XGBoost, LightGBM, and a Ridge regression, calibrated with isotonic regression. The strict Ultra filter keeps the picks where the models agree.",
    summary:
      "Juice is a betting-intelligence app for the NBA. Each day it pulls player stats, injuries, and odds, then predicts eight types of player props with an ensemble of XGBoost, LightGBM, and Ridge models. Each pick shows its edge and confidence, and a strict Ultra filter keeps the ones where the models agree. From there you compare lines across the sportsbooks that are legal in your state, watch how a line has moved, build same-game parlays with correlation taken into account, and place paper bets.\n\nA live tracker follows your open bets over WebSocket while the games play, and a grader settles them every hour. The bankroll tools size bets with the Kelly criterion and run Monte Carlo simulations against your targets. An admin console covers bet approval, model health, and retraining.\n\nThe back end is FastAPI with async SQLAlchemy on Postgres. Celery beat on Redis runs eight scheduled jobs, from odds every five minutes to a model retrain at 3 AM. Data comes from nba_api, ESPN, and The Odds API. The React 19 and Vite front end installs as a PWA with push notifications.",
    highlights: [
      "Ensemble of XGBoost, LightGBM, and Ridge with isotonic calibration, predicting eight player-prop types",
      "Daily picks with edge and confidence, plus an Ultra filter based on model agreement",
      "Line shopping across the books legal in your state, with line movement",
      "Same-game parlay builder that accounts for correlation",
      "Paper bets and parlays, tracked live over WebSocket and graded hourly",
      "Bankroll tools with Kelly sizing and Monte Carlo targets",
      "Eight Celery jobs on Redis: odds, injuries, stats, predictions, retraining, grading, matchups, live scores",
      "FastAPI, async SQLAlchemy, and Postgres back end, with a React 19 PWA and push notifications",
    ],
    demo: {
      kind: "gallery",
      images: [
        {
          src: "/work/juice/01-picks.webp",
          alt: "Today's picks: model edges against sportsbook lines",
          caption: "Today's picks",
        },
        {
          src: "/work/juice/02-live.webp",
          alt: "Live tracker: today's games tied to open positions",
          caption: "Live tracker",
        },
        {
          src: "/work/juice/03-player-stats.webp",
          alt: "Player stats: recent-game log behind each pick",
          caption: "Player stats",
        },
      ],
    },
  },
];

/** Look up a project by slug, or `undefined` if there's no match. */
export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/**
 * The accent colour for a project's banner + decorative bits.
 *
 * Each project declares its accent explicitly on its entry (`Project.accent`)
 * so brand-meaningful pairings stay locked even if `PROJECTS` is reordered or
 * extended. Falls back to the first swatch if the slug isn't found or the
 * declared accent doesn't exist in `SWATCHES` or `PROJECT_ACCENTS`.
 */
export function getProjectAccent(slug: string): Swatch {
  const project = PROJECTS.find((p) => p.slug === slug);
  const accentName = project?.accent ?? SWATCHES[0].name;
  return [...SWATCHES, ...PROJECT_ACCENTS].find((s) => s.name === accentName) ?? SWATCHES[0];
}
