window.KTL = window.KTL || {};

window.KTL.Math = {
  render(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        // Fallback: keep raw LaTeX text visible
      }
    }
  },

  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  formatDuration(seconds) {
    const mins = Math.floor((seconds || 0) / 60);
    if (mins < 60) return `${mins} phút`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}g ${m}p`;
  },

  // Toolbar snippets for essay math input
  SNIPPETS: [
    { label: "β̂ⱼ", code: "$\\hat{\\beta}_j$" },
    { label: "ŷᵢ", code: "$\\hat{y}_i$" },
    { label: "Σ", code: "$\\sum_{i=1}^n$" },
    { label: "R²", code: "$R^2$" },
    { label: "H₀ / H₁", code: "$H_0: \\beta_1 = 0$, $H_1: \\beta_1 \\neq 0$" },
    { label: "t-stat", code: "$t = \\frac{\\hat{\\beta}_j - a_j}{se(\\hat{\\beta}_j)}$" },
    { label: "F-stat", code: "$F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/(n-k-1)}$" },
    { label: "KTC", code: "$\\hat{\\beta}_j \\pm t_{\\alpha/2}(df) \\cdot se(\\hat{\\beta}_j)$" }
  ]
};
