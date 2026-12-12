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
  school: [
    { name: "King's College London", detail: "BSc Computer Science with Management, 2028" },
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
      short:
        "Every morning it turns my inbox, calendar and deadlines into one paragraph and up to three priorities, and plain-language requests like “block two hours tomorrow morning” become calendar events.",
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
      // TODO(Tuleen): what you built (one sentence, so this tile matches the others' 25–30 words).
      description:
        "Air pollution across 30+ London boroughs, shown as heat maps and charts over time.",
      stack: ["Java", "JavaFX"],
      label: "2025",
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
  myPartLabel: "My part",
  kbt: {
    id: "kbt",
    /** Handwritten, by the fit figure's S / M / L control. */
    figureNote: "pick a size",
    title: "KBT",
    status: "Launched with Hajruss",
    role: "Co-founder & CTO",
    dates: "Mar 2026 – now",
    // The button is called “Find my size” everywhere.
    body: "Brands add a “Find my size” button; shoppers scan once with their phone and get their size, area by area, for each piece. We launched with Hajruss, a Saudi menswear brand.",
    myPart:
      "I lead product and engineering. Bodygram's scanner supplies the body measurements; I built what turns them into a size: the fit engine, which compares them with each brand's size chart using per-garment fit rules, plus the platform API, the shopper flow and the AWS deployment. The Shopify app is built and ready to launch.",
    /** body, shortened for phones. */
    bodyShort: "Brands add a “Find my size” button. Launched with Saudi menswear brand Hajruss.",
    /** The home card's version of myPart (the full one is on /kbt). */
    myPartShort: "I lead product and engineering, and built the fit engine, the platform API and the Shopify widget.",
    /** myPartShort for phones (the role line above already says CTO). */
    myPartPhone: "I built the fit engine, the platform API and the Shopify widget.",
    // Tuleen's figure: shoppers who opened the fit tool, not completed scans (KBT's facts doc: opens are
    // never called scans or "used"). The test count stays in the case study only.
    stat: { value: "190+ shoppers opened the fit\u00a0tool", label: "since the August launch" },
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
      "In my summer internship I built a client portal for a London product studio. It turns a proposal PDF into a project plan to review, and ties every comment to the exact file version, so feedback never lands on the wrong draft.",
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
    tagline: "22 tools across 19+ data sources.",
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
      label: "Real results",
      opens: "stores open",
      /** Axes, from modules/analysis.py. */
      caption: "Change in opioid death rate vs states without legal sales, by year. Lines: 95% intervals.",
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
        ["3/12/26", "2026-03-12"],
        ["12 Mar 2026", "2026-03-12"],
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
  body: "My favourite part of building is the bit before the code: working out what someone actually needs. Most of what I build starts as a small annoyance in my own life. Off the clock I'm baking, planning a trip, or halfway through a film.",
  /** body, shortened for phones. */
  bodyShort: "My favourite part of building is working out what someone actually needs, before any code. Off the clock I'm baking, planning a trip, or halfway through a film.",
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
  languages: "English and Arabic · learning Mandarin and French",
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

/** A box in a "How it works" diagram. */
export type FlowStep = { title: string; text: string };

/**
 * A "How it works" diagram, read top to bottom: groups of steps (e.g. Bodygram's part, then mine). A group
 * can open with a boundary line (Fiddlie: row-level security) and one step can branch off to the side
 * (KBT: refuse instead of guessing).
 */
export type Flow = {
  label: string;
  groups: {
    label: string;
    /** "theirs" draws the group plain (a supplier's part); "mine" in the project colour. */
    kind: "theirs" | "mine";
    /** A dashed line before the group, with this text. */
    boundary?: string;
    steps: FlowStep[];
    branch?: { after: number; title: string; text: string };
  }[];
};

export type CaseStudy = {
  backHref: string;
  eyebrow: string;
  heading: string;
  /** One or two sentences under the headline. */
  summary: string;
  /** The facts row under the summary: role · dates · status. */
  meta: string[];
  /** Overview: problem · my role · outcome. The only place the outcome appears. */
  facts: { title: string; text: string }[];
  how: {
    /** 2–4 sentences. */
    text: string[];
    flow: Flow;
    /** Fiddlie: what each step is for, in Tuleen's words (from the founders' feedback). */
    why?: { title: string; text: string }[];
    /** One sentence folding in the strongest "also built" items. */
    also?: string;
  };
  /** One decision traced end to end: input → rule → result → the alternative I rejected, and how it's tested. */
  worked: { title: string; steps: { label: string; text: string }[]; tests: string };
  challenges: { title: string; text: string }[];
  /** A short story of something that broke. Left out until Tuleen picks one (KBT). */
  wentWrong?: { title: string; text: string };
  stack: string;
  /** Optional muted line under the stack. */
  stackNote?: string;
  next: { label: string; href: string };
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
  howItWorks: "How it works",
  whyLabel: "Why each part exists",
  hardProblem: "One hard problem",
  alsoHard: "Also hard",
  tested: "How it's tested",
  wentWrong: "What went wrong",
  whatsNext: "What's next",
  notLive: "Shopify app: ready to launch",
  builtWith: "Built with",
  next: "Next case study",
};

export const fiddlieCase: CaseStudy & { demoCaption: string } = {
  backHref: "/#fiddlie",
  eyebrow: "CASE STUDY · FIDDLIE",
  // Round 4 default, until Tuleen picks (options in the round-4 summary).
  heading: "A client portal, from proposal to handover.",
  summary:
    "For Fiddlie, a London product and innovation studio: one app where the studio runs projects and its clients follow progress and give feedback.",
  meta: ["Software engineering intern", "Sole developer", "6 weeks, summer 2026"],
  metaDescription:
    "A client portal I built alone in six weeks for Fiddlie, a London product studio: proposal PDF to project plan, feedback on file versions, handover.",
  facts: [
    {
      title: "Problem",
      text: "Client work was scattered across email, shared drives and PDFs.",
    },
    {
      title: "My role",
      text: "Sole developer, from database design to deployment: the schema and access rules, the studio and client sides, and file storage, working directly with the founder.",
    },
    {
      title: "Outcome",
      text: "Handed over in six weeks. The team can run it without me, and plans to launch it to clients in early 2027.",
    },
  ],
  how: {
    // REVIEW(Tuleen): from lib/pdf-text.ts, lib/proposal-pdf.ts (extractTaskTables, the no-table warning) and
    // components/projects/team/ProposalImport.tsx on feature/proposal-extraction-prod. No AI is involved.
    text: [
      "A proposal PDF is read in the browser with PDF.js and fixed rules, not AI: each “tasks & milestones” table is split into columns by position, and the team reviews and edits the result before anything is created. If a PDF is a scanned image or has no such table, they paste the text instead.",
    ],
    // Tuleen's own words (round 4), trimmed only for length, each tied to its step.
    why: [
      {
        title: "Plan in lanes",
        text: "The founders pointed out that project milestones often happen at the same time, so a single linear timeline didn't reflect how their team worked. I built workstream lanes that support parallel milestones, then added drag-to-reorder with autosave and undo so the schedule was easy to change.",
      },
      {
        title: "Feedback",
        text: "The founders said clients needed to point to a specific part of an image or PDF when giving feedback. I added annotation pins so comments could be tied to the exact place being discussed.",
      },
      {
        title: "Revisions",
        text: "They needed a clearer record of how deliverables changed during review. I added file version history so the team and client could follow revisions.",
      },
      {
        title: "Handover",
        text: "They wanted the portal to support the end of a project, not just its progress. I built a handover flow that brings the final deliverables together for the client.",
      },
    ],
    also: "I also built invite-only accounts with team roles, an activity feed driven by database triggers, and project versions (V1, V2).",
    // REVIEW(Tuleen): every box is from the repo or the page copy (proposal-pdf.ts, StageTimeline.tsx,
    // 0001_init.sql's projects policy, 0015_feedback_domain.sql, 0025_deliverables.sql).
    flow: {
      label: "How a proposal becomes a project, and who sees what",
      groups: [
        {
          label: "Studio side",
          kind: "mine",
          steps: [
            { title: "Proposal PDF", text: "Read in the browser with PDF.js" },
            { title: "Workstreams, milestones, deliverables", text: "Extracted, then reviewed by the team" },
            { title: "Plan in lanes", text: "Parallel milestones, drag to reorder" },
          ],
        },
        {
          label: "Client side",
          kind: "mine",
          boundary: "Postgres row-level security: a client sees only their own company's projects",
          steps: [
            { title: "Their own projects", text: "Progress on the same timeline" },
            { title: "Feedback", text: "Pins tied to an exact file version" },
            { title: "Handover", text: "Final deliverables, locked to the agreed version" },
          ],
        },
      ],
    },
  },
  demoCaption: "The lanes' drag-to-reorder, rebuilt here with sample milestones.",
  // REVIEW(Tuleen): from supabase/migrations/0001_init.sql (the projects policy) and
  // docs/DESTRUCTIVE_ACTIONS_HISTORY_QA.md. Test counts from feature/proposal-extraction-prod:
  // 33 Vitest files with 359 cases; 15 pgTAP files planning 311 assertions.
  worked: {
    title: "Clients must never see each other's work.",
    steps: [
      { label: "Input", text: "A signed-in client asks for a project, from a page, a URL or the database API directly." },
      { label: "Rule", text: "Postgres row-level security: a client reads a project only if it belongs to their company; the studio team reads all." },
      { label: "Result", text: "Another company's project simply isn't there, even if a page or server action has a bug." },
      { label: "Rejected", text: "Checking access only in the app's code. Every new page and query would have to remember the check, and one miss leaks a client's work." },
    ],
    tests:
      "pgTAP tests sign in as one client and check they can't see another's projects or add feedback to them: 311 database assertions, alongside 359 Vitest tests.",
  },
  challenges: [
    {
      title: "Dragging without breaking the timeline",
      text: "every move is revision-checked in the database, so two edits can't collide and stages never leave a gap.",
    },
    {
      title: "Big design files, serverless host",
      text: "files go straight from the browser to storage, skipping server size limits.",
    },
  ],
  // Moved here from "How it's tested" (round 4).
  wentWrong: {
    title: "A delete that said yes",
    text: "Testing deletes as the wrong user, row-level security blocked them, but the API still answered 204, as if they had worked. Every delete now checks how many rows actually changed.",
  },
  stack:
    "Next.js 16 · TypeScript · Tailwind CSS · Supabase (Postgres, Auth, Storage, Realtime) · PDF.js · Vitest · pgTAP · Vercel",
  next: { label: "KBT", href: "/kbt" },
};

export const kbtCase: CaseStudy & {
  live: { label: string; href: string };
  whatsNext: string;
  widget: { caption: string; shots: Img[] };
  shot: Img;
} = {
  backHref: "/#kbt",
  eyebrow: "CASE STUDY · KBT",
  // Round 4 default, until Tuleen picks (options in the round-4 summary).
  heading: "I built the fit engine behind KBT.",
  summary:
    "KBT gives fashion brands a “Find my size” button: shoppers scan once with their phone and get their size for every piece. We launched with Hajruss, a Saudi menswear brand, in August 2026.",
  // KBT started in March 2026; the Hajruss launch was August 2026.
  meta: ["Co-founder & CTO", "Mar 2026 – now", "Launched with Hajruss, Aug 2026"],
  metaDescription:
    "The fit engine I built at KBT: one phone scan, a size for every piece, from each brand's own size chart. Launched with Hajruss in August 2026.",
  facts: [
    {
      title: "Problem",
      // REVIEW(Tuleen): the docs have no Hajruss-specific problem (returns, complaints), so this says what
      // had to be built instead of the generic "people order two sizes".
      text: "A body scan gives measurements, not a size. Every brand charts its sizes differently, and a jacket fits differently from a swim short, so each piece needs its own rules.",
    },
    {
      title: "My role",
      // Phase 11 wording, option B (picked by Tuleen).
      text: "Bodygram's scanner supplies the body measurements. I own the platform's codebase end to end: the fit rules and engine, the recommendation API, the shopper flow, the Shopify widget and the deployment.",
    },
    {
      title: "Outcome",
      // Tuleen's figure: opens of the fit tool, never "scans", "users" or "used". (KBT's Master Facts PDF of
      // 19 Nov has 119; 190+ is Tuleen's later figure.)
      text: "190+ shoppers opened the fit tool since the August launch with Hajruss.",
    },
  ],
  how: {
    // REVIEW(Tuleen): D-ENGINE-TIERS items 2–3, KBT-RECON-017 (exact inch-to-cm conversion, mixed units fail
    // closed), RECON-062 / D-SEC-FIX-01 / WIDGET-076 (token lifetime 1800 s, scans:create only).
    text: [
      "Each brand's chart is converted to one form first: inches become centimetres with exact decimal arithmetic, and a chart that mixes units is refused. Fit rules are set per garment type, so each size is checked only on the areas that matter for that piece.",
      "The hard rule is honesty. With a missing measurement or a fabric nobody has declared, the engine refuses instead of guessing, and a size outside the range is called the closest size, never a fit. 17 Hajruss products and 90 variant SKUs are matched to their rules.",
    ],
    also: "I also built the Shopify app, and after a security review found the scan token could read a shopper's result for a year, cut it to 30 minutes and creating scans only, behind a strict Content Security Policy.",
    // REVIEW(Tuleen): boxes from the page copy and lib/recommender-v2 / lib/onboarding.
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
            { title: "Size + fit per area", text: "Best size, a roomier option, fit by area" },
            { title: "Back to the brand", text: "One tap to the product, with the size" },
          ],
          branch: {
            after: 0,
            title: "Refuse instead of guessing",
            text: "Missing measurement or unsafe chart: no size. Rescan, or the brand declares how it's made.",
          },
        },
      ],
    },
  },
  shot: images.kbtSizeResult,
  // REVIEW(Tuleen): from lib/recommender-v2/chart-data.ts (V6, V12) and chart-units-v6.test.ts. The
  // 50 → 100 cm values are the test fixture's, shown as an example. What follows a refusal: validate.ts
  // marks the chart REFUSED, publish.ts leaves its products out, the widget answers NOT_AVAILABLE for
  // them, and onboarding review can only keep it unknown or reject it ("construction facts are the
  // brand's to declare"), so the brand has to declare the construction and resubmit. Hajruss's own charts
  // predate this check (RECON-017), so no Hajruss count is given.
  // k6: control/reports/RECON/KBT-LOAD-001-r2-report.md (27–28 Oct, local, Bodygram stubbed): at 5 new
  // shoppers/s on one instance, token p95 14 ms, recommendation p95 9 ms, CPU max 29%, 0 errors.
  worked: {
    title: "Half a chest isn't a chest.",
    steps: [
      { label: "Input", text: "A brand's chart row reads \u201c½ chest\u201d: the garment measured flat, e.g. 50\u00a0cm." },
      { label: "Rule", text: "Double it only if the row is a flat width and the brand has declared the garment woven, non-stretch and how it was measured." },
      { label: "Result", text: "A woven shirt becomes a 100\u00a0cm chest to compare with the scan. Stretch, a wrap front or an unknown fabric: the chart is refused, and those pieces get no size until the brand says how they're made." },
      { label: "Rejected", text: "Doubling every \u201c½\u201d row. On a knit or wrap top the flat width isn't the real size, so the answer would be wrong with no warning." },
    ],
    tests:
      "A table-driven test tries each unsafe case, such as high stretch, a wrap front or an elastic waist, and expects the chart to fail to load; it's one of 5,000+ automated tests (last full run: 5,336 passed, 0 failed). A local k6 load test at our rate limit, about 5 new shoppers a second, answered in 9–14\u00a0ms (p95) on one server using under a third of its CPU.",
  },
  // REVIEW(Tuleen): D-ENGINE-TIERS item 2 (closest vs fit), lib/widget/ticket.ts.
  challenges: [
    {
      title: "Mid-thigh isn't thigh",
      text: "the engine won't treat one scanner measurement as the other.",
    },
    {
      title: "Closest isn't a fit",
      text: "“closest available fit” and “nearest listed size, fit not verified” are kept apart, so the screen never overclaims.",
    },
  ],
  // What went wrong: left out until Tuleen picks a story (candidates in the round-4 summary).
  stack:
    "Next.js · TypeScript · PostgreSQL · Prisma · Bodygram · Shopify · WebAuthn · k6 · AWS",
  stackNote: "In the Hajruss launch, KBT keeps no scan images or body measurements, only anonymous scan events.",
  next: { label: "Fiddlie", href: "/fiddlie" },
  live: { label: "Try the Hajruss launch", href: liveKbtUrl },
  // REVIEW(Tuleen): Master Facts (19 Nov): "Built and working end to end, ready for our first Shopify pilot".
  // D-LAUNCH-02 (10 Dec): one unlisted public app, for Shopify review. "How did it fit?" is built behind
  // KBT_WIDGET_OUTCOMES_V1 (default off) and a per-brand switch (off), and is absent from production.
  whatsNext:
    "The Shopify app works end to end on our demo store. Next come Shopify's app review and our production setup, then the first Shopify brand; its post-purchase “How did it fit?” question is built, and stays off until then.",
  // The Shopify app on KBT's own demo store (a fictional label, nothing for sale). The first two screens
  // are frames from the 18 Nov demo recording (before the scan, so nobody is in them); the result is the
  // widget's built-in example from KBT-WIDGET-084, labelled "not a real shopper" on screen.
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
};
