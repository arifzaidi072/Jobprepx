/* ==========================================================================
   HireReady AI - Aptitude Practice Module
   Purpose: Manage category/difficulty selection, single-question quiz state,
            per-question countdown timer, mark-for-review palette, answer
            checking, score/accuracy calculation, and explanation review.
   ========================================================================== */

(function () {
  'use strict';

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    selectedDifficulty: 'All',
    activeCategory: null,
    questions: [],
    currentIndex: 0,
    answers: [],          // Array of selected option indices (null if unanswered)
    markedForReview: new Set(),
    questionTimerId: null,
    questionTimeLeft: 60,
    quizStartTimestamp: 0
  };

  /**
   * Utility to create DOM elements cleanly.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Formats total seconds into MM:SS.
   */
  function formatSeconds(totalSec) {
    const safeSec = Math.max(0, Math.floor(totalSec));
    const mins = String(Math.floor(safeSec / 60)).padStart(2, '0');
    const secs = String(safeSec % 60).padStart(2, '0');
    return mins + ':' + secs;
  }

  /**
   * Stops the active question countdown interval if running.
   */
  function stopQuestionTimer() {
    if (state.questionTimerId !== null) {
      clearInterval(state.questionTimerId);
      state.questionTimerId = null;
    }
  }

  /**
   * Switches visible view among categoryView, quizView, and resultView.
   */
  function showView(viewId) {
    ['categoryView', 'quizView', 'resultView'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('is-hidden', id !== viewId);
    });
  }

  /**
   * Filters a category's questions based on the selected difficulty level.
   */
  function getQuestionsForCategory(category) {
    if (state.selectedDifficulty === 'All') {
      return category.questions.slice();
    }
    return category.questions.filter(function (q) {
      return q.difficulty === state.selectedDifficulty;
    });
  }

  /**
   * Renders the 4 Aptitude Category Cards on #aptCategoriesGrid.
   */
  function renderCategoryCards() {
    const grid = document.getElementById('aptCategoriesGrid');
    const data = window.HireReady && window.HireReady.aptitudeData;
    if (!grid || !data) return;

    grid.innerHTML = '';

    data.categories.forEach(function (category) {
      const matchingQuestions = getQuestionsForCategory(category);
      const card = createEl('article', 'glass-card apt-cat-card');

      const top = createEl('div', 'apt-cat-top');
      const titleWrap = createEl('div', 'apt-cat-title-wrap');

      const iconBox = createEl('div', 'apt-cat-icon', category.icon);
      iconBox.style.background = category.accent;

      const titleInfo = createEl('div');
      titleInfo.appendChild(createEl('h2', '', category.name));

      titleWrap.appendChild(iconBox);
      titleWrap.appendChild(titleInfo);
      top.appendChild(titleWrap);

      const desc = createEl('p', 'apt-cat-desc', category.description);

      const meta = createEl('div', 'apt-cat-meta');
      meta.appendChild(
        createEl('span', 'meta-badge', matchingQuestions.length + ' Questions')
      );

      const diffText =
        state.selectedDifficulty === 'All'
          ? category.defaultDifficulty
          : state.selectedDifficulty + ' Level';
      const diffClass =
        state.selectedDifficulty !== 'All'
          ? ' diff-' + state.selectedDifficulty.toLowerCase()
          : '';
      meta.appendChild(createEl('span', 'meta-badge' + diffClass, diffText));

      const practiceBtn = createEl('button', 'btn btn-neon btn-practice', 'Practice \u2192');
      practiceBtn.type = 'button';
      practiceBtn.addEventListener('click', function () {
        startQuiz(category);
      });

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(meta);
      card.appendChild(practiceBtn);
      grid.appendChild(card);
    });
  }

  /**
   * Starts a quiz session for the chosen category & active difficulty filter.
   */
  function startQuiz(category) {
    const filteredQuestions = getQuestionsForCategory(category);
    if (!filteredQuestions.length) return;

    state.activeCategory = category;
    state.questions = filteredQuestions;
    state.currentIndex = 0;
    state.answers = new Array(filteredQuestions.length).fill(null);
    state.markedForReview = new Set();
    state.quizStartTimestamp = Date.now();

    const pageTitle = document.getElementById('aptPageTitle');
    const pageSubtitle = document.getElementById('aptPageSubtitle');
    if (pageTitle) {
      pageTitle.innerHTML = category.name + ' <span class="text-gradient">Quiz</span>';
    }
    if (pageSubtitle) {
      pageSubtitle.textContent =
        'Difficulty: ' + state.selectedDifficulty + ' \u2022 ' + category.timePerQuestionSec + 's per question';
    }

    showView('quizView');
    renderCurrentQuestion();
    startQuestionTimer();
  }

  /**
   * Starts/restarts the per-question countdown timer and auto-advances on 0.
   */
  function startQuestionTimer() {
    stopQuestionTimer();

    const timerDisplay = document.getElementById('quizTimerDisplay');
    const timerPill = document.getElementById('quizTimerPill');
    state.questionTimeLeft = state.activeCategory.timePerQuestionSec || 60;

    function updateTimerUI() {
      if (timerDisplay) timerDisplay.textContent = formatSeconds(state.questionTimeLeft);
      if (timerPill) timerPill.classList.toggle('is-warning', state.questionTimeLeft <= 10);
    }

    updateTimerUI();

    state.questionTimerId = setInterval(function () {
      state.questionTimeLeft -= 1;
      updateTimerUI();

      if (state.questionTimeLeft <= 0) {
        stopQuestionTimer();
        if (state.currentIndex < state.questions.length - 1) {
          goToQuestion(state.currentIndex + 1);
        } else {
          submitQuiz();
        }
      }
    }, 1000);
  }

  /**
   * Navigates to a specific question index and refreshes the timer & UI.
   */
  function goToQuestion(nextIndex) {
    if (nextIndex < 0 || nextIndex >= state.questions.length) return;
    state.currentIndex = nextIndex;
    renderCurrentQuestion();
    startQuestionTimer();
  }

  /**
   * Renders the current question, 4 options, progress bar, review button, and palette.
   */
  function renderCurrentQuestion() {
    const question = state.questions[state.currentIndex];
    const total = state.questions.length;
    const number = state.currentIndex + 1;
    const progressPct = Math.round((number / total) * 100);

    // Header progress
    document.getElementById('quizQuestionCounter').textContent =
      'Question ' + number + ' of ' + total;
    document.getElementById('quizProgressPercent').textContent = progressPct + '%';
    document.getElementById('quizProgressFill').style.width = progressPct + '%';

    // Difficulty badge
    const diffBadge = document.getElementById('questionDifficultyBadge');
    diffBadge.textContent = question.difficulty;
    diffBadge.className = 'meta-badge diff-' + question.difficulty.toLowerCase();

    // Prompt
    document.getElementById('questionPrompt').textContent = question.prompt;

    // Mark for review button state
    const isMarked = state.markedForReview.has(state.currentIndex);
    const markBtn = document.getElementById('markReviewBtn');
    const markLabel = document.getElementById('markReviewLabel');
    markBtn.classList.toggle('is-marked', isMarked);
    markLabel.textContent = isMarked ? 'Marked for Review' : 'Mark for Review';

    // Render 4 options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    const selectedOption = state.answers[state.currentIndex];

    question.options.forEach(function (optionText, optionIdx) {
      const isSelected = selectedOption === optionIdx;
      const btn = createEl('button', 'option-btn' + (isSelected ? ' is-selected' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(isSelected));

      btn.appendChild(createEl('span', 'option-letter', OPTION_LETTERS[optionIdx]));
      btn.appendChild(createEl('span', '', optionText));

      btn.addEventListener('click', function () {
        state.answers[state.currentIndex] = optionIdx;
        renderCurrentQuestion();
      });

      optionsContainer.appendChild(btn);
    });

    // Previous / Next disabled states
    const prevBtn = document.getElementById('prevQuestionBtn');
    const nextBtn = document.getElementById('nextQuestionBtn');
    prevBtn.disabled = state.currentIndex === 0;
    nextBtn.disabled = state.currentIndex === total - 1;

    renderPalette();
  }

  /**
   * Renders the Question Palette grid showing current, answered, and review states.
   */
  function renderPalette() {
    const paletteGrid = document.getElementById('paletteGrid');
    if (!paletteGrid) return;

    paletteGrid.innerHTML = '';

    state.questions.forEach(function (_, idx) {
      const btn = createEl('button', 'palette-btn', String(idx + 1));
      btn.type = 'button';

      if (idx === state.currentIndex) btn.classList.add('is-current');
      if (state.answers[idx] !== null) btn.classList.add('is-answered');
      if (state.markedForReview.has(idx)) btn.classList.add('is-marked');

      btn.addEventListener('click', function () {
        goToQuestion(idx);
      });

      paletteGrid.appendChild(btn);
    });
  }

  /**
   * Evaluates all answers, calculates metrics, and renders the Result View.
   */
  function submitQuiz() {
    stopQuestionTimer();

    const total = state.questions.length;
    const elapsedSeconds = Math.max(
      1,
      Math.round((Date.now() - state.quizStartTimestamp) / 1000)
    );

    let attempted = 0;
    let correct = 0;

    state.questions.forEach(function (q, idx) {
      const chosen = state.answers[idx];
      if (chosen !== null) {
        attempted += 1;
        if (chosen === q.correctIndex) {
          correct += 1;
        }
      }
    });

    const incorrect = total - correct;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;

    document.getElementById('resultCategoryHeading').textContent =
      state.activeCategory.name + ' Results';
    document.getElementById('resAttempted').textContent = attempted + ' / ' + total;
    document.getElementById('resCorrect').textContent = String(correct);
    document.getElementById('resIncorrect').textContent = String(incorrect);
    document.getElementById('resAccuracy').textContent = accuracy + '%';
    document.getElementById('resTimeTaken').textContent = formatSeconds(elapsedSeconds);

    renderExplanations();
    showView('resultView');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Renders question-by-question answer comparison and explanations.
   */
  function renderExplanations() {
    const list = document.getElementById('explanationsList');
    if (!list) return;

    list.innerHTML = '';

    state.questions.forEach(function (q, idx) {
      const chosenIdx = state.answers[idx];
      const isCorrect = chosenIdx === q.correctIndex;

      const card = createEl(
        'article',
        'glass-card explanation-card ' + (isCorrect ? 'is-correct' : 'is-wrong')
      );

      const top = createEl('div', 'explanation-top');
      top.appendChild(
        createEl('span', 'meta-badge diff-' + q.difficulty.toLowerCase(), 'Q' + (idx + 1) + ' \u2022 ' + q.difficulty)
      );

      const statusText = isCorrect
        ? 'Correct'
        : chosenIdx === null
        ? 'Unanswered'
        : 'Incorrect';
      const statusBadge = createEl('span', 'meta-badge', statusText);
      statusBadge.style.color = isCorrect ? '#34d399' : '#fb7185';
      top.appendChild(statusBadge);

      const prompt = createEl('p', 'question-prompt', q.prompt);

      const compare = createEl('div', 'answer-comparison');
      const yourAnsText =
        chosenIdx !== null
          ? OPTION_LETTERS[chosenIdx] + '. ' + q.options[chosenIdx]
          : 'Not answered';
      const correctAnsText = OPTION_LETTERS[q.correctIndex] + '. ' + q.options[q.correctIndex];

      const yourSpan = createEl('span', '', 'Your Answer: ' + yourAnsText);
      yourSpan.style.color = isCorrect ? '#6ee7b7' : '#fda4af';

      const rightSpan = createEl('span', '', 'Correct Answer: ' + correctAnsText);
      rightSpan.style.color = '#38bdf8';

      compare.appendChild(yourSpan);
      compare.appendChild(rightSpan);

      const expBox = createEl('div', 'explanation-box', 'Explanation: ' + q.explanation);

      card.appendChild(top);
      card.appendChild(prompt);
      card.appendChild(compare);
      card.appendChild(expBox);
      list.appendChild(card);
    });
  }

  /**
   * Returns from Quiz or Result view back to the 4 Aptitude Categories.
   */
  function returnToCategories() {
    stopQuestionTimer();
    document.getElementById('aptPageTitle').innerHTML =
      'Aptitude <span class="text-gradient">Practice</span>';
    document.getElementById('aptPageSubtitle').textContent =
      'Select a category and difficulty level to start a timed placement quiz.';
    showView('categoryView');
  }

  /**
   * Wires up Difficulty pills, Quiz navigation buttons, Review flag, and Result buttons.
   */
  function initEventListeners() {
    const diffPills = document.querySelectorAll('.diff-pill[data-difficulty]');
    diffPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        diffPills.forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');
        state.selectedDifficulty = pill.getAttribute('data-difficulty') || 'All';
        renderCategoryCards();
      });
    });

    document.getElementById('prevQuestionBtn').addEventListener('click', function () {
      goToQuestion(state.currentIndex - 1);
    });

    document.getElementById('nextQuestionBtn').addEventListener('click', function () {
      goToQuestion(state.currentIndex + 1);
    });

    document.getElementById('markReviewBtn').addEventListener('click', function () {
      if (state.markedForReview.has(state.currentIndex)) {
        state.markedForReview.delete(state.currentIndex);
      } else {
        state.markedForReview.add(state.currentIndex);
      }
      renderCurrentQuestion();
    });

    document.getElementById('submitQuizBtn').addEventListener('click', submitQuiz);
    document.getElementById('exitQuizBtn').addEventListener('click', returnToCategories);
    document.getElementById('backToCategoriesBtn').addEventListener('click', returnToCategories);
    document.getElementById('retryQuizBtn').addEventListener('click', function () {
      if (state.activeCategory) {
        startQuiz(state.activeCategory);
      }
    });
  }

  /**
   * Shared mobile sidebar & placeholder module toast handling.
   */
  function initSidebar() {
    const sidebar = document.getElementById('dashboardSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const moduleButtons = document.querySelectorAll('.sidebar-link[data-module]');
    const logoutBtn = document.getElementById('logoutBtn');
    const showToast = window.HireReady.utils.showToast;

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    function openSidebar() {
      if (sidebar) sidebar.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    if (backdrop) backdrop.addEventListener('click', closeSidebar);

    moduleButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast(btn.getAttribute('data-module') + ' module will be built next!');
        closeSidebar();
      });
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        showToast('Logging out...');
        setTimeout(function () {
          window.location.href = 'login.html';
        }, 700);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initEventListeners();
    renderCategoryCards();
    window.HireReady.modules.aptitude = true;
  });
})();
