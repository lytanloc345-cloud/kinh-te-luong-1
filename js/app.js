window.KTL = window.KTL || {};
window.KTL.CHAPTERS = window.KTL.CHAPTERS || {};

(function () {
  const S = window.KTL.Storage;
  const SUN_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const MOON_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  let currentRoute = "dashboard";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = theme === "dark" ? SUN_SVG : MOON_SVG;
    const btn1 = document.getElementById("theme-toggle-btn");
    const btn2 = document.getElementById("mobile-theme-btn");
    if (btn1) btn1.innerHTML = icon;
    if (btn2) btn2.innerHTML = icon;
  }

  function toggleTheme() {
    const next = S.getState().theme === "dark" ? "light" : "dark";
    S.setTheme(next);
    applyTheme(next);
  }

  function updateSidebarProgress() {
    const pct = S.getGlobalProgress();
    const pctEl = document.getElementById("global-progress-pct");
    const fillEl = document.getElementById("global-progress-fill");
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const st = S.getState();
    [1, 2, 3, 4].forEach(id => {
      const dot = document.getElementById(`chap-dot-${id}`);
      if (dot) dot.classList.toggle("done", Boolean(st.chaptersRead[id]));
    });

    const timeEl = document.getElementById("sidebar-study-time");
    if (timeEl) timeEl.textContent = window.KTL.Math.formatDuration(st.studySeconds);
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-overlay")?.classList.remove("open");
  }

  function navigate(route) {
    currentRoute = route;
    closeMobileSidebar();

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === route);
    });

    const root = document.getElementById("view-root");
    if (!root) return;

    if (route === "dashboard") window.KTL.Views.dashboard(root);
    else if (route === "formulas") window.KTL.Views.formulas(root);
    else if (route === "flashcards") window.KTL.Views.flashcards(root);
    else if (route === "practice") window.KTL.Views.practice(root);
    else if (route === "exam") window.KTL.Views.exam(root);
    else if (route.startsWith("chapter-")) {
      const chapId = Number(route.split("-")[1]);
      window.KTL.Views.theory(root, chapId);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    updateSidebarProgress();
  }

  window.KTL.App = {
    navigate,
    updateSidebarProgress,
    practicePresetChapter: null,
    refreshAll() {
      applyTheme(S.getState().theme);
      updateSidebarProgress();
      navigate(currentRoute);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(S.getState().theme);

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.route));
    });

    document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
    document.getElementById("mobile-theme-btn")?.addEventListener("click", toggleTheme);

    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
      document.getElementById("sidebar-overlay")?.classList.toggle("open");
    });
    document.getElementById("sidebar-overlay")?.addEventListener("click", closeMobileSidebar);

    // Track active study time every 30s
    setInterval(() => {
      if (!document.hidden) {
        S.addStudySeconds(30);
        const timeEl = document.getElementById("sidebar-study-time");
        if (timeEl) timeEl.textContent = window.KTL.Math.formatDuration(S.getState().studySeconds);
      }
    }, 30000);

    // Wait briefly if KaTeX defer script is still loading
    const start = () => navigate("dashboard");
    if (typeof window.renderMathInElement === "function") start();
    else window.addEventListener("load", start, { once: true });
  });
})();
