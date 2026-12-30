import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import axe from "axe-core";
import { chromium } from "playwright";
import { serve } from "../src/serve.mjs";
import { projects } from "../src/projects.mjs";
import { site } from "../src/copy.mjs";

const target = process.env.PORTFOLIO_URL;
const server = target ? null : await serve(0);
const origin = new URL(target ?? "http://127.0.0.1:" + server.address().port).origin;
const routes = ["/", "/en/", ...projects.flatMap(({ id }) => ["/projetos/" + id + "/", "/en/projects/" + id + "/"])];
const capture = process.env.PORTFOLIO_CAPTURES;
const context = { timeout: 115000 };
const modeler = projects.find(({ id }) => id === "modelador-geometrico");

async function allowLocalModelerLayout(page) {
  if (!target && modeler.demo) {
    await page.route(new URL(modeler.demo).origin + "/**", route => route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Modeler layout fixture</title>"
    }));
  }
}

test("all localized pages have valid links, metadata and loaded assets", context, async (t) => {
  const browser = await chromium.launch({ channel: process.env.PORTFOLIO_BROWSER || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await allowLocalModelerLayout(page);
  const errors = [];
  const internal = new Set();
  const featured = projects.filter((project) => project.featured !== false);
  const external = new Set();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("response", (response) => { if (response.status() >= 400) errors.push(response.status() + " " + response.url()); });
  for (const route of routes) {
    const result = await page.goto(origin + route);
    assert.equal(result.status(), 200, route);
    const lang = route.startsWith("/en/") ? "en" : "pt-BR";
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    assert.equal(await page.locator("main h1").count(), 1);
    if (route === "/" || route === "/en/") {
      assert.equal(await page.locator(".project-card").count(), featured.length);
      assert.equal(await page.locator(".quick-item .btn-primary").first().getAttribute("href"), projects.find(({ id }) => id === "servicedesk").demo);
      assert.match(await page.locator(".quick-item").first().locator(".btn-secondary").getAttribute("href"), /\/servicedesk\/#walkthrough$/);
      assert.match(await page.locator(".quick-item").nth(1).locator(".btn-secondary").getAttribute("href"), /\/mediavault\/#walkthrough$/);
      assert.equal(await page.locator(".hero .focus").count(), 0, "redundant Hero tech pills removed");
      assert.match(await page.locator(".hero .lead").textContent(), /Java.*Spring Boot.*PostgreSQL.*React/);
      const expectedShot = route === "/en/" ? "servicedesk-dashboard-en.png" : "servicedesk-dashboard-pt.png";
      assert.match(await page.locator("#servicedesk .project-visual img").getAttribute("src"), new RegExp(expectedShot + "$"));
      assert.equal(await page.locator('#research a[href="https://github.com/gems-uff/ping/pull/6"]').count(), 1);
      assert.equal(await page.locator('main a[href*="sessao-aberta"]').count(), 0);
      const resume = page.locator(".hero .actions .btn-primary");
      assert.equal(await resume.getAttribute("href"), site.resumeByLang[route === "/en/" ? "en" : "pt"]);
      assert.equal(await resume.getAttribute("hreflang"), lang);
      assert.equal(await resume.getAttribute("download"), "");
      assert.equal(await page.locator("#contact a[href^='mailto:']").getAttribute("href"), "mailto:" + site.email);
      const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert.equal(person.email, "mailto:" + site.email);
      assert.equal(person.image, site.origin + site.portrait);
    }
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://davidlopes99.github.io" + route);
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      assert.equal(await image.evaluate(async (element) => {
        try { await element.decode(); return element.naturalWidth > 0; } catch { return false; }
      }), true, "image decoded at " + route);
    }
    if (modeler.demo && route.includes("modelador-geometrico")) {
      const frame = page.locator(".native-modeler iframe");
      assert.equal(await frame.getAttribute("src"), lang === "pt-BR" ? modeler.demoPt : modeler.demo);
      assert.ok(await frame.getAttribute("title"));
    }
    for (const href of await page.locator("a[href]").evaluateAll((links) => links.map((link) => link.href))) {
      const url = new URL(href);
      if (url.origin === origin && !projects.some(({ demo }) => demo === href)) internal.add(href);
      else if (["https:", "http:"].includes(url.protocol)) external.add(href);
    }
  }
  for (const address of internal) {
    const url = new URL(address);
    const response = await page.request.get(url.origin + url.pathname);
    assert.equal(response.status(), 200, address);
    if (url.hash) assert.match(await response.text(), new RegExp('id="' + url.hash.slice(1) + '"'), address);
  }
  assert.ok(external.size >= 17);
  if (process.env.PORTFOLIO_CHECK_EXTERNAL) {
    const results = await Promise.allSettled([...external].map(async (url) => {
      const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(90000) })
        .catch((error) => { throw new Error(url + " → " + error.message, { cause: error }); });
      await response.body?.cancel();
      const linkedInBlocked = new URL(url).hostname.endsWith(".linkedin.com") && response.status === 999;
      assert.ok(response.ok || linkedInBlocked, url + " -> " + response.status);
      return [url, response.status, linkedInBlocked];
    }));
    for (const result of results) console.log(result.status === "fulfilled" ? result.value.join(" ") : result.reason.message);
    assert.equal(results.filter((result) => result.status === "rejected").length, 0, "external link failures");
  }
  assert.deepEqual(errors, []);
  for (const [path, heading] of [["/404.html", "Página não encontrada"], ["/en/404.html", "Page not found"]]) {
    await page.goto(origin + path);
    assert.equal(await page.locator("main h1").textContent(), heading);
  }
  assert.equal((await page.request.get(origin + "/__portfolio_missing_path__")).status(), 404);
});

test("keyboard, language, persisted theme, mobile and axe", context, async (t) => {
  const browser = await chromium.launch({ channel: process.env.PORTFOLIO_BROWSER || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage({ colorScheme: "light", viewport: { width: 1280, height: 900 } });
  await allowLocalModelerLayout(page);
  for (const [width, height] of [[320, 800], [390, 844], [768, 900], [1280, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    for (const route of ["/", "/en/", "/projetos/servicedesk/", "/en/projects/servicedesk/", "/projetos/pingodot/", "/en/projects/programacao-paralela/", "/projetos/modelador-geometrico/"]) {
      await page.goto(origin + route);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + " at " + width);
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(origin + "/");
  await page.keyboard.press("Tab");
  assert.match(await page.locator(":focus").textContent(), /Ir para/);
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(":focus").getAttribute("id"), "main");
  await page.locator("#theme").focus();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.getByRole("link", { name: "English", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, "/en/");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.locator("#theme").selectOption("system");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
  await page.getByRole("link", { name: "Case study · PinGODOT", exact: true }).click();
  await page.getByRole("link", { name: "Português" }).click();
  assert.equal(new URL(page.url()).pathname, "/projetos/pingodot/");
  assert.equal(await page.locator("h1").textContent(), "PinGODOT");
  for (const [route, theme, width] of [["/", "light", 1280], ["/en/", "dark", 390], ["/projetos/servicedesk/", "dark", 1280], ["/en/projects/servicedesk/", "light", 768], ["/projetos/pingodot/", "dark", 1280], ["/en/projects/banco-de-dados-ii/", "light", 390]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin + route);
    await page.locator("#theme").selectOption(theme);
    await page.evaluate(axe.source);
    const audit = await page.evaluate(() => window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
    assert.deepEqual(audit.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), [], route + " " + theme);
  }
  if (capture) {
    for (const [filename, width, height, theme, route] of [
      ["desktop-claro.png", 1440, 980, "light", "/"],
      ["desktop-escuro.png", 1440, 980, "dark", "/"],
      ["celular-claro.png", 390, 844, "light", "/"],
      ["celular-escuro.png", 390, 844, "dark", "/en/"],
      ["servicedesk-desktop.png", 1440, 980, "dark", "/projetos/servicedesk/"],
      ["servicedesk-tablet-en.png", 768, 1024, "light", "/en/projects/servicedesk/"]
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(origin + route);
      await page.locator("#theme").selectOption(theme);
      await page.screenshot({ path: capture + "/" + filename });
    }
  }
});

test("redesign contracts: hierarchy, uncropped media, case structure, motion and accessibility", context, async (t) => {
  const browser = await chromium.launch({ channel: process.env.PORTFOLIO_BROWSER || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage({ colorScheme: "light", viewport: { width: 1440, height: 900 } });
  await allowLocalModelerLayout(page);
  // Simulate a browser that still has old responses for the unversioned assets.
  await page.route(/\/(?:style\.css|theme\.js|site\.js)$/, route => route.fulfill({
    contentType: route.request().resourceType() === "stylesheet" ? "text/css" : "text/javascript",
    body: ""
  }));
  const primary = ["servicedesk", "mediavault", "pingodot"];
  const secondary = ["banco-de-dados-ii", "programacao-paralela", "modelador-geometrico", "netaudit"];

  for (const route of ["/", "/en/"]) {
    await page.goto(origin + route);
    const stylesheet = await page.locator('link[rel="stylesheet"]').getAttribute("href");
    const scripts = await page.locator("head script[src]").evaluateAll(items => items.map(item => item.getAttribute("src")));
    assert.match(stylesheet, /^\/style\.[a-f0-9]{12}\.css$/);
    assert.match(scripts[0], /^\/theme\.[a-f0-9]{12}\.js$/);
    assert.match(scripts[1], /^\/site\.[a-f0-9]{12}\.js$/);
    for (const asset of [stylesheet, ...scripts]) {
      const response = await page.request.get(origin + asset);
      assert.equal(response.status(), 200, asset);
      const fingerprint = createHash("sha256").update(await response.body()).digest("hex").slice(0, 12);
      assert.ok(asset.includes("." + fingerprint + "."), asset + " matches its content");
    }
    assert.equal(await page.locator(".quick-item").first().evaluate(item => getComputedStyle(item).display), "grid");
    assert.equal(await page.locator(".skill-grid").evaluate(grid => getComputedStyle(grid).display), "grid");
    assert.deepEqual(await page.locator("#work .project-card").evaluateAll((cards) => cards.map((card) => card.id)), primary, "main projects and order");
    assert.deepEqual(await page.locator("#more .project-card").evaluateAll((cards) => cards.map((card) => card.id)), secondary, "additional projects and order");
    assert.ok(await page.evaluate(() => document.querySelector("#work .project-card").getBoundingClientRect().top < innerHeight), "first project card is visible without scrolling at 1440x900");
    for (const card of await page.locator(".project-card").all()) {
      const id = await card.getAttribute("id");
      const project = projects.find((item) => item.id === id);
      assert.equal(await card.locator(".differential").count(), 1, id + " technical highlight");
      assert.ok(await card.locator(".tags li").count() >= 2, id + " technologies");
      assert.equal(await card.locator('a.btn-primary[aria-label*="·"]').count(), project.demo ? 1 : 0, id + " demo button only when a demo exists");
      assert.equal(await card.locator('a[href*="/projetos/"], a[href*="/projects/"]').count() > 0, true, id + " case study link");
      assert.equal(await card.locator('a[href^="https://github.com/Davidlopes99/"]').count(), project.repo ? 1 : 0, id + " source link only when public");
    }
    // Real screenshots must never be cropped.
    const fits = await page.locator(".project-visual img, .quick-thumb img").evaluateAll((images) => images.map((image) => getComputedStyle(image).objectFit));
    assert.ok(fits.length >= 6 && fits.every((fit) => fit === "contain"), "screenshots use object-fit: contain");
    assert.equal(await page.locator("#about .section-lead").count(), 0, "no redundant subtitle beside Proven technical skills");
    assert.equal(await page.locator("#skills .skill-card").count(), 4, "four resume-aligned skill categories");
    assert.deepEqual(await page.locator("#skills .skill-card").evaluateAll((cards) => cards.map((card) => card.dataset.skillGroup)), ["backend", "database", "frontend", "testing-infra"], "exact four requested skill categories");
    assert.equal(await page.locator('[data-skill-group="frontend"] a[href*="pingodot"]').count(), 0, "PinGODOT is never listed as Frontend proof");
    assert.equal(await page.locator('[data-skill-group="frontend"] a[href*="netaudit"]').count(), 0, "NetAudit is not listed as React/TypeScript Frontend proof");
    assert.equal(await page.locator("#skills .skill-card .proof .proof-scope").count(), await page.locator("#skills .skill-card .proof li").count(), "every proof item states exact demonstrated technologies");
    assert.ok(await page.locator("#skills .skill-card .proof a").count() >= 10, "skills link to evidence projects");
    assert.equal(await page.locator('.skill-card a[href*="sessao-aberta"]').count(), 0);
    // Home visual & content contracts from Stage 6 revision
    assert.equal(await page.locator('#banco-de-dados-ii .diagram-art--er svg[role="img"]').count(), 1, "Chinook ER SVG on BD II card");
    assert.equal(await page.locator('#programacao-paralela .diagram-art--parallel svg[role="img"]').count(), 1, "Parallel arch SVG on Home card");
    assert.equal(await page.locator('#programacao-paralela .evidence-table').count(), 0, "benchmark table removed from Home showcase");
    assert.match(await page.locator('#mediavault').textContent(), /43.*89/, "MediaVault shows concrete 43 -> 89 Lighthouse metric");
    assert.equal(await page.locator('#mediavault a[href*="#walkthrough"]').count(), 1, "MediaVault card highlights video beside Demo");
    // ServiceDesk card actions stay cleanly on a single row at desktop 1440px (Source code not orphaned).
    const sdActionTops = await page.locator('#servicedesk .project-links a').evaluateAll((links) => links.map((a) => Math.round(a.getBoundingClientRect().top)));
    assert.equal(sdActionTops.length, 4, "ServiceDesk has 4 actions");
    assert.ok(Math.max(...sdActionTops) - Math.min(...sdActionTops) <= 8, "ServiceDesk actions stay aligned on one row: " + sdActionTops.join(","));
    // Stage 6 hierarchy contracts: Research precedes Additional projects, direct LinkedIn/Email in Hero, SBGames 2026 & B2 English visible.
    const researchBeforeMore = await page.evaluate(() =>
      document.querySelector("#research").getBoundingClientRect().top < document.querySelector("#more").getBoundingClientRect().top
    );
    assert.equal(researchBeforeMore, true, "Research section precedes additional projects");
    assert.equal(await page.locator(".hero-direct a[href^='mailto:']").count(), 1, "direct email link in hero");
    assert.equal(await page.locator(".hero-direct a[href*='linkedin.com']").count(), 1, "direct LinkedIn link in hero");
    assert.match(await page.locator(".hero-credentials").textContent(), /SBGames 2026/);
    assert.match(await page.locator(".hero-credentials").textContent(), /B2/);
  }

  // Case studies: required structure, original/AI separation and the secondary-alternative labelling.
  for (const route of routes.filter((r) => r.includes("/projetos/") || r.includes("/projects/"))) {
    await page.goto(origin + route);
    for (const id of ["problem", "architecture", "decisions", "contributions", "results"]) assert.equal(await page.locator("#" + id).count(), 1, route + " #" + id);
    assert.equal(await page.locator("#architecture .flow li").count(), 4, route + " architecture diagram");
    const credits = page.locator("#contributions");
    const project = projects.find(({ id }) => route.endsWith("/" + id + "/"));
    const data = project[route.startsWith("/en/") ? "en" : "pt"];
    assert.equal(await credits.locator(".credit--own li").allTextContents().then(items => items.join(" ")), data.credit);
    const support = credits.locator("details.credit--ai");
    assert.equal(await support.getAttribute("open"), null, route + " support is secondary");
    assert.equal(await support.locator("li").first().textContent(), data.aiSupport);
    assert.equal(await page.locator(".facts dt").count() >= 2, true);
  }
  await page.goto(origin + "/en/projects/modelador-geometrico/");
  assert.equal(await page.locator(".alt-demo a").getAttribute("href"), modeler.webAdaptation, "JavaScript adaptation stays as a labelled secondary option");
  assert.match(await page.locator(".alt-demo p").textContent(), /not the original/i);
  await page.goto(origin + "/projetos/pingodot/");
  assert.equal(await page.locator(".demo-panel a.btn-primary").getAttribute("href"), projects.find(({ id }) => id === "pingodot").demoPt, "PinGODOT opens the original Coin Rush demo");
  assert.equal(await page.locator(".gallery img, .poster img").count(), 2, "both real PinGODOT captures");
  await page.goto(origin + "/projetos/mediavault/");
  assert.match(await page.locator(".case-intro .differential").textContent(), /Destaque técnico/);
  assert.equal(await page.locator(".relations li").count(), 2);
  assert.equal(await page.locator(".api-routes dt").count(), 6);
  assert.ok(await page.locator("video source").getAttribute("src"));
  await page.goto(origin + "/projetos/servicedesk/");
  assert.match(await page.locator(".facts").textContent(), /v0\.1\.1/, "ServiceDesk case study shows release v0.1.1");
  const walkthrough = page.locator("#walkthrough video");
  await walkthrough.evaluate((video) => video.load());
  await page.waitForFunction(() => document.querySelector("#walkthrough video").readyState >= 1);
  assert.ok(await walkthrough.evaluate((video) => Number.isFinite(video.duration) && video.duration > 30));
  await page.goto(origin + "/");
  const [resumeDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator(".hero .actions .btn-primary").click()
  ]);
  assert.equal(resumeDownload.suggestedFilename(), "Curriculo-David-Lopes.pdf");
  await page.goto(origin + "/en/");
  const [resumeDownloadEn] = await Promise.all([
    page.waitForEvent("download"),
    page.locator(".hero .actions .btn-primary").click()
  ]);
  assert.equal(resumeDownloadEn.suggestedFilename(), "Resume-David-Lopes-EN.pdf");
  await page.goto(origin + "/en/projects/programacao-paralela/");
  assert.equal(await page.locator(".evidence-table tbody tr").count(), 2);

  // Motion: reveal never changes opacity; reduced motion disables it entirely.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/");
  assert.ok(await page.locator(".reveal.is-pending").count() > 0, "below-the-fold blocks wait to reveal");
  assert.deepEqual(await page.locator(".reveal").evaluateAll((items) => [...new Set(items.map((item) => getComputedStyle(item).opacity))]), ["1"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(origin + "/");
  assert.equal(await page.locator(".reveal.is-pending").count(), 0, "no pending reveals with reduced motion");

  // Active section follows scrolling across desktop (900 & 1080 height) & mobile, including #more -> #work and clean #about vs #contact.
  for (const vp of [{ width: 1280, height: 900 }, { width: 1440, height: 1080 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(vp);
    await page.goto(origin + "/");
    for (const [sectionId, expectedHash] of [["work", "#work"], ["research", "#research"], ["more", "#work"], ["about", "#about"]]) {
      await page.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }), sectionId);
      await page.waitForFunction((hash) => document.querySelector('header nav a[aria-current]')?.getAttribute("href").endsWith(hash), expectedHash);
    }
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await page.waitForFunction(() => document.querySelector('header nav a[aria-current]')?.getAttribute("href").endsWith("#contact"));
  }

  // Mobile diagram zoom modal works without horizontal page overflow and closes with Escape.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/");
  await page.locator('#banco-de-dados-ii [data-diagram-expand]').click();
  assert.equal(await page.locator('#diagram-dialog').evaluate((d) => d.open), true);
  assert.equal(await page.locator('#diagram-dialog svg').count(), 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no page overflow with diagram dialog open");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator('#diagram-dialog').evaluate((d) => d.open), false);

  // No sideways scrolling anywhere at the smallest and largest widths.
  for (const width of [320, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(origin + route);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + " at " + width);
    }
  }

  // axe (WCAG 2.1 A/AA) on every route, both themes and both layouts.
  for (const [width, theme] of [[1280, "light"], [1280, "dark"], [390, "light"], [390, "dark"]]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(origin + route);
      await page.locator("#theme").selectOption(theme);
      await page.evaluate(axe.source);
      const audit = await page.evaluate(() => window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
      assert.deepEqual(audit.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), [], route + " " + theme + " " + width);
    }
  }
});

test.after(() => server ? new Promise((resolve) => server.close(resolve)) : undefined);
