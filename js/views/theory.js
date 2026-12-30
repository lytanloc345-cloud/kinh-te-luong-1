window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.theory = function (root, chapId) {
  const ch = window.KTL.CHAPTERS[chapId];
  const S = window.KTL.Storage;
  if (!ch) {
    root.innerHTML = `<div class="empty-state">Không tìm thấy dữ liệu Chương ${chapId}.</div>`;
    return;
  }

  const isRead = S.getState().chaptersRead[chapId];

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div style="display:flex; gap:8px; align-items:center; margin-bottom:6px; flex-wrap:wrap;">
          <span class="tag tag-accent">Chương ${ch.id}</span>
          <span class="tag">${ch.sourceTag}</span>
        </div>
        <h1 class="page-title">${ch.title}</h1>
        <p class="page-sub">${ch.subtitle}</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn ${isRead ? "" : "btn-primary"}" id="btn-toggle-read">
          ${isRead ? "✓ Đã hoàn thành lý thuyết" : "Đánh dấu đã học xong"}
        </button>
        <button class="btn" id="btn-practice-chap">Luyện tập Chương ${ch.id}</button>
      </div>
    </div>

    <div class="card">
      <h2 class="card-title">1. Mục tiêu học tập</h2>
      <ul style="margin:0; padding-left:20px; display:grid; gap:6px;">
        ${ch.objectives.map(o => `<li>${o}</li>`).join("")}
      </ul>
    </div>

    <div class="card">
      <h2 class="card-title">2. Sơ đồ tổng quan kiến thức</h2>
      <div class="mindmap-grid">
        ${ch.overviewMap.map(node => `
          <div class="mindmap-node">
            <h4>${node.title}</h4>
            <ul>${node.items.map(i => `<li>${i}</li>`).join("")}</ul>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="card">
      <h2 class="card-title">3. Nội dung lý thuyết chi tiết</h2>
      ${ch.sections.map((sec, idx) => `
        <div class="accordion-item ${idx === 0 ? "open" : ""}">
          <button class="accordion-head" type="button">
            <span>
              ${sec.title}
              ${sec.tag ? `<span class="tag ${sec.tag.includes("Mở rộng") ? "tag-info" : "tag-accent"}" style="margin-left:8px;">${sec.tag}</span>` : ""}
            </span>
            <span class="acc-icon">${idx === 0 ? "−" : "+"}</span>
          </button>
          <div class="accordion-body">
            ${sec.body}
          </div>
        </div>
      `).join("")}
    </div>

    <div class="card">
      <h2 class="card-title">4. Ví dụ minh họa có lời giải từng bước</h2>
      ${ch.examples.map((ex, i) => `
        <div style="padding:14px; background:var(--surface-alt); border:1px solid var(--border); border-radius:var(--radius-sm); ${i > 0 ? "margin-top:14px;" : ""}">
          <div style="font-weight:700; margin-bottom:6px; color:var(--accent);">${ex.title}</div>
          <div style="margin-bottom:10px;">${ex.problem}</div>
          <ul class="step-list">
            ${ex.steps.map(st => `<li class="step-item">${st}</li>`).join("")}
          </ul>
        </div>
      `).join("")}
    </div>

    <div class="grid-2" style="margin-top:16px;">
      <div class="card">
        <h2 class="card-title" style="color:var(--danger);">5. Lỗi sinh viên thường mắc</h2>
        <ul style="margin:0; padding-left:18px; display:grid; gap:8px; font-size:0.9rem;">
          ${ch.commonMistakes.map(m => `<li>${m}</li>`).join("")}
        </ul>
      </div>
      <div class="card">
        <h2 class="card-title" style="color:var(--warn);">6. Các nội dung dễ nhầm lẫn</h2>
        <ul style="margin:0; padding-left:18px; display:grid; gap:8px; font-size:0.9rem;">
          ${ch.confusions.map(c => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="card" style="margin-top:16px;">
      <h2 class="card-title">7. Tổng kết kiến thức cuối chương</h2>
      <div class="callout">
        <ul style="margin:0; padding-left:18px; display:grid; gap:6px;">
          ${ch.summary.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top:14px; flex-wrap:wrap; gap:8px;">
        ${chapId > 1 ? `<button class="btn btn-sm" data-goto="chapter-${chapId - 1}">← Chương ${chapId - 1}</button>` : `<span></span>`}
        ${chapId < 4 ? `<button class="btn btn-sm btn-primary" data-goto="chapter-${chapId + 1}">Sang Chương ${chapId + 1} →</button>` : `<button class="btn btn-sm btn-primary" data-goto="exam">Thử sức với Đề thi thử →</button>`}
      </div>
    </div>
  `;

  root.querySelectorAll(".accordion-head").forEach(head => {
    head.addEventListener("click", () => {
      const item = head.parentElement;
      const open = item.classList.toggle("open");
      head.querySelector(".acc-icon").textContent = open ? "−" : "+";
    });
  });

  root.querySelector("#btn-toggle-read").addEventListener("click", () => {
    S.toggleChapterRead(chapId);
    window.KTL.App.updateSidebarProgress();
    window.KTL.Views.theory(root, chapId);
  });

  root.querySelector("#btn-practice-chap").addEventListener("click", () => {
    window.KTL.App.practicePresetChapter = chapId;
    window.KTL.App.navigate("practice");
  });

  root.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => window.KTL.App.navigate(btn.dataset.goto));
  });

  window.KTL.Math.render(root);
};
