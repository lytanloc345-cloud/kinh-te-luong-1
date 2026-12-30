window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.formulas = function (root) {
  const allFormulas = window.KTL.FORMULAS || [];
  let query = "";
  let chapFilter = "all";

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Kho công thức Kinh tế lượng 1</h1>
        <p class="page-sub">Tổng hợp ${allFormulas.length} công thức cốt lõi của 4 chương kèm ký hiệu, điều kiện áp dụng, ví dụ và lỗi sai.</p>
      </div>
    </div>

    <div class="filter-bar">
      <input type="search" class="input" id="formula-search" placeholder="Tìm theo tên công thức, ký hiệu, từ khóa (VD: VIF, log-log, kiểm định F, R²...)" />
      <select class="select" id="formula-chap">
        <option value="all">Tất cả 4 chương (${allFormulas.length})</option>
        <option value="1">Chương 1: Tổng quan</option>
        <option value="2">Chương 2: Hồi quy hai biến</option>
        <option value="3">Chương 3: Hồi quy bội</option>
        <option value="4">Chương 4: Suy diễn thống kê</option>
      </select>
    </div>

    <div id="formula-list"></div>
  `;

  const listEl = root.querySelector("#formula-list");

  function renderList() {
    const q = query.trim().toLowerCase();
    const list = allFormulas.filter(f => {
      if (chapFilter !== "all" && String(f.chapter) !== chapFilter) return false;
      if (!q) return true;
      const hay = `${f.name} ${f.expression} ${f.meaning} ${f.condition} ${f.example} ${f.mistakes} ${f.symbols.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    listEl.innerHTML = list.length ? list.map(f => `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
          <h2 class="card-title" style="margin:0;">${f.name}</h2>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="tag tag-accent">Chương ${f.chapter}</span>
            <span class="tag">${f.source}</span>
          </div>
        </div>
        <div class="formula-box">${f.expression}</div>
        <div class="grid-2" style="margin-top:12px;">
          <div>
            <div style="font-weight:700; font-size:0.86rem; margin-bottom:4px;">Giải thích ký hiệu</div>
            <ul style="margin:0; padding-left:18px; font-size:0.88rem; color:var(--text-muted);">
              ${f.symbols.map(s => `<li>${s}</li>`).join("")}
            </ul>
            <div style="font-weight:700; font-size:0.86rem; margin:10px 0 4px;">Điều kiện áp dụng</div>
            <div style="font-size:0.88rem; color:var(--text-muted);">${f.condition}</div>
          </div>
          <div>
            <div style="font-weight:700; font-size:0.86rem; margin-bottom:4px;">Ý nghĩa kinh tế lượng</div>
            <div style="font-size:0.88rem; color:var(--text-muted);">${f.meaning}</div>
            <div style="font-weight:700; font-size:0.86rem; margin:10px 0 4px;">Ví dụ tính toán</div>
            <div style="font-size:0.88rem;">${f.example}</div>
          </div>
        </div>
        <div class="callout warn" style="margin-top:12px; margin-bottom:0;">
          <strong>Lỗi thường gặp:</strong> ${f.mistakes}
        </div>
      </div>
    `).join("") : `<div class="empty-state">Không tìm thấy công thức nào khớp từ khóa "${window.KTL.Math.escapeHtml(query)}".</div>`;

    window.KTL.Math.render(listEl);
  }

  root.querySelector("#formula-search").addEventListener("input", (e) => {
    query = e.target.value;
    renderList();
  });

  root.querySelector("#formula-chap").addEventListener("change", (e) => {
    chapFilter = e.target.value;
    renderList();
  });

  renderList();
};
