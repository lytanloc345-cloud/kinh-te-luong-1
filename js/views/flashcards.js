window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.flashcards = function (root) {
  const S = window.KTL.Storage;
  const all = window.KTL.FLASHCARDS || [];

  const TYPE_LABELS = {
    all: "Tất cả 5 loại thẻ",
    concept: "Khái niệm → Định nghĩa",
    formula: "Công thức → Ý nghĩa",
    assumption: "Giả định → Điều kiện",
    theory: "Lý thuyết → Trả lời",
    distinguish: "Phân biệt dễ nhầm lẫn"
  };

  let chapFilter = "all";
  let typeFilter = "all";
  let statusFilter = "all"; // all | learning | known
  let idx = 0;
  let flipped = false;

  function getDeck() {
    const fcState = S.getState().flashcards;
    return all.filter(c => {
      if (chapFilter !== "all" && String(c.chapter) !== chapFilter) return false;
      if (typeFilter !== "all" && c.type !== typeFilter) return false;
      const st = fcState[c.id] || "learning";
      if (statusFilter === "learning" && st === "known") return false;
      if (statusFilter === "known" && st !== "known") return false;
      return true;
    });
  }

  function render() {
    const deck = getDeck();
    if (idx >= deck.length) idx = Math.max(0, deck.length - 1);
    const card = deck[idx];
    const fcState = S.getState().flashcards;
    const knownCount = all.filter(c => fcState[c.id] === "known").length;
    const cardStatus = card ? (fcState[card.id] || "learning") : null;

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Flashcard học chủ động</h1>
          <p class="page-sub">Đã thuộc <strong>${knownCount}/${all.length}</strong> thẻ. Bấm vào thẻ hoặc nhấn phím Space để lật.</p>
        </div>
      </div>

      <div class="filter-bar">
        <select class="select" id="fc-chap">
          <option value="all" ${chapFilter === "all" ? "selected" : ""}>Tất cả 4 chương</option>
          <option value="1" ${chapFilter === "1" ? "selected" : ""}>Chương 1</option>
          <option value="2" ${chapFilter === "2" ? "selected" : ""}>Chương 2</option>
          <option value="3" ${chapFilter === "3" ? "selected" : ""}>Chương 3</option>
          <option value="4" ${chapFilter === "4" ? "selected" : ""}>Chương 4</option>
        </select>
        <select class="select" id="fc-type">
          ${Object.entries(TYPE_LABELS).map(([k, v]) => `<option value="${k}" ${typeFilter === k ? "selected" : ""}>${v}</option>`).join("")}
        </select>
        <select class="select" id="fc-status">
          <option value="all" ${statusFilter === "all" ? "selected" : ""}>Tất cả trạng thái</option>
          <option value="learning" ${statusFilter === "learning" ? "selected" : ""}>Chỉ thẻ chưa thuộc</option>
          <option value="known" ${statusFilter === "known" ? "selected" : ""}>Chỉ thẻ đã thuộc</option>
        </select>
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.85rem; color:var(--text-muted);">
            <div>
              <span class="tag tag-accent">Chương ${card.chapter}</span>
              <span class="tag" style="margin-left:6px;">${TYPE_LABELS[card.type]}</span>
            </div>
            <div>Thẻ <strong>${idx + 1} / ${deck.length}</strong> • ${cardStatus === "known" ? '<span style="color:var(--success);font-weight:700;">Đã thuộc</span>' : '<span style="color:var(--warn);font-weight:600;">Chưa thuộc</span>'}</div>
          </div>

          <div class="flashcard ${flipped ? "flipped" : ""}" id="fc-card" tabindex="0" role="button" aria-label="Lật thẻ flashcard">
            <div class="fc-side-label">${flipped ? "Mặt sau – Đáp án & Giải thích" : "Mặt trước – Câu hỏi / Khái niệm"}</div>
            <div class="fc-body">${flipped ? card.back : card.front}</div>
            <div class="fc-hint">Bấm vào thẻ để ${flipped ? "xem lại câu hỏi" : "lật xem đáp án"}</div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm" id="fc-prev" ${idx === 0 ? "disabled" : ""}>← Thẻ trước</button>
              <button class="btn btn-sm" id="fc-next" ${idx >= deck.length - 1 ? "disabled" : ""}>Thẻ sau →</button>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm ${cardStatus === "learning" ? "btn-primary" : ""}" id="fc-mark-learning">Chưa thuộc (Ôn lại)</button>
              <button class="btn btn-sm ${cardStatus === "known" ? "btn-primary" : ""}" id="fc-mark-known">✓ Đã thuộc</button>
            </div>
          </div>
        </div>
      ` : `
        <div class="card empty-state">
          Không có thẻ nào khớp bộ lọc hiện tại.
          <div style="margin-top:12px;"><button class="btn btn-sm" id="fc-reset-filter">Hiện tất cả thẻ</button></div>
        </div>
      `}
    `;

    root.querySelector("#fc-chap").addEventListener("change", e => { chapFilter = e.target.value; idx = 0; flipped = false; render(); });
    root.querySelector("#fc-type").addEventListener("change", e => { typeFilter = e.target.value; idx = 0; flipped = false; render(); });
    root.querySelector("#fc-status").addEventListener("change", e => { statusFilter = e.target.value; idx = 0; flipped = false; render(); });

    if (card) {
      const cardEl = root.querySelector("#fc-card");
      cardEl.addEventListener("click", () => { flipped = !flipped; render(); });
      cardEl.addEventListener("keydown", e => {
        if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); flipped = !flipped; render(); }
      });
      root.querySelector("#fc-prev").addEventListener("click", () => { if (idx > 0) { idx--; flipped = false; render(); } });
      root.querySelector("#fc-next").addEventListener("click", () => { if (idx < deck.length - 1) { idx++; flipped = false; render(); } });
      root.querySelector("#fc-mark-learning").addEventListener("click", () => {
        S.setFlashcard(card.id, "learning");
        if (idx < deck.length - 1) idx++;
        flipped = false;
        render();
      });
      root.querySelector("#fc-mark-known").addEventListener("click", () => {
        S.setFlashcard(card.id, "known");
        if (idx < deck.length - 1) idx++;
        flipped = false;
        render();
      });
    } else {
      const resetBtn = root.querySelector("#fc-reset-filter");
      if (resetBtn) resetBtn.addEventListener("click", () => { chapFilter = "all"; typeFilter = "all"; statusFilter = "all"; idx = 0; flipped = false; render(); });
    }

    window.KTL.Math.render(root);
  }

  render();
};
