// Riviera Village demo: one small script, inlined into the page (no bundles, no libraries). R-016.
// Everything works as progressive enhancement: without JS the content is visible and every link works.
(() => {
  const doc = document;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Header: compact after the first screen; mobile menu */
  const header = doc.querySelector("[data-header]");
  const hero = doc.getElementById("hero");
  const bar = doc.querySelector("[data-bar]");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      const past = !e.isIntersecting;
      header?.classList.toggle("is-compact", past);
      bar?.classList.toggle("is-on", past);
    }, { rootMargin: "-120px 0px 0px 0px" }).observe(hero);
  } else {
    bar?.classList.add("is-on");
  }

  const burger = doc.querySelector("[data-burger]");
  const mnav = doc.querySelector("[data-mnav]");
  const setMenu = (open) => {
    if (!burger || !mnav) return;
    burger.setAttribute("aria-expanded", String(open));
    mnav.hidden = !open;
    doc.documentElement.classList.toggle("menu-open", open);
  };
  burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  mnav?.querySelectorAll("[data-mnav-link]").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  doc.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger?.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 75em)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  /* Reveal: the wrapper stays visible; CSS animates its children (lines) on .is-visible */
  const reveal = doc.querySelectorAll("[data-reveal]");
  if (reduce.matches || !("IntersectionObserver" in window)) {
    reveal.forEach((el) => el.classList.add("is-visible"));
  } else {
    doc.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.2 });
    reveal.forEach((el) => io.observe(el));
  }

  /* Villas: filter by bedrooms and floors (C-010 data), counter, empty state, rail arrows */
  const villas = doc.querySelector("[data-villas]");
  if (villas) {
    const cards = [...villas.querySelectorAll("[data-villa]")];
    const count = villas.querySelector("[data-count]");
    const empty = villas.querySelector("[data-empty]");
    const rail = villas.querySelector("[data-rail]");
    const state = { beds: "all", floors: "all" };
    const apply = () => {
      let shown = 0;
      for (const c of cards) {
        const ok = (state.beds === "all" || c.dataset.beds === state.beds) && (state.floors === "all" || c.dataset.floors === state.floors);
        if (ok) shown += 1;
        if (ok && c.hidden) {
          c.hidden = false;
          if (!reduce.matches) { c.classList.add("is-out"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.remove("is-out"))); }
        } else if (!ok && !c.hidden) {
          if (reduce.matches) c.hidden = true;
          else { c.classList.add("is-out"); window.setTimeout(() => { if (c.classList.contains("is-out")) c.hidden = true; }, 240); }
        } else if (ok) c.classList.remove("is-out");
      }
      if (count) count.textContent = `Показано ${shown} з ${cards.length}`;
      if (empty) empty.hidden = shown !== 0;
      if (rail) rail.scrollTo({ left: 0, behavior: reduce.matches ? "auto" : "smooth" });
    };
    villas.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.filter;
        state[key] = btn.dataset.value;
        villas.querySelectorAll(`[data-filter="${key}"]`).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        apply();
      });
    });
    villas.querySelectorAll("[data-reset]").forEach((btn) => btn.addEventListener("click", () => {
      state.beds = "all"; state.floors = "all";
      villas.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === "all")));
      apply();
    }));
    const step = (dir) => {
      if (!rail) return;
      rail.scrollBy({ left: dir * Math.max(280, rail.clientWidth * 0.6), behavior: reduce.matches ? "auto" : "smooth" });
    };
    villas.querySelector("[data-prev]")?.addEventListener("click", () => step(-1));
    villas.querySelector("[data-next]")?.addEventListener("click", () => step(1));
  }

  /* Life: tabs on desktop, accordion on mobile; one part open by default */
  const life = doc.querySelector("[data-life]");
  if (life) {
    const tabs = [...life.querySelectorAll("[data-life-btn]")];
    const wide = window.matchMedia("(min-width: 64em)");
    const open = (btn, animate) => {
      for (const b of tabs) {
        const panel = doc.getElementById(b.getAttribute("aria-controls"));
        const on = b === btn;
        b.setAttribute("aria-expanded", String(on));
        if (!panel) continue;
        panel.hidden = !on;
        if (on && animate && !reduce.matches) {
          panel.classList.remove("is-wipe");
          void panel.offsetWidth;
          panel.classList.add("is-wipe");
        }
      }
    };
    life.classList.add("is-ready");
    open(tabs[0], false);
    tabs.forEach((b) => b.addEventListener("click", () => {
      const isOpen = b.getAttribute("aria-expanded") === "true";
      if (isOpen && !wide.matches) {
        b.setAttribute("aria-expanded", "false");
        const p = doc.getElementById(b.getAttribute("aria-controls"));
        if (p) p.hidden = true;
        return;
      }
      if (!isOpen) open(b, true);
    }));
    wide.addEventListener("change", () => { if (!tabs.some((b) => b.getAttribute("aria-expanded") === "true")) open(tabs[0], false); });
  }

  /* Contact: copy the main number */
  doc.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const msg = btn.parentElement?.querySelector("[data-copy-msg]");
      try {
        await navigator.clipboard.writeText(btn.dataset.copy || "");
        if (msg) msg.textContent = "Номер скопійовано";
      } catch {
        if (msg) msg.textContent = "Не вдалося скопіювати. Номер: " + (btn.dataset.copy || "");
      }
    });
  });
})();
