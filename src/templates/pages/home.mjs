import { page, esc, join, ctaBand } from "../layout.mjs";
import { hero, principles, situations, testimonials, profile } from "../../content/site.mjs";

// The raw brief each situation arrives as, shown left of the scanner line.
const BRIEFS = {
  "01": ["brief.txt", "---------", "ask:       a product for a new market", "deadline:  four weeks", "platforms: two", "brand:     not yet", "system:    nothing to lean on", "", "open questions: most of them"],
  "02": ["brief.txt", "---------", "ask:        a first credit card", "space:      regulated", "shipped before: never", "research:   has to steer", "compliance: in the room, day one", "", "open questions: most of them"],
  "03": ["brief.txt", "---------", "ask:       make six products feel like one", "platforms: three", "shared language: none", "each new feature: costs twice", "", "open questions: most of them"],
};
const briefOf = (s) => (BRIEFS[s.n] || [s.title, s.body]).join("\n");
import { articles, featured, postHref, isExternal } from "../../content/writing.mjs";
import { projects } from "../../content/projects.mjs";
import { featureSplit, isoCollage, doodle, marquee, note, quoteShowcase } from "../blocks.mjs";

const TINTS = ["peach", "mint", "lilac", "butter", "sky"];
const ICONS = ["compass", "bulb", "scale"];

export function workCard(cs, root, i = 0) {
  return `<a class="work-card reveal tint-${TINTS[i % TINTS.length]}" href="${root}work/${esc(cs.slug)}/">
  <div class="work-media"><span class="sticker sticker--float">Story ${String(i + 1).padStart(2, "0")}</span><img src="${root}assets/${esc(cs.cover.src)}" alt="${esc(cs.cover.alt)}" loading="lazy"></div>
  <div class="work-body">
    <span class="work-meta">${esc(cs.client)} · ${esc(cs.facts.find((f) => f[0] === "Timeline")[1])}</span>
    <h3>${esc(cs.card.title)}</h3>
    <p class="work-line">${esc(cs.card.line)}</p>
    <ul class="tag-row">${join(cs.card.tags, (t) => `<li class="tag">${esc(t)}</li>`)}</ul>
    <span class="link-arrow">Read the story · ${cs.lifecycle.length} twists</span>
  </div>
</a>`;
}

export function homePage(studies) {
  const root = "./";
  const bySlug = Object.fromEntries(studies.map((s) => [s.slug, s]));
  const feat = featured.map((t) => articles.find((a) => a.title === t)).filter(Boolean);
  const named = projects.filter((p) => p.nameApproved).slice(0, 2);

  const body = `
<section class="hero hero--home">
  <canvas class="hero-ink" data-ink aria-hidden="true"></canvas>
  <div class="brain" data-brain aria-hidden="true"><canvas></canvas><span class="brain-hint">hover the brain</span></div>
  <div class="container">
    <div class="hero-grid">
      <div class="stack stack--lg">
        <p class="eyebrow eyebrow--accent">${doodle("spark", "doodle--inline")} ${esc(hero.eyebrow)}</p>
        <h1>${esc(hero.title[0])}<em>${esc(hero.title[1])}</em></h1>
        <p class="hero-rotate">Lately I’ve been designing <span class="rotator" data-rotate='${esc(JSON.stringify(hero.rotate))}'><span class="rotator-word">${esc(hero.rotate[0])}</span></span></p>
      </div>
      <div class="hero-side">
        <p class="lede">${esc(hero.lede)}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="work/">See the stories</a>
          <a class="btn btn--secondary" href="process/">How I work</a>
        </div>
        ${note("psst… start with the stories", { cls: "note--hero", arrow: "arrow" })}
      </div>
    </div>
    <p class="proof"><strong>Recent work for</strong> ${join(hero.proof, (p) => `<span>${esc(p)}</span>`)}</p>
  </div>
  <span class="sticker sticker--hero" aria-hidden="true">12 yrs<br>of money<br>products</span>
</section>
${marquee(["Credit cards", "New markets", "Home insurance", "Design systems", "Field research", "Identity & KYC", "Payments", "Team rituals"])}

<section class="section" aria-labelledby="work-h">
  <div class="container">
    <div class="section-head">
      <div><p class="eyebrow">Selected stories</p><h2 id="work-h">Three projects, told as <span class="hl">stories</span>, not screens.</h2></div>
      <p>Each one follows a project from the first week to launch: what got hard, what I did about it, and what every big call cost.</p>
    </div>
    <div class="work-list">${join(studies, (s, i) => workCard(s, root, i))}</div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="sit-h">
  <div class="container">
    <div class="section-head section-head--wide">
      <div><p class="eyebrow">When teams bring me in</p><h2 id="sit-h">The moments teams<br> <span class="hl">call me in</span>.</h2></div>
    </div>
    <div class="belt-wrap" data-belt>
      <p class="belt-hint" aria-hidden="true">Each one arrives as a messy brief. Watch it pass the line. <span>Drag to scrub</span></p>
      <div class="belt" aria-label="Situations">
        <div class="belt-codes" aria-hidden="true">${join([...situations, ...situations], (s) => `<div class="belt-code"><pre class="bc-main">${esc(briefOf(s))}</pre><pre class="bc-meta">${esc(`// as it arrived\n// story ${s.n} of ${String(situations.length).padStart(2, "0")}\n// → /work/${s.slug}`)}</pre></div>`)}</div>
        <ul class="belt-cards">${join([...situations, ...situations], (s, i) => `<li class="belt-item"${i >= situations.length ? ' aria-hidden="true"' : ""}><a class="card card--situation card--color tint-${["butter","sky","peach"][Number(s.n) % 3]}" href="work/${esc(s.slug)}/"${i >= situations.length ? ' tabindex="-1"' : ""}>
          <span class="situation-n" aria-hidden="true">${esc(s.n)}</span>
          <h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>
          <span class="link-arrow">${esc(s.cta)}</span>
        </a></li>`)}</ul>
        <canvas class="belt-fx" aria-hidden="true"></canvas>
        <div class="belt-scan" aria-hidden="true"><i></i><b></b></div>
        <div class="belt-badge" aria-hidden="true"><span class="bb-label">From brief to clarity</span><span class="bb-pill"><span class="bb-n" data-belt-n>01</span><span class="bb-p" data-belt-p>0% clear</span></span></div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="pr-h">
  <div class="container">
    <div class="section-head">
      <div><p class="eyebrow">How I like to work</p><h2 id="pr-h">Three habits, and the <span class="hl">catch</span> in each.</h2></div>
      <a class="link-arrow" href="process/">See my whole process</a>
    </div>
    <div class="grid-3 grid-tilt">${join(principles, (p, i) => `<div class="card card--color reveal tint-${["lilac","mint","peach"][i]}">${doodle(ICONS[i], "doodle--icon")}<span class="card-n">${esc(p.n)}</span><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><p><em>${esc(p.tradeoff)}</em></p><a class="link-arrow" href="work/${esc(p.proof.slug)}/">${esc(p.proof.label)}</a></div>`)}</div>
  </div>
</section>

${quoteShowcase(testimonials[0], { trusted: [...hero.proof, ...projects.filter((p) => ["identitysense", "upi-home"].includes(p.id)).map((p) => p.publicName)] })}

<section class="section" aria-labelledby="more-h">
  <div class="container">
    <div class="section-head section-head--wide">
      <div><p class="eyebrow">More work</p><h2 id="more-h">More things I’ve made,<br> beyond the <span class="hl">big three</span>.</h2></div>
      <a class="link-arrow" href="projects/">All ${projects.length} projects</a>
    </div>
    <div class="grid-2">${join(named, (p, i) => `<a class="card card--color reveal tint-${["sky","butter"][i]}" href="projects/#${esc(p.id)}"><span class="card-n">${esc(p.category)} · ${esc(p.org)}</span><h3>${esc(p.publicName)}</h3><p>${esc(p.summary)}</p><span class="link-arrow">My part in it</span></a>`)}</div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="sys-h">
  <div class="container">
    ${featureSplit({
      id: "sys-h",
      eyebrow: "Design systems",
      title: "Build the kit before the castle",
      lede: "2,000 screens in four weeks. 3,000 across 30+ sections. Six products on one library. A good kit turns a new market into a few changed settings, not a rebuild.",
      checks: ["Building blocks first, screens second", "The brand lives in the kit, not in a PDF", "Looked after like a product, with an owner"],
      cta: { href: "design-system/", label: "Peek inside my design kits" },
      visual: isoCollage(),
    })}
  </div>
</section>

<section class="section" aria-labelledby="writing-h">
  <div class="container">
    <div class="section-head">
      <div><p class="eyebrow">Writing</p><h2 id="writing-h">Notes on design, speed and <span class="hl">taste</span>.</h2></div>
      <a class="link-arrow" href="writing/">All ${articles.length} essays</a>
    </div>
    <ul class="article-list">${join(feat, (a) => `<li><a class="article" href="${esc(postHref(a, root))}"${isExternal(a) ? ' rel="noopener"' : ""}><span class="article-title">${esc(a.title)}</span><span class="article-cat">${esc(a.category)}</span><span class="article-note">${esc(a.note)}</span></a></li>`)}</ul>
  </div>
</section>
${ctaBand(root)}`;

  return page({ path: "", title: "", description: `${profile.name}, ${profile.tagline}. Case studies, design process, design systems, freelance engagements and writing.`, body, section: "" });
}
