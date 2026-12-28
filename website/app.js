/* Zenari site scripts: theme, scroll reveal, release links, live version. */
const RELEASES_BASE = "https://github.com/osman-ad/zenari";

(function () {
  document.documentElement.classList.add("js");

  /* theme */
  const saved = localStorage.getItem("zenari-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("zenari-theme", next);
    });
  }

  /* footer year */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* repo + download links */
  document.querySelectorAll("[data-repo-link]").forEach(a => { a.href = RELEASES_BASE; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".dl-tile").forEach(a => { a.href = RELEASES_BASE + "/releases/latest"; a.target = "_blank"; a.rel = "noopener"; });

  /* live version chip from GitHub releases */
  const ver = document.querySelector(".brand .ver");
  if (ver) {
    fetch("https://api.github.com/repos/osman-ad/zenari/releases/latest")
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d && d.tag_name) ver.textContent = d.tag_name; })
      .catch(() => {});
  }

  /* verification escape hatch: ?static shows every reveal immediately */
  if (new URLSearchParams(location.search).has("static")) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("on"));
  }

  /* reveal on scroll */
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
  }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
