window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.practice = function (root) {
  const S = window.KTL.Storage;
  const M = window.KTL.Math;

  let mode = "mcq"; // mcq | essay | mixed
  let chapFilter = window.KTL.App.practicePresetChapter ? String(window.KTL.App.practicePresetChapter) : "all";
  window.KTL.App.practicePresetChapter = null;

  // Mode 1 (MCQ) state
  let levelFilter = "all";
  let onlyWrong = false;
  let displayStyle = "single"; // single | all
  let instantFeedback = true;
  let mcqIdx = 0;
  let mcqSelections = {};
  let mcqSubmitted = false;

  // Mode 2 (Essay) state
  let essayTypeFilter = "all";
  let essayIdx = 0;
  let showSolution = false;

  // Mode 3 (Mixed timed) state
  let mixedChapter = "1";
  let mixedActive = false;
  let mixedDone = false;
  let mixedQuestions = { mcqs: [], essays: [] };
  let mixedAnswers = { mcqs: {}, essays: {}, selfScores: {} };
  let mixedRemaining = 0;
  let mixedTimerId = null;

  function clearMixedTimer() {
    if (mixedTimerId) {
      clearInterval(mixedTimerId);
      mixedTimerId = null;
    }
  }

  function getAllMcqs() {
    return [1, 2, 3, 4].flatMap(id => (window.KTL.CHAPTERS[id]?.mcqs || []));
  }
  function getAllEssays() {
    return [1, 2, 3, 4].flatMap(id => (window.KTL.CHAPTERS[id]?.essays || []));
  }

  function render() {
    if (mode !== "mixed") clearMixedTimer();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Khu vực luyện tập</h1>
          <p class="page-sub">80 câu trắc nghiệm (4 mức độ) + 80 bài tự luận chi tiết 6 bước & thang điểm tự đánh giá.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${mode === "mcq" ? "active" : ""}" data-mode="mcq">Chế độ 1: Trắc nghiệm</button>
        <button class="tab-btn ${mode === "essay" ? "active" : ""}" data-mode="essay">Chế độ 2: Tự luận & Bài tập</button>
        <button class="tab-btn ${mode === "mixed" ? "active" : ""}" data-mode="mixed">Chế độ 3: Luyện tập tổng hợp (Có giờ)</button>
      </div>

      <div id="practice-body"></div>
    `;

    root.querySelectorAll("[data-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        render();
      });
    });

    const body = root.querySelector("#practice-body");
    if (mode === "mcq") renderMcqMode(body);
    else if (mode === "essay") renderEssayMode(body);
    else renderMixedMode(body);
  }

  function renderMcqMode(container) {
    const history = S.getState().mcqHistory;
    const list = getAllMcqs().filter(q => {
      if (chapFilter !== "all" && String(q.chapter) !== chapFilter) return false;
      if (levelFilter !== "all" && q.level !== levelFilter) return false;
      if (onlyWrong && !(history[q.id] && !history[q.id].correct)) return false;
      return true;
    });

    if (mcqIdx >= list.length) mcqIdx = Math.max(0, list.length - 1);

    const answeredCount = list.filter(q => mcqSelections[q.id] !== undefined).length;
    const correctCount = list.filter(q => mcqSelections[q.id] === q.answer).length;

    container.innerHTML = `
      <div class="filter-bar">
        <select class="select" id="m-chap">
          <option value="all" ${chapFilter === "all" ? "selected" : ""}>Tất cả 4 chương (80 câu)</option>
          <option value="1" ${chapFilter === "1" ? "selected" : ""}>Chương 1 (20 câu)</option>
          <option value="2" ${chapFilter === "2" ? "selected" : ""}>Chương 2 (20 câu)</option>
          <option value="3" ${chapFilter === "3" ? "selected" : ""}>Chương 3 (20 câu)</option>
          <option value="4" ${chapFilter === "4" ? "selected" : ""}>Chương 4 (20 câu)</option>
        </select>
        <select class="select" id="m-level">
          <option value="all" ${levelFilter === "all" ? "selected" : ""}>Mọi mức độ</option>
          <option value="Nhận biết" ${levelFilter === "Nhận biết" ? "selected" : ""}>Nhận biết</option>
          <option value="Thông hiểu" ${levelFilter === "Thông hiểu" ? "selected" : ""}>Thông hiểu</option>
          <option value="Vận dụng" ${levelFilter === "Vận dụng" ? "selected" : ""}>Vận dụng</option>
          <option value="Vận dụng cao" ${levelFilter === "Vận dụng cao" ? "selected" : ""}>Vận dụng cao</option>
        </select>
        <select class="select" id="m-display">
          <option value="single" ${displayStyle === "single" ? "selected" : ""}>Xem từng câu</option>
          <option value="all" ${displayStyle === "all" ? "selected" : ""}>Hiện toàn bộ</option>
        </select>
        <label style="display:flex; align-items:center; gap:6px; font-size:0.86rem; cursor:pointer;">
          <input type="checkbox" id="m-instant" ${instantFeedback ? "checked" : ""} /> Giải thích ngay
        </label>
        <label style="display:flex; align-items:center; gap:6px; font-size:0.86rem; cursor:pointer;">
          <input type="checkbox" id="m-wrong" ${onlyWrong ? "checked" : ""} /> Chỉ làm lại câu sai
        </label>
      </div>

      ${list.length ? `
        <div class="card" style="margin-bottom:14px; padding:12px 16px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-size:0.88rem;">
            Đang lọc: <strong>${list.length} câu</strong> • Đã chọn: <strong>${answeredCount}/${list.length}</strong>
            ${(instantFeedback || mcqSubmitted) ? ` • Đúng: <strong style="color:var(--success);">${correctCount}/${answeredCount || list.length}</strong> (${answeredCount ? Math.round(correctCount / answeredCount * 100) : 0}%)` : ""}
          </div>
          <div style="display:flex; gap:8px;">
            ${!instantFeedback && !mcqSubmitted ? `<button class="btn btn-sm btn-primary" id="m-submit-all">Chấm điểm bộ câu hỏi</button>` : ""}
            <button class="btn btn-sm" id="m-reset-session">Làm lại phiên này</button>
          </div>
        </div>

        <div id="m-questions">
          ${displayStyle === "single" ? renderSingleMcq(list[mcqIdx], mcqIdx, list.length) : list.map((q, i) => renderSingleMcq(q, i, list.length)).join("")}
        </div>

        ${displayStyle === "single" ? `
          <div style="display:flex; justify-content:space-between; margin-top:14px;">
            <button class="btn btn-sm" id="m-prev" ${mcqIdx === 0 ? "disabled" : ""}>← Câu trước</button>
            <button class="btn btn-sm btn-primary" id="m-next" ${mcqIdx >= list.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
          </div>
        ` : ""}
      ` : `<div class="card empty-state">Không có câu hỏi nào khớp bộ lọc (hoặc bạn chưa có câu sai nào).</div>`}
    `;

    container.querySelector("#m-chap").addEventListener("change", e => { chapFilter = e.target.value; mcqIdx = 0; render(); });
    container.querySelector("#m-level").addEventListener("change", e => { levelFilter = e.target.value; mcqIdx = 0; render(); });
    container.querySelector("#m-display").addEventListener("change", e => { displayStyle = e.target.value; render(); });
    container.querySelector("#m-instant").addEventListener("change", e => { instantFeedback = e.target.checked; render(); });
    container.querySelector("#m-wrong").addEventListener("change", e => { onlyWrong = e.target.checked; mcqIdx = 0; render(); });

    const submitAll = container.querySelector("#m-submit-all");
    if (submitAll) submitAll.addEventListener("click", () => {
      list.forEach(q => {
        if (mcqSelections[q.id] !== undefined) S.recordMcq(q, mcqSelections[q.id]);
      });
      mcqSubmitted = true;
      window.KTL.App.updateSidebarProgress();
      render();
    });

    const resetBtn = container.querySelector("#m-reset-session");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      mcqSelections = {};
      mcqSubmitted = false;
      mcqIdx = 0;
      render();
    });

    container.querySelectorAll(".mcq-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.qid;
        const optIdx = Number(btn.dataset.opt);
        const q = list.find(item => item.id === qId);
        if (!q) return;
        if (mcqSubmitted) return;
        if (instantFeedback && mcqSelections[qId] !== undefined) return;
        mcqSelections[qId] = optIdx;
        if (instantFeedback) {
          S.recordMcq(q, optIdx);
          window.KTL.App.updateSidebarProgress();
        }
        render();
      });
    });

    const prev = container.querySelector("#m-prev");
    const next = container.querySelector("#m-next");
    if (prev) prev.addEventListener("click", () => { if (mcqIdx > 0) { mcqIdx--; render(); } });
    if (next) next.addEventListener("click", () => { if (mcqIdx < list.length - 1) { mcqIdx++; render(); } });

    M.render(container);
  }

  function renderSingleMcq(q, idx, total) {
    const chosen = mcqSelections[q.id];
    const revealed = (instantFeedback && chosen !== undefined) || mcqSubmitted;
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <div>
            <span class="tag tag-accent">Câu ${idx + 1}/${total}</span>
            <span class="tag" style="margin-left:5px;">Chương ${q.chapter}</span>
            <span class="tag ${q.level.includes("cao") ? "tag-danger" : q.level === "Vận dụng" ? "tag-warn" : ""}" style="margin-left:5px;">${q.level}</span>
            ${q.source ? `<span class="tag tag-info" style="margin-left:5px;">${q.source}</span>` : ""}
          </div>
        </div>
        <div style="font-weight:600; font-size:0.98rem; margin-bottom:8px;">${q.question}</div>
        <div class="mcq-options">
          ${q.options.map((opt, i) => {
            let cls = "";
            if (revealed) {
              if (i === q.answer) cls = "correct";
              else if (i === chosen) cls = "wrong";
            } else if (i === chosen) {
              cls = "selected";
            }
            return `
              <button class="mcq-opt ${cls}" data-qid="${q.id}" data-opt="${i}" ${revealed ? "disabled" : ""}>
                <span class="opt-letter">${letters[i]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join("")}
        </div>
        ${revealed ? `
          <div class="callout ${chosen === q.answer ? "" : "danger"}" style="margin-bottom:0;">
            <div class="callout-title">${chosen === q.answer ? "Chính xác!" : chosen === undefined ? `Chưa chọn đáp án – Đáp án đúng: ${letters[q.answer]}` : `Chưa đúng – Đáp án đúng: ${letters[q.answer]}`}</div>
            <div>${q.explanation}</div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderEssayMode(container) {
    const allEssays = getAllEssays();
    const types = ["all", ...Array.from(new Set(allEssays.map(e => e.type)))];
    const list = allEssays.filter(e => {
      if (chapFilter !== "all" && String(e.chapter) !== chapFilter) return false;
      if (essayTypeFilter !== "all" && e.type !== essayTypeFilter) return false;
      return true;
    });

    if (essayIdx >= list.length) essayIdx = Math.max(0, list.length - 1);
    const e = list[essayIdx];
    const saved = e ? (S.getState().essayProgress[e.id] || { answer: "", selfScore: null, completed: false }) : null;

    container.innerHTML = `
      <div class="filter-bar">
        <select class="select" id="e-chap">
          <option value="all" ${chapFilter === "all" ? "selected" : ""}>Tất cả 4 chương (80 bài)</option>
          <option value="1" ${chapFilter === "1" ? "selected" : ""}>Chương 1 (20 bài)</option>
          <option value="2" ${chapFilter === "2" ? "selected" : ""}>Chương 2 (20 bài)</option>
          <option value="3" ${chapFilter === "3" ? "selected" : ""}>Chương 3 (20 bài)</option>
          <option value="4" ${chapFilter === "4" ? "selected" : ""}>Chương 4 (20 bài)</option>
        </select>
        <select class="select" id="e-type">
          ${types.map(t => `<option value="${t}" ${essayTypeFilter === t ? "selected" : ""}>${t === "all" ? "Tất cả dạng bài tự luận" : t}</option>`).join("")}
        </select>
      </div>

      ${e ? `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div>
              <span class="tag tag-accent">Bài ${essayIdx + 1}/${list.length}</span>
              <span class="tag" style="margin-left:5px;">Chương ${e.chapter}</span>
              <span class="tag tag-info" style="margin-left:5px;">${e.type}</span>
              <span class="tag tag-warn" style="margin-left:5px;">Thang điểm: ${e.totalPoints || 2}đ</span>
            </div>
            ${saved.completed ? `<span class="tag tag-success">✓ Đã luyện xong${saved.selfScore !== null ? ` (${saved.selfScore}/${e.totalPoints || 2}đ)` : ""}</span>` : ""}
          </div>

          <h3 style="margin:6px 0 10px; font-size:1.06rem;">${e.title}</h3>
          <div style="margin-bottom:14px;">${e.prompt}</div>

          <div style="margin-top:14px;">
            <label for="essay-input" style="display:block; font-weight:600; font-size:0.88rem; margin-bottom:6px;">
              Bài làm của bạn (hỗ trợ gõ công thức LaTeX trong dấu <code>$...$</code>)
            </label>
            <div class="math-toolbar" id="e-toolbar">
              ${M.SNIPPETS.map((sn, i) => `<button type="button" class="math-chip" data-snip="${i}">${sn.label}</button>`).join("")}
            </div>
            <textarea class="textarea" id="essay-input" placeholder="Trình bày các bước giải, công thức, thay số và kết luận kinh tế...">${M.escapeHtml(saved.answer)}</textarea>
            <div class="math-preview" id="essay-preview" style="display:${saved.answer.includes("$") ? "block" : "none"};">
              <div style="font-size:0.75rem; color:var(--text-soft); margin-bottom:4px;">Xem trước công thức:</div>
              <div id="essay-preview-body"></div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:14px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="e-toggle-sol">${showSolution ? "Ẩn lời giải mẫu & Rubric" : "Xem lời giải mẫu & Rubric"}</button>
              <button class="btn btn-sm" id="e-save">Lưu bài làm</button>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm" id="e-prev" ${essayIdx === 0 ? "disabled" : ""}>← Bài trước</button>
              <button class="btn btn-sm" id="e-next" ${essayIdx >= list.length - 1 ? "disabled" : ""}>Bài sau →</button>
            </div>
          </div>

          ${showSolution ? `
            <div style="margin-top:20px; padding-top:18px; border-top:1.5px solid var(--border);">
              <h4 style="margin:0 0 10px; color:var(--accent);">Lời giải mẫu chi tiết</h4>
              <ul class="step-list">
                ${e.solutionSteps.map(s => `<li class="step-item">${s}</li>`).join("")}
              </ul>

              <div class="grid-2" style="margin-top:14px;">
                <div>
                  <h4 style="margin:0 0 8px;">Thang điểm / Rubric tự đánh giá</h4>
                  <p style="font-size:0.8rem; color:var(--text-soft); margin:0 0 8px;">
                    Hệ thống không tự chấm điểm bài tự luận bằng AI; hãy tự đối chiếu từng ý dưới đây để chấm công tâm.
                  </p>
                  <div class="table-wrap">
                    <table>
                      <thead><tr><th>Ý / Tiêu chí</th><th style="width:72px;">Điểm</th></tr></thead>
                      <tbody>
                        ${e.rubric.map(r => `<tr><td>${r.criterion}</td><td><strong>${r.points}đ</strong></td></tr>`).join("")}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h4 style="margin:0 0 8px; color:var(--danger);">Các lỗi dễ bị trừ điểm</h4>
                  <div class="callout danger" style="margin-top:0;">
                    <ul style="margin:0; padding-left:18px; font-size:0.88rem;">
                      ${e.commonErrors.map(er => `<li>${er}</li>`).join("")}
                    </ul>
                  </div>

                  <div style="margin-top:12px; padding:12px; background:var(--surface-alt); border-radius:var(--radius-sm); border:1px solid var(--border);">
                    <label style="font-weight:600; font-size:0.86rem; display:block; margin-bottom:6px;">
                      Tự chấm điểm của bạn (tối đa ${e.totalPoints || 2}đ):
                    </label>
                    <div style="display:flex; gap:8px; align-items:center;">
                      <input type="number" step="0.25" min="0" max="${e.totalPoints || 2}" class="input" style="min-width:100px; max-width:130px;" id="e-self-score" value="${saved.selfScore !== null ? saved.selfScore : ""}" />
                      <button class="btn btn-sm btn-primary" id="e-mark-done">Lưu điểm & Đánh dấu đã xong</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ` : ""}
        </div>
      ` : `<div class="card empty-state">Không có bài tự luận nào khớp bộ lọc.</div>`}
    `;

    container.querySelector("#e-chap").addEventListener("change", ev => { chapFilter = ev.target.value; essayIdx = 0; showSolution = false; render(); });
    container.querySelector("#e-type").addEventListener("change", ev => { essayTypeFilter = ev.target.value; essayIdx = 0; showSolution = false; render(); });

    if (e) {
      const ta = container.querySelector("#essay-input");
      const preview = container.querySelector("#essay-preview");
      const previewBody = container.querySelector("#essay-preview-body");

      function updatePreview() {
        const val = ta.value;
        if (val.includes("$")) {
          preview.style.display = "block";
          previewBody.innerHTML = M.escapeHtml(val).replace(/\n/g, "<br/>");
          M.render(previewBody);
        } else {
          preview.style.display = "none";
        }
      }
      if (saved.answer.includes("$")) updatePreview();
      ta.addEventListener("input", updatePreview);

      container.querySelectorAll("[data-snip]").forEach(btn => {
        btn.addEventListener("click", () => {
          const code = M.SNIPPETS[Number(btn.dataset.snip)].code;
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          ta.value = ta.value.slice(0, start) + code + ta.value.slice(end);
          ta.focus();
          ta.setSelectionRange(start + code.length, start + code.length);
          updatePreview();
        });
      });

      container.querySelector("#e-toggle-sol").addEventListener("click", () => {
        S.saveEssay(e, ta.value, saved.selfScore, saved.completed);
        showSolution = !showSolution;
        render();
      });

      container.querySelector("#e-save").addEventListener("click", () => {
        S.saveEssay(e, ta.value, saved.selfScore, saved.completed);
        alert("Đã lưu bài làm!");
      });

      const markDone = container.querySelector("#e-mark-done");
      if (markDone) {
        markDone.addEventListener("click", () => {
          const scoreVal = container.querySelector("#e-self-score").value;
          S.saveEssay(e, ta.value, scoreVal, true);
          window.KTL.App.updateSidebarProgress();
          render();
        });
      }

      container.querySelector("#e-prev").addEventListener("click", () => { if (essayIdx > 0) { essayIdx--; showSolution = false; render(); } });
      container.querySelector("#e-next").addEventListener("click", () => { if (essayIdx < list.length - 1) { essayIdx++; showSolution = false; render(); } });
    }

    M.render(container);
  }

  function renderMixedMode(container) {
    if (!mixedActive && !mixedDone) {
      container.innerHTML = `
        <div class="card">
          <h2 class="card-title">Luyện tập tổng hợp theo chương (có giới hạn thời gian)</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-top:0;">
            Mỗi phiên gồm <strong>10 câu trắc nghiệm ngẫu nhiên (5 điểm)</strong> + <strong>2 bài tự luận ngẫu nhiên (5 điểm)</strong> trong thời gian <strong>30 phút</strong>.
          </p>
          <div class="filter-bar">
            <select class="select" id="mx-chap">
              <option value="1" ${mixedChapter === "1" ? "selected" : ""}>Chương 1: Tổng quan Kinh tế lượng</option>
              <option value="2" ${mixedChapter === "2" ? "selected" : ""}>Chương 2: Mô hình hồi quy hai biến</option>
              <option value="3" ${mixedChapter === "3" ? "selected" : ""}>Chương 3: Mô hình hồi quy bội</option>
              <option value="4" ${mixedChapter === "4" ? "selected" : ""}>Chương 4: Suy diễn thống kê</option>
            </select>
            <button class="btn btn-primary" id="mx-start">Bắt đầu phiên 30 phút</button>
          </div>
        </div>
      `;
      container.querySelector("#mx-chap").addEventListener("change", e => { mixedChapter = e.target.value; });
      container.querySelector("#mx-start").addEventListener("click", () => {
        const ch = window.KTL.CHAPTERS[Number(mixedChapter)];
        const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
        mixedQuestions = {
          mcqs: shuffle(ch.mcqs).slice(0, 10),
          essays: shuffle(ch.essays).slice(0, 2)
        };
        mixedAnswers = { mcqs: {}, essays: {}, selfScores: {} };
        mixedRemaining = 30 * 60;
        mixedActive = true;
        mixedDone = false;
        clearMixedTimer();
        mixedTimerId = setInterval(() => {
          mixedRemaining--;
          const el = document.getElementById("mx-timer");
          if (el) {
            const mm = String(Math.floor(Math.max(0, mixedRemaining) / 60)).padStart(2, "0");
            const ss = String(Math.max(0, mixedRemaining) % 60).padStart(2, "0");
            el.textContent = `${mm}:${ss}`;
            if (mixedRemaining <= 180) el.classList.add("low");
          }
          if (mixedRemaining <= 0) {
            finishMixed();
          }
        }, 1000);
        render();
      });
      return;
    }

    function finishMixed() {
      clearMixedTimer();
      mixedActive = false;
      mixedDone = true;
      mixedQuestions.mcqs.forEach(q => {
        if (mixedAnswers.mcqs[q.id] !== undefined) S.recordMcq(q, mixedAnswers.mcqs[q.id]);
      });
      window.KTL.App.updateSidebarProgress();
      render();
    }

    const mm = String(Math.floor(Math.max(0, mixedRemaining) / 60)).padStart(2, "0");
    const ss = String(Math.max(0, mixedRemaining) % 60).padStart(2, "0");
    const letters = ["A", "B", "C", "D"];

    const mcqRight = mixedQuestions.mcqs.filter(q => mixedAnswers.mcqs[q.id] === q.answer).length;
    const mcqPts = (mcqRight / mixedQuestions.mcqs.length) * 5;
    const essayPts = mixedQuestions.essays.reduce((sum, e) => sum + (Number(mixedAnswers.selfScores[e.id]) || 0), 0);

    container.innerHTML = `
      <div class="exam-sticky-bar">
        <div>
          <strong>Luyện tổng hợp Chương ${mixedChapter}</strong>
          <span class="tag" style="margin-left:8px;">10 TN (5đ) + 2 TL (5đ)</span>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          ${mixedActive ? `<span class="timer-display" id="mx-timer">${mm}:${ss}</span><button class="btn btn-primary btn-sm" id="mx-finish">Nộp bài</button>`
            : `<span class="tag tag-success">TN: ${mcqPts.toFixed(2)}/5đ • TL tự chấm: ${essayPts.toFixed(2)}/5đ</span><button class="btn btn-sm" id="mx-new">Tạo phiên mới</button>`}
        </div>
      </div>

      <h3 style="margin:12px 0 8px;">Phần 1: Trắc nghiệm (0.5 điểm/câu)</h3>
      ${mixedQuestions.mcqs.map((q, i) => {
        const chosen = mixedAnswers.mcqs[q.id];
        return `
          <div class="card">
            <div style="font-weight:600; margin-bottom:8px;">Câu ${i + 1}: ${q.question}</div>
            <div class="mcq-options">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (mixedDone) {
                  if (oi === q.answer) cls = "correct";
                  else if (oi === chosen) cls = "wrong";
                } else if (oi === chosen) cls = "selected";
                return `<button class="mcq-opt ${cls}" data-mxq="${q.id}" data-oi="${oi}" ${mixedDone ? "disabled" : ""}><span class="opt-letter">${letters[oi]}</span><span>${opt}</span></button>`;
              }).join("")}
            </div>
            ${mixedDone ? `<div class="callout ${chosen === q.answer ? "" : "danger"}" style="margin-bottom:0;"><strong>Đáp án ${letters[q.answer]}:</strong> ${q.explanation}</div>` : ""}
          </div>
        `;
      }).join("")}

      <h3 style="margin:22px 0 8px;">Phần 2: Tự luận (2.5 điểm/bài – tự chấm theo rubric sau khi nộp)</h3>
      ${mixedQuestions.essays.map((e, i) => `
        <div class="card">
          <div style="font-weight:700; margin-bottom:6px;">Bài ${i + 1}: ${e.title} <span class="tag">${e.type}</span></div>
          <div style="margin-bottom:10px;">${e.prompt}</div>
          <textarea class="textarea" data-mxe="${e.id}" ${mixedDone ? "readonly" : ""} placeholder="Nhập bài giải của bạn...">${M.escapeHtml(mixedAnswers.essays[e.id] || "")}</textarea>
          ${mixedDone ? `
            <div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
              <strong style="color:var(--accent);">Lời giải mẫu:</strong>
              <ul class="step-list">${e.solutionSteps.map(s => `<li class="step-item">${s}</li>`).join("")}</ul>
              <div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
                <label style="font-weight:600; font-size:0.86rem;">Tự chấm (tối đa 2.5đ):</label>
                <input type="number" step="0.25" min="0" max="2.5" class="input" style="min-width:90px; max-width:110px;" data-mxscore="${e.id}" value="${mixedAnswers.selfScores[e.id] ?? ""}" />
              </div>
            </div>
          ` : ""}
        </div>
      `).join("")}
    `;

    container.querySelectorAll("[data-mxq]").forEach(btn => {
      btn.addEventListener("click", () => {
        mixedAnswers.mcqs[btn.dataset.mxq] = Number(btn.dataset.oi);
        render();
      });
    });
    container.querySelectorAll("[data-mxe]").forEach(ta => {
      ta.addEventListener("input", () => { mixedAnswers.essays[ta.dataset.mxe] = ta.value; });
    });
    container.querySelectorAll("[data-mxscore]").forEach(inp => {
      inp.addEventListener("change", () => {
        mixedAnswers.selfScores[inp.dataset.mxscore] = Math.min(2.5, Math.max(0, Number(inp.value) || 0));
        render();
      });
    });

    const finBtn = container.querySelector("#mx-finish");
    if (finBtn) finBtn.addEventListener("click", finishMixed);
    const newBtn = container.querySelector("#mx-new");
    if (newBtn) newBtn.addEventListener("click", () => { mixedActive = false; mixedDone = false; render(); });

    M.render(container);
  }

  render();
};
