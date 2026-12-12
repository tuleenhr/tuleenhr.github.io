// All copy, links and data for the site live here.
// Edit words in this file; components only handle layout.

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A heading split around the part that gets the lilac highlight block. */
export type Highlighted = { before: string; highlight: string; after: string };

export const site = {
  name: "Tuleen Rowaihy",
  url: "https://tuleenhr.github.io",
  // Browser tab and og:title: just the name. The intro lives in the description (link previews, search results).
  title: "Tuleen Rowaihy",
  // Under 155 characters (search results cut the rest), most important first.
  description:
    "Co-founder & CTO of KBT, a sizing platform launched with Hajruss, and sole developer of Fiddlie's client portal. King's College London CS, Class of 2028.",
  email: "tuleenhr@gmail.com",
  resume: "/docs/resume.pdf",
  /**
   * GoatCounter site code: the "mysite" in mysite.goatcounter.com. While it's null nothing loads and
   * nothing is counted. TODO(Tuleen): GoatCounter code.
   */
  goatcounter: null as string | null,
  /** Every Résumé button opens this menu, US first. `track` is the GoatCounter event name for a click. */
  resumes: [
    { label: "US résumé (Letter)", href: "/docs/resume.pdf", track: "resume-us" },
    { label: "UK CV (A4)", href: "/docs/cv-uk.pdf", track: "resume-uk" },
  ],
  /** Public repo for this site. Leave empty and the footer shows no source link. */
  sourceUrl: "",
  copyright: "© 2026 Tuleen Rowaihy",
  ogAlt: "Tuleen Rowaihy, software engineer and co-founder, beside KBT's 3D fit figure on a lilac panel.",
};

export const notFound = {
  title: "Page not found · Tuleen Rowaihy",
  eyebrow: "404",
  heading: { before: "This page ", highlight: "doesn't exist", after: "." },
  body: "There's nothing at this address. The work is all on the home page.",
  cta: "Back to the home page",
};

export const nav = {
  links: [
    { label: "Work", id: "work" },
    { label: "About", id: "about" },
  ],
  resume: "Résumé",
  status: "Open to summer 2027 internships in London, the US and Riyadh",
  /** The header's availability pill, from 1024px once the hero is out of sight. */
  statusShort: "Summer 2027 internships",
  cta: { label: "Contact", id: "contact" },
  menu: { open: "Open menu", close: "Close menu" },
};

export const images = {
  // The real size result screen, shown whole beside the diagram on /kbt.
  kbtSizeResult: {
    src: "/kbt/kbt-size-result.jpg",
    alt: "KBT size result for the Long Sleeve Black Shirt (2026): “Size M”, “Want it roomier? Size L also fits.”, fit by body area (chest Good, bicep More fitted), and a “Get size M on Hajruss” button.",
    width: 600,
    height: 1298,
  },
  kbtFitByArea: {
    src: "/kbt/kbt-fit-by-area.jpg",
    alt: "KBT “Fit by body area” card: chest Good, bicep More fitted.",
    width: 564,
    height: 196,
  },
  kbtProduct: {
    src: "/kbt/kbt-product.jpg",
    alt: "Where the flow starts: a Hajruss product page for the Long Sleeve Black Shirt (2026), sizes S to XXL, with KBT's “Find my size” button.",
    width: 600,
    height: 1334,
  },
  fiddlieProgress: {
    src: "/fiddlie/fiddlie-progress.jpg",
    alt: "Fiddlie client view: a project's stage timeline with the Design review milestone open, showing the latest update, feedback, linked files and deliverables",
    width: 1100,
    height: 639,
  },
  fiddlieAllProjects: {
    src: "/fiddlie/fiddlie-all-projects.jpg",
    alt: "Fiddlie studio view listing all client projects",
    width: 1100,
    height: 688,
  },
  // Optional: renders only if public/me.jpg exists.
  me: {
    src: "/me.jpg",
    alt: "Portrait of Tuleen Rowaihy.",
    width: 900,
    height: 1100,
  },
} satisfies Record<string, Img>;

export const liveKbtUrl = "https://fit.kbtcloset.com/hajruss";

/**
 * Home hero. What I built comes first (KBT and Fiddlie, each with a few words on who they are), then
 * one compact education line with the graduation year, then where and when I can work.
 */
export const intro = {
  label: "Software engineer \u00b7 Class of 2028",
  status: "Open to London, the US and Riyadh for summer 2027 internships",
  name: ["Tuleen", "Rowaihy"],
  /** Education, one line per school under the proof lines (the eyebrow keeps "Class of 2028"). BSc 2024–2028. */
  schoolLabel: "Education",
  workLabel: "Experience",
  school: [
    { name: "King's College London", detail: "BSc Computer Science with Management,\u00a02028" },
    { name: "UC San Diego", detail: "exchange year 2026\u201327" },
  ],
  /** The share image's line (its eyebrow is `label`, which already says Class of 2028). */
  lineShort: "Computer Science with Management at King's College London, on exchange at UC San Diego.",
  // The last two words of each line are joined by a no-break space, so a wrap never leaves one alone.
  proof: [
    // What KBT is, so it can't read as a clothing brand. Hajruss is introduced as a Saudi menswear
    // brand on the KBT card and in the case study.
    { lead: "Co-founder & CTO of KBT", text: "a sizing platform for fashion brands, launched with\u00a0Hajruss" },
    { lead: "Sole developer of Fiddlie's client portal", text: "built in six weeks for a London product\u00a0studio" },
  ],
  primary: { label: "See my work", href: "#work" },
  resume: "Résumé",
};

/**
 * Hero fit figure: S / M / L toggle with per-area fit (demo values, not a real scan).
 * Positions are in the figure image's own pixels (591 × 560).
 */
export const fitFigure = {
  image: {
    src: "/kbt/kbt-figure-clean.jpg",
    alt: "KBT's 3D reference figure",
    width: 591,
    height: 560,
  },
  groupLabel: "Garment size",
  sizes: ["S", "M", "L"] as const,
  defaultSize: "M" as const,
  caption: "Demo values · try it live for your real size",
  areas: [
    { id: "shoulders", label: "Shoulders", side: "left", card: [12, 139], dot: [250, 164] },
    { id: "chest", label: "Chest", side: "right", card: [452, 154], dot: [290, 179] },
    { id: "waist", label: "Waist", side: "left", card: [12, 242], dot: [290, 267] },
    { id: "thigh", label: "Thigh", side: "right", card: [452, 310], dot: [283, 336] },
  ] as const,
  /** Fit per area for each size. */
  fits: {
    S: { shoulders: "fitted", chest: "fitted", waist: "good", thigh: "fitted" },
    M: { shoulders: "fitted", chest: "good", waist: "relaxed", thigh: "good" },
    L: { shoulders: "good", chest: "relaxed", waist: "relaxed", thigh: "relaxed" },
  } as const,
  fitLabels: { good: "Good fit", fitted: "Fitted", relaxed: "Relaxed" },
};

/** Respawn card: log habits for XP and watch the level bar fill (state is in memory only). */
export const respawnDemo = {
  habits: ["Study", "Movement", "Language", "Books", "Fun"],
  baseXp: 10,
  /** Logging the same habit again in a row: 10 → 8 → 5 → 3 XP. Switching habit resets to 10. */
  repeatMultipliers: [1, 0.75, 0.5, 0.25],
  xpPerLevel: 50,
  rareDropChance: 0.1,
  rareDrop: "✨ Rare drop! +1 credit",
  diminishing: "Diminishing returns: try another habit.",
  levelUp: "Level up!",
  barLabel: "Respawn level progress",
  groupLabel: "Log a habit",
  caption: "Demo: tap a habit to log it",
  /** The sixth tile: the four categories the demo leaves out (the real app has nine). */
  more: "+4 more",
  levelLabel: "Level",
  progressLabel: "Level progress",
  hint: "Log the same habit twice and it earns less.",
};

/** Sidekick card: an example of the morning brief. */
export const sidekickDemo = {
  open: "See a sample brief",
  close: "Back to the card",
  skip: "Show all",
  label: "Sample brief (not real data)",
  /** The same sample brief, broken into its parts for the home card. */
  brief: {
    eyebrow: "Morning brief",
    sample: "Sample, not real data",
    /** Two sample briefs (sample data only): the card shows the first; each "Ask" brings the other. */
    versions: [
      {
        text: "Morning. Two things matter today: send the project draft before 5pm, and reply to the landlord about the move-out date. You're free 2–4pm, so that's your writing block. First step: open the draft and fix the intro.",
        headline: "Two things matter today.",
        priorities: [
          { text: "Send the project draft", tag: "before 5pm", urgent: true },
          { text: "Reply to the landlord", tag: "move-out date", urgent: false },
        ],
        free: { from: 14, to: 16, label: "free" },
        firstStep: "open the draft and fix the intro.",
      },
      {
        text: "Morning. One big thing today: finish the problem set before 11:59pm. Also call home after 6pm. You're free 10am–12pm, so that's your problem-set block. First step: open question 3, the one you skipped.",
        headline: "One big thing today.",
        priorities: [
          { text: "Finish the problem set", tag: "due 11:59pm", urgent: true },
          { text: "Call home", tag: "after 6pm", urgent: false },
        ],
        free: { from: 10, to: 12, label: "free" },
        firstStep: "open question 3, the one you skipped.",
      },
    ],
    day: { start: 9, end: 18, ticks: [9, 12, 14, 16, 18] },
    firstStepLabel: "First step:",
    /** The sample request: asked on the card, answered with the brief above (sample data only). */
    request: "What matters today?",
    ask: "Ask for a sample brief",
    askAgain: "Ask for another sample brief",
    preparing: "Preparing a sample brief…",
    ready: "Sample brief ready.",
  },
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  label: string;
  /** Shorter description for phones (the full one shows from 640px). */
  short?: string;
  /** Public code link. Leave null and the card shows no link. */
  href: string | null;
  /** Small interactive touch on the card. */
  demo?: "respawn" | "sidekick";
};

export const projects = {
  eyebrow: "02 · PROJECTS",
  heading: "Things I've built",
  note: "some with a team, some just for me",
  grid: [
    {
      title: "Respawn",
      description:
        "My paper sticker journal, turned into a game. Log habits across nine areas of life for XP, beat a daily boss made from whatever I've been neglecting, and let AI turn a goal into a quest line.",
      // REVIEW(Tuleen): logCategory in src/lib/actions.ts (full XP for the 1st and 2nd log of an area that day,
      // then ×0.75, ×0.5, ×0.25) and getOrCreateDailyBoss in src/lib/game-actions.ts (least-logged areas
      // over the past 7 days).
      short:
        "My paper sticker journal, turned into a game: log habits for XP and beat a daily boss. Repeat logs in one area earn less XP, and the boss comes from what I've logged least this week.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Groq", "PWA"],
      label: "Personal project",
      href: "https://github.com/tuleenhr/respawn",
      demo: "respawn",
    },
    {
      title: "Sidekick",
      description:
        "I built it for myself. Every morning it turns my inbox, calendar and deadlines into one paragraph and up to three priorities. Tell it “block two hours tomorrow morning” and it's in my calendar.",
      // src/lib/claude.ts:212–213 ("priorities: 0 to 3 only. Never force 3.").
      short:
        "Up to three priorities a day, never padded to three. Plain-language requests like “block two hours tomorrow morning” become calendar events.",
      stack: ["Next.js", "Supabase", "Llama 3.3 (Groq)", "Gmail API", "iCloud CalDAV"],
      label: "Personal project",
      href: "https://github.com/tuleenhr/sidekick",
      demo: "sidekick",
    },
    {
      // Checked against the course repo (cse190largecodebasesfall2026/openRefine-group-sathwika-1,
      // branch "project", private; the link is the public clean copy): Duckling via the documented docker run, a preview before Apply,
      // TidyUpOperation writes a HistoryEntry (undo); final types are dates, prices and temperatures.
      // What I did, from GroupProject/design.md's owner table and my commits: the dialog in
      // menu-edit-column.js / tidy-up-dialog.html (formats, the day-first toggle, Apply only after a
      // preview; the preview table is Anvay's), TidyUpOptions, and currency conversion (RatesClient,
      // HttpRatesClient, PriceConverter, Frankfurter rates). Code review: 4 approved PRs, teammate
      // comments, and reviews recorded in design.md (#35, #37, #40). Not merged upstream.
      title: "Tidy Up for OpenRefine",
      // Round 4: leads with what I built (30 words); "not merged upstream" moved to the label line.
      description:
        "In OpenRefine's Java codebase I built Tidy Up's dialog, from picking a format to the preview, and currency conversion, through reviewed pull requests. It reformats messy dates, prices and temperatures.",
      stack: ["Java", "Duckling", "Docker"],
      label: "Team project · UCSD · 2026 · not merged upstream",
      // Public clean copy of the private course repo (final project branch, no chat exports).
      href: "https://github.com/tuleenhr/openrefine-tidy-up",
    },
    {
      // COGS 108 (UCSD, Fall 2026), Group 71. Repo is private to the course, so no link. My part, from
      // the report's CRediT list and git blame: 546 of 827 lines of modules/analysis.py, Analysis 1A
      // (the main estimate and the pre-trend check), datasets #4–#6.
      title: "Did legal cannabis stores cut opioid deaths?",
      // REVIEW(Tuleen): what I did, from the comment above (Analysis 1A).
      description:
        "A study of cannabis stores and opioid deaths across US states, 2010–2023. I ran the main estimate and the pre-trend check: the apparent 11.6% drop began before any store opened.",
      stack: ["Python", "pandas", "statsmodels"],
      label: "Team project · 2026",
      href: "https://github.com/tuleenhr/cannabis-opioid-study",
    },
    {
      title: "Live classroom polling",
      // REVIEW(Tuleen): what I did, from the résumé bullet.
      description:
        "Live quizzes students join with a room code. I built the response stats, the points and leaderboard system, and ordering questions, with tests for scoring and live polls.",
      stack: ["React", "Django Channels", "PostgreSQL"],
      label: "Team project · 2026",
      href: "https://github.com/tuleenhr/classroom-polling",
    },
    {
      title: "London air-pollution explorer",
      // REVIEW(Tuleen): my part, from the team's KCL repo (local copy, Desktop/university/Y1/PPA/Assignment4):
      // HeatMapVisual.java (all 471 lines mine in git blame: inverse-distance weighting for empty cells,
      // smoothing, the green-to-red scale and legend) and TimeAnimation.java (203 of 244 lines: play/pause
      // through the years). tuleenhr/PPAassignment4 on GitHub holds only the course starter code, so no link.
      description:
        "I built the heat map for our London air-pollution explorer: it fills gaps between data points by inverse-distance weighting, smooths them into a colour scale, and animates 2018–2023 year by year.",
      stack: ["Java", "JavaFX"],
      label: "Team project · King's · 2025",
      href: null,
    },
  ] satisfies Project[],
};

/* ---------- Featured work (redesign) ----------
   Facts only from the confirmed list in the redesign brief. KBT, checked against its repo on 10 Dec 2026:
   Hajruss is now a demo (D-HJR-DEMO-01), so "launched", not "live pilot"; the L2 security review is
   accepted (D-L2-ACCEPT-01) and the Shopify widget runs on the KBT demo store; the Fit profile is merged
   into the demo but off for v1 production (D-PROD-FLAGS); the admin dashboard, Excel import and worker
   were the contractor's. The test count is from a full run of the platform suite (5,336 passed). */

export const work = {
  number: "01",
  heading: "Featured work",
  stackLabel: "Built with",
  kbt: {
    id: "kbt",
    /** Handwritten, by the fit figure's S / M / L control. */
    figureNote: "pick a size",
    title: "KBT",
    /** Phase 3: the card leads with this, not a number. */
    status: "Live with Hajruss since August 2026",
    /** Said in the heading, before the coloured panel does. */
    kind: "garment fit engine",
    /** The bold line above the body: what KBT does, on first read. */
    headline: "One phone scan, the right size for every garment.",
    role: "Co-founder & CTO",
    dates: "Mar 2026 – now",
    // The button is called “Find my size” everywhere.
    body: "Brands add a “Find my size” button to their product pages. Shoppers scan once with their phone and see how each size fits, area by area. Hajruss, a Saudi menswear brand, was first.",
    /** body, shortened for phones. */
    bodyShort: "Brands add a “Find my size” button; shoppers scan once with their phone. Saudi menswear brand Hajruss was first.",
    /** One concrete engineering line (D-ENGINE-TIERS: refuse, never guess). */
    // REVIEW(Tuleen): pick this or "I built the fit engine and platform behind it: per-garment rules for 28
    // subtypes, 5,000+ tests, 9–14 ms at p95."
    engineering: "I rebuilt the fit engine: from one ±0.5\u00a0cm tolerance to rules for 28 garment types, reading each brand's chart exactly.",
    // The opens figure lives only in the case study's overview (round 5): no number on the home card.
    stack: ["Next.js", "PostgreSQL", "AWS"],
    story: { label: "Open the case study", href: "/kbt" },
    live: { label: "Try the Hajruss launch", href: liveKbtUrl },
    detail: images.kbtFitByArea,
    /** Behind the video on the home page: the brand's product page, where the shopper flow starts. */
    entry: images.kbtProduct,
  },
  fiddlie: {
    id: "fiddlie",
    title: "Fiddlie",
    kind: "client delivery portal",
    status: "Delivered",
    role: "Sole developer",
    duration: "6 weeks",
    dates: "Jul – Aug 2026",
    body: "Fiddlie is a product and innovation studio in London, and their client work was spread across email, shared drives and PDFs. In six weeks, as the only developer, I built them a client portal for all of it.",
    builtLabel: "What I built",
    built: [
      "Proposal import into workstreams and milestones",
      "Workstream lanes with draggable milestones that save on every move, with undo",
      "A client view scoped by Postgres row-level security",
      "Annotation pins on images and PDFs",
      "Versioned files and one-click handover",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase (Postgres)", "Vitest", "Vercel"],
    // The card leads with two features she built. Access rules and the client rollout are covered in
    // the case study (the worked example and the outcome), not here.
    summary:
      "In my summer internship I built a client portal for a London product studio. It turns a proposal PDF into a project plan, pulling out the workstreams, milestones and deliverables for the team to review, and it ties every comment to the exact file version, so feedback never lands on the wrong draft.",
    /** The home card's summary (all sizes). */
    summaryShort:
      "In my summer internship I built a client portal for a London product studio. It turns a proposal PDF into a project plan and ties every comment to the exact file version.",
    /** One concrete engineering line: the isolation decision (0001_init.sql's row-level security). */
    // REVIEW(Tuleen): pick this or "Proposal PDFs become project plans through deterministic parsing, and every
    // client's data is isolated at the database level." (Files: storage policies, as well as table policies.)
    engineering: "I designed the data model so each client's work is walled off in Postgres itself: even a buggy page can't show another company's files.",
    shortStack: ["Next.js", "Supabase", "TypeScript"],
    /** The one handwritten note on the home card, pointing down at the live timeline. */
    note: "drag, drop, hand over",
    story: { label: "Open the case study", href: "/fiddlie" },
    screen: { label: "Fiddlie · client view of a project's progress", image: images.fiddlieProgress },
    /** The same real screen, cut around its stage timeline so the live demo can sit where the timeline is. */
    screenHead: {
      src: "/fiddlie/fiddlie-progress-lane.jpg",
      alt: "Fiddlie client view: the Product design workstream, in progress",
      width: 1100,
      height: 54,
    },
    screenDetail: {
      src: "/fiddlie/fiddlie-progress-detail.jpg",
      alt: "The Design review milestone open below the timeline, with its latest update, feedback request, linked files and deliverables",
      width: 1100,
      height: 339,
    },
  },
  respawn: {
    title: "Respawn",
    label: "Personal project",
    tagline: "My habits, as a game.",
    href: "https://github.com/tuleenhr/respawn",
    note: "level up your real life",
  },
  sidekick: {
    title: "Sidekick",
    label: "Personal project",
    // REVIEW(Tuleen): 22 tools in TOOLS (src/app/api/chat/route.ts); the code reads 19 Supabase tables plus
    // Gmail, iCloud CalDAV, OpenWeatherMap and prayer times. "Timezone-correct" is left out: on Vercel the
    // server's timezone (UTC) is used for new events (src/lib/caldav.ts).
    tagline: "My scattered inbox, calendar and deadlines, turned into one morning plan.",
    count: "22 tools across 19+ data sources",
    href: "https://github.com/tuleenhr/sidekick",
    /** Only integrations that are built. */
    integrations: ["Gmail", "iCloud Calendar"],
    integrationsLabel: "Reads",
    model: "Llama 3.3 on Groq",
  },
  codeLabel: "View code",
  more: {
    number: "02",
    heading: "More things I've built",
    subheading: "Smaller and team projects",
    illustration: "Illustration, not a screenshot",
    /** Shown on a tile with no public repository, so it doesn't read as a missing link. */
    noCode: "Code not public",
    // Titles from projects.grid, in display order, each with its illustration and colour.
    tiles: [
      { title: "Tidy Up for OpenRefine", art: "tidy", tone: "peach" },
      { title: "Did legal cannabis stores cut opioid deaths?", art: "eventStudy", tone: "sage" },
      { title: "Live classroom polling", art: "polling", tone: "butter" },
      { title: "London air-pollution explorer", art: "heatmap", tone: "sky" },
    ] as const,
    /** The explorer's tile shows real data, so it's labelled as such instead of "Illustration". */
    /** The map's colour scale (from mapno22023.csv: annual mean, µg/m³; 2nd–98th percentile). */
    no2Scale: { label: "Annual mean NO₂, 1 km grid", low: "8", high: "25 µg/m³" },
    /**
     * Heat map of real 2023 annual-mean NO2 over Greater London (1 km grid, 2nd–98th percentile
     * ≈ 8–25 µg/m³), cropped from the explorer's dataset in tuleenhr/PPAassignment4
     * (UKAirPollutionData/NO2/mapno22023.csv). Two hotspots are labelled, as a share of its size.
     */
    no2: {
      src: "/projects/no2-london-2023.png",
      labels: [
        { text: "Central London", x: 0.44, y: 0.34 },
        { text: "Heathrow", x: 0.04, y: 0.6 },
      ],
    },
    /**
     * The study's real event-study estimates for all opioid deaths (results/event_study_opioid.csv, all
     * cohorts): % change vs the year before sales (-1), by years since legal sales began.
     */
    eventStudy: {
      opens: "stores open",
      /** Axes, from modules/analysis.py. */
      caption: "Real results: change in opioid death rate vs states without legal sales, by years since stores opened. Lines: 95% intervals.",
      /** Axis ticks: % change (y) and years since legal sales began (x). */
      yTicks: [20, 0, -20],
      xTicks: [-5, 0, 3],
      // pct with its 95% bootstrap CI; -1 is the reference year, 0 by construction.
      points: [
        { t: -5, pct: 7.4, lo: -9.9, hi: 29.7 },
        { t: -4, pct: 15.1, lo: 1.6, hi: 32.0 },
        { t: -3, pct: 12.1, lo: 3.4, hi: 22.2 },
        { t: -2, pct: 4.2, lo: -0.4, hi: 9.6 },
        { t: -1, pct: 0, lo: 0, hi: 0 },
        { t: 0, pct: -4.3, lo: -8.1, hi: 0.2 },
        { t: 1, pct: -8.0, lo: -15.5, hi: 1.6 },
        { t: 2, pct: -17.4, lo: -29.2, hi: 0.4 },
        { t: 3, pct: -19.0, lo: -33.5, hi: 2.3 },
      ],
    },
    /** Words on the Tidy Up illustration: two messy dates and their preview (made-up values). */
    tidy: {
      column: "date",
      preview: "Preview",
      rows: [
        ["March 12, 2026", "2026-03-12"],
        ["12 Mar 26", "2026-03-12"],
      ],
    },
    /** Words on the polling illustration (no real session data). */
    polling: { live: "Live session", code: "join by room code", options: ["A", "B", "C"] },
  },
};

/** Home About card (redesign). Facts only from the confirmed list. */
export const personal = {
  number: "03",
  heading: "About me",
  hello: "Hi, I'm Tuleen.",
  body: "My favourite part of building is working out what someone actually needs, before any code. Off the clock I'm baking, planning a trip, or halfway through a film.",
  portrait: { src: "/me.jpg", alt: "Tuleen wearing a black blazer outdoors", width: 900, height: 866 },
  note: "home is a bit of everywhere",
  photobooth: {
    image: { src: "/photos/photobooth.jpg", alt: "A hand holding two black-and-white photobooth strips", width: 360, height: 638 },
    title: "Photobooth with friends",
    open: "Photos",
  },
  gallery: {
    title: "A few more photos",
    close: "Close gallery",
    prev: "Previous photo",
    next: "Next photo",
    photos: [
      { src: "/photos/gallery/baking.jpg", alt: "Cookie dough on a baking tray beside a kitchen scale", caption: "Baking cookies", width: 665, height: 1182 },
      { src: "/photos/photobooth.jpg", alt: "A hand holding two black-and-white photobooth strips", caption: "Photobooth with friends", width: 360, height: 638 },
      { src: "/photos/gallery/photobooth-two.jpg", alt: "A hand holding a black-and-white photobooth strip of two people", caption: "Photobooth", width: 768, height: 1024 },
      { src: "/photos/gallery/sunset.jpg", alt: "A city street under a pink sunset sky", caption: "Sunset", width: 1000, height: 1333 },
      { src: "/photos/gallery/safari.jpg", alt: "A safari vehicle on a dirt road", caption: "Safari", width: 1000, height: 1333 },
      { src: "/photos/gallery/elephant.jpg", alt: "An elephant up close", caption: "Elephant", width: 666, height: 1182 },
    ],
  },
  clocksLabel: "San Diego, London and Riyadh, with their local times",
  currentLabel: "now",
  /** West to east along the route. One confirmed line per city, shown when it's selected. */
  cities: [
    { name: "San Diego", timeZone: "America/Los_Angeles", detail: "UC San Diego, exchange year 2026 – 27", current: true },
    { name: "London", timeZone: "Europe/London", detail: "King's College London, since 2023", current: false },
    { name: "Riyadh", timeZone: "Asia/Riyadh", detail: "Consulting internship, Aug 2023", current: false },
  ],
  languages: "English, Arabic · learning Mandarin, French",
};

export const contact = {
  eyebrow: "04 · CONTACT",
  number: "04",
  heading: "Let's talk.",
  photo: { src: "/photos/coast.jpg", alt: "Rock formations in turquoise seawater", width: 666, height: 1182 },
  resume: "Résumé",
  body: "Looking for a summer 2027 software engineering internship, or just up for a chat about fit tech and startups.",
  links: [
    { icon: "mail", label: "Email", value: "tuleenhr@gmail.com", href: "mailto:tuleenhr@gmail.com" },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/tuleen-rowaihy",
      href: "https://www.linkedin.com/in/tuleen-rowaihy",
    },
    { icon: "github", label: "GitHub", value: "github.com/tuleenhr", href: "https://github.com/tuleenhr" },
  ] as const,
  copyEmail: { label: "Copy email", done: "Copied" },
};

export const footer = {
  copyright: site.copyright,
  resumeLabel: "Résumé",
  backToTop: "Back to top",
  builtWith: "Built with Next.js",
  lastUpdated: "Last updated",
  viewSource: "View the source",
};

/* ---------- Case studies ---------- */

/** A box in a diagram. `big` is an optional large figure on top of the box. */
export type FlowStep = { title: string; text: string; big?: string };

/**
 * A diagram read top to bottom on phones, groups side by side from 768px: groups of steps (e.g.
 * Bodygram's part, then mine). A group can open with a boundary line (Fiddlie: row-level security), one
 * step can branch off (KBT: no size without safe data), and a "facets" group shows its steps as cards in
 * a row (aspects of one thing, not a sequence).
 */
export type Flow = {
  label: string;
  groups: {
    label: string;
    /** "theirs" draws the group plain and dashed; "mine" in the project colour. */
    kind: "theirs" | "mine";
    /** A dashed line before the group, with this text. */
    boundary?: string;
    facets?: boolean;
    steps: FlowStep[];
    branch?: { after: number; title: string; text: string };
  }[];
};

export type WorkedStep = { label: string; text: string };

/** A screenshot shown inline (often a focused crop), with the full screen for the viewer. */
export type Shot = Img & { full?: Img };

/** A short silent screen recording: MP4 and WebM, with a poster for reduced motion. */
export type Clip = { mp4: string; webm: string; poster: string; width: number; height: number; label: string };

/** What both case studies share: the hero, the facts row, the overview, "Built with" and the next link. */
export type CaseBase = {
  backHref: string;
  eyebrow: string;
  heading: string;
  /** One or two sentences under the headline. */
  summary: string;
  /** The role and dates under the summary. */
  meta: string[];
  /** "At a glance": four short facts under the hero. */
  glance: { value: string; label: string }[];
  /** Overview: problem · my role · outcome. The only place the outcome appears. */
  facts: { title: string; text: string }[];
  stack: string;
  /** Optional line under the stack. */
  stackNote?: string;
  next: { label: string; href: string };
  /** The browser tab's title. */
  title: string;
  /** Under 155 characters, for the page's meta description. */
  metaDescription: string;
};

/** /fiddlie demos (sample content only, state in memory). */
export const fiddlieDemos = {
  reorder: {
    eyebrow: "PRODUCT DESIGN · WORKSTREAM",
    caption: "Try it: drag a milestone to reorder",
    /** Shorter label over the demo in a "How it works" step (Undo shares its row). */
    label: "Try it: drag a milestone",
    /** Handwritten hint by the middle milestone, once, on the home card. */
    nudge: "drag me",
    undo: "Undo",
    milestones: ["Concept sketches", "Design review", "Final CAD"],
    /** Statuses belong to the slot, not the milestone: slot 1 is complete, 2 in progress, 3 upcoming. */
    statuses: ["Complete", "In progress", "Upcoming"],
    listLabel: "Product design milestones",
    hint: "Drag, or use the arrow keys, to move this milestone.",
    moved: (name: string, pos: number, total: number) => `${name} moved to stage ${pos} of ${total}.`,
  },
};

export const caseStudyLabels = {
  back: "← All work",
  overview: "Overview",
  glance: "At a glance",
  built: "Built, not live",
  planned: "Planned",
  builtWith: "Built with",
  next: "Next case study",
  qr: "Scan to try it on your phone",
  enlarge: "Enlarge",
  tapToEnlarge: "Tap to enlarge",
  close: "Close",
  play: "Play the recording",
  pause: "Pause the recording",
  recording: "Screen recording · sample data",
};

export const fiddlieCase: CaseBase & {
  hero: { shot: Shot; caption: string };
  headings: { decision: string; tested: string; bug: string; how: string; underneath: string };
  decision: { steps: WorkedStep[]; tests: string; bug: string; flow: Flow };
  how: {
    steps: { id: string; title: string; text: string[]; shot?: Shot; demo?: boolean; caption?: string }[];
    underneath: string[];
  };
} = {
  backHref: "/#fiddlie",
  eyebrow: "Case study · Fiddlie",
  heading: "Fiddlie's client portal, built alone in six weeks.",
  summary:
    "For Fiddlie, a London product and innovation studio: one app where the studio runs its projects, and each client follows progress, gives feedback and sees only their own company's work.",
  // Ownership is in the title, so the meta line doesn't repeat it.
  meta: ["Software engineering intern", "Summer 2026"],
  title: "Fiddlie client portal · Tuleen Rowaihy",
  metaDescription:
    "Fiddlie's client portal, built alone in six weeks: proposal PDF to project plan, feedback tied to file versions, each client's data kept apart by Postgres.",
  // The test count (670) waits for Tuleen's confirmation; until then, the handover.
  glance: [
    { value: "6 weeks", label: "proposal to handover" },
    { value: "RLS", label: "database-enforced client isolation" },
    { value: "PDF → plan", label: "deterministic parsing, no AI" },
    { value: "Handed over", label: "the team runs it without me" },
  ],
  facts: [
    {
      title: "Problem",
      text: "Client work was scattered across email, shared drives and PDFs.",
    },
    {
      title: "My role",
      // REVIEW(Tuleen): the brand palette and font are design tokens taken from Fiddlie's live site and brand guide.
      text: "Database design to deployment: the schema and access rules, the studio and client sides, and file storage, working directly with the founder and matching Fiddlie's existing brand and website through shared design tokens.",
    },
    {
      title: "Outcome",
      text: "Handed over in six weeks. The team can run it without me, and plans to launch it to clients in early 2027.",
    },
  ],
  hero: {
    shot: {
      src: "/fiddlie/fiddlie-progress-focus.jpg",
      alt: "Fiddlie client view: the Product design workstream's stages (Concept sketches complete, Design review in progress, Final CAD upcoming), with Design review open below",
      width: 1040,
      height: 380,
      full: images.fiddlieProgress,
    },
    caption: "The client view of a project: its stages, with the Design review milestone open. Sample project.",
  },
  headings: {
    decision: "Clients can't see each other's work, enforced by the database",
    tested: "How it's tested",
    bug: "The bug the tests caught",
    how: "From a proposal PDF to a live plan, no AI",
    underneath: "Built so it doesn't break",
  },
  // REVIEW(Tuleen): the access rule (the projects policy in the first migration), the pgTAP and Vitest
  // counts, and the 204 story.
  decision: {
    steps: [
      { label: "Input", text: "A signed-in client asks for a project, from a page, a URL or the database API directly." },
      { label: "Rule", text: "Postgres row-level security: a client reads a project only if it belongs to their company; the studio team reads all." },
      { label: "Result", text: "Another company's project simply isn't there, even if a page or server action has a bug." },
      { label: "Rejected", text: "Checking access only in the app's code. Every new page and query would have to remember the check, and one miss leaks a client's work." },
    ],
    tests:
      "pgTAP tests sign in as one client and check they can't see another's projects or add feedback to them: 311 database assertions, alongside 359 Vitest tests.",
    bug: "Testing deletes as the wrong user, row-level security blocked them, but the API still answered 204, as if they had worked. Every delete now checks how many rows actually changed.",
    flow: {
      label: "Who sees what",
      groups: [
        {
          label: "Studio team",
          kind: "mine",
          steps: [{ title: "Every client project", text: "Plans, files, feedback and handover" }],
        },
        {
          label: "A client",
          kind: "mine",
          boundary: "Postgres row-level security, on every query",
          steps: [{ title: "Their own company's projects", text: "Progress, feedback, final files" }],
          branch: { after: 0, title: "Another company's project", text: "Not returned at all, even if a page has a bug" },
        },
      ],
    },
  },
  how: {
    // Each founder quote (Tuleen's own words) sits with its step, once.
    steps: [
      {
        id: "how-import",
        title: "From proposal to plan",
        // REVIEW(Tuleen): PDF.js text extraction and the table rules in the proposal importer; no AI.
        text: [
          "A proposal PDF is read in the browser with PDF.js and fixed rules, not AI: its “tasks & milestones” table becomes workstreams, milestones and deliverables, which the team reviews before anything is created. A scanned PDF falls back to pasted text.",
        ],
        shot: {
          src: "/fiddlie/fiddlie-import-extracted.jpg",
          alt: "Fiddlie's import screen: “extracted: 2 workstreams, 7 milestones, 7 deliverables”, with a hardware workstream whose first milestone, Project commences, has the agreed deliverable Signed service agreement",
          width: 600,
          height: 297,
          full: {
            src: "/fiddlie/fiddlie-step-import.jpg",
            alt: "Fiddlie's import proposal screen: the pasted proposal text on the left, the extracted workstreams and milestones on the right",
            width: 1400,
            height: 787,
          },
        },
        caption: "A proposal's table, extracted for the team to review. Sample project.",
      },
      {
        id: "how-lanes",
        title: "Lanes",
        text: [
          "The founder pointed out that project milestones often happen at the same time, so a single linear timeline didn't reflect how her team worked. I built workstream lanes that support parallel milestones, then added drag-to-reorder with autosave and undo so the schedule was easy to change.",
        ],
        demo: true,
        caption: "The lanes' drag-to-reorder, rebuilt with sample milestones.",
      },
      {
        id: "how-feedback",
        title: "Pins and versions",
        text: [
          "She said clients needed to point to a specific part of an image or PDF when giving feedback. I added annotation pins so comments could be tied to the exact place being discussed.",
          "She also needed a clearer record of how deliverables changed during review. I added file version history so the team and client could follow revisions.",
        ],
        shot: {
          src: "/fiddlie/fiddlie-feedback-v1.jpg",
          alt: "A milestone's feedback tab in Fiddlie: “waiting for client feedback” on “electronics prototype direction”, with the attached file marked v1",
          width: 660,
          height: 370,
          full: {
            src: "/fiddlie/fiddlie-step-feedback.jpg",
            alt: "Fiddlie's feedback tab for the electronics bare-wire prototype milestone, with the attached file marked v1",
            width: 1400,
            height: 787,
          },
        },
        caption: "Feedback tied to version 1 of its file. Sample project.",
      },
      {
        id: "how-handover",
        title: "Handover",
        text: [
          "She wanted the portal to support the end of a project, not just its progress. I built a handover flow that brings the final deliverables together for the client.",
        ],
        shot: {
          src: "/fiddlie/fiddlie-handover-focus.jpg",
          alt: "Fiddlie's handover checklist: “handover complete”, with All primary deliverables delivered (Assembly guide, Enclosure CAD) and Marketing assets prepared",
          width: 610,
          height: 345,
          full: {
            src: "/fiddlie/fiddlie-step-handover.jpg",
            alt: "Fiddlie's deliverables tab for the Design review milestone: handover complete, all handed over, with the handover checklist",
            width: 1400,
            height: 787,
          },
        },
        caption: "The handover checklist on a milestone. Sample project.",
      },
    ],
    // REVIEW(Tuleen): revision-checked moves, direct-to-storage uploads, invites and roles, activity triggers.
    underneath: [
      "Timeline moves are revision-checked in the database, so two people dragging at once can't collide.",
      "Files upload straight from the browser to storage, past serverless size limits.",
      "Accounts are invite-only, with team roles.",
      "An activity feed driven by database triggers, and project versions (V1, V2).",
    ],
  },
  stack:
    "Next.js 16 · TypeScript · Tailwind CSS · Supabase (Postgres, Auth, Storage, Realtime) · PDF.js · Vitest · pgTAP · Vercel",
  next: { label: "KBT", href: "/kbt" },
};

export const kbtCase: CaseBase & {
  live: { label: string; href: string };
  hero: { shots: Img[]; caption: string };
  headings: { how: string; rebuilt: string; hard: string; tested: string; going: string };
  how: { points: string[]; flow: Flow };
  rebuilt: { points: string[]; flow: Flow };
  worked: { title: string; steps: WorkedStep[]; tests: string; limits: string };
  going: { items: { status: "built" | "planned"; title: string; text: string }[] };
  widget: { caption: string; shots: Img[] };
} = {
  backHref: "/#kbt",
  eyebrow: "Case study · KBT",
  heading: "A fit engine that turns one phone scan into a size for every garment.",
  summary:
    "KBT gives fashion brands a “Find my size” button: shoppers scan once with their phone and get their size for every piece. Live with Hajruss, a Saudi menswear brand, since August 2026.",
  meta: ["Co-founder & CTO", "Mar 2026 – now"],
  title: "KBT fit engine · Tuleen Rowaihy",
  metaDescription:
    "The fit engine I built at KBT turns one phone scan into a size for every garment, from each brand's own size chart. Live with Hajruss since August 2026.",
  glance: [
    { value: "Live", label: "since Aug 2026" },
    { value: "28", label: "garment subtypes" },
    { value: "5,000+", label: "automated tests" },
    { value: "9–14 ms", label: "p95 in a local load test" },
  ],
  facts: [
    {
      title: "Problem",
      text: "A body scan gives measurements, not a size. Every brand charts its sizes differently, and a jacket fits differently from a swim short.",
    },
    {
      title: "My role",
      text: "Bodygram's scanner supplies the body measurements. I own the platform's codebase end to end: the fit rules and engine, the recommendation API, the shopper flow, the Shopify widget and the deployment.",
    },
    {
      title: "Outcome",
      // The one place this figure appears: opens of the fit tool, never "scans", "users" or "used".
      text: "190+ shoppers opened the fit tool since the August launch with Hajruss.",
    },
  ],
  hero: {
    shots: [images.kbtProduct, images.kbtSizeResult],
    caption: "Where it starts, “Find my size” on a Hajruss product page, and the result after one scan.",
  },
  headings: {
    how: "Every brand's chart, converted to one exact form",
    rebuilt: "Rebuilt the engine around 28 garment types",
    hard: "Size charts read exactly, not approximately",
    tested: "5,000+ tests, 9–14 ms at p95",
    going: "Shopify app in review; fit accuracy next",
  },
  // REVIEW(Tuleen): exact inch-to-cm conversion, mixed-unit charts refused, closest vs fit, the token cut.
  how: {
    points: [
      "Each brand's chart is converted to one form first: inches become centimetres with **exact decimal arithmetic**, and a chart that mixes units is refused.",
      "Every size is then checked against the garment's rules for the best size, a roomier option and the fit area by area. A size outside the range is called the closest size, never a fit; a missing measurement or undeclared fabric gets no size.",
      "When a security review found the scan token could read a shopper's result for a year, I cut it to 30 minutes and to creating scans only.",
    ],
    flow: {
      label: "How a scan becomes a size",
      groups: [
        {
          label: "Bodygram",
          kind: "theirs",
          steps: [
            { title: "Scan", text: "On the shopper's phone" },
            { title: "Body measurements", text: "Chest, waist, hip, thigh, bicep…" },
          ],
        },
        {
          label: "Built by me",
          kind: "mine",
          steps: [
            { title: "Garment fit rules", text: "Per garment type, from the brand's size chart" },
            { title: "Size + fit per area", text: "Best size, a roomier option, fit by area; one tap back to the product" },
          ],
          branch: {
            after: 0,
            title: "No safe answer",
            text: "A missing measurement or an unsafe chart gets no size.",
          },
        },
      ],
    },
  },
  // REVIEW(Tuleen), all of it: the inherited ±0.5 cm engine (written before I joined, per git history),
  // 5 categories and 28 subtypes, the three area roles, lengths in cm, the 24-measurement registry, and
  // the research method.
  rebuilt: {
    points: [
      "The engine I inherited compared every measurement with one fixed ±0.5 cm tolerance, whatever the garment, when real garment ease is many times wider.",
      "I paused feature work and rebuilt it around **garment types**: 5 categories and 28 subtypes, abayas and thobes included. The areas that matter for a garment decide the size, others only rank it, and lengths show a cm difference instead of a fit word.",
      "A measurement registry ties each body measurement to its landmark, so mid-thigh is never compared with thigh.",
      "The rules come from two independent research reports on how garments are categorised and constructed, Gulf garments included, compared against each other, with each claim checked against published standards and peer-reviewed sources. They stay marked provisional until real fit results confirm them.",
    ],
    flow: {
      label: "The fit rules, before and after",
      groups: [
        {
          label: "Inherited version",
          kind: "theirs",
          steps: [{ big: "±0.5 cm", title: "One tolerance", text: "For every area of every garment" }],
        },
        {
          label: "Rebuilt",
          kind: "mine",
          facets: true,
          steps: [
            { big: "28", title: "Garment subtypes", text: "In 5 categories, abayas and thobes included" },
            { big: "3 roles", title: "For each body area", text: "Decides the size, ranks only, or shown in cm" },
            { big: "24", title: "Registered measurements", text: "Each tied to its landmark: mid-thigh is never thigh" },
          ],
        },
      ],
    },
  },
  // REVIEW(Tuleen): the half-chest rule and its test, the test counts and the local k6 result.
  worked: {
    title: "Half a chest isn't a chest.",
    steps: [
      { label: "Input", text: "A brand's chart row reads “½ chest”: the garment measured flat, e.g. 50 cm." },
      { label: "Rule", text: "Double it only if the row is a flat width and the brand has declared the garment woven, non-stretch and how it was measured." },
      { label: "Result", text: "A woven shirt becomes a 100 cm chest to compare with the scan. Stretch, a wrap front or an unknown fabric: the chart is refused, and those pieces get no size until the brand says how they're made." },
      { label: "Rejected", text: "Doubling every “½” row. On a knit or wrap top the flat width isn't the real size, so the answer would be wrong with no warning." },
    ],
    tests:
      "A table-driven test tries each unsafe case (high stretch, a wrap front, an elastic waist) and expects the chart to be refused. It's one of 5,000+ automated tests; the last full run passed 5,336 with none failing. A local k6 load test at about 5 new shoppers a second answered in 9–14 ms at p95.",
    limits:
      "The tests prove the engine follows its rules. Whether the rules give the right size isn't validated yet: there's no fit ground truth today, and collecting it comes next.",
  },
  // REVIEW(Tuleen), the whole section: the Shopify app in review, "How did it fit?" off until a brand turns
  // it on, and the three planned items (none exists as a product; nothing here claims a model or scanner).
  going: {
    items: [
      {
        status: "built",
        title: "Shopify app",
        text: "works end to end on our demo store and is in Shopify's app review; next comes the first Shopify brand.",
      },
      {
        status: "built",
        title: "“How did it fit?”",
        text: "a question after purchase, off until a brand switches it on.",
      },
      {
        status: "planned",
        title: "KBT AI",
        // TODO(Tuleen): confirm.
        text: "a model that learns from real fit results, tested in shadow mode, where shoppers never see it, before it ranks anything live. The rules stay in charge: it may only choose among sizes they allow.",
      },
      {
        status: "planned",
        title: "KBT Scan",
        // TODO(Tuleen): confirm.
        text: "our own body scanner, estimating body shape from phone photos by fitting a 3D body model, so we rely less on a third-party scanner. Licences for body models are a known constraint.",
      },
      {
        status: "planned",
        title: "AI try-on",
        text: "showing how a garment looks on the shopper's own body.",
      },
    ],
  },
  // The Shopify app on KBT's own demo store (a fictional label, nothing for sale); the result is the
  // widget's built-in example, labelled "not a real shopper" on screen.
  widget: {
    caption: "The Shopify app on our demo store, a fictional label with nothing for sale. The result is the app's built-in example, not a real shopper.",
    shots: [
      {
        src: "/kbt/widget-store.webp",
        alt: "A product page in KBT's demo Shopify store, with a Find my size button under the size picker",
        width: 364,
        height: 630,
      },
      {
        src: "/kbt/widget-intro.webp",
        alt: "The fit window's first screen: scan with your phone, or skip the scan and see an example",
        width: 368,
        height: 637,
      },
      {
        src: "/kbt/widget-result.webp",
        alt: "An example result in the fit window: size M, with a 3D figure marking the chest and neck as good fits",
        width: 750,
        height: 1297,
      },
    ],
  },
  stack: "Next.js · TypeScript · PostgreSQL · Prisma · Bodygram · Shopify · WebAuthn · k6 · AWS",
  stackNote: "In the Hajruss launch, KBT keeps no scan images or body measurements, only anonymous scan events.",
  next: { label: "Fiddlie", href: "/fiddlie" },
  live: { label: "Try the Hajruss launch", href: liveKbtUrl },
};
