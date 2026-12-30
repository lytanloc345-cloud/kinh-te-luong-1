window.KTL = window.KTL || {};
window.KTL.Views = window.KTL.Views || {};

window.KTL.Views.exam = function (root) {
  const S = window.KTL.Storage;
  const M = window.KTL.Math;

  let phase = "config"; // config | taking | result
  let config = {
    scope: "all",       // all | 1 | 2 | 3 | 4 | sample
    format: "combined", // mcq | essay | combined
    durationMin: 90,
    mcqWeight: 4,       // default 4đ TN + 6đ TL (như đề thi mẫu), có thể chỉnh
    essayWeight: 6,
    mcqCount: 20,
    essayCount: 2
  };

  let examData = null;
  let answers = { mcqs: {}, essays: {}, selfScores: {} };
  let remainingSec = 0;
  let timerId = null;
  let savedToHistory = false;

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function buildExam() {
    const allMcqs = [1, 2, 3, 4].flatMap(id => window.KTL.CHAPTERS[id].mcqs);
    const allEssays = [1, 2, 3, 4].flatMap(id => window.KTL.CHAPTERS[id].essays);

    let mcqs = [];
    let essays = [];
    let title = "";

    if (config.scope === "sample") {
      // Đề thi mẫu chuẩn (20 câu TN từ đề mẫu + 2 bài tự luận chuẩn đề mẫu)
      mcqs = allMcqs.filter(q => q.isSampleExam).slice(0, 20);
      if (mcqs.length < 20) {
        const rest = shuffle(allMcqs.filter(q => !q.isSampleExam));
        mcqs = [...mcqs, ...rest.slice(0, 20 - mcqs.length)];
      }
      essays = allEssays.filter(e => e.isSampleExam).slice(0, 2);
      config.format = "combined";
      config.mcqWeight = 4;
      config.essayWeight = 6;
      title = "Đề thi mẫu Kinh tế lượng 1 (Mã đề chuẩn – 4đ TN / 6đ TL)";
    } else {
      const poolM = config.scope === "all" ? allMcqs : window.KTL.CHAPTERS[Number(config.scope)].mcqs;
      const poolE = config.scope === "all" ? allEssays : window.KTL.CHAPTERS[Number(config.scope)].essays;

      if (config.format === "mcq" || config.format === "combined") {
        mcqs = shuffle(poolM).slice(0, Math.min(config.mcqCount, poolM.length));
      }
      if (config.format === "essay" || config.format === "combined") {
        // Ensure diverse essay types (theory/calc/regression table)
        const calcPool = shuffle(poolE.filter(e => e.type.includes("tính toán") || e.type.includes("kiểm định") || e.type.includes("bảng")));
        const otherPool = shuffle(poolE.filter(e => !calcPool.includes(e)));
        const mixed = [];
        for (let i = 0; i < config.essayCount; i++) {
          if (i % 2 === 0 && calcPool.length) mixed.push(calcPool.shift());
          else if (otherPool.length) mixed.push(otherPool.shift());
          else if (calcPool.length) mixed.push(calcPool.shift());
        }
        essays = mixed;
      }

      const scopeName = config.scope === "all" ? "Tổng hợp 4 chương" : `Chuyên sâu Chương ${config.scope}`;
      const fmtName = config.format === "mcq" ? "Trắc nghiệm" : config.format === "essay" ? "Tự luận" : `Kết hợp (${config.mcqWeight}đ TN / ${config.essayWeight}đ TL)`;
      title = `Đề thi thử – ${scopeName} (${fmtName})`;
    }

    const totalMcqPts = config.format === "mcq" ? 10 : config.format === "essay" ? 0 : Number(config.mcqWeight);
    const totalEssayPts = config.format === "essay" ? 10 : config.format === "mcq" ? 0 : Number(config.essayWeight);

    // Proportional essay point allocation (preserves 2đ + 4đ on sample exam)
    const rawEssaySum = essays.reduce((s, e) => s + (e.totalPoints || 2), 0);
    const essayPointsMap = {};
    essays.forEach(e => {
      essayPointsMap[e.id] = rawEssaySum > 0
        ? Number(((e.totalPoints || 2) / rawEssaySum * totalEssayPts).toFixed(2))
        : (essays.length ? totalEssayPts / essays.length : 0);
    });

    examData = {
      title,
      mcqs,
      essays,
      totalMcqPts,
      totalEssayPts,
      totalPts: totalMcqPts + totalEssayPts,
      ptsPerMcq: mcqs.length ? totalMcqPts / mcqs.length : 0,
      essayPointsMap
    };

    answers = { mcqs: {}, essays: {}, selfScores: {} };
    remainingSec = config.durationMin * 60;
    savedToHistory = false;
    phase = "taking";

    clearTimer();
    timerId = setInterval(() => {
      remainingSec--;
      const el = document.getElementById("ex-timer");
      if (el) {
        const mm = String(Math.floor(Math.max(0, remainingSec) / 60)).padStart(2, "0");
        const ss = String(Math.max(0, remainingSec) % 60).padStart(2, "0");
        el.textContent = `${mm}:${ss}`;
        if (remainingSec <= 300) el.classList.add("low");
      }
      if (remainingSec <= 0) submitExam();
    }, 1000);

    render();
  }

  function submitExam() {
    clearTimer();
    phase = "result";
    examData.mcqs.forEach(q => {
      if (answers.mcqs[q.id] !== undefined) S.recordMcq(q, answers.mcqs[q.id]);
    });
    saveRecord();
    window.KTL.App.updateSidebarProgress();
    render();
  }

  function saveRecord() {
    const mcqRight = examData.mcqs.filter(q => answers.mcqs[q.id] === q.answer).length;
    const mcqScore = mcqRight * examData.ptsPerMcq;
    const hasEssayScores = examData.essays.length > 0 && examData.essays.some(e => answers.selfScores[e.id] !== undefined);
    const essayScore = hasEssayScores
      ? examData.essays.reduce((sum, e) => sum + (Number(answers.selfScores[e.id]) || 0), 0)
      : (examData.essays.length === 0 ? 0 : null);

    const effectiveTotal = mcqScore + (essayScore || 0);
    const effectiveMax = examData.totalMcqPts + (essayScore !== null ? examData.totalEssayPts : 0);
    const pct = effectiveMax > 0 ? (effectiveTotal / effectiveMax) * 100 : 0;

    if (!savedToHistory) {
      S.addExamRecord({
        id: "ex-" + Date.now(),
        date: new Date().toLocaleString("vi-VN"),
        title: examData.title,
        mcqScore,
        mcqMax: examData.totalMcqPts,
        essayScore,
        essayMax: examData.totalEssayPts,
        totalPct: pct
      });
      savedToHistory = true;
    } else {
      const list = S.getState().examHistory;
      if (list.length) {
        list[0].essayScore = essayScore;
        list[0].totalPct = pct;
        S.save();
      }
    }
  }

  function render() {
    if (phase === "config") renderConfig();
    else if (phase === "taking") renderTaking();
    else renderResult();
  }

  function renderConfig() {
    clearTimer();
    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Thi thử Kinh tế lượng 1 (Mô phỏng đề đại học)</h1>
          <p class="page-sub">Tùy chỉnh phạm vi chương, cấu trúc đề, tỷ trọng điểm trắc nghiệm/tự luận hoặc làm ngay Đề thi mẫu chuẩn.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px; border-color:var(--accent-border); background:var(--accent-soft);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="font-weight:700; font-size:1.02rem; color:var(--accent);">Đề thi mẫu đại học (Tích hợp trực tiếp từ tài liệu PDF)</div>
            <div style="font-size:0.88rem; color:var(--text-muted); margin-top:3px;">
              20 câu trắc nghiệm (4 điểm – 0.2đ/câu) + 2 câu tự luận (6 điểm: mô hình GPA & kiểm định t, F giá nhà) • Thời gian: 90 phút.
            </div>
          </div>
          <button class="btn btn-primary" id="btn-sample-exam">Vào thi Đề mẫu ngay</button>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Tạo đề thi tùy chỉnh</h2>
        <div class="grid-2">
          <div>
            <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Phạm vi kiến thức</label>
            <select class="select" style="width:100%; margin-bottom:14px;" id="cfg-scope">
              <option value="all" ${config.scope === "all" ? "selected" : ""}>Đề tổng hợp cả 4 chương</option>
              <option value="1" ${config.scope === "1" ? "selected" : ""}>Tập trung Chương 1: Tổng quan KTL</option>
              <option value="2" ${config.scope === "2" ? "selected" : ""}>Tập trung Chương 2: Hồi quy hai biến</option>
              <option value="3" ${config.scope === "3" ? "selected" : ""}>Tập trung Chương 3: Hồi quy bội</option>
              <option value="4" ${config.scope === "4" ? "selected" : ""}>Tập trung Chương 4: Suy diễn thống kê</option>
            </select>

            <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Cấu trúc đề</label>
            <select class="select" style="width:100%; margin-bottom:14px;" id="cfg-format">
              <option value="combined" ${config.format === "combined" ? "selected" : ""}>Kết hợp Trắc nghiệm + Tự luận</option>
              <option value="mcq" ${config.format === "mcq" ? "selected" : ""}>Chỉ Trắc nghiệm (10 điểm)</option>
              <option value="essay" ${config.format === "essay" ? "selected" : ""}>Chỉ Tự luận (10 điểm)</option>
            </select>

            <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Thời gian làm bài (phút)</label>
            <input type="number" class="input" style="width:100%;" id="cfg-time" min="15" max="150" value="${config.durationMin}" />
          </div>

          <div>
            ${config.format !== "essay" ? `
              <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Số câu trắc nghiệm (tối đa ${config.scope === "all" ? 40 : 20})</label>
              <input type="number" class="input" style="width:100%; margin-bottom:14px;" id="cfg-mcount" min="5" max="${config.scope === "all" ? 40 : 20}" value="${config.mcqCount}" />
            ` : ""}

            ${config.format !== "mcq" ? `
              <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Số câu tự luận (tối đa 5)</label>
              <input type="number" class="input" style="width:100%; margin-bottom:14px;" id="cfg-ecount" min="1" max="5" value="${config.essayCount}" />
            ` : ""}

            ${config.format === "combined" ? `
              <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:6px;">Tỷ trọng điểm (Tổng 10 điểm)</label>
              <div style="display:flex; gap:10px; align-items:center;">
                <div style="flex:1;">
                  <div style="font-size:0.78rem; color:var(--text-soft);">Trắc nghiệm (điểm)</div>
                  <input type="number" step="0.5" min="1" max="9" class="input" style="width:100%; min-width:0;" id="cfg-mweight" value="${config.mcqWeight}" />
                </div>
                <div style="flex:1;">
                  <div style="font-size:0.78rem; color:var(--text-soft);">Tự luận (điểm)</div>
                  <input type="number" step="0.5" min="1" max="9" class="input" style="width:100%; min-width:0;" id="cfg-eweight" value="${config.essayWeight}" readonly />
                </div>
              </div>
            ` : ""}
          </div>
        </div>

        <div style="margin-top:18px; display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="btn-start-custom">Tạo đề & Bắt đầu tính giờ</button>
        </div>
      </div>
    `;

    root.querySelector("#btn-sample-exam").addEventListener("click", () => {
      config.scope = "sample";
      config.durationMin = 90;
      buildExam();
    });

    root.querySelector("#cfg-scope").addEventListener("change", e => { config.scope = e.target.value; render(); });
    root.querySelector("#cfg-format").addEventListener("change", e => { config.format = e.target.value; render(); });
    root.querySelector("#cfg-time").addEventListener("change", e => { config.durationMin = Math.max(15, Number(e.target.value) || 60); });

    const mc = root.querySelector("#cfg-mcount");
    if (mc) mc.addEventListener("change", e => { config.mcqCount = Math.max(5, Number(e.target.value) || 20); });
    const ec = root.querySelector("#cfg-ecount");
    if (ec) ec.addEventListener("change", e => { config.essayCount = Math.min(5, Math.max(1, Number(e.target.value) || 2)); });
    const mw = root.querySelector("#cfg-mweight");
    if (mw) mw.addEventListener("input", e => {
      const val = Math.min(9, Math.max(1, Number(e.target.value) || 4));
      config.mcqWeight = val;
      config.essayWeight = Number((10 - val).toFixed(1));
      const ew = root.querySelector("#cfg-eweight");
      if (ew) ew.value = config.essayWeight;
    });

    root.querySelector("#btn-start-custom").addEventListener("click", () => {
      if (config.scope === "sample") config.scope = "all";
      buildExam();
    });
  }

  function renderTaking() {
    const mm = String(Math.floor(Math.max(0, remainingSec) / 60)).padStart(2, "0");
    const ss = String(Math.max(0, remainingSec) % 60).padStart(2, "0");
    const letters = ["A", "B", "C", "D"];
    const answeredM = Object.keys(answers.mcqs).length;

    root.innerHTML = `
      <div class="exam-sticky-bar">
        <div>
          <div style="font-weight:700;">${examData.title}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">
            Tổng điểm: ${examData.totalPts}đ • Trắc nghiệm đã chọn: ${answeredM}/${examData.mcqs.length}
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <span class="timer-display ${remainingSec <= 300 ? "low" : ""}" id="ex-timer">${mm}:${ss}</span>
          <button class="btn btn-primary btn-sm" id="btn-submit-exam">Nộp bài</button>
        </div>
      </div>

      ${examData.mcqs.length ? `
        <h2 style="margin:14px 0 10px; font-size:1.15rem;">Phần A. Trắc nghiệm (${examData.totalMcqPts} điểm – ${examData.ptsPerMcq.toFixed(2)}đ/câu)</h2>
        ${examData.mcqs.map((q, i) => `
          <div class="card">
            <div style="font-weight:600; margin-bottom:8px;">
              Câu ${i + 1} <span class="tag" style="margin-left:5px;">Chương ${q.chapter}</span>
            </div>
            <div style="margin-bottom:8px;">${q.question}</div>
            <div class="mcq-options">
              ${q.options.map((opt, oi) => `
                <button class="mcq-opt ${answers.mcqs[q.id] === oi ? "selected" : ""}" data-exq="${q.id}" data-oi="${oi}">
                  <span class="opt-letter">${letters[oi]}</span>
                  <span>${opt}</span>
                </button>
              `).join("")}
            </div>
          </div>
        `).join("")}
      ` : ""}

      ${examData.essays.length ? `
        <h2 style="margin:24px 0 10px; font-size:1.15rem;">Phần B. Tự luận (${examData.totalEssayPts} điểm)</h2>
        ${examData.essays.map((e, i) => `
          <div class="card">
            <div style="font-weight:700; margin-bottom:6px;">
              Câu ${i + 1} (${examData.essayPointsMap[e.id].toFixed(2)}đ): ${e.title} <span class="tag tag-info" style="margin-left:6px;">${e.type}</span>
            </div>
            <div style="margin-bottom:10px;">${e.prompt}</div>
            <textarea class="textarea" data-exe="${e.id}" placeholder="Trình bày lời giải đầy đủ các bước...">${M.escapeHtml(answers.essays[e.id] || "")}</textarea>
          </div>
        `).join("")}
      ` : ""}

      <div style="margin-top:20px; text-align:right;">
        <button class="btn btn-primary" id="btn-submit-exam-bottom">Hoàn tất & Nộp bài</button>
      </div>
    `;

    root.querySelectorAll("[data-exq]").forEach(btn => {
      btn.addEventListener("click", () => {
        answers.mcqs[btn.dataset.exq] = Number(btn.dataset.oi);
        render();
      });
    });
    root.querySelectorAll("[data-exe]").forEach(ta => {
      ta.addEventListener("input", () => { answers.essays[ta.dataset.exe] = ta.value; });
    });

    const onSubmit = () => {
      if (confirm("Bạn xác nhận nộp bài thi thử ngay bây giờ?")) submitExam();
    };
    root.querySelector("#btn-submit-exam").addEventListener("click", onSubmit);
    root.querySelector("#btn-submit-exam-bottom").addEventListener("click", onSubmit);

    M.render(root);
  }

  function renderResult() {
    const letters = ["A", "B", "C", "D"];
    const mcqRight = examData.mcqs.filter(q => answers.mcqs[q.id] === q.answer).length;
    const mcqScore = mcqRight * examData.ptsPerMcq;
    const essayScore = examData.essays.reduce((sum, e) => sum + (Number(answers.selfScores[e.id]) || 0), 0);

    // Weak chapters from wrong MCQs
    const weakChaps = {};
    examData.mcqs.forEach(q => {
      if (answers.mcqs[q.id] !== q.answer) weakChaps[q.chapter] = (weakChaps[q.chapter] || 0) + 1;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Kết quả bài thi thử</h1>
          <p class="page-sub">${examData.title}</p>
        </div>
        <button class="btn btn-primary" id="btn-back-config">Tạo đề thi mới</button>
      </div>

      <div class="grid-3" style="margin-bottom:18px;">
        <div class="stat-card">
          <div class="stat-label">Điểm Trắc nghiệm (Tự động)</div>
          <div class="stat-value" style="color:var(--accent);">${examData.totalMcqPts > 0 ? `${mcqScore.toFixed(2)} / ${examData.totalMcqPts}` : "—"}</div>
          <div class="stat-note">${examData.mcqs.length ? `Đúng ${mcqRight}/${examData.mcqs.length} câu` : "Không có phần TN"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Điểm Tự luận (Tự đánh giá)</div>
          <div class="stat-value">${examData.totalEssayPts > 0 ? `${essayScore.toFixed(2)} / ${examData.totalEssayPts}` : "—"}</div>
          <div class="stat-note">${examData.essays.length ? "Nhập điểm đối chiếu rubric bên dưới" : "Không có phần TL"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tổng điểm tạm tính</div>
          <div class="stat-value">${(mcqScore + essayScore).toFixed(2)} / ${examData.totalPts}</div>
          <div class="stat-note">Đã lưu vào Lịch sử Dashboard</div>
        </div>
      </div>

      ${Object.keys(weakChaps).length ? `
        <div class="callout warn" style="margin-bottom:18px;">
          <div class="callout-title">Đề xuất nội dung cần ôn lại ngay</div>
          <div>Bạn làm sai nhiều nhất ở: ${Object.entries(weakChaps).sort((a, b) => b[1] - a[1]).map(([c, n]) => `<strong>Chương ${c}</strong> (${n} câu sai)`).join(", ")}. Hãy mở lại lý thuyết và Kho công thức của các chương này.</div>
        </div>
      ` : ""}

      ${examData.mcqs.length ? `
        <h2 style="margin:18px 0 10px; font-size:1.15rem;">Chi tiết Phần A – Trắc nghiệm</h2>
        ${examData.mcqs.map((q, i) => {
          const chosen = answers.mcqs[q.id];
          return `
            <div class="card">
              <div style="font-weight:600; margin-bottom:6px;">Câu ${i + 1} (Chương ${q.chapter}): ${q.question}</div>
              <div class="mcq-options">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (oi === q.answer) cls = "correct";
                  else if (oi === chosen) cls = "wrong";
                  return `<div class="mcq-opt ${cls}" style="cursor:default;"><span class="opt-letter">${letters[oi]}</span><span>${opt}</span></div>`;
                }).join("")}
              </div>
              <div class="callout ${chosen === q.answer ? "" : "danger"}" style="margin-bottom:0;">
                <strong>${chosen === q.answer ? "Đúng!" : `Đáp án đúng: ${letters[q.answer]}`}</strong> — ${q.explanation}
              </div>
            </div>
          `;
        }).join("")}
      ` : ""}

      ${examData.essays.length ? `
        <h2 style="margin:24px 0 10px; font-size:1.15rem;">Đối chiếu & Tự chấm Phần B – Tự luận</h2>
        ${examData.essays.map((e, i) => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <strong>Câu ${i + 1}: ${e.title}</strong>
              <span class="tag tag-accent">Tối đa: ${examData.essayPointsMap[e.id].toFixed(2)}đ</span>
            </div>
            <div style="margin-bottom:10px;">${e.prompt}</div>
            <div class="grid-2">
              <div>
                <div style="font-weight:600; font-size:0.86rem; margin-bottom:6px;">Bài làm của bạn:</div>
                <div style="padding:12px; background:var(--surface-alt); border:1px solid var(--border); border-radius:var(--radius-sm); min-height:90px; white-space:pre-line; font-size:0.88rem;">
                  ${M.escapeHtml(answers.essays[e.id] || "(Bạn chưa nhập câu trả lời)")}
                </div>
                <div style="margin-top:10px; display:flex; align-items:center; gap:8px;">
                  <label style="font-weight:600; font-size:0.85rem;">Điểm tự chấm:</label>
                  <input type="number" step="0.25" min="0" max="${examData.essayPointsMap[e.id].toFixed(2)}" class="input" style="min-width:90px; max-width:110px;" data-self="${e.id}" value="${answers.selfScores[e.id] ?? ""}" />
                  <span style="font-size:0.82rem; color:var(--text-soft);">/ ${examData.essayPointsMap[e.id].toFixed(2)}đ</span>
                </div>
              </div>
              <div>
                <div style="font-weight:600; font-size:0.86rem; margin-bottom:6px; color:var(--accent);">Lời giải mẫu & Rubric:</div>
                <ul class="step-list">
                  ${e.solutionSteps.map(s => `<li class="step-item">${s}</li>`).join("")}
                </ul>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Tiêu chí (gợi ý)</th><th>Điểm gốc</th></tr></thead>
                    <tbody>${e.rubric.map(r => `<tr><td>${r.criterion}</td><td>${r.points}đ</td></tr>`).join("")}</tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `).join("")}
      ` : ""}
    `;

    root.querySelector("#btn-back-config").addEventListener("click", () => {
      phase = "config";
      render();
    });

    root.querySelectorAll("[data-self]").forEach(inp => {
      inp.addEventListener("change", () => {
        const maxP = examData.essayPointsMap[inp.dataset.self] || 0;
        const val = Math.min(maxP, Math.max(0, Number(inp.value) || 0));
        answers.selfScores[inp.dataset.self] = val;
        saveRecord();
        render();
      });
    });

    M.render(root);
  }

  render();
};
