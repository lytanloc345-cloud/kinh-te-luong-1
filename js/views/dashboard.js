window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.dashboard = function (root) {
  const S = window.KTL.Storage;
  const state = S.getState();
  const matrix = window.KTL.MATRIX;

  const mcqEntries = Object.values(state.mcqHistory);
  const totalMcqDone = mcqEntries.length;
  const totalMcqCorrect = mcqEntries.filter(x => x.correct).length;
  const accuracy = totalMcqDone ? Math.round((totalMcqCorrect / totalMcqDone) * 100) : 0;

  const essayEntries = Object.values(state.essayProgress);
  const totalEssayDone = essayEntries.filter(x => x.completed).length;

  const exams = state.examHistory || [];
  const avgExamScore = exams.length
    ? (exams.reduce((a, b) => a + (b.totalPct || 0), 0) / exams.length).toFixed(1)
    : "—";

  // Wrong topics analysis
  const wrongByChapter = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const wrongByLevel = {};
  mcqEntries.forEach(item => {
    if (item.wrongCount > 0) {
      wrongByChapter[item.chapter] = (wrongByChapter[item.chapter] || 0) + item.wrongCount;
      wrongByLevel[item.level] = (wrongByLevel[item.level] || 0) + item.wrongCount;
    }
  });

  // Flashcard stats
  const allFc = window.KTL.FLASHCARDS || [];
  const knownFc = allFc.filter(f => state.flashcards[f.id] === "known").length;

  // Recommendations
  const recs = [];
  [1, 2, 3, 4].forEach(id => {
    const p = S.getChapterProgress(id);
    if (!state.chaptersRead[id]) {
      recs.push({ text: `Đọc và đánh dấu hoàn thành lý thuyết Chương ${id}: ${matrix.chapters[id - 1].title}`, route: `chapter-${id}` });
    } else if (wrongByChapter[id] > 0) {
      recs.push({ text: `Ôn lại ${wrongByChapter[id]} lượt sai trắc nghiệm ở Chương ${id}`, route: "practice" });
    } else if (p < 70) {
      recs.push({ text: `Làm thêm bài tập Chương ${id} (tiến độ hiện tại ${p}%)`, route: "practice" });
    }
  });
  if (knownFc < allFc.length) {
    recs.push({ text: `Ôn Flashcard chủ động (đã thuộc ${knownFc}/${allFc.length} thẻ)`, route: "flashcards" });
  }
  if (!exams.length) {
    recs.push({ text: "Thử làm 1 đề thi thử tổng hợp 4 chương để đánh giá năng lực đầu vào", route: "exam" });
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Tổng quan ôn thi Kinh tế lượng 1</h1>
        <p class="page-sub">Bám sát slide Wooldridge 5e (UEH) + bổ trợ NEU & đề thi mẫu đại học.</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-primary" data-goto="exam">Làm đề thi thử</button>
        <button class="btn" data-goto="practice">Luyện tập ngay</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:18px;">
      <div class="stat-card">
        <div class="stat-label">Tổng câu đã làm</div>
        <div class="stat-value">${totalMcqDone + totalEssayDone}</div>
        <div class="stat-note">${totalMcqDone}/80 TN • ${totalEssayDone}/80 Tự luận</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tỷ lệ đúng trắc nghiệm</div>
        <div class="stat-value">${accuracy}%</div>
        <div class="stat-note">${totalMcqCorrect} câu đúng / ${totalMcqDone} câu làm</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Điểm TB thi thử</div>
        <div class="stat-value">${avgExamScore}${exams.length ? "%" : ""}</div>
        <div class="stat-note">${exams.length} đề thi đã nộp</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Thời gian học</div>
        <div class="stat-value">${window.KTL.Math.formatDuration(state.studySeconds)}</div>
        <div class="stat-note">Flashcard thuộc: ${knownFc}/${allFc.length}</div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:18px;">
      <div class="card">
        <h2 class="card-title">Tiến độ 4 chương</h2>
        ${matrix.chapters.map(c => {
          const pct = S.getChapterProgress(c.id);
          const read = state.chaptersRead[c.id];
          return `
            <div style="margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px; gap:8px;">
                <button class="btn-ghost" style="padding:2px 4px; font-weight:600; font-size:0.9rem; cursor:pointer; border:none; text-align:left;" data-goto="chapter-${c.id}">
                  ${c.code}: ${c.title}
                </button>
                <span style="font-family:var(--font-mono); font-size:0.82rem; font-weight:700; color:var(--accent);">${pct}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div style="font-size:0.78rem; color:var(--text-soft); margin-top:4px; display:flex; justify-content:space-between;">
                <span>Lý thuyết: ${read ? "Đã học" : "Chưa đánh dấu"}</span>
                <span>Tỷ trọng thi: ${c.examWeight.split(" ")[0]}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="card">
        <h2 class="card-title">Gợi ý ôn tập ưu tiên</h2>
        ${recs.length ? `
          <ul style="margin:0; padding-left:18px; display:grid; gap:9px; font-size:0.9rem;">
            ${recs.slice(0, 5).map(r => `
              <li>
                <span>${r.text}</span>
                <button class="btn btn-sm btn-ghost" style="margin-left:6px; color:var(--accent);" data-goto="${r.route}">Mở →</button>
              </li>
            `).join("")}
          </ul>
        ` : `<div class="empty-state">Bạn đã hoàn thành toàn bộ mục tiêu ôn tập!</div>`}

        <div style="margin-top:18px; padding-top:14px; border-top:1px solid var(--border);">
          <div style="font-weight:600; font-size:0.88rem; margin-bottom:8px;">Phân bố lỗi sai trắc nghiệm</div>
          ${Object.values(wrongByChapter).some(v => v > 0) ? `
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${[1, 2, 3, 4].map(id => wrongByChapter[id] ? `<span class="tag tag-danger">Chương ${id}: ${wrongByChapter[id]} lỗi</span>` : "").join("")}
              ${Object.entries(wrongByLevel).map(([lvl, cnt]) => `<span class="tag tag-warn">${lvl}: ${cnt} lỗi</span>`).join("")}
            </div>
          ` : `<div style="font-size:0.85rem; color:var(--text-soft);">Chưa ghi nhận lỗi sai nào. Hãy luyện tập để hệ thống phát hiện điểm yếu.</div>`}
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h2 class="card-title">Bảng quy đổi ký hiệu UEH (Wooldridge) – NEU</h2>
      <p style="margin:0 0 10px; font-size:0.88rem; color:var(--text-muted);">
        Website chuẩn hóa theo ký hiệu <strong>Wooldridge (UEH)</strong> và chú thích tương ứng <strong>NEU (Bùi Dương Hải)</strong> để bạn không bị nhầm khi đối chiếu hai bộ slide hoặc đề thi.
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Khái niệm</th>
              <th>Wooldridge / UEH (Chính)</th>
              <th>NEU (Bổ trợ)</th>
              <th>Lưu ý khi làm bài</th>
            </tr>
          </thead>
          <tbody>
            ${matrix.notationTable.map(row => `
              <tr>
                <td><strong>${row.concept}</strong></td>
                <td>${row.ueh}</td>
                <td>${row.neu}</td>
                <td style="color:var(--text-muted);">${row.note}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h2 class="card-title">Lịch sử làm bài thi thử</h2>
      ${exams.length ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Thời gian</th><th>Cấu hình đề</th><th>Trắc nghiệm</th><th>Tự luận (tự chấm)</th><th>Tổng (%)</th></tr>
            </thead>
            <tbody>
              ${exams.map(ex => `
                <tr>
                  <td>${ex.date}</td>
                  <td><strong>${ex.title}</strong></td>
                  <td>${ex.mcqMax > 0 ? `${ex.mcqScore.toFixed(2)} / ${ex.mcqMax}` : "—"}</td>
                  <td>${ex.essayMax > 0 ? `${ex.essayScore !== null ? ex.essayScore.toFixed(2) : "Chưa chấm"} / ${ex.essayMax}` : "—"}</td>
                  <td><span class="tag ${ex.totalPct >= 80 ? "tag-success" : ex.totalPct >= 50 ? "tag-warn" : "tag-danger"}">${ex.totalPct.toFixed(1)}%</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="empty-state">Chưa có bài thi thử nào. Vào mục <strong>Thi thử đại học</strong> để bắt đầu.</div>`}
    </div>

    <div class="card">
      <h2 class="card-title">Sao lưu & Quản lý dữ liệu học tập</h2>
      <p style="margin:0 0 12px; font-size:0.86rem; color:var(--text-muted);">
        Tiến độ được lưu tự động trên trình duyệt (localStorage). Bạn có thể xuất file JSON để chuyển sang máy khác hoặc chia sẻ/khôi phục.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button class="btn btn-sm" id="btn-export-json">Xuất tiến độ (.json)</button>
        <label class="btn btn-sm" style="cursor:pointer;">
          Nhập tiến độ (.json)
          <input type="file" id="input-import-json" accept=".json" style="display:none;" />
        </label>
        <button class="btn btn-sm btn-ghost" style="color:var(--danger);" id="btn-reset-all">Xóa toàn bộ tiến độ</button>
      </div>
    </div>
  `;

  root.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => window.KTL.App.navigate(btn.dataset.goto));
  });

  root.querySelector("#btn-export-json").addEventListener("click", () => {
    const blob = new Blob([S.exportJSON()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ktl1-tien-do-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  root.querySelector("#input-import-json").addEventListener("change", (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        S.importJSON(reader.result);
        alert("Đã nhập tiến độ thành công!");
        window.KTL.App.refreshAll();
      } catch (err) {
        alert("File không hợp lệ: " + err.message);
      }
    };
    reader.readAsText(file);
  });

  root.querySelector("#btn-reset-all").addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ, lịch sử làm bài và flashcard không?")) {
      S.resetAll();
      window.KTL.App.refreshAll();
    }
  });

  window.KTL.Math.render(root);
};
