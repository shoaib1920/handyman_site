/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE ONLY FILE YOU NEED TO EDIT TO REBRAND THIS SITE FOR A NEW PROSPECT.
 *  Everything business-specific lives here: name, colours, services, prices,
 *  areas, hours, reviews, FAQs, sample activity. Colours flow into CSS variables.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * DEMO_MODE = true  → every piece of sample data (reviews, jobs, stats, photos)
 *                     is visibly labelled "Sample".
 * DEMO_MODE = false → labels disappear. ONLY flip this after you have replaced
 *                     every sample review, job, stat and photo with real ones.
 */
export const DEMO_MODE = true;

export type ToolName = "hammer" | "brush" | "drill" | "wrench" | "bulb" | "saw";

export const business = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name: "Northside Handyman Co.",
  logoText: "NORTHSIDE",
  logoSub: "HANDYMAN CO.",
  tagline: "Small jobs. Done properly. This week.",
  heroLines: ["Small jobs.", "Fixed", "properly."], // line 2 is highlighted
  heroHighlightLine: 1,
  description:
    "Local handyman in Brackenford and the North Valley: repairs, painting, flat-pack and mounting, plumbing fixes, light electrical swaps and carpentry.",

  // ── Location ───────────────────────────────────────────────────────────────
  city: "Brackenford",
  region: "North Valley",
  country: "GB",
  currency: "£",
  siteUrl: "https://northside-handyman.example", // used for sitemap / OG / JSON-LD

  // ── Contact ────────────────────────────────────────────────────────────────
  phone: "01632 960 214", // as displayed
  phoneHref: "+441632960214", // digits for tel: links
  whatsapp: "441632960214", // digits only, with country code
  email: "hello@northside-handyman.example",
  streetAddress: "", // leave empty for a service-area business

  // ── Brand colours (flow into CSS variables) ────────────────────────────────
  colors: {
    primary: "#3a5568", // steel blue: roofs, structure
    accent: "#ff5b14", // safety orange: the action colour
    ink: "#1c1a17", // workshop black
    paper: "#f2e9d8", // kraft paper
  },

  // ── Trust strip (SAMPLE figures; replace with real ones) ───────────────────
  stats: [
    { label: "Years on the tools", value: 12, suffix: "", decimals: 0 },
    { label: "Jobs completed", value: 4800, suffix: "+", decimals: 0 },
    { label: "Average rating", value: 4.9, suffix: "/5", decimals: 1 },
    { label: "Typical reply time", value: 30, suffix: " min", decimals: 0 },
  ],

  // ── Services (the pegboard) ────────────────────────────────────────────────
  services: [
    { id: "repairs", photo: "/photos/plaster.jpg", photoAlt: "Hands applying plaster to repair a wall", includes: ["Plaster & filler repairs", "Doors, hinges and handles", "Fence and gate fixes", "Sealing and caulking"], title: "General repairs", tool: "hammer" as ToolName, from: 45,
      description: "Doors that stick, cracked plaster, loose fittings, fence panels. The honest to-do list." },
    { id: "painting", photo: "/photos/living.jpg", photoAlt: "A freshly decorated living room", includes: ["Walls, ceilings and trim", "Full prep and masking", "Dust sheets and tidy-up", "Touch-ups and feature walls"], title: "Painting & decorating", tool: "brush" as ToolName, from: 120,
      description: "Rooms, trim and touch-ups with proper prep, clean edges and dust sheets down." },
    { id: "assembly", photo: "/photos/drill.jpg", photoAlt: "Hands using a cordless drill", includes: ["Flat-pack furniture", "TV and mirror mounting", "Curtain rails and blinds", "Wall-fixing on any surface"], title: "Assembly & mounting", tool: "drill" as ToolName, from: 35,
      description: "Flat-pack, TVs, mirrors, curtain rails and shelves. Level, secure, tidy." },
    { id: "plumbing", photo: "/photos/pipe-cabinet.jpg", photoAlt: "A tradesperson working on pipework under a sink", includes: ["Dripping taps and washers", "Running toilets", "Sink and trap fixes", "Silicone and re-sealing"], title: "Plumbing fixes", tool: "wrench" as ToolName, from: 60,
      description: "Dripping taps, running toilets, new washers and seals. Small leaks, stopped." },
    { id: "electrics", photo: "/photos/toolbelt.jpg", photoAlt: "A tool belt with hand tools", includes: ["Light fitting swaps", "Switches and sockets (like-for-like)", "Smoke alarm batteries", "Referral for bigger electrical work"], title: "Light electrical swaps", tool: "bulb" as ToolName, from: 55,
      description: "Like-for-like fittings, switches and sockets. Bigger electrical work is referred on." },
    { id: "carpentry", photo: "/photos/tools-table.jpg", photoAlt: "Hand tools and a drill on a workbench", includes: ["Custom shelving", "Boxing-in pipework", "Skirting and architrave", "Small timber repairs"], title: "Carpentry & shelving", tool: "saw" as ToolName, from: 80,
      description: "Custom shelves, boxing-in, skirting and small timber repairs, cut to fit." },
  ],

  // ── "A job in layers" (scroll-scrubbed blueprint) ──────────────────────────
  jobStory: {
    title: "Hanging & wiring a shelf",
    intro: "Every job follows the same five steps. Here is one, drawn out.",
    stages: [
      { key: "Measure", text: "Height from the floor, span between studs, clearance for what is going on top. Measured twice." },
      { key: "Mark", text: "Both fixings marked, then checked with a level so the shelf sits true, not just 'about right'." },
      { key: "Drill", text: "Right bit, right depth, dust caught. We check for pipes and cables behind the wall first." },
      { key: "Fix", text: "Brackets screwed home, shelf seated and tightened. No wobble, no gaps." },
      { key: "Finish", text: "Under-shelf lighting wired to the socket, cable tidied, mess cleared. Job done." },
    ],
  },

  // ── Instant estimate builder (all prices are RANGES, 'estimate only') ──────
  estimator: {
    jobTypes: [
      { id: "repairs", label: "Repair", low: 45, high: 110 },
      { id: "painting", label: "Painting", low: 120, high: 320 },
      { id: "assembly", label: "Assembly / mounting", low: 35, high: 95 },
      { id: "plumbing", label: "Plumbing fix", low: 60, high: 140 },
      { id: "electrics", label: "Electrical swap", low: 55, high: 130 },
      { id: "carpentry", label: "Carpentry", low: 80, high: 240 },
    ],
    sizes: [
      { id: "s", label: "Small", hint: "under an hour", mult: 1 },
      { id: "m", label: "Medium", hint: "half a day", mult: 1.9 },
      { id: "l", label: "Large", hint: "a full day+", mult: 3.4 },
    ],
    urgency: [
      { id: "flex", label: "Flexible", hint: "any day", mult: 1 },
      { id: "week", label: "This week", hint: "next slot", mult: 1.1 },
      { id: "urgent", label: "Urgent", hint: "ASAP", mult: 1.35 },
    ],
  },

  // ── Service area (map x/y are 0–100 positions on the stylised map) ─────────
  areas: [
    { name: "Brackenford Centre", prefixes: ["BF1"], minutes: 10, x: 50, y: 52 },
    { name: "Elm Park", prefixes: ["BF2"], minutes: 14, x: 70, y: 36 },
    { name: "Harbour Row", prefixes: ["BF3"], minutes: 16, x: 32, y: 70 },
    { name: "Millbrook", prefixes: ["BF4"], minutes: 18, x: 24, y: 34 },
    { name: "Ashcombe", prefixes: ["BF5"], minutes: 22, x: 78, y: 70 },
  ],
  areaHomeBase: { x: 44, y: 62 }, // where the "van" pin sits

  // ── Opening hours ──────────────────────────────────────────────────────────
  hours: [
    { days: "Mon – Fri", time: "07:30 – 18:00" },
    { days: "Saturday", time: "08:00 – 16:00" },
    { days: "Sunday", time: "Urgent callouts only" },
  ],

  // ── Reviews (SAMPLE; replace with real, permissioned reviews) ──────────────
  reviews: [
    { name: "Sample reviewer A.", area: "Elm Park", job: "Shelves & mirror", stars: 5,
      text: "Turned up when he said he would, put up four shelves dead level and took the packaging away with him." },
    { name: "Sample reviewer M.", area: "Millbrook", job: "Leaking tap", stars: 5,
      text: "Drip gone in twenty minutes. Explained what failed and what it cost before touching anything." },
    { name: "Sample reviewer D.", area: "Harbour Row", job: "Bedroom repaint", stars: 5,
      text: "Clean edges, furniture covered, no mess left. The room looks brand new." },
    { name: "Sample reviewer S.", area: "Ashcombe", job: "Flat-pack wardrobes", stars: 4,
      text: "Two wardrobes built and fixed to the wall in an afternoon. Straight answer on price." },
  ],

  // ── Live job board (SAMPLE activity; never real until you replace it) ──────
  recentJobs: [
    { job: "Fixed leaking kitchen tap", place: "Elm Street", ago: "2h ago" },
    { job: "Hung 6 shelves and a mirror", place: "Harbour Row", ago: "4h ago" },
    { job: "Repainted hallway", place: "Millbrook", ago: "Yesterday" },
    { job: "Swapped bathroom light fitting", place: "Ashcombe", ago: "Yesterday" },
    { job: "Built flat-pack wardrobe", place: "Brackenford Centre", ago: "2 days ago" },
    { job: "Re-hung sticking door", place: "Elm Park", ago: "2 days ago" },
    { job: "Boxed in pipework", place: "Harbour Row", ago: "3 days ago" },
    { job: "Mounted 55\" TV on wall", place: "Millbrook", ago: "3 days ago" },
  ],

  // ── Before / after (stylised SAMPLE art; swap for real photos) ─────────────
  beforeAfter: [
    { id: "wall", title: "Peeling wall → smooth & painted", caption: "Loose paint scraped back, skimmed, primed and repainted.", before: "/photos/wall-before.jpg", after: "/photos/wall-after.jpg", alt: "A flaking, damp-stained wall compared with a smooth finished wall" },
    { id: "tap", title: "Rusty tap → new brass tap", caption: "Old corroded fitting removed, new tap fitted and tested.", before: "/photos/tap-before.jpg", after: "/photos/tap-after-2.jpg", alt: "A corroded outdoor tap compared with a new brass tap" },
    { id: "deck", title: "Tired decking → restored boards", caption: "Rotten boards replaced, surface cleaned and refinished.", before: "/photos/deck-before.jpg", after: "/photos/deck-after-2.jpg", alt: "Weathered dark decking compared with clean restored decking" },
  ],
  /** Real-look sample photos (Unsplash, free licence). Before/after are stock stand-ins. Replace with the client's own work. */
  photoCredit: "Sample photos via Unsplash. Before/after pairs are stock photos of similar jobs, shown as samples.",
  gallery: [
    { src: "/photos/toolbelt.jpg", alt: "Tool belt with hand tools" },
    { src: "/photos/pipe-cabinet.jpg", alt: "Plumber working under a sink" },
    { src: "/photos/drill.jpg", alt: "Cordless drill in use" },
    { src: "/photos/faucet-a.jpg", alt: "Fitting a kitchen tap" },
    { src: "/photos/plaster.jpg", alt: "Plastering a wall" },
    { src: "/photos/roofing.jpg", alt: "Fastening metal roofing" },
  ],


  // ── FAQ (edit freely. Do NOT add licence/insurance claims unless true) ─────
  faqs: [
    { q: "How quickly can you come out?",
      a: "Most jobs are booked within a few days. Urgent ones (leaks, a door that will not lock) get the next available slot, often same-day. Message us and we will tell you straight away." },
    { q: "Do you give fixed prices?",
      a: "Yes. After a short description or a photo we give you a price before we start. The estimator on this page shows typical ranges, but your quote is what counts." },
    { q: "Can I send photos instead of booking a visit?",
      a: "Please do. Photos on WhatsApp or in the quote form usually let us quote without a visit, and tell us what to bring." },
    { q: "What if the job is bigger than a handyman can do?",
      a: "We will say so. For work that needs a specialist, we point you the right way rather than overreach." },
    { q: "Do you clear up afterwards?",
      a: "Always. Dust sheets down, tidy up when done, and packaging taken away on request." },
    { q: "How do I pay?",
      a: "[Replace with your real payment terms, e.g. bank transfer or card after the job.]" },
  ],

  // ── SEO / social ───────────────────────────────────────────────────────────
  openingHoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:30", closes: "18:00" },
    { days: ["Saturday"], opens: "08:00", closes: "16:00" },
  ],
} as const;

export type Business = typeof business;
