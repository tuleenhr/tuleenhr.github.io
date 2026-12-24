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
  ogAlt: "Tuleen Rowaihy, software engineer and co-founder, beside KBT's “How it fits” screen on a lilac panel.",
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

/** A public place to try KBT. The buttons and the QR code show only while this is set. */
const kbtLive = null as { label: string; href: string } | null;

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
      // What I built: the Tidy Up dialog (formats, the day-first toggle, Apply only after a preview),
      // its options, and currency conversion with Frankfurter rates. Not merged upstream.
      // comments, and reviews recorded in design.md (#35, #37, #40). Not merged upstream.
      title: "Tidy Up for OpenRefine",
      description:
        "In OpenRefine's Java codebase I built Tidy Up's dialog, from picking a format to the preview, and currency conversion, through reviewed pull requests. It reformats messy dates, prices and temperatures.",
      stack: ["Java", "Duckling", "Docker"],
      label: "Team project · UCSD · 2026 · not merged upstream",
      // A public copy of the team's repo.
      href: "https://github.com/tuleenhr/openrefine-tidy-up",
    },
    {
      // The course repo is private, so no link.
      title: "Did legal cannabis stores cut opioid deaths?",
      // REVIEW(Tuleen): what I did (the main estimate and its pre-trend check).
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
      // REVIEW(Tuleen): my part: the heat map (inverse-distance weighting for empty cells, smoothing, the
      // colour scale and legend) and the year-by-year animation. The public repo holds only the course
      // starter code, so no link.
      description:
        "I built the heat map for our London air-pollution explorer: it fills gaps between data points by inverse-distance weighting, smooths them into a colour scale, and animates 2018–2023 year by year.",
      stack: ["Java", "JavaFX"],
      label: "Team project · King's · 2025",
      href: null,
    },
  ] satisfies Project[],
};

/* ---------- Featured work ---------- */

export const work = {
  number: "01",
  heading: "Featured work",
  stackLabel: "Built with",
  kbt: {
    id: "kbt",
    /** Handwritten, under the phone. */
    figureNote: "every size, compared",
    figureCaption: "Shown on Fernhill, a sample store.",
    title: "KBT",
    /** The card leads with this, not a number. */
    status: "Launched with Hajruss, August 2026",
    /** Said in the heading, before the coloured panel does. */
    kind: "garment fit engine",
    /** The bold line above the body: what KBT does, on first read. */
    headline: "One phone scan, the right size for every garment.",
    role: "Co-founder & CTO",
    dates: "Mar 2026 – now",
    // The button is called “Find my size” everywhere.
    body: "Brands add a “Find my size” button to their product pages. Shoppers scan once with their phone and see how each size fits, area by area. It launched with Hajruss, a Saudi menswear brand, and it's ready for the next Shopify brand.",
    /** body, shortened for phones. */
    bodyShort: "Brands add a “Find my size” button; shoppers scan once with their phone. Launched with Hajruss, and ready for the next Shopify brand.",
    /** One concrete engineering line. */
    // REVIEW(Tuleen): pick this or "I built the fit engine and platform behind it: per-garment rules for 28
    // subtypes, 5,000+ tests, 9–14 ms at p95."
    engineering: "I rebuilt the fit engine: from one ±0.5\u00a0cm tolerance to rules for 28 garment types, reading each brand's chart exactly.",
    // The opens figure lives only in the case study's overview: no number on the home card.
    stack: ["Next.js", "PostgreSQL", "AWS"],
    story: { label: "Open the case study", href: "/kbt" },
    live: kbtLive,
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

/** A short silent loop: MP4 (and WebM where there is one), with a poster for reduced motion. */
export type Clip = { mp4: string; webm?: string; poster: string; width: number; height: number; label: string };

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
  built: "Built",
  planned: "Planned",
  builtWith: "Built with",
  next: "Next case study",
  qr: "Scan to try it on your phone",
  enlarge: "Enlarge",
  tapToEnlarge: "Tap to enlarge",
  close: "Close",
  play: "Play",
  pause: "Pause",
  recording: "Screen recording · sample data",
};

export const fiddlieCase: CaseBase & {
  hero: { shot: Shot; caption: string };
  headings: { decision: string; rule: string; tested: string; bug: string; how: string; underneath: string };
  decision: { lead: string; steps: WorkedStep[]; tests: string; bug: string; flow: Flow };
  how: {
    steps: { id: string; title: string; text: string; shot?: Shot; clip?: Clip; demo?: boolean; caption?: string }[];
    underneath: string[];
  };
} = {
  backHref: "/#fiddlie",
  eyebrow: "Case study · Fiddlie",
  heading: "Fiddlie's client portal, built alone in six weeks.",
  summary:
    "One app where a London product studio runs its projects, and each client follows progress and gives feedback.",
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
    caption: "What a client sees. Sample project.",
  },
  headings: {
    decision: "Clients can't see each other's work, enforced by the database",
    rule: "How the rule works, and what I rejected",
    tested: "How it's tested",
    bug: "The bug the tests caught",
    how: "From a proposal PDF to a live plan, no AI",
    underneath: "Built so it doesn't break",
  },
  // REVIEW(Tuleen): the access rule (the projects policy in the first migration), the pgTAP and Vitest
  // counts, and the 204 story.
  decision: {
    lead: "A client can only read projects that belong to their company. Postgres checks this on every query, so even a page with a bug can't show another company's work.",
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
    // Each of the founder's requests sits with its step, once.
    steps: [
      {
        id: "how-import",
        title: "From proposal to plan",
        // REVIEW(Tuleen): PDF.js text extraction and the table rules in the proposal importer; no AI.
        text: "A proposal's milestone table becomes a draft plan, using fixed rules rather than AI. The team reviews it before anything is created.",
        // Recorded on a local copy of the handover code with seeded sample accounts and a made-up proposal.
        clip: {
          mp4: "/fiddlie/fiddlie-clip.mp4",
          webm: "/fiddlie/fiddlie-clip.webm",
          poster: "/fiddlie/fiddlie-clip-poster.jpg",
          width: 1280,
          height: 800,
          label: "Screen recording: a sample proposal PDF becomes a plan, a milestone is dragged to run alongside another, and a pin is added to a file",
        },
        caption: "Screen recording · sample data",
      },
      {
        id: "how-lanes",
        title: "Lanes",
        text: "The founder pointed out that milestones often happen at the same time. I built parallel lanes, with drag-to-reorder, autosave and undo.",
        demo: true,
        caption: "Rebuilt here with sample milestones.",
      },
      {
        id: "how-feedback",
        title: "Pins and versions",
        text: "Clients needed to point at the exact part they meant. I added pins on images and PDFs, and a version history for files.",
        shot: {
          src: "/fiddlie/fiddlie-pin-focus.jpg",
          alt: "A sensor board render, version 1, with annotation pin 1 on its main chip",
          width: 886,
          height: 560,
          full: {
            src: "/fiddlie/fiddlie-pin.jpg",
            alt: "Fiddlie's feedback view for a sensor board render: the image with pin 1 on the chip, and the pinned change request in the feedback list",
            width: 1600,
            height: 920,
          },
        },
        caption: "Pin 1 on version 1 of a file. Sample project.",
      },
      {
        id: "how-handover",
        title: "Handover",
        text: "The founder wanted the portal to cover the end of a project too. One flow brings the final deliverables together for the client.",
        shot: {
          src: "/fiddlie/fiddlie-handover-focus.jpg",
          alt: "Fiddlie's handover tab: “handover complete”, and the checklist with All primary deliverables delivered (Assembly guide, Enclosure CAD)",
          width: 720,
          height: 355,
          full: {
            src: "/fiddlie/fiddlie-step-handover.jpg",
            alt: "Fiddlie's deliverables tab for the Design review milestone: handover complete, all handed over, with the handover checklist",
            width: 1400,
            height: 787,
          },
        },
        caption: "The handover checklist. Sample project.",
      },
    ],
    // REVIEW(Tuleen): revision-checked moves, direct-to-storage uploads, invites and roles, activity triggers.
    underneath: [
      "PDFs are read in the browser with PDF.js; a scanned PDF falls back to pasted text.",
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

/** One of the size tool's loops, cropped to the phone's screen. */
const loop = (name: string, label: string): Clip => ({
  mp4: `/kbt/loop-${name}.mp4`,
  poster: `/kbt/loop-${name}.webp`,
  width: 540,
  height: 1164,
  label,
});

/** One of the Made-to-Measure loops, cropped to the laptop's screen. */
const mtmLoop = (name: string, label: string, height = 782, width = 1200): Clip => ({
  mp4: `/kbt/mtm-${name}.mp4`,
  poster: `/kbt/mtm-${name}.webp`,
  width,
  height,
  label,
});

export const kbtCase: CaseBase & {
  live: { label: string; href: string } | null;
  hero: { clip: Clip; clipName: string; shot: Img; caption: string };
  tool: { lead: string; loops: { clip: Clip; title: string; text: string }[] };
  mtm: {
    lead: string;
    client: { shot: Img; title: string; text: string };
    tailor: { clip: Clip; title: string; text: string };
    /** Folded under the section: the whole demo, then the other screens. */
    demo: Clip;
    measurements: { shot: Img; title: string; text: string };
    more: { clip: Clip; title: string; text: string }[];
  };
  headings: { tool: string; mtm: string; mtmDemo: string; mtmMore: string; howMore: string; rebuilt: string; rebuiltMore: string; hard: string; hardMore: string; tested: string; going: string; goingMore: string };
  /** Folded under the size-chart section. */
  how: { points: string[]; flow: Flow };
  rebuilt: { lead: string; points: string[]; flow: Flow };
  worked: { title: string; lead: string; flow: Flow; steps: WorkedStep[]; tests: string };
  going: {
    lead: string;
    /** `more` is the longer description, behind the section's detail line. */
    items: { status: "built" | "planned"; title: string; text: string; more?: string }[];
  };
  widget: { caption: string; shot: Img };
} = {
  backHref: "/#kbt",
  eyebrow: "Case study · KBT",
  heading: "A fit engine that turns one phone scan into a size for every garment.",
  summary:
    "KBT gives fashion brands a “Find my size” button: shoppers scan once with their phone and get their size for every piece. It launched with Hajruss, a Saudi menswear brand, in August 2026.",
  meta: ["Co-founder & CTO", "Mar 2026 – now"],
  title: "KBT fit engine · Tuleen Rowaihy",
  metaDescription:
    "The fit engine I built at KBT turns one phone scan into a size for every garment, from each brand's own size chart. Launched with Hajruss in August 2026.",
  glance: [
    { value: "Aug 2026", label: "launched with Hajruss" },
    { value: "28", label: "garment subtypes" },
    { value: "5,000+", label: "automated tests" },
    { value: "9–14 ms", label: "p95 in a local load test" },
  ],
  facts: [
    {
      title: "Problem",
      text: "A body scan gives measurements, not a size, and every brand charts its sizes differently.",
    },
    {
      title: "My role",
      text: "I own the codebase end to end: fit engine, API, shopper flow, Shopify widget and deployment. Bodygram supplies the scan.",
    },
    {
      title: "Outcome",
      // The one place this figure appears: opens of the fit tool, never "scans", "users" or "used".
      text: "190+ shoppers opened the fit tool in the launch with Hajruss. KBT is ready for the next Shopify brand.",
    },
  ],
  // Shown on Fernhill, a made-up store, with an example body.
  hero: {
    clip: loop("find", "A shopper taps “Find my size” on a shirt, a tape measures an example body, and size M is added to the cart"),
    clipName: "Find my size, start to finish",
    shot: {
      src: "/kbt/your-size.webp",
      alt: "The result on a white shirt: “Your size is M. It may feel a little snug at the upper arm”, with Add size M to cart and How it fits",
      width: 760,
      height: 1606,
    },
    caption: "Shown on Fernhill, a sample store.",
  },
  tool: {
    lead: "Shoppers see how each area fits before they buy, and compare every size. Shown on a sample store, with an example body.",
    loops: [
      {
        clip: loop("scan", "A red measuring tape winds round a 3D figure, then closes round its chest"),
        title: "Measure",
        text: "A body scan becomes measurements.",
      },
      {
        clip: loop("fits", "The How it fits screen: each area is tapped in turn, and the tape moves to it. Chest, neck and shoulders are just right, the upper arm is snug, the sleeves are the right length"),
        title: "Explain",
        text: "The fit of each area, and which ones decide the size.",
      },
      {
        clip: loop("compare", "The Compare sizes screen moves from M to S, XS, L and XL, and each area slides between too tight and too big"),
        title: "Compare",
        text: "Every size, from too tight to too big.",
      },
    ],
  },
  // REVIEW(Tuleen): what the tailor's and the client's pages do. The tailor, the clients and the numbers are made up.
  mtm: {
    lead: "Made-to-Measure is KBT for tailors. The tailor sends a link, the client scans with their phone, and the measurements arrive on the tailor's screen. Shown with a sample tailor and sample clients.",
    client: {
      shot: {
        src: "/kbt/mtm-scan.webp",
        alt: "The client's phone after the scan: “Stand easy. The scan is done. This usually takes under 30 seconds.”, with a red measuring tape winding round a figure",
        width: 760,
        height: 1606,
      },
      title: "The client",
      text: "scans once from the front, and once from the side.",
    },
    tailor: {
      clip: mtmLoop(
        "tailor",
        "The tailor opens a client's measurements. The tape moves to each place on a figure, then the tailor types their own hip girth, 100.5 cm, beside the scan's 99.8 cm, and the page marks the tailor's as in use",
        886,
        1360,
      ),
      title: "The tailor",
      text: "can add their own number. Both are kept, and the page shows which one is in use.",
    },
    demo: mtmLoop(
      "demo",
      "The full Made-to-Measure demo, silent, with captions on screen: the tailor sends a link, the client agrees, gives a few details and scans from the front and side, then the tailor opens the measurements, adds their own number and prints the sheet",
      900,
      1600,
    ),
    measurements: {
      shot: {
        src: "/kbt/mtm-client.webp",
        alt: "The client's phone: a waist girth of 84.8 cm, with a red tape round a figure's waist and the other measurements listed beside it",
        width: 760,
        height: 1606,
      },
      title: "The client's measurements",
      text: "show each number, and where it's taken.",
    },
    more: [
      {
        clip: mtmLoop("note", "The tailor opens a client and writes a note, “Horn buttons, not plastic”, and it's saved"),
        title: "Notes",
        text: "stay with the client, next to the measurements.",
      },
      {
        clip: mtmLoop("scans", "The tailor opens a client's scan from June, the page says there's a newer one, and one click goes back to it"),
        title: "Earlier scans",
        text: "stay open to compare, and the page says when there's a newer one.",
      },
      {
        clip: mtmLoop("sheet", "The printed sheet: a client's measurements, numbered on drawings of the front and back, with notes switched on and off"),
        title: "The workroom sheet",
        text: "prints every number with where it's taken, with or without the notes.",
      },
    ],
  },
  headings: {
    tool: "See how it fits, not just which size",
    mtm: "The same scan, for made-to-measure",
    mtmDemo: "Watch the full demo (57 seconds)",
    mtmMore: "The client's measurements, notes and the workroom sheet",
    howMore: "From scan to size, step by step",
    rebuilt: "Rebuilt the engine around 28 garment types",
    rebuiltMore: "What changed, and where the rules come from",
    hard: "Size charts read exactly, not approximately",
    hardMore: "The rule, and what I rejected",
    tested: "5,000+ tests, 9–14 ms at p95",
    going: "Ready for the next brand",
    goingMore: "More on KBT AI and KBT Scan",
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
    lead: "The engine I inherited used one fixed ±0.5\u00a0cm tolerance for every measurement, whatever the garment. I rebuilt it so each garment type has its own rules.",
    points: [
      "Real garment ease is many times wider than ±0.5\u00a0cm, so I paused feature work for the rebuild.",
      "The areas that matter for a garment decide the size, others only rank it, and lengths show a cm difference instead of a fit word.",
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
    lead: "Some charts list “½ chest”: the garment measured flat. Doubling it works for a woven shirt, but gives a wrong size on a stretch or wrap top. So the engine doubles only when the brand has said how the garment is made.",
    flow: {
      label: "The same chart row, two answers",
      groups: [
        {
          label: "The chart says",
          kind: "theirs",
          steps: [{ big: "50\u00a0cm", title: "½ chest", text: "The garment measured flat" }],
        },
        {
          label: "The engine answers",
          kind: "mine",
          facets: true,
          steps: [
            { big: "100\u00a0cm", title: "Woven, non-stretch", text: "Doubled, then compared with the scan" },
            { big: "No size", title: "Stretch, wrap or unknown", text: "Until the brand says how it's made" },
          ],
        },
      ],
    },
    steps: [
      { label: "Input", text: "A brand's chart row reads “½ chest”: the garment measured flat, e.g. 50 cm." },
      { label: "Rule", text: "Double it only if the row is a flat width and the brand has declared the garment woven, non-stretch and how it was measured." },
      { label: "Result", text: "A woven shirt becomes a 100 cm chest to compare with the scan. Stretch, a wrap front or an unknown fabric: the chart is refused, and those pieces get no size until the brand says how they're made." },
      { label: "Rejected", text: "Doubling every “½” row. On a knit or wrap top the flat width isn't the real size, so the answer would be wrong with no warning." },
    ],
    tests:
      "A table-driven test tries each unsafe case (high stretch, a wrap front, an elastic waist) and expects the chart to be refused. It's one of 5,000+ automated tests; the last full run passed 5,336 with none failing. A local k6 load test at about 5 new shoppers a second answered in 9–14 ms at p95.",
  },
  // REVIEW(Tuleen), the whole section: what's built (the Shopify app, the Zid connection, "How did it fit?")
  // and what's planned (Salla, KBT AI, KBT Scan, AI try-on; none of these exists as a product yet).
  going: {
    // Fit accuracy isn't measured yet: that stays in plain view, never only in a folded part.
    lead: "KBT fits into a brand's own store and takes on its look. Each new brand also brings real fit results, which will show how accurate the sizes are.",
    items: [
      {
        status: "built",
        title: "Shopify app",
        text: "puts “Find my size” in a brand's own store",
      },
      {
        status: "built",
        title: "Zid",
        text: "the same button, built for the Saudi store platform",
      },
      {
        status: "built",
        title: "“How did it fit?”",
        text: "a question after purchase that each brand can turn on",
      },
      {
        status: "planned",
        title: "Salla",
        text: "the next store platform, with the same button",
      },
      {
        status: "planned",
        title: "KBT AI",
        // TODO(Tuleen): confirm.
        text: "learns from real fit results, within the rules",
        more: "A model that learns from real fit results, tested in shadow mode, where shoppers never see it, before it ranks anything live. The rules stay in charge: it may only choose among sizes they allow.",
      },
      {
        status: "planned",
        title: "KBT Scan",
        // TODO(Tuleen): confirm.
        text: "our own body scanner",
        more: "Our own body scanner, estimating body shape from phone photos by fitting a 3D body model, so we rely less on a third-party scanner. Licences for body models are a known constraint.",
      },
      {
        status: "planned",
        title: "AI try-on",
        text: "the garment on the shopper's own body",
      },
    ],
  },
  // Three made-up stores.
  widget: {
    caption: "One tool, three sample stores: it takes on each store's colours, fonts and shapes.",
    shot: {
      src: "/kbt/three-stores.webp",
      alt: "The same “Find your size” screen in three made-up stores: Fernhill in black and red, Calder Row in navy with rounded buttons, and Vetch in olive with a serif font",
      width: 1600,
      height: 1052,
    },
  },
  stack: "Next.js · TypeScript · PostgreSQL · Prisma · Bodygram · Shopify · WebAuthn · k6 · AWS",
  stackNote: "In the Hajruss launch, KBT kept no scan images or body measurements, only anonymous scan events.",
  next: { label: "Fiddlie", href: "/fiddlie" },
  live: kbtLive,
};
