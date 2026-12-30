window.KTL = window.KTL || {};

(function () {
  const STORAGE_KEY = "ktl1_study_state_v1";

  const defaultState = () => ({
    theme: "light",
    chaptersRead: { 1: false, 2: false, 3: false, 4: false },
    mcqHistory: {},       // { qId: { selected: 0..3, correct: bool, attempts: n, wrongCount: n, chapter: 1..4, level: "" } }
    essayProgress: {},    // { eId: { answer: "", selfScore: null, maxScore: 2, completed: bool, chapter: 1..4, type: "" } }
    flashcards: {},       // { fcId: "known" | "learning" }
    examHistory: [],      // [{ id, date, title, config, mcqScore, mcqMax, essayScore, essayMax, totalPct, durationSec }]
    studySeconds: 0,
    lastVisited: "dashboard"
  });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors in private mode
    }
  }

  window.KTL.Storage = {
    getState: () => state,
    save,
    setTheme(theme) {
      state.theme = theme;
      save();
    },
    toggleChapterRead(chapId) {
      state.chaptersRead[chapId] = !state.chaptersRead[chapId];
      save();
      return state.chaptersRead[chapId];
    },
    recordMcq(q, selectedIdx) {
      const prev = state.mcqHistory[q.id] || { attempts: 0, wrongCount: 0 };
      const isCorrect = selectedIdx === q.answer;
      state.mcqHistory[q.id] = {
        selected: selectedIdx,
        correct: isCorrect,
        attempts: prev.attempts + 1,
        wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
        chapter: q.chapter,
        level: q.level
      };
      save();
      return isCorrect;
    },
    saveEssay(e, answer, selfScore, completed) {
      state.essayProgress[e.id] = {
        answer: answer || "",
        selfScore: selfScore === "" || selfScore === null || isNaN(Number(selfScore)) ? null : Number(selfScore),
        maxScore: e.totalPoints || 2,
        completed: Boolean(completed),
        chapter: e.chapter,
        type: e.type
      };
      save();
    },
    setFlashcard(fcId, status) {
      state.flashcards[fcId] = status;
      save();
    },
    addExamRecord(rec) {
      state.examHistory.unshift(rec);
      if (state.examHistory.length > 30) state.examHistory.pop();
      save();
    },
    addStudySeconds(sec) {
      state.studySeconds = (state.studySeconds || 0) + sec;
      save();
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(str) {
      const parsed = JSON.parse(str);
      if (!parsed || typeof parsed !== "object") throw new Error("Dữ liệu không hợp lệ");
      state = Object.assign(defaultState(), parsed);
      save();
    },
    resetAll() {
      state = defaultState();
      save();
    },
    getChapterProgress(chapId) {
      const ch = window.KTL.CHAPTERS[chapId];
      if (!ch) return 0;
      const readScore = state.chaptersRead[chapId] ? 30 : 0;
      const mcqs = ch.mcqs || [];
      const essays = ch.essays || [];
      const mcqDone = mcqs.filter(q => state.mcqHistory[q.id] && state.mcqHistory[q.id].correct).length;
      const essayDone = essays.filter(e => state.essayProgress[e.id] && state.essayProgress[e.id].completed).length;
      const mcqScore = mcqs.length ? (mcqDone / mcqs.length) * 40 : 0;
      const essayScore = essays.length ? (essayDone / essays.length) * 30 : 0;
      return Math.round(readScore + mcqScore + essayScore);
    },
    getGlobalProgress() {
      const sum = [1, 2, 3, 4].reduce((acc, id) => acc + this.getChapterProgress(id), 0);
      return Math.round(sum / 4);
    }
  };
})();
