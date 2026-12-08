import assert from "node:assert/strict";
import test from "node:test";
import axe from "axe-core";
import { chromium } from "playwright";
import { serve } from "../src/serve.mjs";
import { projects } from "../src/projects.mjs";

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
      assert.equal(await page.locator('main a[href*="sessao-aberta"]').count(), 0);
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
      else external.add(href);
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
      const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(30000) });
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
    for (const route of ["/", "/en/", "/projetos/pingodot/", "/en/projects/programacao-paralela/", "/projetos/modelador-geometrico/"]) {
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
  for (const [route, theme, width] of [["/", "light", 1280], ["/en/", "dark", 390], ["/projetos/pingodot/", "dark", 1280], ["/en/projects/banco-de-dados-ii/", "light", 390]]) {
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
      ["estudo-pingodot.png", 1440, 980, "dark", "/projetos/pingodot/"]
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(origin + route);
      await page.locator("#theme").selectOption(theme);
      await page.screenshot({ path: capture + "/" + filename });
    }
  }
});

test.after(() => server ? new Promise((resolve) => server.close(resolve)) : undefined);
