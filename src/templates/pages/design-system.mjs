import { page, esc, join, ctaBand } from "../layout.mjs";
import { systemDemo, tokenPanel, isoCollage, featureSplit } from "../blocks.mjs";

const principles = [
  { n: "01", title: "Building blocks first", body: "Colour, type, spacing, accessibility and layout come before any screens. The first weeks look quiet, and I’m happy to defend that.", proof: ["nivara-credit-card", "Nivara: what I'd lock even earlier"] },
  { n: "02", title: "The brand lives in the kit", body: "Colour, type and spacing reach every screen from one shared source. So a whole dark theme is a few changed values, not a redesign.", proof: ["mahali-market-entry", "Mahali: dark theme from a token change"] },
  { n: "03", title: "One product, many outfits", body: "Differences between markets and partners become settings. A new market or a new brand gets dressed up, not rebuilt.", proof: ["mahali-market-entry", "Mahali: four markets, one product"] },
  { n: "04", title: "Motion and moods live in the kit", body: "Transitions, errors, empty screens and loading are designed once, so they feel the same on Android, iOS and web.", proof: ["mahali-market-entry", "Mahali: motion inside the system"] },
  { n: "05", title: "Look after it like a product", body: "A kit needs an owner, a way to suggest changes, a record of what changed and regular quality checks. Without them it quietly falls apart.", proof: ["aster360-lumora", "Aster360: two years of care"] },
  { n: "06", title: "Measure it from day one", body: "Agree early how you’ll measure speed, rework and reach. The biggest gap in my Aster360 story is that nobody measured the starting point.", proof: ["aster360-lumora", "Aster360: the lesson"] },
];

const anatomy = [
  { t: "Tokens", d: "Colour, type, space, radius, elevation, motion. Semantic names on top of primitives." },
  { t: "Components", d: "Inputs, buttons, tables, cards, alerts, navigation, with every state." },
  { t: "Patterns", d: "Forms, filters, onboarding, capture, approvals: components working together." },
  { t: "Templates", d: "Dashboards, detail pages and flows, built to be extended." },
  { t: "Products", d: "Portals, apps, SDKs and white-label variants, all from one source." },
];

const coverage = [
  ["Mahali", "Retail banking app", "Android · iOS", "A brand from scratch, motion and a dark theme"],
  ["Nivara", "Credit card app", "Mobile", "Structure, colours and components across 30+ sections"],
  ["Aster360 & Lumora", "Insurance ecosystem", "Web · web app · mobile", "One kit across six products, cared for over two years"],
  ["IdentitySense", "KYC SDK", "Mobile · desktop", "A new brand per partner, with no new code"],
];

const colours = [
  { name: "Paper", token: "--paper", hex: "#fcfcfa", note: "Page background" },
  { name: "Ink", token: "--ink", hex: "#0b0b0c", note: "19.2:1 on paper" },
  { name: "Ink muted", token: "--ink-muted", hex: "#4f4f55", note: "7.9:1 on paper" },
  { name: "Ink subtle", token: "--ink-subtle", hex: "#66666d", note: "5.5:1 on paper · metadata" },
  { name: "Signal red", token: "--signal", hex: "#d71921", note: "5.0:1 on paper · links, focus, live dots" },
  { name: "Signal wash", token: "--signal-wash", hex: "#fbeaea", note: "Highlight surfaces" },
  { name: "Label grey", token: "--flare", hex: "#4f4f55", note: "7.9:1 on paper · section labels" },
];

const contrast = [
  ["Ink on paper", "#0b0b0c / #fcfcfa", "19.2:1", "AAA"],
  ["Ink muted on paper", "#4f4f55 / #fcfcfa", "7.9:1", "AAA"],
  ["Ink subtle on paper", "#66666d / #fcfcfa", "5.5:1", "AA"],
  ["Signal red on paper", "#d71921 / #fcfcfa", "5.0:1", "AA"],
  ["White on signal red", "#ffffff / #d71921", "5.2:1", "AA"],
  ["Paper on ink card", "#f4f4f1 / #0b0b0c", "17.9:1", "AAA"],
  ["Dark: label grey on ground", "#b4b4bd / #0d0d10", "9.4:1", "AAA"],
  ["Dark: text on ground", "#f1f1ee / #0d0d10", "17.1:1", "AAA"],
  ["Dark: signal red on ground", "#ff5a5f / #0d0d10", "6.4:1", "AA"],
];

const type = [
  ["Display", "--fs-display", "clamp(40 → 84px)", "font-family:var(--font-display);font-size:clamp(2rem,1.4rem + 2.6vw,3.25rem);font-weight:450;letter-spacing:-.03em;line-height:1", "Decide weekly."],
  ["Heading 2", "--fs-h2", "clamp(30 → 48px)", "font-family:var(--font-display);font-size:var(--fs-h2);font-weight:450;letter-spacing:-.025em;line-height:1.05", "Hold the decision."],
  ["Heading 3", "--fs-h3", "clamp(20 → 26px)", "font-family:var(--font-display);font-size:var(--fs-h3);font-weight:500", "The challenge map"],
  ["Lede", "--fs-lg", "18px", "font-size:var(--fs-lg);color:var(--text-muted)", "Research did not decorate this brief. It changed it."],
  ["Body", "--fs-md", "16px", "font-size:var(--fs-md)", "Every request was handled as part of a shared pattern."],
  ["Eyebrow", "--fs-xs mono", "12px", "font-family:var(--font-mono);font-size:var(--fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--text-subtle)", "Phase 02 · Discovery"],
];

const space = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];

const motion = [
  ["--t-fast", "140ms", "Hover, press, focus, border and colour changes"],
  ["--t-normal", "220ms", "Menus, tabs, panels, link arrows"],
  ["--t-slow", "600ms", "Scroll reveals, image transitions, token demo"],
  ["--ease-enter", "cubic-bezier(.16,1,.3,1)", "Anything arriving on screen"],
];

export function designSystemPage() {
  const root = "../";
  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="stack stack--lg">
      <p class="eyebrow eyebrow--accent">Design systems</p>
      <h1>Build the kit <em>before the castle.</em></h1>
    </div>
    <div class="hero-side">
      <p class="lede">When a product runs to thousands of screens, drawing them is the easy bit. Keeping them feeling like one product is the hard bit. Here’s how I build design kits that make that possible, plus a peek at the one behind this very site.</p>
      <div class="btn-row"><a class="btn btn--secondary btn--sm" href="#approach">My approach</a><a class="btn btn--secondary btn--sm" href="#this-site">This site's system</a></div>
    </div>
  </div>
</section>

<section class="section section--feature" aria-labelledby="ft-tokens">
  <div class="container">
    ${featureSplit({
      id: "ft-tokens",
      eyebrow: "One source of truth",
      title: "One token layer for design and code",
      lede: "Change a colour, a radius or a typeface once and every screen follows, in the design file and in the build. This panel shows the tokens this site actually runs on.",
      checks: ["Light and dark are value swaps, not redesigns", "Semantic names on top of raw values", "A partner brand is a new set of values, not new code"],
      cta: { href: "#this-site", label: "See this site's tokens" },
      visual: tokenPanel(),
    })}
  </div>
</section>

<section class="section section--feature section--muted" aria-labelledby="ft-components">
  <div class="container">
    ${featureSplit({
      id: "ft-components",
      eyebrow: "Built once, used everywhere",
      title: "Components that make volume safe",
      lede: "Tables, forms, cards, steppers and status pills, each specified once with every state. A new feature is assembled from the library instead of drawn from scratch.",
      checks: ["Every state specified, including errors and empty", "Same behaviour on Android, iOS and web", "New features arrive as extensions of the library"],
      cta: { href: "#cov-h", label: "See the systems I've led" },
      visual: isoCollage(),
    })}
  </div>
</section>

<section class="section" id="approach" aria-labelledby="ap-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Approach</p><h2 id="ap-h">Six lessons, each <span class="hl">learned the hard way</span>.</h2></div></div>
    <div class="grid-3">${join(principles, (p) => `<div class="card reveal"><span class="card-n">${esc(p.n)}</span><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><a class="link-arrow" href="${root}work/${esc(p.proof[0])}/">${esc(p.proof[1])}</a></div>`)}</div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="an-h">
  <div class="container stack stack--lg">
    <div class="section-head" style="margin-bottom:0"><div><p class="eyebrow">Anatomy</p><h2 id="an-h">From a single colour <span class="hl">to a whole product</span>.</h2></div><p>Every layer only uses the layer before it. That rule is what lets a new market, partner or theme be set up through configuration.</p></div>
    <ol class="anatomy">${join(anatomy, (a) => `<li><strong>${esc(a.t)}</strong><span>${esc(a.d)}</span></li>`)}</ol>
  </div>
</section>

<section class="section" aria-labelledby="demo-h">
  <div class="container stack stack--lg">
    <div class="section-head" style="margin-bottom:0"><div><p class="eyebrow">See it work</p><h2 id="demo-h">Three products, <span class="hl">one shared kit</span>.</h2></div><p>A working example of the Aster360 idea: a customer portal, an ops queue and a capture screen, all drawing from the same variables. Change a token and every surface follows.</p></div>
    ${systemDemo()}
  </div>
</section>

<section class="section section--muted" aria-labelledby="cov-h">
  <div class="container stack stack--lg">
    <div class="section-head" style="margin-bottom:0"><div><p class="eyebrow">Systems I've led</p><h2 id="cov-h">Where these lessons were <span class="hl">put to the test</span>.</h2></div></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Project</th><th scope="col">Product</th><th scope="col">Platforms</th><th scope="col">What the system did</th></tr></thead>
      <tbody>${join(coverage, (r) => `<tr>${join(r, (c) => `<td>${esc(c)}</td>`)}</tr>`)}</tbody>
    </table></div>
  </div>
</section>

<section class="section" id="this-site" aria-labelledby="site-h">
  <div class="container stack stack--lg">
    <div class="section-head" style="margin-bottom:0"><div><p class="eyebrow">This site's system</p><h2 id="site-h">The same rules, <span class="hl">used on this very site</span>.</h2></div><p>One token file drives every page. Light and dark are value swaps. Every text colour meets WCAG AA, and most meet AAA.</p></div>

    <h3>Colour</h3>
    <div class="swatches">${join(colours, (c) => `<div class="swatch"><div class="swatch-chip" style="background:${c.hex}"></div><div class="swatch-body"><strong>${esc(c.name)}</strong><code>${esc(c.token)} · ${esc(c.hex)}</code><span class="muted">${esc(c.note)}</span></div></div>`)}</div>

    <h3 class="mt-7">Measured contrast</h3>
    <div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Pair</th><th scope="col">Values</th><th scope="col">Ratio</th><th scope="col">WCAG</th></tr></thead>
      <tbody>${join(contrast, (r) => `<tr><td>${esc(r[0])}</td><td><code>${esc(r[1])}</code></td><td>${esc(r[2])}</td><td class="pass">${esc(r[3])}</td></tr>`)}</tbody>
    </table></div>

    <h3 class="mt-7">Type</h3>
    <p class="muted max-60">Newsreader for editorial headlines, Space Grotesk for reading, Space Mono for labels and Doto, a dot-matrix face, for numbers and big accents. Six steps, fluid between 390px and 1440px.</p>
    <div class="type-scale">${join(type, (t) => `<div class="type-row"><span><strong>${esc(t[0])}</strong><br><code>${esc(t[1])} · ${esc(t[2])}</code></span><span style="${t[3]}">${esc(t[4])}</span></div>`)}</div>

    <div class="grid-2 mt-7">
      <div class="stack"><h3>Space</h3><p class="muted">A 4px base, used for every gap and padding.</p>
        <div class="spacing">${join(space, (s) => `<div class="spacing-row"><span>${s}px</span><span class="spacing-bar" style="width:${(s / 128) * 100}%"></span></div>`)}</div>
      </div>
      <div class="stack"><h3>Motion</h3><p class="muted">Every animation has a reduced-motion equivalent that shows the final state immediately. Nothing is only visible after it moves.</p>
        <div class="table-wrap"><table class="data"><thead><tr><th scope="col">Token</th><th scope="col">Value</th><th scope="col">Used for</th></tr></thead>
        <tbody>${join(motion, (m) => `<tr><td><code>${esc(m[0])}</code></td><td>${esc(m[1])}</td><td>${esc(m[2])}</td></tr>`)}</tbody></table></div>
      </div>
    </div>
  </div>
</section>
${ctaBand(root, { eyebrow: "Systems work", title: "If your product has outgrown its foundations, let's talk about the system before the next feature." })}`;
  return page({ path: "design-system/", title: "Design system", description: "How I build design systems that make volume safe: principles, anatomy, systems I've led, and this site's own tokens with measured contrast.", body, section: "design-system/" });
}
