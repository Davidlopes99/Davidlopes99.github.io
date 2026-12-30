// Progressive enhancements. The page is fully usable without this file.
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Highlight the section currently being read (main nav on the home page, table of contents on case studies).
  const header = document.querySelector(".site-header");
  for (const group of document.querySelectorAll("[data-spy]")) {
    const entries = [...group.querySelectorAll("a[href*='#']")]
      .filter((a) => a.pathname === location.pathname && a.hash.length > 1)
      .map((a) => ({ link: a, target: document.getElementById(a.hash.slice(1)), hash: a.hash }))
      .filter((entry) => entry.target);
    if (!entries.length) continue;

    let queued = false;
    let lockedEntry = null;
    let unlockTimer = 0;

    const applyCurrent = (current) => {
      for (const entry of entries) {
        if (entry === current) entry.link.setAttribute("aria-current", "true");
        else entry.link.removeAttribute("aria-current");
      }
    };

    const readingLine = () => {
      const stickyBottom = header && getComputedStyle(header).position === "sticky"
        ? Math.max(0, header.getBoundingClientRect().bottom)
        : 0;
      return stickyBottom + Math.min(innerHeight * 0.28, 200);
    };

    const update = () => {
      queued = false;
      if (lockedEntry) {
        applyCurrent(lockedEntry);
        return;
      }
      const line = readingLine();
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = innerHeight + scrollY >= docHeight - 48;
      let current = null;
      for (const entry of entries) {
        if (entry.target.getBoundingClientRect().top <= line) current = entry;
      }
      if (atBottom) {
        current = entries[entries.length - 1];
      } else if (scrollY < 40 && entries[0].target.getBoundingClientRect().top > line) {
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

  // 2. Reveal blocks that start below the fold as they scroll into view (skipped for reduced motion).
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((items) => {
      for (const item of items) if (item.isIntersecting) { item.target.classList.remove("is-pending"); observer.unobserve(item.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const element of document.querySelectorAll(".reveal")) {
      if (element.getBoundingClientRect().top > innerHeight) { element.classList.add("is-pending"); observer.observe(element); }
    }
  }

  // 3. Loading state for embedded live demos: the iframe fades in once the remote app has answered.
  for (const frame of document.querySelectorAll(".demo-frame")) {
    const iframe = frame.querySelector("iframe");
    if (!iframe) continue;
    iframe.addEventListener("load", () => frame.classList.add("is-ready"), { once: true });
  }
})();
