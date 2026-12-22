// Site-wide content: identity, positioning, principles, career.

export const profile = {
  name: "Ganesh Gaikhe",
  role: "Product Design Lead",
  tagline: "Product design lead for regulated financial products",
  email: "ganesh.gaikhe90@gmail.com",
  location: "India · working with teams across India, the US, Africa and the GCC",
  domain: "https://ganeshgaikhe.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ganesh-gaikhe%F0%9F%87%AE%F0%9F%87%B3-54957a102/",
    medium: "https://ganesh-gaikhe90.medium.com/",
    podcast: "https://open.spotify.com/episode/5hkfTE7g0UYRbh5nFsnbZB",
  },
  // Drop your CV into src/assets/ and set this to its filename to show the download link.
  resume: null,
  responseTime: "I reply to every message within two working days.",
  availability: "Taking on a small number of independent engagements alongside my lead role.",
};

export const nav = [
  { href: "work/", label: "Work" },
  { href: "projects/", label: "Projects" },
  { href: "process/", label: "Process" },
  { href: "design-system/", label: "Design system" },
  { href: "freelance/", label: "Freelance" },
  { href: "writing/", label: "Writing" },
  { href: "about/", label: "About" },
];

export const hero = {
  eyebrow: "Hi, I'm Ganesh, a product design lead",
  title: ["I design the moments when people ", "trust you with their money."],
  rotate: ["a bank's first credit card", "a brand-new market", "a home insurance check", "a selfie that proves who you are"],
  lede: "Twelve years of banking, credit and insurance products, where one confusing screen costs real money and real trust. I bring the craft, and I keep the team, the deadline and the decisions moving.",
  proof: ["a small finance bank in India", "a retail bank in Southern Africa", "a US property insurer", "Winjit Technologies"],
};

// How I like to work, each tied to the project where it earned its place.
export const principles = [
  {
    n: "01",
    title: "Make the call, then keep it",
    body: "Endless feedback sinks more projects than hard problems do. So each week there's one review where everyone is heard, and after it the decisions stay made. The team gets to build on solid ground.",
    tradeoff: "The catch: a brilliant idea that turns up on Thursday waits a week.",
    proof: { label: "Seen at Mahali", slug: "mahali-market-entry" },
  },
  {
    n: "02",
    title: "Build the kit before the castle",
    body: "When a product runs to thousands of screens, drawing them is the easy bit. Keeping them consistent is the hard bit. So the shared building blocks come first.",
    tradeoff: "The catch: the first weeks look quiet, and it takes some nerve to defend that.",
    proof: { label: "Seen at Nivara", slug: "nivara-credit-card" },
  },
  {
    n: "03",
    title: "Let the evidence do the arguing",
    body: "Big calls get weighed the same way every time: what people showed us, what the business needs, what can be built, what the team can run, and what still works at scale. Opinions get quieter.",
    tradeoff: "The catch: it's slower than deciding in the room, and sometimes the prettier idea loses.",
    proof: { label: "Seen at Aster360", slug: "aster360-lumora" },
  },
];

// The moments teams call me in.
export const situations = [
  { n: "01", title: "A new market needs a product, fast", body: "Four weeks, two platforms, no brand yet and no design system to lean on.", slug: "mahali-market-entry", cta: "Mahali · four weeks" },
  { n: "02", title: "A bank builds something it never has", body: "A first product in a regulated space, where research steers and compliance sits at the table from day one.", slug: "nivara-credit-card", cta: "Nivara · a first credit card" },
  { n: "03", title: "A product family stops feeling like a family", body: "Six products, three platforms and no shared language, so every new feature costs twice.", slug: "aster360-lumora", cta: "Aster360 · two years" },
];

export const testimonials = [
  {
    quote: "Ganesh creates clarity where there is ambiguity. He challenges the team to think deeper, keeps everyone aligned to the customer problem, and never asks for a standard solution when a better one is possible.",
    who: "Rohan Mehra",
    what: "VP, Digital Banking",
    // Phrases drawn with an accent in the animated quote: a marker scrawl, a hand-drawn underline, a highlight.
    accents: [
      { phrase: "clarity", style: "scribble" },
      { phrase: "the customer problem", style: "under" },
      { phrase: "a better one is possible", style: "mark" },
    ],
  },
];

export const timeline = [
  { when: "2019 — now", org: "Winjit Technologies", role: "Product Design Lead", body: "Leading design for banks, lenders and insurers, from the first interview to the shipped product. The three case studies on this site happened here, along with Winjit's own identity and security products, IdentitySense and AuthSense." },
  { when: "2017 — 2019", org: "DIFADBIZ", role: "UX Designer", body: "Business and consumer web products, and more and more of the research and structure behind them." },
  { when: "2016 — 2018", org: "Digiperfect", role: "UX Designer", body: "Web and mobile products designed end to end, side by side with founders and small teams." },
  { when: "2014 — 2016", org: "Vajrakaya", role: "Junior UX Designer", body: "Where it started: interaction design, prototyping, and learning to design within someone else's constraints." },
];

export const capabilities = [
  { group: "Leading", items: ["Setting direction", "Team rhythm & rituals", "Bringing stakeholders along", "Running sprints", "Mentoring & crits", "Healthy design ops"] },
  { group: "Listening", items: ["Field research", "Turning interviews into insight", "Studying the competition", "Service blueprints", "Shaping what goes first", "Running workshops"] },
  { group: "Making", items: ["Design systems", "Information architecture", "Interaction & motion", "Prototyping", "Accessible design", "White-label theming"] },
  { group: "Worlds I know", items: ["Everyday banking", "Credit cards", "Payments & UPI", "Identity & KYC", "Home insurance", "Anything regulated"] },
];

export const aboutBio = [
  "I'm Ganesh. For over a decade I've designed the products people use to borrow, pay, save, prove who they are and protect their homes. It's work where a confusing screen costs real money and real trust, so I care a lot about getting the small moments right.",
  "The other half of my job happens away from the screen. A great product depends on choices like what makes the first release, when feedback stops, and whether the building blocks exist before the screens pile up. I enjoy owning those calls, and I like helping a team stay calm while we make them.",
  "I've been at Winjit Technologies since 2019, leading design for clients and for Winjit's own products. Before that I designed at DIFADBIZ, Digiperfect and Vajrakaya. I write about design and leadership on Medium, and take on a few independent projects each year.",
];

// Small "currently" notes for the About page. Keep them true.
export const currently = [
  { label: "Leading", text: "Product design at Winjit Technologies" },
  { label: "Writing", text: "Essays on design, speed and taste, on Medium" },
  { label: "Open to", text: "A few independent projects each year" },
];
