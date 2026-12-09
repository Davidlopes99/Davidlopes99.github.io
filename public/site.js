// Progressive enhancements. The page is fully usable without this file.
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Highlight the section currently being read (main nav on the home page, table of contents on case studies).
  for (const group of document.querySelectorAll("[data-spy]")) {
    const entries = [...group.querySelectorAll("a[href*='#']")]
      .filter((a) => a.pathname === location.pathname && a.hash.length > 1)
      .map((a) => ({ link: a, target: document.getElementById(a.hash.slice(1)) }))
      .filter((entry) => entry.target);
    if (!entries.length) continue;
    let queued = false;
    const update = () => {
      queued = false;
      const line = innerHeight * 0.35;
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      for (const entry of entries) if (entry.target.getBoundingClientRect().top <= line) current = entry;
      if (atBottom) current = entries[entries.length - 1];
      for (const entry of entries) {
        if (entry === current) entry.link.setAttribute("aria-current", "true");
        else entry.link.removeAttribute("aria-current");
      }
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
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
