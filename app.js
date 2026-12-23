// =========================================================================
// STATE MANAGEMENT & APPLICATION LOGIC (CR 250 – KTMT & HĐH v2)
// =========================================================================

const STORAGE_KEY = 'cr250_os_arch_study_v2';
let appState = {
  sessions: [],
  wrongQuestionIds: [],
  topicStats: {
    arch: { correct: 0, total: 0, name: 'Phần 1: Kiến trúc Máy tính, CPU & Pipeline (81 câu)' },
    os: { correct: 0, total: 0, name: 'Phần 2: HĐH, Ngắt, Tiến trình & Deadlock (57 câu)' },
    mem: { correct: 0, total: 0, name: 'Phần 3: Quản lý Bộ nhớ & Phân trang (13 câu)' },
    fsio: { correct: 0, total: 0, name: 'Phần 4: Hệ thống Tệp, I/O, Đĩa & RAID (28 câu)' }
  },
  shortEssayMastered: [],
  shortEssayDrafts: {},
  essayMastered: [],
  essayPracticeDrafts: {},
  darkMode: false
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('cr250_os_arch_study_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      appState = {
        ...appState,
        ...parsed,
        shortEssayMastered: parsed.shortEssayMastered || [],
        shortEssayDrafts: parsed.shortEssayDrafts || {},
        essayMastered: parsed.essayMastered || [],
        essayPracticeDrafts: parsed.essayPracticeDrafts || {}
      };
    }
  } catch (e) { console.error(e); }
  applyDarkMode();
  updateDashboardAndStats();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) { console.error(e); }
  updateDashboardAndStats();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== THEME & NAVIGATION ====================
function toggleDarkMode() {
  appState.darkMode = !appState.darkMode;
  applyDarkMode();
  saveState();
}

function applyDarkMode() {
  if (appState.darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.className = 'nav-btn px-4 py-2 rounded-full text-xs font-bold transition bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 shadow-sm';
    } else {
      btn.className = 'nav-btn px-4 py-2 rounded-full text-xs font-bold transition text-ink-600 dark:text-stone-300 hover:text-ink-900 dark:hover:text-white';
    }
  });

  document.querySelectorAll('.rail-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.className = 'rail-btn w-10 h-10 rounded-full flex items-center justify-center text-sm transition bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 shadow-sm';
    } else {
      btn.className = 'rail-btn w-10 h-10 rounded-full flex items-center justify-center text-sm transition text-ink-400 dark:text-stone-400 hover:text-ink-900 dark:hover:text-white hover:bg-cream-100 dark:hover:bg-stone-800';
    }
  });

  document.querySelectorAll('.mob-nav-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.className = 'mob-nav-btn liquid-tab-active flex flex-col items-center justify-center py-2 px-0.5 rounded-full text-[9px] font-bold transition-all duration-200';
    } else {
      btn.className = 'mob-nav-btn liquid-tab-inactive flex flex-col items-center justify-center py-2 px-0.5 rounded-full text-[9px] font-medium transition-all duration-200';
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function launchTopicQuiz(topicCode) {
  switchTab('quiz');
  resetQuizToSetup();
  document.getElementById('quiz-topic').value = topicCode;
  selectQuizCount(topicCode === 'mem' ? 13 : (topicCode === 'fsio' ? 28 : 50));
  startQuizSession();
}

function launchFinalMock() {
  switchTab('quiz');
  resetQuizToSetup();
  document.getElementById('quiz-topic').value = 'all';
  selectQuizCount(50);
  selectQuizMode('exam');
  startQuizSession();
}

function quickPracticeWrong() {
  switchTab('quiz');
  resetQuizToSetup();
  document.getElementById('quiz-topic').value = 'wrong';
  if (appState.wrongQuestionIds.length > 0) {
    startQuizSession();
  }
}

// ==================== QUIZ SESSION LOGIC ====================
let selectedQuizCount = 50;
let selectedQuizMode = 'instant';
let currentQuiz = {
  questions: [],
  userAnswers: [],
  currentIndex: 0,
  startTime: null,
  timerInterval: null,
  elapsedSeconds: 0,
  topic: 'all'
};

function selectQuizCount(count) {
  selectedQuizCount = count;
  document.querySelectorAll('.q-count-btn').forEach(btn => {
    if (parseInt(btn.dataset.count) === count) {
      btn.className = 'q-count-btn active py-2.5 rounded-full border text-xs sm:text-sm font-bold transition border-ink-900 bg-ink-900 text-cream-50 dark:border-cream-100 dark:bg-cream-100 dark:text-ink-900';
    } else {
      btn.className = 'q-count-btn py-2.5 rounded-full border text-xs sm:text-sm font-bold transition border-cream-300 dark:border-stone-700 bg-cream-50 dark:bg-stone-800 text-ink-900 dark:text-stone-200 hover:border-ink-900';
    }
  });
}

function selectQuizMode(mode) {
  selectedQuizMode = mode;
  document.querySelectorAll('.q-mode-btn').forEach(btn => {
    if (btn.dataset.mode === mode) {
      btn.className = 'q-mode-btn active p-4 rounded-2xl border text-left transition border-ink-900 bg-cream-100 dark:border-cream-100 dark:bg-stone-800';
    } else {
      btn.className = 'q-mode-btn p-4 rounded-2xl border text-left transition border-cream-300 dark:border-stone-700 bg-cream-50/60 dark:bg-stone-800/40';
    }
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuizSession() {
  const topic = document.getElementById('quiz-topic').value;
  let pool = [];
  if (topic === 'all') {
    pool = [...QUIZ_BANK];
  } else if (topic === 'wrong') {
    pool = QUIZ_BANK.filter(q => appState.wrongQuestionIds.includes(q.id));
    if (pool.length === 0) {
      alert('Tuyệt vời! Bạn hiện không có câu làm sai nào trong danh sách cần ôn.');
      return;
    }
  } else {
    pool = QUIZ_BANK.filter(q => q.topic === topic);
  }

  const shuffledPool = shuffleArray(pool).slice(0, selectedQuizCount).map(q => {
    const indexedOptions = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const shuffledOpts = shuffleArray(indexedOptions);
    return {
      ...q,
      shuffledOptions: shuffledOpts,
      correctIndex: shuffledOpts.findIndex(o => o.isCorrect)
    };
  });

  currentQuiz = {
    questions: shuffledPool,
    userAnswers: new Array(shuffledPool.length).fill(null),
    currentIndex: 0,
    startTime: Date.now(),
    elapsedSeconds: 0,
    topic: topic
  };

  document.getElementById('quiz-setup').classList.add('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');

  startTimer();
  renderQuizQuestion();
}

function startTimer() {
  clearInterval(currentQuiz.timerInterval);
  currentQuiz.timerInterval = setInterval(() => {
    currentQuiz.elapsedSeconds = Math.floor((Date.now() - currentQuiz.startTime) / 1000);
    document.getElementById('quiz-timer').textContent = formatTime(currentQuiz.elapsedSeconds);
  }, 1000);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function renderQuizQuestion() {
  const idx = currentQuiz.currentIndex;
  const total = currentQuiz.questions.length;
  const q = currentQuiz.questions[idx];
  const userChoice = currentQuiz.userAnswers[idx];

  document.getElementById('quiz-progress-text').textContent = `Câu ${idx + 1} / ${total}`;
  document.getElementById('quiz-progress-bar').style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById('quiz-q-tag').innerHTML = `<i class="fa-solid fa-tag text-amber-700 text-[10px]"></i><span>${q.topicName}</span>`;
  document.getElementById('quiz-q-text').textContent = `${idx + 1}. ${q.q}`;

  const optionsContainer = document.getElementById('quiz-options');
  optionsContainer.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D', 'E'];
  q.shuffledOptions.forEach((opt, optIdx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    let stateClass = 'border-cream-300 dark:border-stone-800 hover:border-ink-900 dark:hover:border-stone-600 bg-cream-50/70 dark:bg-stone-800/50 text-ink-900 dark:text-stone-100';
    let badgeClass = 'bg-white dark:bg-stone-800 border-cream-300 dark:border-stone-600 text-ink-900 dark:text-stone-200';
    let statusIcon = '';

    if (userChoice !== null) {
      if (selectedQuizMode === 'instant') {
        if (optIdx === q.correctIndex) {
          stateClass = 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
          badgeClass = 'bg-emerald-700 border-emerald-700 text-white';
          statusIcon = '<i class="fa-solid fa-circle-check text-emerald-700 dark:text-emerald-400 ml-auto mt-1"></i>';
        } else if (optIdx === userChoice) {
          stateClass = 'border-red-600 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-200';
          badgeClass = 'bg-red-600 border-red-600 text-white';
          statusIcon = '<i class="fa-solid fa-circle-xmark text-red-600 dark:text-red-400 ml-auto mt-1"></i>';
        } else {
          stateClass = 'border-cream-200 dark:border-stone-800 opacity-55 text-ink-600 dark:text-stone-400';
        }
      } else if (optIdx === userChoice) {
        stateClass = 'border-ink-900 dark:border-cream-100 bg-cream-100 dark:bg-stone-800 font-semibold text-ink-900 dark:text-white';
        badgeClass = 'bg-ink-900 dark:bg-cream-100 border-ink-900 text-cream-50 dark:text-ink-900';
      }
    }

    btn.className = `w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 text-sm leading-relaxed ${stateClass}`;
    btn.innerHTML = `
      <span class="w-7 h-7 rounded-full border flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${badgeClass}">${letters[optIdx] || optIdx + 1}</span>
      <span class="flex-1">${opt.text}</span>
      ${statusIcon}
    `;
    btn.onclick = () => handleSelectOption(optIdx);
    optionsContainer.appendChild(btn);
  });

  const expBox = document.getElementById('quiz-explanation');
  if (selectedQuizMode === 'instant' && userChoice !== null) {
    expBox.classList.remove('hidden');
    document.getElementById('quiz-explanation-text').textContent = q.explain;
  } else {
    expBox.classList.add('hidden');
  }

  document.getElementById('btn-prev-q').disabled = idx === 0;
  if (idx === total - 1) {
    document.getElementById('btn-next-q').classList.add('hidden');
    document.getElementById('btn-submit-quiz').classList.remove('hidden');
  } else {
    document.getElementById('btn-next-q').classList.remove('hidden');
    document.getElementById('btn-submit-quiz').classList.add('hidden');
  }

  renderQuizPalette();
}

function handleSelectOption(optIdx) {
  const idx = currentQuiz.currentIndex;
  if (selectedQuizMode === 'instant' && currentQuiz.userAnswers[idx] !== null) return;
  currentQuiz.userAnswers[idx] = optIdx;
  renderQuizQuestion();
}

function prevQuestion() {
  if (currentQuiz.currentIndex > 0) {
    currentQuiz.currentIndex--;
    renderQuizQuestion();
  }
}

function nextQuestion() {
  if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) {
    currentQuiz.currentIndex++;
    renderQuizQuestion();
  }
}

function renderQuizPalette() {
  const palette = document.getElementById('quiz-palette');
  palette.innerHTML = '';
  currentQuiz.questions.forEach((q, i) => {
    const ans = currentQuiz.userAnswers[i];
    let cls = 'bg-cream-100 dark:bg-stone-800 text-ink-600 dark:text-stone-300 border border-cream-300 dark:border-stone-700';
    if (ans !== null) {
      if (selectedQuizMode === 'instant') {
        cls = ans === q.correctIndex ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-red-600 text-white border-red-600';
      } else {
        cls = 'bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 border-ink-900';
      }
    }
    if (i === currentQuiz.currentIndex) {
      cls += ' ring-2 ring-offset-1 ring-amber-600 dark:ring-offset-stone-900';
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `w-8 h-8 rounded-full text-xs font-bold tabular-nums transition ${cls}`;
    b.textContent = i + 1;
    b.onclick = () => {
      currentQuiz.currentIndex = i;
      renderQuizQuestion();
    };
    palette.appendChild(b);
  });
}

function exitQuiz() {
  if (confirm('Bạn có chắc muốn thoát phiên làm bài hiện tại?')) {
    clearInterval(currentQuiz.timerInterval);
    resetQuizToSetup();
  }
}

function resetQuizToSetup() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-setup').classList.remove('hidden');
}

function finishQuizSession() {
  clearInterval(currentQuiz.timerInterval);
  let correctCount = 0;
  const reviewList = document.getElementById('quiz-review-list');
  reviewList.innerHTML = '';

  currentQuiz.questions.forEach((q, i) => {
    const userAns = currentQuiz.userAnswers[i];
    const isRight = userAns === q.correctIndex;
    if (isRight) {
      correctCount++;
      appState.wrongQuestionIds = appState.wrongQuestionIds.filter(id => id !== q.id);
    } else {
      if (!appState.wrongQuestionIds.includes(q.id)) appState.wrongQuestionIds.push(q.id);
    }

    if (appState.topicStats[q.topic]) {
      appState.topicStats[q.topic].total += 1;
      if (isRight) appState.topicStats[q.topic].correct += 1;
    }

    const userText = userAns !== null ? q.shuffledOptions[userAns].text : 'Chưa chọn đáp án';
    const correctText = q.shuffledOptions[q.correctIndex].text;
    const item = document.createElement('div');
    item.className = `p-5 rounded-2xl border bg-white dark:bg-stone-900 ${isRight ? 'border-emerald-200 dark:border-emerald-900/70' : 'border-red-200 dark:border-red-900/70'}`;
    item.innerHTML = `
      <div class="flex items-start justify-between gap-3 mb-2">
        <span class="font-bold text-sm text-ink-900 dark:text-cream-50 leading-snug">Câu ${i + 1}: ${q.q}</span>
        <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shrink-0 ${isRight ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'}">
          <i class="fa-solid ${isRight ? 'fa-check' : 'fa-xmark'}"></i><span>${isRight ? 'Đúng' : 'Sai'}</span>
        </span>
      </div>
      <div class="text-xs space-y-1.5 text-ink-600 dark:text-stone-300">
        <div>• Bạn chọn: <strong class="${isRight ? 'text-emerald-800 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}">${userText}</strong></div>
        ${!isRight ? `<div>• Đáp án đúng: <strong class="text-emerald-800 dark:text-emerald-400">${correctText}</strong></div>` : ''}
        <div class="pt-1 text-ink-400 dark:text-stone-400">${q.explain}</div>
      </div>
    `;
    reviewList.appendChild(item);
  });

  const total = currentQuiz.questions.length;
  const score10 = ((correctCount / total) * 10).toFixed(1);
  const timeStr = formatTime(currentQuiz.elapsedSeconds);
  const topicSelect = document.getElementById('quiz-topic');
  const topicLabel = topicSelect.options[topicSelect.selectedIndex].text.split('(')[0].trim();

  appState.sessions.unshift({
    date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
    mode: selectedQuizMode === 'instant' ? 'Trắc nghiệm (Luyện)' : 'Trắc nghiệm (Thi)',
    topic: topicLabel,
    correct: correctCount,
    total: total,
    duration: timeStr
  });
  saveState();

  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('result-badge').textContent = score10;
  document.getElementById('result-subtitle').textContent = `Bạn trả lời đúng ${correctCount}/${total} câu trong ${timeStr}`;
  document.getElementById('res-correct').textContent = correctCount;
  document.getElementById('res-wrong').textContent = total - correctCount;
  document.getElementById('res-time').textContent = timeStr;
}

// ==================== INLINE SVG DIAGRAMS (SELF-DRAWN) ====================
function getShortCycleSvg() {
  return `
    <svg viewBox="0 0 460 88" class="w-full max-w-md h-auto rounded-xl bg-white dark:bg-stone-900 border border-emerald-200 dark:border-stone-700 p-2 mt-2" role="img" aria-label="Chu kỳ lệnh FETCH DECODE EXECUTE">
      <defs>
        <marker id="arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
        </marker>
      </defs>
      <rect x="18" y="16" width="110" height="40" rx="20" fill="#1C1B19"/>
      <text x="73" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#FAF9F5" font-family="Plus Jakarta Sans, sans-serif">FETCH</text>
      <line x1="130" y1="36" x2="170" y2="36" stroke="#b45309" stroke-width="2" marker-end="url(#arr-c)"/>
      <rect x="175" y="16" width="112" height="40" rx="20" fill="#b45309"/>
      <text x="231" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif">DECODE</text>
      <line x1="289" y1="36" x2="329" y2="36" stroke="#b45309" stroke-width="2" marker-end="url(#arr-c)"/>
      <rect x="334" y="16" width="110" height="40" rx="20" fill="#047857"/>
      <text x="389" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif">EXECUTE</text>
      <path d="M 389 56 C 389 80, 73 80, 73 59" fill="none" stroke="#b45309" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arr-c)"/>
    </svg>
  `;
}

function getEssaySvg(key) {
  if (key === 'cpu') {
    // Gantt chart for SRTF Question 1: 0-2 P1, 2-7 P2, 7-8 P3, 8-9 P4, 9-11 P3, 11-17 P1, 17-21 P5
    return `
      <svg viewBox="0 0 560 96" class="w-full h-auto rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 p-2" role="img" aria-label="Biểu đồ Gantt SRTF">
        <text x="16" y="18" font-size="10" font-weight="700" fill="#78716c" font-family="Plus Jakarta Sans, sans-serif">BIỂU ĐỒ GANTT MẪU (SRTF – CÂU 1)</text>
        <rect x="18" y="28" width="50" height="36" rx="4" fill="#1C1B19"/>
        <text x="43" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#FBBF24" font-family="JetBrains Mono, monospace">P1</text>
        <rect x="69" y="28" width="124" height="36" rx="4" fill="#b45309"/>
        <text x="131" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">P2</text>
        <rect x="194" y="28" width="28" height="36" rx="4" fill="#047857"/>
        <text x="208" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">P3</text>
        <rect x="223" y="28" width="28" height="36" rx="4" fill="#475569"/>
        <text x="237" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">P4</text>
        <rect x="252" y="28" width="50" height="36" rx="4" fill="#047857"/>
        <text x="277" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">P3</text>
        <rect x="303" y="28" width="144" height="36" rx="4" fill="#1C1B19"/>
        <text x="375" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#FBBF24" font-family="JetBrains Mono, monospace">P1</text>
        <rect x="448" y="28" width="94" height="36" rx="4" fill="#7c2d12"/>
        <text x="495" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">P5</text>
        <g font-size="10" font-weight="700" fill="#57534E" font-family="JetBrains Mono, monospace">
          <text x="18" y="80" text-anchor="middle">0</text>
          <text x="68" y="80" text-anchor="middle">2</text>
          <text x="193" y="80" text-anchor="middle">7</text>
          <text x="222" y="80" text-anchor="middle">8</text>
          <text x="251" y="80" text-anchor="middle">9</text>
          <text x="302" y="80" text-anchor="middle">11</text>
          <text x="447" y="80" text-anchor="middle">17</text>
          <text x="542" y="80" text-anchor="middle">21</text>
        </g>
      </svg>
    `;
  }
  if (key === 'banker') {
    return `
      <svg viewBox="0 0 560 98" class="w-full h-auto rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 p-2" role="img" aria-label="Sơ đồ luồng thuật toán Banker">
        <defs>
          <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
          </marker>
        </defs>
        <rect x="12" y="24" width="122" height="50" rx="10" fill="#1C1B19"/>
        <text x="73" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#FBBF24" font-family="Plus Jakarta Sans, sans-serif">Req ≤ Need</text>
        <text x="73" y="61" text-anchor="middle" font-size="9.5" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">&amp; Req ≤ Available?</text>
        <line x1="136" y1="49" x2="156" y2="49" stroke="#b45309" stroke-width="2" marker-end="url(#arr-b)"/>

        <rect x="160" y="24" width="118" height="50" rx="10" fill="#b45309"/>
        <text x="219" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="Plus Jakarta Sans, sans-serif">Tạm cấp phát</text>
        <text x="219" y="61" text-anchor="middle" font-size="9" fill="#FEF3C7" font-family="JetBrains Mono, monospace">Avail−Req, Alloc+Req</text>
        <line x1="280" y1="49" x2="300" y2="49" stroke="#b45309" stroke-width="2" marker-end="url(#arr-b)"/>

        <rect x="304" y="24" width="116" height="50" rx="10" fill="#334155"/>
        <text x="362" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="Plus Jakarta Sans, sans-serif">Kiểm tra an toàn</text>
        <text x="362" y="61" text-anchor="middle" font-size="9" fill="#CBD5E1" font-family="JetBrains Mono, monospace">Need[i] ≤ Work?</text>
        <line x1="422" y1="38" x2="442" y2="30" stroke="#047857" stroke-width="2" marker-end="url(#arr-b)"/>
        <line x1="422" y1="60" x2="442" y2="68" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-b)"/>

        <rect x="446" y="10" width="102" height="32" rx="8" fill="#047857"/>
        <text x="497" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="Plus Jakarta Sans, sans-serif">✓ Cấp phát ngay</text>
        <rect x="446" y="54" width="102" height="32" rx="8" fill="#dc2626"/>
        <text x="497" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF" font-family="Plus Jakarta Sans, sans-serif">✗ Từ chối (chờ)</text>
      </svg>
    `;
  }
  if (key === 'page') {
    return `
      <svg viewBox="0 0 560 92" class="w-full h-auto rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 p-2" role="img" aria-label="Sơ đồ so sánh hướng nhìn FIFO LRU OPT">
        <rect x="16" y="14" width="166" height="64" rx="12" fill="#1C1B19"/>
        <text x="99" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#FBBF24" font-family="JetBrains Mono, monospace">FIFO</text>
        <text x="99" y="56" text-anchor="middle" font-size="10" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">Vào sớm nhất → đuổi</text>
        <text x="99" y="70" text-anchor="middle" font-size="9" fill="#A8A29E" font-family="Plus Jakarta Sans, sans-serif">(Không xét Hit lại)</text>

        <rect x="197" y="14" width="166" height="64" rx="12" fill="#b45309"/>
        <text x="280" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF" font-family="JetBrains Mono, monospace">← LRU</text>
        <text x="280" y="56" text-anchor="middle" font-size="10" fill="#FEF3C7" font-family="Plus Jakarta Sans, sans-serif">Nhìn ngược sang TRÁI</text>
        <text x="280" y="70" text-anchor="middle" font-size="9" fill="#FDE68A" font-family="Plus Jakarta Sans, sans-serif">(Xa nhất quá khứ → đuổi)</text>

        <rect x="378" y="14" width="166" height="64" rx="12" fill="#047857"/>
        <text x="461" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF" font-family="JetBrains Mono, monospace">OPT →</text>
        <text x="461" y="56" text-anchor="middle" font-size="10" fill="#D1FAE5" font-family="Plus Jakarta Sans, sans-serif">Nhìn tới sang PHẢI</text>
        <text x="461" y="70" text-anchor="middle" font-size="9" fill="#A7F3D0" font-family="Plus Jakarta Sans, sans-serif">(Xa nhất tương lai → đuổi)</text>
      </svg>
    `;
  }
  if (key === 'mem') {
    return `
      <svg viewBox="0 0 560 98" class="w-full h-auto rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 p-2" role="img" aria-label="Sơ đồ khối nhớ First-fit và Best-fit">
        <text x="16" y="18" font-size="10" font-weight="700" fill="#78716c" font-family="Plus Jakarta Sans, sans-serif">5 VÙNG TRỐNG BAN ĐẦU (CÂU 8) — TỔNG DƯ FIRST-FIT: 540KB (6/6) • BEST-FIT: 770KB (5/6)</text>
        <rect x="16" y="28" width="90" height="44" rx="8" fill="#1C1B19"/>
        <text x="61" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FBBF24" font-family="JetBrains Mono, monospace">B1: 390K</text>
        <text x="61" y="62" text-anchor="middle" font-size="8.5" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">P1 + P5</text>

        <rect x="114" y="28" width="60" height="44" rx="8" fill="#78716c"/>
        <text x="144" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">B2: 180K</text>
        <text x="144" y="62" text-anchor="middle" font-size="8.5" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">Trống</text>

        <rect x="182" y="28" width="114" height="44" rx="8" fill="#b45309"/>
        <text x="239" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">B3: 610K</text>
        <text x="239" y="62" text-anchor="middle" font-size="8.5" fill="#FEF3C7" font-family="Plus Jakarta Sans, sans-serif">P2 (dư 120K)</text>

        <rect x="304" y="28" width="122" height="44" rx="8" fill="#047857"/>
        <text x="365" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">B4: 680K</text>
        <text x="365" y="62" text-anchor="middle" font-size="8.5" fill="#D1FAE5" font-family="Plus Jakarta Sans, sans-serif">FF: P3+P6 | BF: P4</text>

        <rect x="434" y="28" width="110" height="44" rx="8" fill="#334155"/>
        <text x="489" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFF" font-family="JetBrains Mono, monospace">B5: 650K</text>
        <text x="489" y="62" text-anchor="middle" font-size="8.5" fill="#E2E8F0" font-family="Plus Jakarta Sans, sans-serif">FF: P4 | BF: P3</text>
      </svg>
    `;
  }
  if (key === 'addr') {
    return `
      <svg viewBox="0 0 560 94" class="w-full h-auto rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 p-2" role="img" aria-label="Sơ đồ dịch địa chỉ phân trang 0x28F0 sang 0x88F0">
        <defs>
          <marker id="arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
          </marker>
        </defs>
        <text x="16" y="18" font-size="10" font-weight="700" fill="#78716c" font-family="Plus Jakarta Sans, sans-serif">DỊCH ĐỊA CHỈ PHÂN TRANG 4KB (12 BIT OFFSET = 3 KÝ TỰ HEXA CUỐI)</text>
        <rect x="16" y="30" width="52" height="44" rx="8" fill="#1C1B19"/>
        <text x="42" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#FBBF24" font-family="JetBrains Mono, monospace">p=2</text>
        <text x="42" y="64" text-anchor="middle" font-size="8.5" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">4 bit</text>

        <rect x="70" y="30" width="84" height="44" rx="8" fill="#475569"/>
        <text x="112" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#FFF" font-family="JetBrains Mono, monospace">d=8F0</text>
        <text x="112" y="64" text-anchor="middle" font-size="8.5" fill="#E2E8F0" font-family="Plus Jakarta Sans, sans-serif">12 bit giữ nguyên</text>

        <line x1="158" y1="52" x2="188" y2="52" stroke="#b45309" stroke-width="2" marker-end="url(#arr-a)"/>

        <rect x="192" y="30" width="152" height="44" rx="10" fill="#b45309"/>
        <text x="268" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF" font-family="Plus Jakarta Sans, sans-serif">Bảng trang (Page Table)</text>
        <text x="268" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#FEF3C7" font-family="JetBrains Mono, monospace">PTE[2] → Frame 8</text>

        <line x1="348" y1="52" x2="378" y2="52" stroke="#b45309" stroke-width="2" marker-end="url(#arr-a)"/>

        <rect x="382" y="30" width="60" height="44" rx="8" fill="#047857"/>
        <text x="412" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#FFF" font-family="JetBrains Mono, monospace">f=8</text>
        <text x="412" y="64" text-anchor="middle" font-size="8.5" fill="#D1FAE5" font-family="Plus Jakarta Sans, sans-serif">Frame</text>

        <rect x="444" y="30" width="98" height="44" rx="8" fill="#1C1B19"/>
        <text x="493" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#FBBF24" font-family="JetBrains Mono, monospace">0x88F0</text>
        <text x="493" y="64" text-anchor="middle" font-size="8.5" fill="#E7E5E4" font-family="Plus Jakarta Sans, sans-serif">ĐCVL</text>
      </svg>
    `;
  }
  return '';
}

// ==================== TAB 3: TỰ LUẬN NGẮN (SEPARATED!) ====================
let selectedShortFilter = 'all';
let revealedShortIds = new Set();

function toggleShortAnswer(id) {
  if (revealedShortIds.has(id)) {
    revealedShortIds.delete(id);
  } else {
    revealedShortIds.add(id);
  }
  renderShortEssays();
}

function toggleAllShortAnswers(showAll) {
  if (showAll) {
    SHORT_ESSAY_DATA.forEach(item => revealedShortIds.add(item.id));
  } else {
    revealedShortIds.clear();
  }
  renderShortEssays();
}

function saveShortDraft(id, value) {
  appState.shortEssayDrafts[id] = value;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function toggleShortMastered(id) {
  if (appState.shortEssayMastered.includes(id)) {
    appState.shortEssayMastered = appState.shortEssayMastered.filter(x => x !== id);
  } else {
    appState.shortEssayMastered.push(id);
  }
  saveState();
  renderShortEssays();
}

function clearShortEssayDrafts() {
  if (confirm('Xóa toàn bộ nội dung bạn đã gõ trong các ô textbox Tự luận ngắn?')) {
    appState.shortEssayDrafts = {};
    saveState();
    renderShortEssays();
  }
}

function renderShortEssays() {
  const pillsContainer = document.getElementById('short-essay-pills');
  const topics = [
    { key: 'all', label: `Tất cả (${SHORT_ESSAY_DATA.length})` },
    { key: 'arch', label: 'Kiến trúc & Bus' },
    { key: 'os', label: 'HĐH, Ngắt & Tiến trình' },
    { key: 'mem', label: 'Bộ nhớ & Phân trang' },
    { key: 'fsio', label: 'Tệp, I/O & Tính nhanh' }
  ];
  pillsContainer.innerHTML = topics.map(t => `
    <button type="button" onclick="selectedShortFilter='${t.key}'; renderShortEssays();" class="px-4 py-2 rounded-full text-xs font-bold shrink-0 transition ${selectedShortFilter === t.key ? 'bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 shadow-sm' : 'bg-white dark:bg-stone-900 border border-cream-300 dark:border-stone-800 text-ink-900 dark:text-stone-200 hover:bg-cream-200/60'}">
      ${t.label}
    </button>
  `).join('');

  const qInput = (document.getElementById('short-essay-search')?.value || '').trim().toLowerCase();
  const filtered = SHORT_ESSAY_DATA.filter(item => {
    const matchTopic = selectedShortFilter === 'all' || item.topic === selectedShortFilter;
    const matchSearch = !qInput || item.question.toLowerCase().includes(qInput) || item.answer.toLowerCase().includes(qInput) || item.numLabel.toLowerCase().includes(qInput);
    return matchTopic && matchSearch;
  });

  const list = document.getElementById('short-essay-list');
  if (filtered.length === 0) {
    list.innerHTML = `<div class="bg-white dark:bg-stone-900 rounded-2xl border border-cream-300 dark:border-stone-800 p-8 text-center text-sm text-ink-400">Không tìm thấy câu hỏi phù hợp.</div>`;
    return;
  }

  list.innerHTML = filtered.map(item => {
    const isOpen = revealedShortIds.has(item.id);
    const isMastered = appState.shortEssayMastered.includes(item.id);
    const draft = appState.shortEssayDrafts[item.id] || '';
    return `
      <article class="bg-white dark:bg-stone-900 rounded-[22px] border ${isMastered ? 'border-emerald-300/90 dark:border-emerald-800/80' : 'border-cream-300/90 dark:border-stone-800'} p-5 sm:p-6 shadow-sm space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 text-[11px] font-bold">${item.numLabel}</span>
            <span class="px-3 py-1 rounded-full bg-cream-100 dark:bg-stone-800 text-ink-600 dark:text-stone-300 text-[11px] font-semibold">${item.topicName}</span>
          </div>
          <button type="button" onclick="toggleShortMastered(${item.id})" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition ${isMastered ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-cream-100 dark:bg-stone-800 text-ink-600 dark:text-stone-300 hover:bg-cream-200'}">
            <i class="fa-${isMastered ? 'solid fa-circle-check text-emerald-700' : 'regular fa-circle'}"></i>
            <span>${isMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}</span>
          </button>
        </div>

        <h3 class="font-bold text-sm sm:text-base text-ink-900 dark:text-cream-50 leading-relaxed">${item.question}</h3>

        <div>
          <textarea
            oninput="saveShortDraft(${item.id}, this.value)"
            placeholder="Nhập câu trả lời của bạn vào đây... (Gợi ý: ${escapeHtml(item.hint)})"
            class="draft-textarea rounded-2xl border border-cream-300 dark:border-stone-700 bg-cream-50/70 dark:bg-stone-800/60 text-ink-900 dark:text-cream-50 px-4 py-3 text-sm leading-relaxed"
          >${escapeHtml(draft)}</textarea>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="toggleShortAnswer(${item.id})" class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition ${isOpen ? 'bg-amber-100 text-amber-950 dark:bg-amber-900/50 dark:text-amber-200 border border-amber-300 dark:border-amber-700' : 'bg-ink-900 hover:bg-ink-800 dark:bg-cream-100 dark:text-ink-900 text-cream-50'}">
            <i class="fa-regular ${isOpen ? 'fa-eye-slash' : 'fa-eye'}"></i>
            <span>${isOpen ? 'Ẩn đáp án & lời giải' : 'Xem đáp án & lời giải'}</span>
          </button>
        </div>

        ${isOpen ? `
          <div class="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/70 space-y-2 text-sm">
            <div>
              <span class="font-bold text-emerald-900 dark:text-emerald-300"><i class="fa-solid fa-check-double mr-1"></i>Đáp án chuẩn:</span>
              <span class="font-semibold text-ink-900 dark:text-cream-50"> ${item.answer}</span>
            </div>
            <p class="text-xs sm:text-sm text-ink-600 dark:text-stone-300 leading-relaxed">
              <strong class="text-ink-900 dark:text-amber-200">Lời giải:</strong> ${item.explanation}
            </p>
            ${item.diagramType === 'cycle' ? getShortCycleSvg() : ''}
          </div>
        ` : ''}
      </article>
    `;
  }).join('');
}

// ==================== TAB 4: TỰ LUẬN (CONCISE, DIAGRAMS, STEPS & PRACTICE) ====================
let selectedEssayFilter = 'all';
let revealedEssayPracticeIds = new Set();

function toggleEssayMastered(id) {
  if (appState.essayMastered.includes(id)) {
    appState.essayMastered = appState.essayMastered.filter(x => x !== id);
  } else {
    appState.essayMastered.push(id);
  }
  saveState();
  renderEssayGuides();
}

function toggleEssayPractice(id) {
  if (revealedEssayPracticeIds.has(id)) {
    revealedEssayPracticeIds.delete(id);
  } else {
    revealedEssayPracticeIds.add(id);
  }
  renderEssayGuides();
}

function saveEssayPracticeDraft(id, value) {
  appState.essayPracticeDrafts[id] = value;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function renderEssayGuides() {
  const pillsContainer = document.getElementById('essay-pills');
  let pillsHtml = `
    <button type="button" onclick="selectedEssayFilter='all'; renderEssayGuides();" class="px-4 py-2 rounded-full text-xs font-bold shrink-0 transition ${selectedEssayFilter === 'all' ? 'bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 shadow-sm' : 'bg-white dark:bg-stone-900 border border-cream-300 dark:border-stone-800 text-ink-900 dark:text-stone-200 hover:bg-cream-200/60'}">
      Tất cả (${ESSAY_GUIDES_DATA.length} dạng)
    </button>
  `;
  ESSAY_GUIDES_DATA.forEach(item => {
    const ok = appState.essayMastered.includes(item.id);
    pillsHtml += `
      <button type="button" onclick="selectedEssayFilter='${item.id}'; renderEssayGuides();" class="px-4 py-2 rounded-full text-xs font-bold shrink-0 transition inline-flex items-center gap-1.5 ${selectedEssayFilter === item.id ? 'bg-ink-900 dark:bg-cream-100 text-cream-50 dark:text-ink-900 shadow-sm' : 'bg-white dark:bg-stone-900 border border-cream-300 dark:border-stone-800 text-ink-900 dark:text-stone-200 hover:bg-cream-200/60'}">
        ${ok ? '<i class="fa-solid fa-circle-check text-emerald-500"></i>' : ''}<span>${item.shortTitle}</span>
      </button>
    `;
  });
  pillsContainer.innerHTML = pillsHtml;

  const list = document.getElementById('essay-guides-list');
  const filtered = selectedEssayFilter === 'all' ? ESSAY_GUIDES_DATA : ESSAY_GUIDES_DATA.filter(e => e.id === selectedEssayFilter);

  list.innerHTML = filtered.map(item => {
    const isMastered = appState.essayMastered.includes(item.id);
    const isPracOpen = revealedEssayPracticeIds.has(item.id);
    const draft = appState.essayPracticeDrafts[item.id] || '';

    const formulasHtml = item.formulas.map(f => `
      <span class="formula-pill bg-[#FBF3D5] dark:bg-amber-900/40 border border-amber-300/80 dark:border-amber-700/60 text-amber-950 dark:text-amber-200">
        <i class="fa-solid fa-square-root-variable text-[10px] opacity-75"></i> ${f}
      </span>
    `).join('');

    const stepsHtml = item.steps.map((s, i) => `
      <li class="flex items-start gap-2.5 text-sm text-ink-600 dark:text-stone-300 leading-relaxed">
        <span class="w-5 h-5 rounded-full bg-ink-900 dark:bg-amber-400 text-cream-50 dark:text-ink-900 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
        <span>${s}</span>
      </li>
    `).join('');

    const tableHtml = item.table ? `
      <div class="overflow-x-auto rounded-xl border border-cream-200 dark:border-stone-700">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="bg-cream-100 dark:bg-stone-800 text-ink-900 dark:text-cream-50">
              ${item.table.headers.map(h => `<th class="py-2.5 px-3 font-bold">${h}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${item.table.rows.map(row => `
              <tr class="border-t border-cream-200 dark:border-stone-700 text-ink-600 dark:text-stone-300">
                ${row.map((cell, ci) => `<td class="py-2.5 px-3 ${ci === 0 ? 'font-bold text-ink-900 dark:text-amber-200 whitespace-nowrap' : ''}">${cell}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    return `
      <article class="bg-white dark:bg-stone-900 rounded-[26px] border border-cream-300/90 dark:border-stone-800 p-6 sm:p-8 shadow-sm space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-cream-200 dark:border-stone-800">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800 dark:text-amber-300">${item.num}</span>
            <h3 class="font-editorial font-bold text-2xl sm:text-3xl text-ink-900 dark:text-cream-50 mt-0.5">${item.title}</h3>
          </div>
          <button type="button" onclick="toggleEssayMastered('${item.id}')" class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${isMastered ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' : 'bg-cream-100 dark:bg-stone-800 text-ink-900 dark:text-stone-200 hover:bg-cream-200'}">
            <i class="fa-${isMastered ? 'solid fa-circle-check text-emerald-700' : 'regular fa-circle'}"></i>
            <span>${isMastered ? 'Đã nắm dạng này' : 'Đánh dấu đã nắm'}</span>
          </button>
        </div>

        <!-- Formulas -->
        <div class="space-y-2">
          <div class="text-[11px] font-bold uppercase tracking-wider text-ink-400">Công thức cốt lõi</div>
          <div class="flex flex-wrap gap-2">${formulasHtml}</div>
        </div>

        <!-- Custom SVG Diagram -->
        <div class="space-y-1.5">
          ${getEssaySvg(item.diagramKey)}
          <div class="text-[11px] italic text-ink-400 dark:text-stone-400">${item.diagramCaption}</div>
        </div>

        <!-- Concise Steps -->
        <div class="space-y-2.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-ink-400">3 bước làm gọn</div>
          <ul class="space-y-2">${stepsHtml}</ul>
        </div>

        ${tableHtml}

        <div class="px-4 py-2.5 rounded-xl bg-amber-50/70 dark:bg-stone-800/70 border border-amber-200/70 dark:border-stone-700 text-xs text-ink-600 dark:text-stone-300">
          <strong class="text-amber-900 dark:text-amber-300"><i class="fa-solid fa-lightbulb mr-1"></i>Mẹo kiểm tra:</strong> ${item.tip}
        </div>

        <!-- Interactive Practice Box -->
        <div class="p-4 sm:p-5 rounded-2xl bg-cream-50 dark:bg-stone-800/50 border border-cream-300/80 dark:border-stone-700 space-y-3">
          <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            <i class="fa-solid fa-pen-ruler"></i>
            <span>Làm thử ${item.num}</span>
          </div>
          <p class="text-xs sm:text-sm text-ink-900 dark:text-cream-50 font-medium leading-relaxed">${item.practice.prompt}</p>
          <textarea
            oninput="saveEssayPracticeDraft('${item.id}', this.value)"
            placeholder="Nháp các bước tính và kết quả cuối cùng của bạn tại đây..."
            class="draft-textarea rounded-xl border border-cream-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-ink-900 dark:text-cream-50 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed"
          >${escapeHtml(draft)}</textarea>
          <button type="button" onclick="toggleEssayPractice('${item.id}')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition ${isPracOpen ? 'bg-amber-100 text-amber-950 dark:bg-amber-900/50 dark:text-amber-200 border border-amber-300' : 'bg-ink-900 hover:bg-ink-800 dark:bg-cream-100 dark:text-ink-900 text-cream-50'}">
            <i class="fa-regular ${isPracOpen ? 'fa-eye-slash' : 'fa-eye'}"></i>
            <span>${isPracOpen ? 'Ẩn lời giải mẫu' : 'Xem lời giải & đối chiếu'}</span>
          </button>

          ${isPracOpen ? `
            <div class="p-3.5 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs sm:text-sm space-y-1.5">
              <div class="font-bold text-emerald-900 dark:text-emerald-300"><i class="fa-solid fa-check mr-1"></i>Đáp số: ${item.practice.answer}</div>
              <ul class="list-disc pl-5 text-ink-600 dark:text-stone-300 space-y-1">
                ${item.practice.steps.map(st => `<li>${st}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      </article>
    `;
  }).join('');

  // Render quick 11 essay solutions summary
  const solContainer = document.getElementById('all-essay-solutions-list');
  if (solContainer) {
    solContainer.innerHTML = ALL_ESSAY_SOLUTIONS.map(sol => `
      <div class="p-3.5 rounded-xl bg-cream-50 dark:bg-stone-800/60 border border-cream-200 dark:border-stone-700 text-xs space-y-1">
        <div class="font-bold text-ink-900 dark:text-amber-200">${sol.title}</div>
        <div class="text-ink-600 dark:text-stone-300 leading-relaxed font-mono text-[11px]">${sol.result}</div>
      </div>
    `).join('');
  }
}

// ==================== DASHBOARD & STATS RENDERING ====================
function updateDashboardAndStats() {
  const totalSessions = appState.sessions.length;
  const elSess = document.getElementById('dash-sessions');
  if (elSess) elSess.textContent = totalSessions;

  const elWrong = document.getElementById('dash-wrong');
  if (elWrong) elWrong.textContent = appState.wrongQuestionIds.length;

  const elWrongOpt = document.getElementById('wrong-count-opt');
  if (elWrongOpt) elWrongOpt.textContent = appState.wrongQuestionIds.length;

  const seCount = `${appState.shortEssayMastered.length}/${SHORT_ESSAY_DATA.length}`;
  const elSe = document.getElementById('dash-short-essay');
  if (elSe) elSe.textContent = seCount;
  const elSePill = document.getElementById('short-essay-progress-pill');
  if (elSePill) elSePill.textContent = `Đã thuộc ${seCount}`;

  const eCount = `${appState.essayMastered.length}/${ESSAY_GUIDES_DATA.length}`;
  const elE = document.getElementById('dash-essay');
  if (elE) elE.textContent = eCount;
  const elEPill = document.getElementById('essay-progress-pill');
  if (elEPill) elEPill.textContent = `Đã nắm ${eCount} dạng`;

  const barsContainer = document.getElementById('topic-mastery-bars');
  if (barsContainer) {
    barsContainer.innerHTML = '';
    Object.keys(appState.topicStats).forEach(k => {
      const st = appState.topicStats[k];
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      const bar = document.createElement('div');
      bar.innerHTML = `
        <div class="flex justify-between text-xs font-bold mb-1.5">
          <span class="text-ink-900 dark:text-stone-200">${st.name}</span>
          <span class="text-ink-400 dark:text-stone-400 tabular-nums">${st.correct}/${st.total} câu (${pct}%)</span>
        </div>
        <div class="w-full h-2.5 bg-cream-200 dark:bg-stone-800 rounded-full overflow-hidden">
          <div class="h-full bg-ink-900 dark:bg-amber-400 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
        </div>
      `;
      barsContainer.appendChild(bar);
    });
  }

  const histContainer = document.getElementById('session-history-container');
  if (histContainer) {
    if (appState.sessions.length === 0) {
      histContainer.innerHTML = `<p class="text-sm text-ink-400 py-6 text-center">Chưa có phiên làm bài nào. Hãy bắt đầu luyện Trắc nghiệm!</p>`;
    } else {
      const rows = appState.sessions.slice(0, 20).map(s => {
        const pct = Math.round((s.correct / s.total) * 100);
        return `
          <tr class="border-b border-cream-200 dark:border-stone-800 text-xs sm:text-sm">
            <td class="py-3.5 pr-3 text-ink-400 dark:text-stone-400 whitespace-nowrap tabular-nums">${s.date}</td>
            <td class="py-3.5 pr-3 font-bold text-ink-900 dark:text-cream-50 whitespace-nowrap">${s.mode}</td>
            <td class="py-3.5 pr-3 text-ink-600 dark:text-stone-300">${s.topic}</td>
            <td class="py-3.5 pr-3 font-bold text-emerald-800 dark:text-amber-300 whitespace-nowrap tabular-nums">${s.correct}/${s.total} (${pct}%)</td>
            <td class="py-3.5 text-ink-400 dark:text-stone-400 font-mono whitespace-nowrap tabular-nums">${s.duration}</td>
          </tr>
        `;
      }).join('');
      histContainer.innerHTML = `
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-cream-300 dark:border-stone-800 text-[11px] text-ink-400 uppercase tracking-wider">
              <th class="py-2.5 pr-3">Thời gian</th>
              <th class="py-2.5 pr-3">Hình thức</th>
              <th class="py-2.5 pr-3">Chủ đề</th>
              <th class="py-2.5 pr-3">Kết quả</th>
              <th class="py-2.5">Thời lượng</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }
}

function clearAllStats() {
  if (confirm('Xóa toàn bộ lịch sử làm bài và thống kê trên trình duyệt này?')) {
    appState.sessions = [];
    appState.wrongQuestionIds = [];
    appState.shortEssayMastered = [];
    appState.shortEssayDrafts = {};
    appState.essayMastered = [];
    appState.essayPracticeDrafts = {};
    Object.keys(appState.topicStats).forEach(k => {
      appState.topicStats[k].correct = 0;
      appState.topicStats[k].total = 0;
    });
    saveState();
    renderShortEssays();
    renderEssayGuides();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  loadState();
  switchTab('dashboard');
  renderShortEssays();
  renderEssayGuides();
});
