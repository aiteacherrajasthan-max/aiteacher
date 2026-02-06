/**
 * AI Teacher - Current Affairs
 * Modes: Daily | Scheme-based | Monthly | Revision/Practice
 * Q&A only format. Tag filter: SCHEMES, RPSC EXAMS, ECONOMY, SPORTS, AWARDS, SCIENCE
 */

(function () {
  const listEl = document.getElementById('current-affairs-list');
  const emptyEl = document.getElementById('current-affairs-empty');
  const filtersEl = document.getElementById('ca-filters');
  const contentEl = document.getElementById('ca-content');
  const practiceEl = document.getElementById('ca-practice');
  const dateSelect = document.getElementById('ca-date');
  const tagSelect = document.getElementById('ca-tag');
  const modeBtns = document.querySelectorAll('.ca-mode-btn');
  const practiceQuestionEl = document.getElementById('practice-question');
  const practiceAnswerInput = document.getElementById('practice-answer');
  const practiceCorrectEl = document.getElementById('practice-correct');
  const practiceScoreEl = document.getElementById('practice-score');
  const btnShowAnswer = document.getElementById('btn-show-answer');
  const btnNext = document.getElementById('btn-next');

  const CA_TAGS = (typeof window !== 'undefined' && window.CA_TAGS) || (typeof CA_TAGS !== 'undefined' ? CA_TAGS : ['SCHEMES', 'RPSC EXAMS', 'ECONOMY', 'SPORTS', 'AWARDS', 'SCIENCE']);
  const DAILY = (typeof window !== 'undefined' && window.CURRENT_AFFAIRS_DAILY) || (typeof CURRENT_AFFAIRS_DAILY !== 'undefined' ? CURRENT_AFFAIRS_DAILY : []);
  const SCHEMES = (typeof window !== 'undefined' && window.CURRENT_AFFAIRS_SCHEMES) || (typeof CURRENT_AFFAIRS_SCHEMES !== 'undefined' ? CURRENT_AFFAIRS_SCHEMES : []);

  function formatDate(str) {
    const d = new Date(str + 'T12:00:00');
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  /** Aaj (today) ki date YYYY-MM-DD me */
  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  /** Daily mode me default: pehle aaj, phir kal, phir sabse recent date */
  function getDefaultDailyDate() {
    const today = getTodayISO();
    if (DAILY.some(d => d.date === today)) return today;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.getFullYear();
    const m = String(yesterday.getMonth() + 1).padStart(2, '0');
    const day = String(yesterday.getDate()).padStart(2, '0');
    const yesterdayStr = y + '-' + m + '-' + day;
    if (DAILY.some(d => d.date === yesterdayStr)) return yesterdayStr;
    const sorted = DAILY.slice().sort((a, b) => b.date.localeCompare(a.date));
    return sorted.length ? sorted[0].date : '';
  }

  function getFlatQA() {
    const flat = [];
    DAILY.forEach(day => {
      (day.items || []).forEach((item, idx) => {
        flat.push({
          date: day.date,
          num: idx + 1,
          question: item.question,
          answer: item.answer,
          tag: item.tag || 'SCHEMES'
        });
      });
    });
    SCHEMES.forEach(s => {
      (s.items || []).forEach((item, idx) => {
        flat.push({
          date: null,
          scheme: s.schemeName,
          num: idx + 1,
          question: item.question,
          answer: item.answer,
          tag: item.tag || 'SCHEMES'
        });
      });
    });
    return flat;
  }

  function renderQAOnly(items, options) {
    options = options || {};
    const showTag = options.showTag !== false;
    const showExplain = options.showExplain !== false;
    let html = '';
    items.forEach((item, i) => {
      const num = options.numberFrom != null ? options.numberFrom + i : i + 1;
      html += '<div class="ca-qa-item">';
      html += '<div class="qa-block"><span class="qa-label">Q' + num + '.</span><p class="qa-text">' + escapeHtml(item.question) + '</p></div>';
      html += '<div class="qa-block"><span class="qa-label">A.</span><p class="qa-text">' + escapeHtml(item.answer) + '</p></div>';
      if (showExplain && item.explain) {
        html += '<div class="ca-qa-explain"><span class="ca-samjhein-label">Samjhein:</span> <p class="ca-samjhein-text">' + escapeHtml(item.explain) + '</p></div>';
      }
      if (showTag && item.tag) {
        html += '<span class="ca-tag-chip" data-tag="' + escapeAttr(item.tag) + '">' + escapeHtml(item.tag) + '</span>';
      }
      html += '</div>';
    });
    return html;
  }

  function escapeHtml(s) {
    if (!s) return '';
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }
  function escapeAttr(s) {
    if (!s) return '';
    return String(s).replace(/"/g, '&quot;');
  }

  function renderDaily() {
    const dateVal = dateSelect.value;
    const tagVal = tagSelect.value;
    const day = DAILY.find(d => d.date === dateVal);
    if (!day) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    let items = day.items || [];
    if (tagVal) items = items.filter(i => (i.tag || '') === tagVal);
    if (items.length === 0) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    let html = '<div class="ca-day-block glass-card">';
    html += '<div class="ca-day-date">Date: ' + formatDate(day.date) + '</div>';
    html += '<div class="ca-day-qa">' + renderQAOnly(items, { showDate: false }) + '</div>';
    html += '</div>';
    listEl.innerHTML = html;
  }

  function renderMonthly() {
    const tagVal = tagSelect.value;
    let days = DAILY.slice();
    let html = '';
    days.forEach(day => {
      let items = day.items || [];
      if (tagVal) items = items.filter(i => (i.tag || '') === tagVal);
      if (items.length === 0) return;
      html += '<div class="ca-day-block glass-card">';
      html += '<div class="ca-day-date">Date: ' + formatDate(day.date) + '</div>';
      html += '<div class="ca-day-qa">' + renderQAOnly(items, { showDate: false }) + '</div>';
      html += '</div>';
    });
    if (!html) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    listEl.innerHTML = html;
  }

  function renderScheme() {
    let html = '';
    SCHEMES.forEach(s => {
      const items = s.items || [];
      if (items.length === 0) return;
      html += '<div class="ca-scheme-block glass-card">';
      html += '<div class="ca-scheme-name">' + escapeHtml(s.schemeName || '') + '</div>';
      html += '<div class="ca-scheme-meta">Ministry/Department: ' + escapeHtml(s.ministry || '') + '</div>';
      html += '<div class="ca-scheme-meta">Objective: ' + escapeHtml(s.objective || '') + '</div>';
      html += '<div class="ca-scheme-meta">Beneficiaries: ' + escapeHtml(s.beneficiaries || '') + '</div>';
      html += '<div class="ca-scheme-meta">Key feature: ' + escapeHtml(s.keyFeature || '') + '</div>';
      html += '<div class="ca-scheme-qa">' + renderQAOnly(items) + '</div>';
      html += '</div>';
    });
    if (!html) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    listEl.innerHTML = html;
  }

  function fillDateOptions() {
    const opts = DAILY.map(d => ({ value: d.date, label: formatDate(d.date) }));
    const cur = dateSelect.value;
    dateSelect.innerHTML = '<option value="">Select date</option>' +
      opts.map(o => '<option value="' + escapeAttr(o.value) + '">' + escapeHtml(o.label) + '</option>').join('');
    if (opts.length && !cur) dateSelect.value = opts[0].value;
    else if (cur) dateSelect.value = cur;
  }

  let practiceIndex = 0;
  let practiceCorrect = 0;
  let practiceTotal = 0;
  let flatQA = [];

  function startPractice() {
    flatQA = getFlatQA();
    if (flatQA.length === 0) {
      practiceQuestionEl.textContent = 'Abhi koi Q&A data nahi hai. Pehle Daily ya Scheme mode me data add karein.';
      practiceCorrectEl.classList.add('hidden');
      btnNext.classList.add('hidden');
      btnShowAnswer.classList.add('hidden');
      practiceAnswerInput.style.display = 'none';
      return;
    }
    practiceIndex = 0;
    practiceCorrect = 0;
    practiceTotal = 0;
    practiceAnswerInput.value = '';
    practiceCorrectEl.classList.remove('show');
    practiceCorrectEl.classList.add('hidden');
    btnNext.classList.add('hidden');
    btnShowAnswer.classList.remove('hidden');
    practiceAnswerInput.style.display = '';
    showPracticeQuestion();
  }

  function showPracticeQuestion() {
    if (practiceIndex >= flatQA.length) {
      practiceQuestionEl.innerHTML = 'Practice khatam. Score: <strong>' + practiceCorrect + '</strong> / ' + practiceTotal;
      practiceCorrectEl.classList.add('hidden');
      btnNext.classList.add('hidden');
      btnShowAnswer.classList.add('hidden');
      practiceAnswerInput.style.display = 'none';
      practiceScoreEl.textContent = 'Final score: ' + practiceCorrect + ' / ' + practiceTotal;
      return;
    }
    const item = flatQA[practiceIndex];
    practiceQuestionEl.innerHTML = 'Q. ' + escapeHtml(item.question) + ' <span class="ca-tag-chip" data-tag="' + escapeAttr(item.tag) + '">' + escapeHtml(item.tag) + '</span>';
    practiceCorrectEl.textContent = '';
    practiceCorrectEl.classList.remove('show');
    practiceCorrectEl.classList.add('hidden');
    btnNext.classList.add('hidden');
    btnShowAnswer.classList.remove('hidden');
    practiceScoreEl.textContent = practiceTotal > 0 ? 'Score: ' + practiceCorrect + ' / ' + practiceTotal : '';
  }

  function showCorrectAnswer() {
    if (practiceIndex >= flatQA.length) return;
    const item = flatQA[practiceIndex];
    practiceCorrectEl.textContent = 'A. ' + item.answer;
    practiceCorrectEl.classList.remove('hidden');
    practiceCorrectEl.classList.add('show');
    btnShowAnswer.classList.add('hidden');
    btnNext.classList.remove('hidden');
    practiceTotal += 1;
    practiceScoreEl.textContent = 'Score: ' + practiceCorrect + ' / ' + practiceTotal;
  }

  function nextPractice() {
    practiceIndex += 1;
    practiceAnswerInput.value = '';
    showPracticeQuestion();
  }

  function setMode(mode) {
    modeBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-mode') === mode);
    });
    contentEl.classList.toggle('hidden', mode === 'revision');
    practiceEl.classList.toggle('hidden', mode !== 'revision');
    filtersEl.classList.toggle('hidden', mode === 'scheme' || mode === 'revision');
    dateSelect.closest('.ca-filters')?.querySelector('label[for="ca-date"]')?.classList.toggle('hidden', mode === 'monthly' && !dateSelect.value);
    if (mode === 'daily') {
      fillDateOptions();
      dateSelect.innerHTML = '<option value="">Select date</option>' +
        (DAILY.map(d => '<option value="' + d.date + '">' + formatDate(d.date) + '</option>').join(''));
      if (DAILY.length) {
        var defaultDate = getDefaultDailyDate();
        dateSelect.value = defaultDate || DAILY[0].date;
      }
      renderDaily();
    } else if (mode === 'monthly') {
      fillDateOptions();
      renderMonthly();
    } else if (mode === 'scheme') {
      renderScheme();
    } else if (mode === 'revision') {
      startPractice();
    }
  }

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.getAttribute('data-mode')));
  });
  dateSelect.addEventListener('change', () => {
    const mode = document.querySelector('.ca-mode-btn.active')?.getAttribute('data-mode');
    if (mode === 'daily') renderDaily();
    else if (mode === 'monthly') renderMonthly();
  });
  tagSelect.addEventListener('change', () => {
    const mode = document.querySelector('.ca-mode-btn.active')?.getAttribute('data-mode');
    if (mode === 'daily') renderDaily();
    else if (mode === 'monthly') renderMonthly();
  });
  btnShowAnswer.addEventListener('click', showCorrectAnswer);
  btnNext.addEventListener('click', nextPractice);

  document.addEventListener('DOMContentLoaded', function () {
    fillDateOptions();
    setMode('daily');
  });
})();
