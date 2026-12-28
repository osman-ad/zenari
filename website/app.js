/* Zenari site scripts: theme, reveal-on-scroll, release links.
   NOTE: set RELEASES_BASE to the fork's GitHub repo after the first push,
   every Download tile and GitHub link picks it up automatically. */
const RELEASES_BASE = "https://github.com/YOUR-USERNAME/zenari";

(function () {
  document.documentElement.classList.add("js");
  const saved = localStorage.getItem("zenari-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("zenari-theme", next);
    });
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  document.querySelectorAll("[data-repo-link]").forEach(a => { a.href = RELEASES_BASE; a.target = "_blank"; rel = "noopener"; });
  document.querySelectorAll(".dl-tile").forEach(a => {
    a.href = RELEASES_BASE + "/releases/latest";
    a.target = "_blank"; a.rel = "noopener";
  });
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
