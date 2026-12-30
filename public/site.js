// Progressive enhancements. The page is fully usable without this file.
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Highlight the section currently being read (main nav on the home page, table of contents on case studies).
  const header = document.querySelector(".site-header");
  for (const group of document.querySelectorAll("[data-spy]")) {
    const entries = [...group.querySelectorAll("a[href*='#']")]
      .filter((a) => a.pathname === location.pathname && a.hash.length > 1)
      .map((a) => ({ link: a, id: a.hash.slice(1), target: document.getElementById(a.hash.slice(1)), hash: a.hash }))
      .filter((entry) => entry.target);
    if (!entries.length) continue;

    // Include auxiliary sections (such as #more -> "work") mapped to an existing nav link, sorted in document order.
    const byId = new Map(entries.map((entry) => [entry.id, entry]));
    const observed = entries.map((entry) => ({ target: entry.target, entry }));
    if (group.dataset.spy === "nav") {
      for (const extra of document.querySelectorAll("[data-nav-section]")) {
        const mapped = byId.get(extra.dataset.navSection);
        if (mapped && extra !== mapped.target) observed.push({ target: extra, entry: mapped });
      }
      observed.sort((a, b) => (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    }

    let queued = false;
    let lockedEntry = null;
    let unlockTimer = 0;

    const applyCurrent = (current) => {
      for (const entry of entries) {
        if (entry === current) entry.link.setAttribute("aria-current", "true");
        else entry.link.removeAttribute("aria-current");
      }
    };

    const stickyBottom = () => header && getComputedStyle(header).position === "sticky"
      ? Math.max(0, header.getBoundingClientRect().bottom)
      : 0;

    const readingLine = () => stickyBottom() + Math.min(innerHeight * 0.28, 190);

    const update = () => {
      queued = false;
      if (lockedEntry) {
        applyCurrent(lockedEntry);
        return;
      }
      const topEdge = stickyBottom();
      const line = readingLine();
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = innerHeight + scrollY >= docHeight - 6;
      const lastEntry = entries[entries.length - 1];
      const prevEntry = entries.length > 1 ? entries[entries.length - 2] : null;

      let current = null;
      for (const item of observed) {
        if (item.target.getBoundingClientRect().top <= line) current = item.entry;
      }
      if (atBottom) {
        const lastRect = lastEntry.target.getBoundingClientRect();
        const prevRect = prevEntry?.target.getBoundingClientRect();
        const prevScrolledPast = !prevRect || prevRect.top < topEdge - 40;
        const lastProminent = lastRect.top <= innerHeight * 0.62;
        if (location.hash === lastEntry.hash || prevScrolledPast || lastProminent) {
          current = lastEntry;
        } else if (prevEntry && prevRect.top <= line) {
          current = prevEntry;
        }
      } else if (scrollY < 40 && observed[0].target.getBoundingClientRect().top > line) {
        current = null;
      }
      applyCurrent(current);
    };

    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    const releaseLock = () => {
      if (!lockedEntry) return;
      clearTimeout(unlockTimer);
      lockedEntry = null;
      schedule();
    };

    for (const entry of entries) {
      entry.link.addEventListener("click", () => {
        clearTimeout(unlockTimer);
        lockedEntry = entry;
        applyCurrent(entry);
        unlockTimer = setTimeout(releaseLock, 800);
      });
    }

    addEventListener("wheel", releaseLock, { passive: true });
    addEventListener("touchstart", releaseLock, { passive: true });
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("hashchange", () => {
      const match = entries.find((entry) => entry.hash === location.hash);
      if (match) applyCurrent(match);
      schedule();
    });
    if ("onscrollend" in window) addEventListener("scrollend", releaseLock, { passive: true });
    update();
  }

  // 2. Accessible zoom modal for technical SVG diagrams (especially readable on narrow mobile screens).
  const dialog = document.getElementById("diagram-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const titleEl = dialog.querySelector("#diagram-dialog-title");
    const stageEl = dialog.querySelector(".diagram-dialog-stage");
    const closeBtn = dialog.querySelector("[data-diagram-close]");
    let opener = null;

    const close = () => {
      if (dialog.open) dialog.close();
    };

    for (const btn of document.querySelectorAll("[data-diagram-expand]")) {
      btn.addEventListener("click", () => {
        const svg = btn.closest(".diagram-art")?.querySelector("svg");
        if (!svg) return;
        opener = btn;
        titleEl.textContent = btn.dataset.diagramTitle || "";
        stageEl.replaceChildren(svg.cloneNode(true));
        dialog.showModal();
        stageEl.scrollLeft = 0;
        closeBtn?.focus();
      });
    }

    closeBtn?.addEventListener("click", close);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener("close", () => {
      opener?.focus();
      opener = null;
    });
  }

  // 3. Reveal blocks that start below the fold as they scroll into view (skipped for reduced motion).
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((items) => {
      for (const item of items) if (item.isIntersecting) { item.target.classList.remove("is-pending"); observer.unobserve(item.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const element of document.querySelectorAll(".reveal")) {
      if (element.getBoundingClientRect().top > innerHeight) { element.classList.add("is-pending"); observer.observe(element); }
    }
  }

  // 4. Loading state for embedded live demos: the iframe fades in once the remote app has answered.
  for (const frame of document.querySelectorAll(".demo-frame")) {
    const iframe = frame.querySelector("iframe");
    if (!iframe) continue;
    iframe.addEventListener("load", () => frame.classList.add("is-ready"), { once: true });
  }
})();
