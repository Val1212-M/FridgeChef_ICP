// Shared page behavior: theme toggle, sticky nav, mobile menu, scroll reveal
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("fc-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggle");
    const setIcon = () => { if (toggle) toggle.textContent = root.dataset.theme === "dark" ? "☀️" : "🌙"; };
    setIcon();
    toggle && toggle.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("fc-theme", root.dataset.theme);
      setIcon();
    });

    const nav = document.querySelector(".nav");
    const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll); onScroll();

    const menuBtn = document.getElementById("menuBtn");
    const links = document.querySelector(".nav-links");
    menuBtn && menuBtn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    links && links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

    const banner = document.getElementById("banner");
    const closeBanner = document.getElementById("closeBanner");
    closeBanner && closeBanner.addEventListener("click", () => banner.remove());

    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  });
})();

// Turn text + entities into highlighted HTML (like spaCy's displaCy)
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function renderHighlights(text, entities) {
  let html = "", pos = 0;
  entities.forEach((e, i) => {
    html += escapeHtml(text.slice(pos, e.start));
    html += `<mark class="ent ent-${e.label} pop" style="animation-delay:${i * 60}ms" title="${e.label}${e.label === "INGREDIENT" ? " → " + escapeHtml(e.norm) : ""}">${escapeHtml(e.text)}<small>${e.label}</small></mark>`;
    pos = e.end;
  });
  return html + escapeHtml(text.slice(pos));
}
