import { projects, github, institutional, merged, paper, researchRecord, pingaPaper, pingaDoi } from "./projects.mjs";
import { copy, site } from "./copy.mjs";
import { skillGroups } from "./profile.mjs";

const { origin, linkedin } = site;

/* ---------- helpers ---------- */
export const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);

export const home = (lang) => lang === "en" ? "/en/" : "/";
export const caseUrl = (project, lang) => home(lang) + (lang === "en" ? "projects/" : "projetos/") + project.id + "/";
const demoUrl = (project, lang) => lang === "pt" && project.demoPt ? project.demoPt : project.demo;
const titleFor = (project, lang) => typeof project.name === "string" ? project.name : project.name[lang];
const pick = (value, lang) => typeof value === "string" ? value : value[lang];
const projectById = (id) => projects.find((project) => project.id === id);

const primary = ["servicedesk", "mediavault", "pingodot"].map(projectById);
const secondary = ["banco-de-dados-ii", "programacao-paralela", "modelador-geometrico", "netaudit"].map(projectById);
const ordered = [...primary, ...secondary];
const sectionIds = ["work", "research", "about", "contact"];

const paths = {
  ext: "M5 3h8v8M13 3 3 13",
  down: "M8 3v10M3.5 8.5 8 13l4.5-4.5",
  up: "M8 13V3M3.5 7.5 8 3l4.5 4.5",
  left: "M13 8H3M7.5 3.5 3 8l4.5 4.5",
  right: "M3 8h10M8.5 3.5 13 8l-4.5 4.5"
};
const icon = (name) => name ? `<svg class="icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="${paths[name]}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>` : "";

const link = (label, href, classes = "", extra = "", ico = "") =>
  `<a href="${escape(href)}"${classes ? ` class="${classes}"` : ""}${extra ? " " + extra : ""}>${escape(label)}${icon(ico)}</a>`;
const labelled = (label, name) => `aria-label="${escape(label + " · " + name)}"`;

// loading: "lazy" (default), "auto" (eager, normal priority) or "high" (LCP candidates only; `true` is accepted as "high").
const image = (name, alt, width, height, loading = "lazy") =>
  `<img src="/images/${escape(name.includes(".") ? name : name + ".webp")}" alt="${escape(alt)}" width="${width}" height="${height}" ${loading === "lazy" ? 'loading="lazy"' : loading === "auto" ? "" : 'fetchpriority="high"'} decoding="async">`;
const tagList = (project) => `<ul class="tags">${project.tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>`;

// Split prose into sentences without breaking on "Prof." (used for scannable lists).
const sentences = (text) => text.replace(/Prof\./g, "Prof§").split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý0-9])/).map((s) => s.replace(/Prof§/g, "Prof."));
const list = (items, classes = "points") => `<ul class="${classes}">${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
const captures = (project) => project.captures ?? (project.image ? [{
  image: project.image, size: project.imageSize ?? [1050, 650],
  pt: { alt: project.pt.alt, caption: project.pt.captureCaption }, en: { alt: project.en.alt, caption: project.en.captureCaption }
}] : []);

/* ---------- page shell ---------- */
// Runs before first paint: marks JS availability and applies a saved theme, avoiding a flash.
const earlyScript = `(()=>{const d=document.documentElement;d.classList.add("js");try{const m=localStorage.getItem("david-lopes-theme");d.dataset.theme=m==="light"||m==="dark"?m:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{}})()`;

function header(lang, other, spy) {
  const t = copy[lang];
  const otherAttrs = `lang="${t.otherLang}" hreflang="${t.otherLang}"`;
  return `<a class="skip" href="#main">${t.skip}</a>
<header class="site-header"><div class="wrap header-row">
<a class="brand" href="${home(lang)}"><span class="monogram" aria-hidden="true">DL</span><span class="brand-name">David Lopes</span></a>
<nav aria-label="${t.navLabel}"${spy ? ' data-spy="nav"' : ""}>${t.nav.map((label, i) => link(label, home(lang) + "#" + sectionIds[i])).join("")}</nav>
<div class="preferences">${link(t.other, other, "language", otherAttrs)}
<label class="theme-control" for="theme"><span class="sr-only">${t.theme}</span><select id="theme">${t.modes.map((mode, i) => `<option value="${["system", "light", "dark"][i]}">${mode}</option>`).join("")}</select></label></div>
</div></header>`;
}

export function shell({ lang, route, alternate, title, description, content, assets, unavailable = false, jsonLd = "", spy = false }) {
  const t = copy[lang];
  const pt = lang === "pt" ? route : alternate;
  const en = lang === "en" ? route : alternate;
  return `<!doctype html>
<html lang="${t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f5f7fb" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0a0f1c" media="(prefers-color-scheme: dark)">
${unavailable ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${origin + route}">
<link rel="alternate" hreflang="pt-BR" href="${origin + pt}"><link rel="alternate" hreflang="en" href="${origin + en}">
<link rel="alternate" hreflang="x-default" href="${origin + pt}">`}
<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}"><meta property="og:locale" content="${t.locale}">
<meta property="og:url" content="${origin + route}"><meta property="og:image" content="${origin}/images/social.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(t.screenshot)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png" type="image/png">
<link rel="preload" href="/fonts/plex-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/plex-sans-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.stylesheet}">
<script>${earlyScript}</script>
<script src="${assets.themeScript}" defer></script><script src="${assets.siteScript}" defer></script>${jsonLd}</head><body id="top">
${header(lang, alternate, spy)}
<main id="main" tabindex="-1">${content}</main>
<footer class="site-footer"><div class="wrap footer-row">
<p class="footer-name">David Lopes <span aria-hidden="true">/</span> UFF</p><p class="footer-note">${t.footerNote}</p>
<div class="footer-links">${link("GitHub", github, "", "", "ext")}${link("LinkedIn", linkedin, "", "", "ext")}${link(t.top, "#top", "", "", "up")}</div>
</div></footer></body></html>`;
}

/* ---------- project visuals and cards ---------- */
function illustration(project, lang, eager = false) { // eager: LCP candidate on case pages
  const t = copy[lang];
  if (project.image) {
    const [width, height] = project.imageSize ?? [1050, 650];
    return image(project.image, project[lang].alt, width, height, eager ? "high" : "lazy");
  }
  if (project.visual === "benchmark") {
    const size = new Intl.NumberFormat(t.html);
    const time = new Intl.NumberFormat(t.html, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    return `<div class="data-art"><table class="evidence-table"><caption>${t.benchmark} · ms</caption>
<thead><tr><th scope="col">${t.elements}</th><th scope="col">${t.one}</th><th scope="col">${t.two}</th></tr></thead>
<tbody>${project.timings.map(([elements, one, two]) => `<tr><th scope="row">${size.format(elements)}</th><td>${time.format(one)}</td><td>${time.format(two)}</td></tr>`).join("")}</tbody></table>
<p class="data-note">${t.benchNote}</p><p class="data-note">${escape(project[lang].benchmarkFinding)}</p></div>`;
  }
  return `<div class="data-art schema-art"><p>${t.schema}</p><ol><li>Customer</li><li>Invoice</li><li>Invoice line</li><li>Track</li></ol><p class="data-note">${t.schemaNote}</p></div>`;
}

function projectCard(project, lang, variant) {
  const t = copy[lang];
  const data = project[lang];
  const name = titleFor(project, lang);
  const url = caseUrl(project, lang);
  const visual = project.image
    ? `<a class="project-visual" href="${url}" tabindex="-1" aria-hidden="true">${illustration(project, lang)}</a>`
    : `<div class="project-visual${project.visual === "benchmark" ? " project-visual--benchmark" : ""}">${illustration(project, lang)}</div>`;
  const compact = variant === "compact";
  return `<article class="project-card project-card--${variant} reveal" id="${project.id}">
${visual}
<div class="project-info"><div class="project-meta"><p class="category">${escape(data.category)}</p>${project.demo ? `<p class="badge">${t.interactive}</p>` : ""}</div>
<h3>${link(name, url)}</h3><p class="project-intro">${escape(data.intro)}</p>
<div class="differential"><p class="label">${t.differential}</p><p>${escape(data.differential)}</p></div>
${!compact && data.note ? `<p class="hint">${escape(data.note)}</p>` : ""}${tagList(project)}
<div class="project-links">${project.demo ? link(t.demo, demoUrl(project, lang), "btn btn-primary", labelled(t.demo, name), "ext") : ""}${link(t.details, url, "btn btn-secondary", labelled(t.details, name))}${project.repo ? link(t.source, project.repo, "text-link", labelled(t.source, name), "ext") : ""}</div></div></article>`;
}

function quickItem(project, lang) {
  const t = copy[lang];
  const name = titleFor(project, lang);
  const url = caseUrl(project, lang);
  const [width, height] = project.imageSize ?? [360, 240];
  const preview = project.thumb ? image(project.thumb, "", 360, Math.round(360 * height / width), "auto") : `<span>${escape(project.tags[0])}</span>`;
  const button = "btn btn-primary btn-sm";
  const action = project.video
    ? link(t.quickVideo, url + "#walkthrough", button, labelled(t.demoVideo, name))
    : project.demo
      ? link("Demo", demoUrl(project, lang), button, labelled(t.demo, name), "ext")
      : link("SQL", url, button, labelled("SQL", name));
  return `<li class="quick-item"><a class="quick-thumb" href="${url}" tabindex="-1" aria-hidden="true">${preview}</a>
<div class="quick-text"><p class="quick-name">${link(name, url)}</p><p class="quick-category">${escape(project[lang].category)}</p><p class="quick-stack">${project.tags.slice(0, 3).map(escape).join(" · ")}</p></div>
${action}</li>`;
}

const sectionHead = (id, kicker, title, lead = "") =>
  `<div class="section-head section-head--split reveal"><p class="kicker">${escape(kicker)}</p><h2 id="${id}-title">${escape(title)}</h2>${lead ? `<p class="section-lead">${escape(lead)}</p>` : ""}</div>`;

function skillCard(group, lang) {
  const t = copy[lang];
  return `<article class="skill-card reveal"><h3>${escape(pick(group.name, lang))}</h3>
<ul class="tags">${group.tech.map((tech) => `<li>${escape(pick(tech, lang))}</li>`).join("")}</ul>
<p class="proof-label">${t.provenIn}</p>
<ul class="proof">${group.proof.map((id) => { const project = projectById(id); return `<li>${link(titleFor(project, lang), caseUrl(project, lang))}</li>`; }).join("")}</ul></article>`;
}

/* ---------- home ---------- */
export function landing(lang) {
  const t = copy[lang];
  const personLd = {
    "@context": "https://schema.org", "@type": "Person", name: "David Lopes", jobTitle: t.role, url: origin + home(lang),
    email: "mailto:" + site.email, image: origin + site.portrait,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal Fluminense" }, sameAs: [github, linkedin]
  };
  return {
    jsonLd: `<script type="application/ld+json">${JSON.stringify(personLd).replace(/</g, "\\u003c")}</script>`,
    html: `<div class="hero-band"><section class="hero wrap" aria-labelledby="hero-title"><div class="hero-copy">
<p class="eyebrow"><span class="dot" aria-hidden="true"></span>${t.eyebrow}</p>
<div class="hero-identity"><img class="hero-portrait" src="${escape(site.portrait)}" alt="" width="72" height="72" decoding="async">
<div><h1 id="hero-title">David Lopes</h1><p class="hero-role">${t.role}</p></div></div>
<p class="availability">${t.availability}</p>
<ul class="hero-credentials" aria-label="${t.credentialsLabel}">${t.credentials.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
<ul class="focus" aria-label="${t.focusLabel}">${t.focus.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
<p class="lead">${t.intro}</p>
<div class="actions">${link(t.resume, site.resumeByLang[lang], "btn btn-primary btn-lg", `download hreflang="${t.html}"`, "down")}${link(t.explore, "#work", "btn btn-secondary btn-lg")}${link("GitHub", github, "btn btn-secondary btn-lg", "", "ext")}</div>
<div class="hero-direct">${link("LinkedIn", linkedin, "text-link", "", "ext")}<span aria-hidden="true">·</span>${link(site.email, "mailto:" + site.email, "text-link")}</div></div>
<aside class="quick" aria-labelledby="quick-title"><div class="quick-head"><h2 id="quick-title">${t.quick}</h2><p>${t.quickHint}</p></div>
<ol class="quick-list">${primary.map((project) => quickItem(project, lang)).join("")}</ol></aside></section></div>
<section class="wrap section section--first" id="work" aria-labelledby="work-title">${sectionHead("work", t.workKicker, t.work, t.workLead)}
<div class="project-grid project-grid--primary">${primary.map((project, i) => projectCard(project, lang, i === 0 ? "lead" : "primary")).join("")}</div></section>
<section class="wrap section rule" id="research" aria-labelledby="research-title"><div class="split">
<div class="reveal"><p class="kicker">${t.researchKicker}</p><h2 id="research-title">${t.research}</h2><p class="section-lead">${t.university}</p></div>
<div class="reveal"><p>${t.researchText}</p><p class="research-pub">${t.researchPublication}</p>
<ul class="text-links"><li>${link(t.pingaDoi, pingaDoi, "", "", "ext")}</li><li>${link(t.pingaPaper, pingaPaper, "", "", "ext")}</li><li>${link(t.merged, merged, "", "", "ext")}</li><li>${link(t.researchRecord, researchRecord, "", "", "ext")}</li><li>${link(t.institution, institutional, "", "", "ext")}</li><li>${link(t.paper, paper, "", "", "ext")}</li></ul></div></div></section>
<section class="wrap section rule section--tight" id="more" aria-labelledby="more-title">${sectionHead("more", t.moreKicker, t.more, t.moreLead)}
<div class="project-grid project-grid--compact">${secondary.map((project) => projectCard(project, lang, "compact")).join("")}</div></section>
<section class="wrap section rule" id="about" aria-labelledby="about-title"><div class="split">
<div class="reveal"><p class="kicker">${t.aboutKicker}</p><h2 id="about-title">${t.about}</h2><p class="section-lead">${t.aboutText}</p></div>
<dl class="profile reveal">${t.profile.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join("")}</dl></div>
<div class="skills" id="skills" aria-labelledby="skills-title"><div class="section-head reveal"><p class="kicker">${t.skillsKicker}</p><h3 id="skills-title" class="h2">${t.skills}</h3><p class="section-lead">${t.skillsLead}</p></div>
<div class="skill-grid">${skillGroups.map((group) => skillCard(group, lang)).join("")}</div></div></section>
<section class="wrap contact-wrap" id="contact" aria-labelledby="contact-title"><div class="contact-card reveal"><div><p class="kicker">${t.contactKicker}</p><h2 id="contact-title">${t.contact}</h2><p>${t.contactText}</p></div>
<div class="contact-actions">${link(site.email, "mailto:" + site.email, "btn btn-accent btn-lg")}${link("LinkedIn", linkedin, "btn btn-outline btn-lg", "", "ext")}${link(t.resume, site.resumeByLang[lang], "btn btn-outline btn-lg", `download hreflang="${t.html}"`, "down")}</div></div></section>`
  };
}

/* ---------- case study ---------- */
export function caseStudy(project, lang) {
  const t = copy[lang];
  const data = project[lang];
  const name = titleFor(project, lang);
  const shots = captures(project);
  const native = data.nativeDemo && project.demo;
  const extraShots = native ? shots : shots.slice(1);
  const index = ordered.indexOf(project);
  const neighbours = index < 0 ? [] : [["prev", ordered[(index + ordered.length - 1) % ordered.length], t.prev, "left"], ["next", ordered[(index + 1) % ordered.length], t.next, "right"]];

  const toc = [
    project.demo && ["demo", t.sections.demo], project.video && ["walkthrough", t.demoVideo], extraShots.length && ["captures", t.sections.captures],
    ["problem", t.sections.problem], ["architecture", t.sections.architecture], ["decisions", t.sections.decisions],
    ["contributions", t.sections.contributions], ["results", t.sections.results]
  ].filter(Boolean);

  const releaseLabel = project.releaseLabel ?? (project.release ? project.release.split("/").pop() : "");
  const facts = [
    [t.facts.category, escape(data.category)],
    [t.facts.stack, `<span class="mono">${project.tags.map(escape).join(" · ")}</span>`],
    project.demo && [t.facts.demo, link(t.demo, demoUrl(project, lang), "", "", "ext")],
    project.repo && [t.facts.code, link(t.source, project.repo, "", "", "ext")],
    project.release && ["Release", link(releaseLabel, project.release, "", "", "ext")],
    project.webAdaptation && [t.facts.alt, link(t.adaptation, project.webAdaptation, "", "", "ext")]
  ].filter(Boolean);

  let media = "";
  if (native) {
    media = `<section class="case-block native-modeler" id="demo" aria-labelledby="demo-title">
<div class="block-head"><p class="badge">${t.interactive}</p><h2 id="demo-title">${escape(data.nativeDemo.title)}</h2><p>${escape(data.nativeDemo.note)}</p></div>
<div class="demo-frame"><p class="demo-loading"><span class="spinner" aria-hidden="true"></span>${t.loading}</p>
<iframe src="${escape(demoUrl(project, lang))}" title="${escape(data.nativeDemo.title)}" loading="lazy" allow="fullscreen" allowfullscreen sandbox="allow-scripts allow-same-origin allow-downloads"></iframe></div>
<div class="demo-bar">${link(t.openTab, demoUrl(project, lang), "btn btn-secondary btn-sm", "", "ext")}</div>
${project.webAdaptation ? `<div class="alt-demo"><p>${t.adaptNote}</p>${link(t.adaptation, project.webAdaptation, "btn btn-secondary btn-sm", "", "ext")}</div>` : ""}</section>`;
  } else if (project.demo && shots[0]) {
    const [width, height] = shots[0].size;
    media = `<section class="case-block demo-panel" id="demo" aria-labelledby="demo-title">
<a class="poster" href="${escape(demoUrl(project, lang))}" tabindex="-1" aria-hidden="true">${image(shots[0].image, shots[0][lang].alt, width, height, "high")}</a>
<div class="demo-copy"><p class="badge">${t.interactive}</p><h2 id="demo-title">${t.demoPanelTitle}</h2><p>${t.demoPanelText}</p>${data.note ? `<p class="hint">${escape(data.note)}</p>` : ""}
<div class="actions">${link(t.demo, demoUrl(project, lang), "btn btn-primary btn-lg", labelled(t.demo, name), "ext")}${project.repo ? link(t.source, project.repo, "btn btn-secondary btn-lg", "", "ext") : ""}</div></div></section>`;
  } else {
    media = `<div class="case-block case-visual">${illustration(project, lang, true)}</div>`;
  }

  const gallery = extraShots.length ? `<section class="case-block" id="captures" aria-labelledby="captures-title"><h2 id="captures-title" class="block-title">${t.sections.captures}</h2>
<div class="gallery gallery--${extraShots.length}">${extraShots.map((shot) => `<figure class="shot">${image(shot.image, shot[lang].alt, shot.size[0], shot.size[1])}${shot[lang].caption ? `<figcaption>${escape(shot[lang].caption)}</figcaption>` : ""}</figure>`).join("")}</div></section>` : "";

  const backend = project.backend ? `<div class="case-evidence">
<h3>${t.dataModel}</h3><ul class="relations">${project.backend.relations.map(([owner, child, key]) => `<li><code>${escape(owner)}</code><span>1 → N</span><code>${escape(child)}</code><small>${escape(key)}</small></li>`).join("")}</ul>
<p>${escape(data.dataModel)}</p>
<h3>${t.apiRoutes}</h3><dl class="api-routes">${project.backend.routes.map(([route, description]) => `<div><dt><code>${escape(route)}</code></dt><dd>${escape(description[lang])}</dd></div>`).join("")}</dl>
</div>` : "";
  const references = project.references ? `<div class="case-evidence"><h3>${t.references}</h3><ul class="points points--plain">${project.references.map(([url, pt, en]) => `<li>${link(lang === "pt" ? pt : en, url, "", "", "ext")}</li>`).join("")}</ul></div>` : "";
  const video = project.video ? `<section class="case-block" id="walkthrough" aria-labelledby="walkthrough-title"><h2 class="block-title" id="walkthrough-title">${t.demoVideo}</h2>
<video class="case-video" controls playsinline preload="none" poster="/images/${escape(project.image)}" aria-describedby="walkthrough-description"><source src="${escape(project.video)}" type="video/webm">${link(t.demoVideo, project.video)}</video>
<p id="walkthrough-description" class="hint">${escape(data.videoDescription)}</p></section>` : "";
  const featuresBlock = data.features?.length ? `<div class="case-features"><h3>${t.featuresHeading}</h3>${list(data.features)}</div>` : "";

  return `<article class="wrap case"><header class="case-hero"><div class="case-intro">${link(t.back, home(lang) + "#work", "back", "", "left")}
<p class="eyebrow">${escape(data.category)}</p><h1>${escape(name)}</h1><p class="lead">${escape(data.intro)}</p>
<div class="differential"><p class="label">${t.caseHighlight}</p><p>${escape(data.differential)}</p></div>
${tagList(project)}<div class="actions">${project.demo ? link(t.demo, demoUrl(project, lang), "btn btn-primary btn-lg", "", "ext") : ""}${project.repo ? link(t.source, project.repo, "btn btn-secondary btn-lg", "", "ext") : ""}</div></div>
<dl class="facts">${facts.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${value}</dd></div>`).join("")}</dl></header>
${media}${video}${gallery}
<div class="case-layout"><nav class="toc" aria-label="${t.tocLabel}" data-spy="toc"><p class="toc-title">${t.toc}</p><ol>${toc.map(([id, label]) => `<li>${link(label, "#" + id)}</li>`).join("")}</ol></nav>
<div class="case-body">
<section class="case-section reveal" id="problem" aria-labelledby="problem-title"><h2 id="problem-title">${t.sections.problem}</h2><p>${escape(data.problem)}</p>${featuresBlock}</section>
<section class="case-section reveal" id="architecture" aria-labelledby="architecture-title"><h2 id="architecture-title">${t.sections.architecture}</h2>
<ol class="flow" aria-label="${t.flow}">${data.flow.map((label) => `<li>${escape(label)}</li>`).join("")}</ol>${backend}</section>
<section class="case-section reveal" id="decisions" aria-labelledby="decisions-title"><h2 id="decisions-title">${t.sections.decisions}</h2>${list(sentences(data.decision))}${references}</section>
<section class="case-section reveal" id="contributions" aria-labelledby="contributions-title"><h2 id="contributions-title">${t.sections.contributions}</h2>
<div class="credit credit--own"><h3>${t.own}</h3>${list(sentences(data.credit), "points points--plain")}</div>${data.aiSupport ? `<details class="credit credit--ai"><summary>${t.ai}</summary>${list([data.aiSupport, data.aiVerification].filter(Boolean), "points points--plain")}</details>` : ""}</section>
<section class="case-section reveal" id="results" aria-labelledby="results-title"><h2 id="results-title">${t.sections.results}</h2>${list(sentences(data.result))}${project.evidence ? `<p class="evidence">${link(project.evidence[lang], project.evidence.url, "", "", "ext")}</p>` : ""}
${data.nextStep ? `<div class="case-next"><h3>${t.nextSteps}</h3><p>${escape(data.nextStep)}</p></div>` : ""}</section>
</div></div>
${neighbours.length ? `<nav class="pager" aria-label="${t.pager}">${neighbours.map(([rel, target, label, ico]) => `<a class="pager-link pager-link--${rel}" rel="${rel}" href="${caseUrl(target, lang)}"><span class="pager-label">${rel === "prev" ? icon(ico) : ""}${label}${rel === "next" ? icon(ico) : ""}</span><span class="pager-name">${escape(titleFor(target, lang))}</span></a>`).join("")}</nav>` : ""}
</article>`;
}

export function notFound(lang) {
  const t = copy[lang];
  return `<section class="wrap missing"><p class="eyebrow">404</p><h1>${t.missing}</h1><p class="lead">${t.missingText}</p><div class="actions">${link(t.home, home(lang), "btn btn-primary btn-lg")}</div></section>`;
}

export { titleFor };
