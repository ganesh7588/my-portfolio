import { page, esc, join, ctaBand, dotArrow } from "../layout.mjs";
import { doodle, note, quoteShowcase } from "../blocks.mjs";
import { freelance as f } from "../../content/freelance.mjs";
import { articles, categories, drafts, framework, featured, postHref, isExternal } from "../../content/writing.mjs";
import { profile, aboutBio, timeline, capabilities, testimonials, principles, currently } from "../../content/site.mjs";

export function freelancePage() {
  const root = "../";
  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="stack stack--lg">
      <p class="eyebrow eyebrow--accent">${esc(f.eyebrow)}</p>
      <h1>${esc(f.title[0])}<em>${esc(f.title[1])}</em></h1>
    </div>
    <div class="hero-side">
      <p class="lede">${esc(f.lede)}</p>
      <div class="btn-row"><a class="btn btn--primary" href="${root}contact/">Book an intro call</a><a class="btn btn--secondary" href="#offers">See engagements</a></div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="who-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Who it's for</p><h2 id="who-h">Teams with a big idea, a real deadline, and no time to <span class="hl">get it wrong twice</span>.</h2></div></div>
    <div class="grid-3">${join(f.forWho, (w, i) => `<div class="card card--color reveal tint-${["peach","mint","lilac","butter","sky"][i]}">${doodle(["compass","bulb","spark"][i], "doodle--icon")}<h3>${esc(w.title)}</h3><p>${esc(w.body)}</p></div>`)}</div>
  </div>
</section>

<section class="section section--muted" id="offers" aria-labelledby="off-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Engagements</p><h2 id="off-h">Four ways we could <span class="hl">work together</span>.</h2></div><p>Each one gets a fixed price after a short chat. No hourly meter running, and no open-ended retainers.</p></div>
    <div class="grid-2">${join(f.offers, (o, i) => `<article class="offer offer--color reveal tint-${["peach","mint","lilac","butter","sky"][i]}" id="${esc(o.id)}">
      <div class="offer-head"><h3>${esc(o.name)}</h3><span class="offer-dur sticker">${esc(o.duration)}</span></div>
      <p>${esc(o.for)}</p>
      <p class="eyebrow">What you get</p>
      <ul class="checklist">${join(o.get, (g) => `<li>${esc(g)}</li>`)}</ul>
      <p class="offer-note">${esc(o.note)}</p>
    </article>`)}</div>
  </div>
</section>

<section class="section section--band" aria-labelledby="how-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">How it goes</p><h2 id="how-h">From hello to a handover that <span class="hl">doesn’t need me</span>.</h2></div></div>
    <ol class="steps">${join(f.how, (s) => `<li><span>${esc(s.n)}</span><strong>${esc(s.title)}</strong><p>${esc(s.body)}</p></li>`)}</ol>
  </div>
</section>

<section class="section" aria-labelledby="pr-h">
  <div class="container grid-2">
    <div class="stack stack--lg">
      <p class="eyebrow">Ground rules</p>
      <h2 id="pr-h">Promises you can <span class="hl">hold me to</span>.</h2>
      <ul class="checklist stack">${join(f.principles, (p) => `<li>${esc(p)}</li>`)}</ul>
    </div>
    <div class="stack stack--lg">
      <p class="eyebrow">Sectors</p>
      <h2>Worlds I know <span class="hl">inside out</span>.</h2>
      <ul class="tag-row">${join(f.sectors, (s) => `<li class="tag">${esc(s)}</li>`)}</ul>
      <p class="muted">Proof: <a href="${root}work/">three detailed case studies</a> and <a href="${root}projects/">recent projects</a>, plus a <a href="${root}process/">documented process</a> you can check the work against.</p>
    </div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="faq-h">
  <div class="container--narrow stack stack--lg">
    <p class="eyebrow">Questions</p>
    <h2 id="faq-h">Things people <span class="hl">usually ask</span>.</h2>
    <div class="faq">${join(f.faq, (q) => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`)}</div>
  </div>
</section>
${ctaBand(root, { eyebrow: "Next step", title: "Tell me what you're trying to decide or ship, and by when.", body: `A 30-minute intro call, then a one-page scope with a fixed fee within two working days. ${profile.responseTime}` })}`;
  return page({ path: "freelance/", title: "Freelance", description: "Independent design engagements for banks, fintechs and insurers: design sprints, discovery and service blueprints, end-to-end product design, and design leadership advisory.", body, section: "freelance/" });
}

export function writingPage() {
  const root = "../";
  const total = framework.reduce((n, p) => n + p.share, 0);
  const feat = featured.map((t) => articles.find((a) => a.title === t)).filter(Boolean);
  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="stack stack--lg">
      <p class="eyebrow eyebrow--accent">Writing</p>
      <h1>Notes from the studio, <em>on design, speed and taste.</em></h1>
    </div>
    <div class="hero-side">
      <p class="lede">${articles.length} essays on leading design, shipping, strategy and craft. Written from real projects, not theory, and published on Medium every few weeks.</p>
      <div class="btn-row"><a class="btn btn--primary" href="${esc(profile.links.medium)}" rel="noopener">Follow on Medium ↗</a><a class="btn btn--secondary" href="${esc(profile.links.podcast)}" rel="noopener">Podcast episode ↗</a></div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="feat-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Start here</p><h2 id="feat-h">Three essays that show <span class="hl">how I think</span>.</h2></div></div>
    <div class="grid-3">${join(feat, (a, i) => `<a class="card card--color card--essay reveal tint-${["lilac","peach","mint"][i]}" href="${esc(postHref(a, root))}"><span class="essay-no" aria-hidden="true">${["Nº 1","Nº 2","Nº 3"][i]}</span><span class="card-n">${esc(a.category)}</span><h3>${esc(a.title)}</h3><p>${esc(a.note)}</p><span class="link-arrow">Read the essay</span></a>`)}</div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="cat-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Topics</p><h2 id="cat-h">Five themes I keep <span class="hl">coming back to</span>.</h2></div></div>
    <div class="grid-3">${join(categories, (c) => `<div class="card"><h3>${esc(c.id)}</h3><p>${esc(c.body)}</p><span class="card-n">${articles.filter((a) => a.category === c.id).length} essays</span></div>`)}</div>
  </div>
</section>

<section class="section" aria-labelledby="all-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Archive</p><h2 id="all-h">The whole shelf.</h2></div></div>
    <div class="filters" role="group" aria-label="Filter essays by topic" data-filter-group="writing">
      ${join(["All", ...categories.map((c) => c.id)], (c, i) => `<button type="button" class="filter" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)}
    </div>
    <ul class="article-list" data-filter-list="writing">${join(articles, (a) => `<li data-category="${esc(a.category)}"><a class="article" href="${esc(postHref(a, root))}"${isExternal(a) ? ' rel="noopener"' : ""}><span class="article-title">${esc(a.title)}</span><span class="article-cat">${esc(a.category)}</span><span class="article-note">${esc(a.note)}</span></a></li>`)}</ul>
    <div class="stack mt-9">
      <p class="eyebrow">In draft</p>
      <div class="grid-2">${join(drafts, (d) => `<div class="card"><span class="card-n">${esc(d.category)} · coming soon</span><h3>${esc(d.title)}</h3><p>${esc(d.note)}</p></div>`)}</div>
    </div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="fw-h">
  <div class="container grid-2" style="align-items:start">
    <div class="stack stack--lg">
      <p class="eyebrow">How the essays are written</p>
      <h2 id="fw-h">Every essay follows the <span class="hl">same recipe</span>.</h2>
      <p class="lede">People don't share information. They share new perspectives, strong opinions, personal experience and frameworks they can reuse. Each essay is built to give the reader at least one of those.</p>
    </div>
    <div class="stack stack--lg">
      <div class="framework" role="img" aria-label="Essay structure: hook 10%, story 25%, insight 35%, framework 20%, ending 10%">
        ${join(framework, (p) => `<span style="flex:${p.share}">${esc(p.part)}</span>`)}
      </div>
      <ol class="reflection">${join(framework, (p) => `<li><p><strong>${esc(p.part)} · ${Math.round((p.share / total) * 100)}%</strong>${esc(p.body)}</p></li>`)}</ol>
    </div>
  </div>
</section>
${ctaBand(root, { eyebrow: "Speaking & writing", title: "Want me on a panel, podcast or in your publication?", body: "I talk about design leadership in regulated products, design systems at volume, and how design teams can deliver faster." })}`;
  return page({ path: "writing/", title: "Writing", description: "Essays on design leadership, delivery, strategy, AI in finance and craft by Ganesh Gaikhe.", body, section: "writing/" });
}

export function aboutPage() {
  const root = "../";
  const body = `
<section class="hero">
  <div class="container">
    <div class="bio-grid">
      <figure class="polaroid">
        <img class="bio-photo" src="${root}assets/img/site/portrait.png" alt="Portrait of ${esc(profile.name)}">
        <figcaption class="note">that’s me, probably mid-crit</figcaption>
        <span class="tape" aria-hidden="true"></span>
      </figure>
      <div class="stack stack--lg">
        <p class="eyebrow eyebrow--accent">About</p>
        <h1 style="font-size:clamp(2.25rem,1.4rem + 3.2vw,4rem)">Hi, I’m Ganesh. I design for the moments <span class="hl">money meets trust</span>.</h1>
        <div class="prose">${join(aboutBio, (p) => `<p>${esc(p)}</p>`)}</div>
        <ul class="sticky-row">${join(currently, (c, i) => `<li class="sticky tint-${["butter","mint","lilac"][i]}"><span class="eyebrow">${esc(c.label)}</span><span>${esc(c.text)}</span></li>`)}</ul>
        <div class="btn-row">
          <a class="btn btn--primary" href="${root}contact/">Get in touch</a>
          <a class="btn btn--secondary" href="${esc(profile.links.linkedin)}" rel="me noopener">LinkedIn ↗</a>
          ${profile.resume ? `<a class="btn btn--secondary" href="${root}assets/${esc(profile.resume)}" download>Download CV</a>` : ""}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--muted" aria-labelledby="cap-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Capabilities</p><h2 id="cap-h">What I <span class="hl">bring</span> to a team.</h2></div></div>
    <div class="grid-4">${join(capabilities, (c, i) => `<div class="stack card card--color tint-${["peach","mint","lilac","butter","sky"][i]}"><p class="eyebrow eyebrow--accent">${esc(c.group)}</p><ul class="tag-row">${join(c.items, (i) => `<li class="tag">${esc(i)}</li>`)}</ul></div>`)}</div>
  </div>
</section>

<section class="section" aria-labelledby="exp-h">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">Experience</p><h2 id="exp-h">Twelve years, from first prototypes to <span class="hl">leading teams</span>.</h2></div></div>
    <ol class="timeline">${join(timeline, (t) => `<li><span class="when">${esc(t.when)}</span><div><h3 style="font-size:var(--fs-lg)">${esc(t.role)} · ${esc(t.org)}</h3><p>${esc(t.body)}</p></div></li>`)}</ol>
  </div>
</section>

<section class="section section--band" aria-label="How I lead">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">How I lead</p><h2>How I like to work, and the <span class="hl">catch</span> in each.</h2></div><a class="link-arrow" href="${root}process/">The full process</a></div>
    <div class="grid-3">${join(principles, (p) => `<div class="card"><span class="card-n">${esc(p.n)}</span><h3>${esc(p.title)}</h3><p>${esc(p.tradeoff)}</p></div>`)}</div>
  </div>
</section>
${quoteShowcase(testimonials[0])}
${ctaBand(root)}`;
  return page({ path: "about/", title: "About", description: `${profile.name}: product design lead with twelve years across banking, credit, payments, identity and insurance.`, body, section: "about/" });
}

export function contactPage() {
  const root = "../";
  const subject = encodeURIComponent("Project enquiry");
  const brief = encodeURIComponent("Hi Ganesh,\n\n1. What we're building:\n2. Who it's for:\n3. The deadline or decision driving it:\n4. Who is on the team today:\n5. What a good outcome looks like:\n\nThanks,");
  const body = `
<section class="hero">
  <div class="container contact-grid">
    <div class="stack stack--lg">
      <p class="eyebrow eyebrow--accent">Contact</p>
      <h1 style="font-size:clamp(2.25rem,1.4rem + 3.2vw,4.25rem)">Tell me what you’re dreaming up, <span class="hl">and by when</span>.</h1>
      <p class="lede">Lead roles, freelance projects, talks or just a design chat: email is the quickest way to reach me. ${esc(profile.responseTime)}</p>
      <div class="btn-row"><a class="btn-dot btn-dot--red" href="#brief">Write me a brief ${dotArrow}</a><a class="btn-dot btn-dot--dark" href="${root}freelance/">Freelance engagements ${dotArrow}</a></div>
    </div>
    <div class="stack">
      <div class="contact-item"><span class="eyebrow">Email</span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></div>
      <div class="contact-item"><span class="eyebrow">LinkedIn</span><a href="${esc(profile.links.linkedin)}" rel="me noopener">Ganesh Gaikhe ↗</a></div>
      <div class="contact-item"><span class="eyebrow">Writing</span><a href="${esc(profile.links.medium)}" rel="me noopener">Medium ↗</a></div>
      <div class="contact-item"><span class="eyebrow">Based in</span><span>${esc(profile.location)}</span></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="mail-panel" id="brief">
      <h2>Send me a brief</h2>
      <p class="mail-panel-lede">Answer a few lines here and your email app opens with everything filled in. Nothing is stored on this site.</p>
      <form class="mail-form" data-brief-form action="mailto:${esc(profile.email)}" method="get" enctype="text/plain">
        <label class="visually-hidden" for="bf-what">What are you building?</label>
        <input class="mail-input" id="bf-what" name="subject" type="text" placeholder="What are you building?" required autocomplete="off">
        <label class="visually-hidden" for="bf-more">The details</label>
        <textarea class="mail-input mail-input--area" id="bf-more" name="body" rows="5" placeholder="Who it’s for, the deadline driving it, who’s on the team, and what a good outcome looks like in three months."></textarea>
        <label class="mail-check"><input type="checkbox" name="role" value="yes"><span class="mail-box" aria-hidden="true"></span><span>This is about a full-time role</span></label>
        <button class="btn-dot btn-dot--red btn-dot--block" type="submit">Compose email ${dotArrow}</button>
      </form>
      <p class="mail-panel-alt">Prefer your own words? <a href="mailto:${esc(profile.email)}?subject=${subject}&body=${brief}">Open a blank brief</a></p>
    </div>
  </div>
</section>`;
  return page({ path: "contact/", title: "Contact", description: "Get in touch about design leadership roles, freelance engagements, speaking or writing.", body, section: "contact/" });
}

export function notFoundPage() {
  const body = `<section class="hero"><div class="container stack stack--lg"><p class="eyebrow eyebrow--accent">404</p><h1>Oops, this page got cut <em>from the first release.</em></h1><p class="lede">The link may be from an older version of the portfolio. Let’s get you somewhere better.</p><div class="btn-row"><a class="btn btn--primary" href="/">Go home</a><a class="btn btn--secondary" href="/work/">See the case studies</a></div></div></section>`;
  return page({ path: "404.html", title: "Not found", description: "Page not found.", body });
}
