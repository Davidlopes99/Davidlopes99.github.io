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
  right: "M3 8h10M8.5 3.5 13 8l-4.5 4.5",
  expand: "M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"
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
<link rel="preload" href="/fonts/plex-sans-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/plex-sans-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/plex-mono-500.woff2" as="font" type="font/woff2" crossorigin>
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

/* ---------- verified technical SVG diagrams ---------- */
function diagramDialog(lang) {
  const t = copy[lang];
  return `<dialog class="diagram-dialog" id="diagram-dialog" aria-labelledby="diagram-dialog-title">
<div class="diagram-dialog-head"><h2 id="diagram-dialog-title">${escape(t.expandDiagram)}</h2><button type="button" class="btn btn-secondary btn-sm" data-diagram-close>${escape(t.closeDiagram)}</button></div>
<p class="diagram-dialog-hint">${escape(t.diagramHint)}</p>
<div class="diagram-dialog-stage" tabindex="0"></div></dialog>`;
}

function chinookErSvg(lang) {
  const t = copy[lang];
  const pt = lang === "pt";
  const footer = "Chinook · PostgreSQL 16 · pg_index · gerar_create_tables() · triggers & rollback";
  const trigEmp = pt ? "trigger: datas válidas" : "trigger: valid dates";
  const procCust = pt ? "proc: email único" : "proc: unique email";
  const trigInv = "trigger: SUM(unit_price × qty)";
  const title = pt ? "Diagrama ER · Chinook (PostgreSQL 16)" : "ER Diagram · Chinook (PostgreSQL 16)";
  return `<div class="diagram-art diagram-art--er"><svg viewBox="0 0 640 360" width="640" height="360" role="img" aria-label="${escape(t.schemaDiagramLabel)}" xmlns="http://www.w3.org/2000/svg">
<rect width="640" height="360" fill="#0d192d"/>
<text x="20" y="24" fill="#8fb8f0" font-family="'IBM Plex Mono',monospace" font-size="11.5" font-weight="500" letter-spacing="0.06em">ERD · CHINOOK (POSTGRESQL 16)</text>
<text x="620" y="24" text-anchor="end" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10.5">PK / FK · 1:N</text>
<line x1="20" y1="34" x2="620" y2="34" stroke="#22375a" stroke-width="1"/>
<!-- employee self-ref reports_to -->
<path d="M102 58 V44 H196 V76 H184" fill="none" stroke="#52c7ff" stroke-width="1.3" stroke-dasharray="3 2"/>
<rect x="116" y="37" width="76" height="13" rx="3" fill="#0d192d"/>
<text x="154" y="46.5" text-anchor="middle" fill="#8ecaff" font-family="'IBM Plex Mono',monospace" font-size="8.5">reports_to</text>
<!-- employee (1) -> (N) customer -->
<line x1="184" y1="102" x2="232" y2="102" stroke="#52c7ff" stroke-width="1.6"/>
<line x1="191" y1="96" x2="191" y2="108" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M223 102 L232 96 M223 102 L232 108" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<text x="208" y="94" text-anchor="middle" fill="#c7d8f2" font-family="'IBM Plex Mono',monospace" font-size="9.5">1 : N</text>
<!-- customer (1) -> (N) invoice -->
<line x1="406" y1="102" x2="454" y2="102" stroke="#52c7ff" stroke-width="1.6"/>
<line x1="413" y1="96" x2="413" y2="108" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M445 102 L454 96 M445 102 L454 108" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<text x="430" y="94" text-anchor="middle" fill="#c7d8f2" font-family="'IBM Plex Mono',monospace" font-size="9.5">1 : N</text>
<!-- invoice (1) -> (N) invoice_line -->
<line x1="536" y1="164" x2="536" y2="198" stroke="#52c7ff" stroke-width="1.6"/>
<line x1="530" y1="171" x2="542" y2="171" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M536 189 L530 198 M536 189 L542 198" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<text x="556" y="184" fill="#c7d8f2" font-family="'IBM Plex Mono',monospace" font-size="9.5">1 : N</text>
<!-- track (1) -> (N) invoice_line -->
<line x1="296" y1="252" x2="380" y2="252" stroke="#52c7ff" stroke-width="1.6"/>
<line x1="303" y1="246" x2="303" y2="258" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M371 252 L380 246 M371 252 L380 258" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<text x="338" y="244" text-anchor="middle" fill="#c7d8f2" font-family="'IBM Plex Mono',monospace" font-size="9.5">1 : N</text>
<!-- Table: employee -->
<g transform="translate(20,58)">
<rect width="164" height="106" rx="6" fill="#132642" stroke="#365583" stroke-width="1.4"/>
<path d="M0 6 a6 6 0 0 1 6 -6 h152 a6 6 0 0 1 6 6 v20 h-164 z" fill="#1b3760"/>
<text x="10" y="17" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12" font-weight="600">employee</text>
<text x="10" y="42" fill="#fbbf24" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">PK</text>
<text x="32" y="42" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">employee_id</text>
<text x="10" y="59" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">FK</text>
<text x="32" y="59" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="11">reports_to</text>
<text x="10" y="76" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">birth_date, hire_date</text>
<text x="10" y="96" fill="#7dd3fc" font-family="'IBM Plex Sans',sans-serif" font-size="10">${escape(trigEmp)}</text>
</g>
<!-- Table: customer -->
<g transform="translate(232,58)">
<rect width="174" height="106" rx="6" fill="#132642" stroke="#365583" stroke-width="1.4"/>
<path d="M0 6 a6 6 0 0 1 6 -6 h162 a6 6 0 0 1 6 6 v20 h-174 z" fill="#1b3760"/>
<text x="10" y="17" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12" font-weight="600">customer</text>
<text x="10" y="42" fill="#fbbf24" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">PK</text>
<text x="32" y="42" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">customer_id</text>
<text x="10" y="59" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">FK</text>
<text x="32" y="59" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="11">support_rep_id</text>
<text x="10" y="76" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">email (UNIQUE, NOT NULL)</text>
<text x="10" y="96" fill="#7dd3fc" font-family="'IBM Plex Sans',sans-serif" font-size="10">${escape(procCust)}</text>
</g>
<!-- Table: invoice -->
<g transform="translate(454,58)">
<rect width="166" height="106" rx="6" fill="#132642" stroke="#4f83cc" stroke-width="1.6"/>
<path d="M0 6 a6 6 0 0 1 6 -6 h154 a6 6 0 0 1 6 6 v20 h-166 z" fill="#1f4275"/>
<text x="10" y="17" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12" font-weight="600">invoice</text>
<text x="10" y="42" fill="#fbbf24" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">PK</text>
<text x="32" y="42" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">invoice_id</text>
<text x="10" y="59" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">FK</text>
<text x="32" y="59" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="11">customer_id</text>
<text x="10" y="76" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="10">total (NUMERIC)</text>
<text x="10" y="96" fill="#7dd3fc" font-family="'IBM Plex Sans',sans-serif" font-size="10">${escape(trigInv)}</text>
</g>
<!-- Table: track -->
<g transform="translate(150,208)">
<rect width="146" height="84" rx="6" fill="#132642" stroke="#365583" stroke-width="1.4"/>
<path d="M0 6 a6 6 0 0 1 6 -6 h134 a6 6 0 0 1 6 6 v20 h-146 z" fill="#1b3760"/>
<text x="10" y="17" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12" font-weight="600">track</text>
<text x="10" y="44" fill="#fbbf24" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">PK</text>
<text x="32" y="44" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">track_id</text>
<text x="10" y="64" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">name, unit_price</text>
</g>
<!-- Table: invoice_line -->
<g transform="translate(380,198)">
<rect width="240" height="106" rx="6" fill="#132642" stroke="#4f83cc" stroke-width="1.6"/>
<path d="M0 6 a6 6 0 0 1 6 -6 h228 a6 6 0 0 1 6 6 v20 h-240 z" fill="#1f4275"/>
<text x="10" y="17" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12" font-weight="600">invoice_line</text>
<text x="10" y="42" fill="#fbbf24" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">PK</text>
<text x="32" y="42" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">invoice_line_id</text>
<text x="10" y="59" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">FK</text>
<text x="32" y="59" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="11">invoice_id → invoice</text>
<text x="10" y="76" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="10.5" font-weight="600">FK</text>
<text x="32" y="76" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="11">track_id → track</text>
<text x="10" y="94" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">unit_price, quantity</text>
</g>
<!-- Catalog & DDL highlight badge -->
<rect x="20" y="218" width="110" height="64" rx="6" fill="#0f213b" stroke="#2c4b78" stroke-width="1.2" stroke-dasharray="4 3"/>
<text x="30" y="238" fill="#52c7ff" font-family="'IBM Plex Mono',monospace" font-size="9.5" font-weight="600">${pt ? "SQL · CATÁLOGO" : "SQL · CATALOG"}</text>
<text x="30" y="255" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="10">pg_index</text>
<text x="30" y="271" fill="#d3e0f4" font-family="'IBM Plex Mono',monospace" font-size="10">DDL generator</text>
<!-- Footer -->
<line x1="20" y1="322" x2="620" y2="322" stroke="#22375a" stroke-width="1"/>
<text x="20" y="343" fill="#b9c8e0" font-family="'IBM Plex Mono',monospace" font-size="10.5">${escape(footer)}</text>
</svg><button type="button" class="diagram-expand" data-diagram-expand data-diagram-title="${escape(title)}">${escape(t.expandDiagram)}${icon("expand")}</button></div>`;
}

function parallelArchSvg(lang) {
  const t = copy[lang];
  const pt = lang === "pt";
  const header = pt ? "CONCORRÊNCIA EM C · OPENMP & MPI" : "CONCURRENCY IN C · OPENMP & MPI";
  const ompTitle = "OpenMP · Odd-Even Sort";
  const evenLbl = pt ? "Fase par · pares disjuntos" : "Even phase · disjoint pairs";
  const barLbl = pt ? "barreira de sincronização" : "synchronization barrier";
  const oddLbl = pt ? "Fase ímpar · pares deslocados" : "Odd phase · shifted pairs";
  const ompNote = pt ? "Custo de sincronização medido (2k vs 10k)" : "Sync overhead measured (2k vs 10k)";
  const mpiTitle = pt ? "MPI · Distribuição de carga" : "MPI · Work Distribution";
  const rank0 = pt ? "Rank 0 · Coordenador" : "Rank 0 · Coordinator";
  const staticLbl = pt ? "Blocos estáticos" : "Static blocks";
  const dynLbl = pt ? "Lotes dinâmicos" : "Dynamic chunks";
  const mpiNote = pt ? "19 modos de comunicação validados na CI" : "19 communication modes verified in CI";
  const footer = pt
    ? "Análise completa e medianas de 7 execuções no estudo de caso"
    : "Full benchmark table (medians of 7 trials) inside the case study";
  const title = pt ? "Arquitetura · Programação Paralela (OpenMP & MPI)" : "Architecture · Parallel Programming Lab (OpenMP & MPI)";
  return `<div class="diagram-art diagram-art--parallel"><svg viewBox="0 0 640 360" width="640" height="360" role="img" aria-label="${escape(t.parallelDiagramLabel)}" xmlns="http://www.w3.org/2000/svg">
<rect width="640" height="360" fill="#0d192d"/>
<text x="20" y="24" fill="#8fb8f0" font-family="'IBM Plex Mono',monospace" font-size="11.5" font-weight="500" letter-spacing="0.06em">${escape(header)}</text>
<text x="620" y="24" text-anchor="end" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10.5">C · GCC · CI</text>
<line x1="20" y1="34" x2="620" y2="34" stroke="#22375a" stroke-width="1"/>
<!-- Left card: OpenMP Odd-Even -->
<rect x="20" y="48" width="290" height="258" rx="8" fill="#132642" stroke="#365583" stroke-width="1.4"/>
<text x="36" y="72" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12.5" font-weight="600">${escape(ompTitle)}</text>
<text x="36" y="96" fill="#9fb2ce" font-family="'IBM Plex Sans',sans-serif" font-size="11">${escape(evenLbl)}</text>
<g transform="translate(36,106)">
<rect x="0" y="0" width="56" height="28" rx="4" fill="#1b3c6b" stroke="#52c7ff" stroke-width="1.2"/>
<text x="28" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(0, 1)</text>
<rect x="66" y="0" width="56" height="28" rx="4" fill="#1b3c6b" stroke="#52c7ff" stroke-width="1.2"/>
<text x="94" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(2, 3)</text>
<rect x="132" y="0" width="56" height="28" rx="4" fill="#1b3c6b" stroke="#52c7ff" stroke-width="1.2"/>
<text x="160" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(4, 5)</text>
<rect x="198" y="0" width="60" height="28" rx="4" fill="#1b3c6b" stroke="#52c7ff" stroke-width="1.2"/>
<text x="228" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(6, 7)</text>
</g>
<line x1="36" y1="158" x2="294" y2="158" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 3"/>
<rect x="78" y="148" width="174" height="20" rx="10" fill="#0d192d" stroke="#fbbf24" stroke-width="1"/>
<text x="165" y="161.5" text-anchor="middle" fill="#fde68a" font-family="'IBM Plex Mono',monospace" font-size="10">${escape(barLbl)}</text>
<text x="36" y="192" fill="#9fb2ce" font-family="'IBM Plex Sans',sans-serif" font-size="11">${escape(oddLbl)}</text>
<g transform="translate(36,202)">
<rect x="33" y="0" width="56" height="28" rx="4" fill="#19335c" stroke="#7dd3fc" stroke-width="1.2"/>
<text x="61" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(1, 2)</text>
<rect x="99" y="0" width="56" height="28" rx="4" fill="#19335c" stroke="#7dd3fc" stroke-width="1.2"/>
<text x="127" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(3, 4)</text>
<rect x="165" y="0" width="56" height="28" rx="4" fill="#19335c" stroke="#7dd3fc" stroke-width="1.2"/>
<text x="193" y="18" text-anchor="middle" fill="#e9eef9" font-family="'IBM Plex Mono',monospace" font-size="11">(5, 6)</text>
</g>
<rect x="36" y="252" width="258" height="36" rx="5" fill="#0f213b" stroke="#2c4b78" stroke-width="1"/>
<text x="165" y="274" text-anchor="middle" fill="#c7d8f2" font-family="'IBM Plex Sans',sans-serif" font-size="11">${escape(ompNote)}</text>
<!-- Right card: MPI Coordinator & Workers -->
<rect x="330" y="48" width="290" height="258" rx="8" fill="#132642" stroke="#365583" stroke-width="1.4"/>
<text x="346" y="72" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="12.5" font-weight="600">${escape(mpiTitle)}</text>
<rect x="382" y="90" width="186" height="34" rx="6" fill="#1f4275" stroke="#52c7ff" stroke-width="1.4"/>
<text x="475" y="111" text-anchor="middle" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="11.5" font-weight="600">${escape(rank0)}</text>
<path d="M430 124 V148 H386 V174" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M475 124 V174" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<path d="M520 124 V148 H564 V174" fill="none" stroke="#52c7ff" stroke-width="1.5"/>
<rect x="352" y="138" width="108" height="18" rx="4" fill="#0d192d" stroke="#2c4b78"/>
<text x="406" y="150.5" text-anchor="middle" fill="#8ecaff" font-family="'IBM Plex Mono',monospace" font-size="9.5">${escape(staticLbl)}</text>
<rect x="490" y="138" width="108" height="18" rx="4" fill="#0d192d" stroke="#2c4b78"/>
<text x="544" y="150.5" text-anchor="middle" fill="#fde68a" font-family="'IBM Plex Mono',monospace" font-size="9.5">${escape(dynLbl)}</text>
<g transform="translate(346,174)">
<rect x="0" y="0" width="76" height="54" rx="5" fill="#19335c" stroke="#4f83cc" stroke-width="1.2"/>
<text x="38" y="23" text-anchor="middle" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="11" font-weight="600">Rank 1</text>
<text x="38" y="40" text-anchor="middle" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">Send/Recv</text>
<rect x="91" y="0" width="76" height="54" rx="5" fill="#19335c" stroke="#4f83cc" stroke-width="1.2"/>
<text x="129" y="23" text-anchor="middle" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="11" font-weight="600">Rank 2</text>
<text x="129" y="40" text-anchor="middle" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">Rsend/Ssend</text>
<rect x="182" y="0" width="76" height="54" rx="5" fill="#19335c" stroke="#4f83cc" stroke-width="1.2"/>
<text x="220" y="23" text-anchor="middle" fill="#ffffff" font-family="'IBM Plex Mono',monospace" font-size="11" font-weight="600">Rank 3</text>
<text x="220" y="40" text-anchor="middle" fill="#9fb2ce" font-family="'IBM Plex Mono',monospace" font-size="10">Isend/Bsend</text>
</g>
<rect x="346" y="252" width="258" height="36" rx="5" fill="#0f213b" stroke="#2c4b78" stroke-width="1"/>
<text x="475" y="274" text-anchor="middle" fill="#7dd3fc" font-family="'IBM Plex Sans',sans-serif" font-size="11" font-weight="500">${escape(mpiNote)}</text>
<line x1="20" y1="322" x2="620" y2="322" stroke="#22375a" stroke-width="1"/>
<text x="20" y="343" fill="#b9c8e0" font-family="'IBM Plex Mono',monospace" font-size="10.5">${escape(footer)}</text>
</svg><button type="button" class="diagram-expand" data-diagram-expand data-diagram-title="${escape(title)}">${escape(t.expandDiagram)}${icon("expand")}</button></div>`;
}

/* ---------- project visuals and cards ---------- */
function illustration(project, lang, eager = false, context = "card") { // eager: LCP candidate on case pages
  const t = copy[lang];
  if (project.image) {
    const [width, height] = project.imageSize ?? [1050, 650];
    return image(pick(project.image, lang), project[lang].alt, width, height, eager ? "high" : "lazy");
  }
  if (project.visual === "benchmark") {
    if (context === "card") return parallelArchSvg(lang);
    const size = new Intl.NumberFormat(t.html);
    const time = new Intl.NumberFormat(t.html, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    return `<div class="data-art"><table class="evidence-table"><caption>${t.benchmark} · ms</caption>
<thead><tr><th scope="col">${t.elements}</th><th scope="col">${t.one}</th><th scope="col">${t.two}</th></tr></thead>
<tbody>${project.timings.map(([elements, one, two]) => `<tr><th scope="row">${size.format(elements)}</th><td>${time.format(one)}</td><td>${time.format(two)}</td></tr>`).join("")}</tbody></table>
<p class="data-note">${t.benchNote}</p><p class="data-note">${escape(project[lang].benchmarkFinding)}</p></div>`;
  }
  return chinookErSvg(lang);
}

function projectCard(project, lang, variant) {
  const t = copy[lang];
  const data = project[lang];
  const name = titleFor(project, lang);
  const url = caseUrl(project, lang);
  const visual = project.image
    ? `<a class="project-visual${project.id === "servicedesk" ? " project-visual--surface" : ""}" href="${url}" tabindex="-1" aria-hidden="true">${illustration(project, lang, false, "card")}</a>`
    : `<div class="project-visual project-visual--diagram">${illustration(project, lang, false, "card")}</div>`;
  const compact = variant === "compact";
  const videoLink = project.video
    ? link(t.watchVideo, url + "#walkthrough", "btn btn-secondary", labelled(t.demoVideo, name))
    : "";
  return `<article class="project-card project-card--${variant} reveal" id="${project.id}">
${visual}
<div class="project-info"><div class="project-meta"><p class="category">${escape(data.category)}</p>${project.demo ? `<p class="badge">${t.interactive}</p>` : ""}</div>
<h3>${link(name, url)}</h3><p class="project-intro">${escape(data.intro)}</p>
<div class="differential"><p class="label">${t.differential}</p><p>${escape(data.differential)}</p></div>
${!compact && data.note ? `<p class="hint">${escape(data.note)}</p>` : ""}${tagList(project)}
<div class="project-links">${project.demo ? link(t.demo, demoUrl(project, lang), "btn btn-primary", labelled(t.demo, name), "ext") : ""}${videoLink}${link(t.details, url, "btn btn-secondary", labelled(t.details, name))}${project.repo ? link(t.source, project.repo, "text-link", labelled(t.source, name), "ext") : ""}</div></div></article>`;
}

function quickItem(project, lang) {
  const t = copy[lang];
  const name = titleFor(project, lang);
  const url = caseUrl(project, lang);
  const [width, height] = project.imageSize ?? [360, 240];
  const preview = project.thumb ? image(pick(project.thumb, lang), "", 360, Math.round(360 * height / width), "auto") : `<span>${escape(project.tags[0])}</span>`;
  const primaryBtn = project.demo
    ? link(t.quickDemo, demoUrl(project, lang), "btn btn-primary btn-sm", labelled(t.demo, name), "ext")
    : link("SQL", url, "btn btn-primary btn-sm", labelled("SQL", name));
  const secondaryAction = project.video
    ? link(t.quickVideo, url + "#walkthrough", "btn btn-secondary btn-sm", labelled(t.demoVideo, name))
    : "";
  return `<li class="quick-item"><a class="quick-thumb${project.id === "servicedesk" ? " quick-thumb--surface" : ""}" href="${url}" tabindex="-1" aria-hidden="true">${preview}</a>
<div class="quick-text"><p class="quick-name">${link(name, url)}</p><p class="quick-category">${escape(project[lang].category)}</p><p class="quick-stack">${project.tags.slice(0, 3).map(escape).join(" · ")}</p></div>
<div class="quick-actions">${primaryBtn}${secondaryAction}</div></li>`;
}

const sectionHead = (id, kicker, title, lead = "") =>
  `<div class="section-head section-head--split reveal"><p class="kicker">${escape(kicker)}</p><h2 id="${id}-title">${escape(title)}</h2>${lead ? `<p class="section-lead">${escape(lead)}</p>` : ""}</div>`;

function skillCard(group, lang) {
  const t = copy[lang];
  return `<article class="skill-card reveal" data-skill-group="${group.id}"><h3>${escape(pick(group.name, lang))}</h3>
<ul class="tags">${group.tech.map((tech) => `<li>${escape(pick(tech, lang))}</li>`).join("")}</ul>
<p class="proof-label">${t.provenIn}</p>
<ul class="proof">${group.proof.map((item) => {
    const id = typeof item === "string" ? item : item.id;
    const scope = typeof item === "string" ? "" : pick(item.scope, lang);
    const project = projectById(id);
    return `<li>${link(titleFor(project, lang), caseUrl(project, lang))}${scope ? `<span class="proof-scope">${escape(scope)}</span>` : ""}</li>`;
  }).join("")}</ul></article>`;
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
<section class="wrap section rule section--tight" id="more" data-nav-section="work" aria-labelledby="more-title">${sectionHead("more", t.moreKicker, t.more, t.moreLead)}
<div class="project-grid project-grid--compact">${secondary.map((project) => projectCard(project, lang, "compact")).join("")}</div></section>
<section class="wrap section rule" id="about" aria-labelledby="about-title">${sectionHead("about", t.aboutKicker, t.about)}
<dl class="profile profile--inline reveal">${t.profile.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join("")}</dl>
<div class="skills" id="skills"><div class="skill-grid">${skillGroups.map((group) => skillCard(group, lang)).join("")}</div></div></section>
<section class="wrap contact-wrap" id="contact" aria-labelledby="contact-title"><div class="contact-card reveal"><div><p class="kicker">${t.contactKicker}</p><h2 id="contact-title">${t.contact}</h2><p>${t.contactText}</p></div>
<div class="contact-actions">${link(site.email, "mailto:" + site.email, "btn btn-accent btn-lg")}${link("LinkedIn", linkedin, "btn btn-outline btn-lg", "", "ext")}${link(t.resume, site.resumeByLang[lang], "btn btn-outline btn-lg", `download hreflang="${t.html}"`, "down")}</div></div></section>
${diagramDialog(lang)}`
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
<a class="poster${project.id === "servicedesk" ? " poster--surface" : ""}" href="${escape(demoUrl(project, lang))}" tabindex="-1" aria-hidden="true">${image(pick(shots[0].image, lang), shots[0][lang].alt, width, height, "high")}</a>
<div class="demo-copy"><p class="badge">${t.interactive}</p><h2 id="demo-title">${t.demoPanelTitle}</h2><p>${t.demoPanelText}</p>${data.note ? `<p class="hint">${escape(data.note)}</p>` : ""}
<div class="actions">${link(t.demo, demoUrl(project, lang), "btn btn-primary btn-lg", labelled(t.demo, name), "ext")}${project.video ? link(t.watchVideo, "#walkthrough", "btn btn-secondary btn-lg") : ""}${project.repo ? link(t.source, project.repo, "btn btn-secondary btn-lg", "", "ext") : ""}</div></div></section>`;
  } else {
    media = `<div class="case-block case-visual">${illustration(project, lang, true, "case")}</div>`;
  }

  const gallery = extraShots.length ? `<section class="case-block" id="captures" aria-labelledby="captures-title"><h2 id="captures-title" class="block-title">${t.sections.captures}</h2>
<div class="gallery gallery--${extraShots.length}">${extraShots.map((shot) => `<figure class="shot">${image(pick(shot.image, lang), shot[lang].alt, shot.size[0], shot.size[1])}${shot[lang].caption ? `<figcaption>${escape(shot[lang].caption)}</figcaption>` : ""}</figure>`).join("")}</div></section>` : "";

  const backend = project.backend ? `<div class="case-evidence">
<h3>${t.dataModel}</h3><ul class="relations">${project.backend.relations.map(([owner, child, key]) => `<li><code>${escape(owner)}</code><span>1 → N</span><code>${escape(child)}</code><small>${escape(key)}</small></li>`).join("")}</ul>
<p>${escape(data.dataModel)}</p>
<h3>${t.apiRoutes}</h3><dl class="api-routes">${project.backend.routes.map(([route, description]) => `<div><dt><code>${escape(route)}</code></dt><dd>${escape(description[lang])}</dd></div>`).join("")}</dl>
</div>` : "";
  const references = project.references ? `<div class="case-evidence"><h3>${t.references}</h3><ul class="points points--plain">${project.references.map(([url, pt, en]) => `<li>${link(lang === "pt" ? pt : en, url, "", "", "ext")}</li>`).join("")}</ul></div>` : "";
  const video = project.video ? `<section class="case-block" id="walkthrough" aria-labelledby="walkthrough-title"><h2 class="block-title" id="walkthrough-title">${t.demoVideo}</h2>
<video class="case-video" controls playsinline preload="none" poster="/images/${escape(pick(project.image, lang))}" aria-describedby="walkthrough-description"><source src="${escape(project.video)}" type="video/webm">${link(t.demoVideo, project.video)}</video>
<p id="walkthrough-description" class="hint">${escape(data.videoDescription)}</p></section>` : "";
  const featuresBlock = data.features?.length ? `<div class="case-features"><h3>${t.featuresHeading}</h3>${list(data.features)}</div>` : "";
  const needsDialog = project.visual === "schema";

  return `<article class="wrap case"><header class="case-hero"><div class="case-intro">${link(t.back, home(lang) + "#work", "back", "", "left")}
<p class="eyebrow">${escape(data.category)}</p><h1>${escape(name)}</h1><p class="lead">${escape(data.intro)}</p>
<div class="differential"><p class="label">${t.caseHighlight}</p><p>${escape(data.differential)}</p></div>
${tagList(project)}<div class="actions">${project.demo ? link(t.demo, demoUrl(project, lang), "btn btn-primary btn-lg", "", "ext") : ""}${project.video ? link(t.watchVideo, "#walkthrough", "btn btn-secondary btn-lg") : ""}${project.repo ? link(t.source, project.repo, "btn btn-secondary btn-lg", "", "ext") : ""}</div></div>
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
${needsDialog ? diagramDialog(lang) : ""}</article>`;
}

export function notFound(lang) {
  const t = copy[lang];
  return `<section class="wrap missing"><p class="eyebrow">404</p><h1>${t.missing}</h1><p class="lead">${t.missingText}</p><div class="actions">${link(t.home, home(lang), "btn btn-primary btn-lg")}</div></section>`;
}

export { titleFor };
