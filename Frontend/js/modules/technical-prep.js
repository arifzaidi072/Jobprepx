/* ==========================================================================
   HireReady AI - Technical Preparation Module
   Purpose: Manage subject/topic search, difficulty filtering (Beginner,
            Intermediate, Advanced), topic progress tracking via localStorage,
            expandable interview Q&A, code examples, and MCQ quiz scoring.
   ========================================================================== */

(function () {
  'use strict';

  const TECH_PROGRESS_KEY = 'hireready_technical_progress';
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    searchQuery: '',
    difficulty: 'All',
    activeSubjectId: null,
    completedTopics: loadCompletedTopics(),
    mcqSelections: {},     // { mcqId: selectedOptionIndex }
    mcqChecked: false
  };

  /**
   * Loads completed topic IDs from localStorage safely.
   * @returns {Object}
   */
  function loadCompletedTopics() {
    try {
      const raw = localStorage.getItem(TECH_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Persists completed topic IDs to localStorage.
   */
  function saveCompletedTopics() {
    try {
      localStorage.setItem(TECH_PROGRESS_KEY, JSON.stringify(state.completedTopics));
    } catch (error) {
      // Ignore storage failures
    }
  }

  /**
   * Utility helper for creating DOM elements safely.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Computes completed topic counts and percentages for one subject.
   */
  function getSubjectProgress(subject) {
    const total = subject.topics.length;
    const completed = subject.topics.filter(function (topic) {
      return Boolean(state.completedTopics[topic.id]);
    }).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { completed: completed, total: total, pct: pct };
  }

  /**
   * Counts total interview + MCQ questions available in a subject.
   */
  function getSubjectQuestionCount(subject) {
    const interviewCount = subject.topics.reduce(function (sum, topic) {
      return sum + (topic.interviewQuestions ? topic.interviewQuestions.length : 0);
    }, 0);
    return interviewCount + (subject.mcqs ? subject.mcqs.length : 0);
  }

  /**
   * Updates the overall progress tracker banner at the top of the directory.
   */
  function updateOverallProgressBanner() {
    const subjects = (window.HireReady.technicalData && window.HireReady.technicalData.subjects) || [];
    let totalTopics = 0;
    let totalCompleted = 0;

    subjects.forEach(function (sub) {
      const prog = getSubjectProgress(sub);
      totalTopics += prog.total;
      totalCompleted += prog.completed;
    });

    const pct = totalTopics ? Math.round((totalCompleted / totalTopics) * 100) : 0;

    const caption = document.getElementById('overallTopicsCaption');
    const percentEl = document.getElementById('overallTechPercent');
    const barEl = document.getElementById('overallTechBar');

    if (caption) {
      caption.textContent =
        totalCompleted + ' of ' + totalTopics + ' topics completed across ' + subjects.length + ' subjects';
    }
    if (percentEl) percentEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
  }

  /**
   * Checks whether a subject matches the active search query (by name,
   * category, or any nested topic title/definition) and difficulty filter.
   */
  function subjectMatchesFilters(subject) {
    const query = state.searchQuery.trim().toLowerCase();

    const matchingTopicsByDiff =
      state.difficulty === 'All'
        ? subject.topics
        : subject.topics.filter(function (t) {
            return t.difficulty === state.difficulty;
          });

    if (!matchingTopicsByDiff.length) return false;
    if (!query) return true;

    const subjectTextMatch =
      subject.name.toLowerCase().includes(query) ||
      subject.category.toLowerCase().includes(query) ||
      subject.summary.toLowerCase().includes(query);

    const topicTextMatch = matchingTopicsByDiff.some(function (t) {
      return (
        t.title.toLowerCase().includes(query) ||
        t.definition.toLowerCase().includes(query)
      );
    });

    return subjectTextMatch || topicTextMatch;
  }

  /**
   * Renders all 3 category sections and matching subject cards.
   */
  function renderSubjectDirectory() {
    const container = document.getElementById('categoryGroupsContainer');
    const data = window.HireReady && window.HireReady.technicalData;
    if (!container || !data) return;

    updateOverallProgressBanner();
    container.innerHTML = '';

    let totalRenderedSubjects = 0;

    data.categories.forEach(function (categoryName) {
      const categorySubjects = data.subjects.filter(function (sub) {
        return sub.category === categoryName && subjectMatchesFilters(sub);
      });

      if (!categorySubjects.length) return;
      totalRenderedSubjects += categorySubjects.length;

      const section = createEl('section', 'category-group');
      const header = createEl('div', 'category-group-header');
      header.appendChild(createEl('h2', 'category-group-title', categoryName));
      header.appendChild(
        createEl(
          'span',
          'meta-chip',
          categorySubjects.length + (categorySubjects.length === 1 ? ' Subject' : ' Subjects')
        )
      );

      const grid = createEl('div', 'subjects-grid');

      categorySubjects.forEach(function (subject) {
        const prog = getSubjectProgress(subject);
        const visibleTopicsCount =
          state.difficulty === 'All'
            ? subject.topics.length
            : subject.topics.filter(function (t) {
                return t.difficulty === state.difficulty;
              }).length;

        const card = createEl('article', 'glass-card subject-card');

        const top = createEl('div', 'subject-card-top');
        const badge = createEl('div', 'subject-badge', subject.shortCode);
        badge.style.background = subject.accent;

        const titleWrap = createEl('div');
        titleWrap.appendChild(createEl('h3', 'subject-name', subject.name));

        top.appendChild(badge);
        top.appendChild(titleWrap);

        const summary = createEl('p', 'subject-summary', subject.summary);

        const statsRow = createEl('div', 'subject-stats-row');
        statsRow.appendChild(createEl('span', 'meta-chip', visibleTopicsCount + ' Topics'));
        statsRow.appendChild(
          createEl('span', 'meta-chip', getSubjectQuestionCount(subject) + ' Questions')
        );

        const progWrap = createEl('div', 'subject-progress-wrap');
        const progRow = createEl('div', 'subject-progress-row');
        progRow.appendChild(createEl('span', '', 'Progress'));
        progRow.appendChild(createEl('span', '', prog.pct + '%'));

        const progTrack = createEl('div', 'mini-progress-track');
        const progFill = createEl('div', 'mini-progress-fill');
        progFill.style.width = prog.pct + '%';
        progTrack.appendChild(progFill);

        progWrap.appendChild(progRow);
        progWrap.appendChild(progTrack);

        const startBtn = createEl('button', 'btn btn-neon btn-start-learn', 'Start Learning \u2192');
        startBtn.type = 'button';
        startBtn.addEventListener('click', function () {
          openSubject(subject.id);
        });

        card.appendChild(top);
        card.appendChild(summary);
        card.appendChild(statsRow);
        card.appendChild(progWrap);
        card.appendChild(startBtn);
        grid.appendChild(card);
      });

      section.appendChild(header);
      section.appendChild(grid);
      container.appendChild(section);
    });

    if (totalRenderedSubjects === 0) {
      const empty = createEl('div', 'glass-card empty-state');
      empty.appendChild(createEl('h3', '', 'No matching subjects or topics found'));
      empty.appendChild(
        createEl('p', 'text-muted', 'Try another keyword or switch back to All Levels.')
      );
      container.appendChild(empty);
    }
  }

  /**
   * Syncs both directory and detail difficulty pill highlights.
   */
  function syncDifficultyPills() {
    document.querySelectorAll('.diff-pill').forEach(function (pill) {
      const pillDiff =
        pill.getAttribute('data-difficulty') || pill.getAttribute('data-detail-difficulty');
      pill.classList.toggle('active', pillDiff === state.difficulty);
    });
  }

  /**
   * Updates the progress bar inside the Subject Detail View.
   */
  function updateDetailProgress(subject) {
    const prog = getSubjectProgress(subject);
    document.getElementById('detailProgressCount').textContent =
      prog.completed + ' / ' + prog.total + ' topics completed';
    document.getElementById('detailProgressPct').textContent = prog.pct + '%';
    document.getElementById('detailProgressBar').style.width = prog.pct + '%';
  }

  /**
   * Renders topic-wise learning cards (definition, code example, interview Q&A, completion toggle).
   */
  function renderSubjectTopics(subject) {
    const list = document.getElementById('topicsList');
    if (!list) return;

    const query = state.searchQuery.trim().toLowerCase();
    const filteredTopics = subject.topics.filter(function (topic) {
      const diffOk = state.difficulty === 'All' || topic.difficulty === state.difficulty;
      const searchOk =
        !query ||
        subject.name.toLowerCase().includes(query) ||
        topic.title.toLowerCase().includes(query) ||
        topic.definition.toLowerCase().includes(query);
      return diffOk && searchOk;
    });

    list.innerHTML = '';

    if (!filteredTopics.length) {
      const empty = createEl('div', 'glass-card empty-state');
      empty.appendChild(createEl('p', 'text-muted', 'No topics match the selected difficulty filter.'));
      list.appendChild(empty);
      return;
    }

    filteredTopics.forEach(function (topic) {
      const isDone = Boolean(state.completedTopics[topic.id]);
      const card = createEl('article', 'glass-card topic-card' + (isDone ? ' is-completed' : ''));

      // Header: Title + Difficulty badge + Mark Completed button
      const header = createEl('div', 'topic-header');
      const titleGroup = createEl('div', 'topic-title-group');
      titleGroup.appendChild(createEl('h3', '', topic.title));
      titleGroup.appendChild(
        createEl('span', 'meta-chip diff-' + topic.difficulty.toLowerCase(), topic.difficulty)
      );

      const completeBtn = createEl(
        'button',
        'complete-topic-btn' + (isDone ? ' is-done' : ''),
        isDone ? '\u2713 Completed' : 'Mark Completed'
      );
      completeBtn.type = 'button';
      completeBtn.addEventListener('click', function () {
        const nextDone = !state.completedTopics[topic.id];
        if (nextDone) {
          state.completedTopics[topic.id] = true;
        } else {
          delete state.completedTopics[topic.id];
        }
        saveCompletedTopics();

        card.classList.toggle('is-completed', nextDone);
        completeBtn.classList.toggle('is-done', nextDone);
        completeBtn.textContent = nextDone ? '\u2713 Completed' : 'Mark Completed';
        updateDetailProgress(subject);
      });

      header.appendChild(titleGroup);
      header.appendChild(completeBtn);

      // Easy Definition
      const defBox = createEl('div', 'definition-box', topic.definition);

      card.appendChild(header);
      card.appendChild(defBox);

      // Coding Example (when provided)
      if (topic.codeExample) {
        const codeEl = createEl('pre', 'code-block');
        const innerCode = createEl('code', '', topic.codeExample);
        codeEl.appendChild(innerCode);
        card.appendChild(codeEl);
      }

      // Important Interview Questions
      if (topic.interviewQuestions && topic.interviewQuestions.length) {
        const qaWrap = createEl('div', 'interview-qa-box');

        topic.interviewQuestions.forEach(function (qa) {
          const qaItem = createEl('div', 'qa-item');
          const qaHeader = createEl('div', 'qa-question');
          qaHeader.appendChild(createEl('span', '', 'Interview Q: ' + qa.q));

          const toggleBtn = createEl('button', 'btn-xs', 'Show Answer');
          toggleBtn.type = 'button';
          toggleBtn.style.padding = '0.3rem 0.7rem';
          toggleBtn.style.borderRadius = '8px';
          toggleBtn.style.border = '1px solid var(--border-glass)';
          toggleBtn.style.fontSize = '0.76rem';
          toggleBtn.style.color = 'var(--neon-cyan)';

          const ansEl = createEl('div', 'qa-answer', 'Answer: ' + qa.a);

          toggleBtn.addEventListener('click', function () {
            const open = ansEl.classList.toggle('is-open');
            toggleBtn.textContent = open ? 'Hide Answer' : 'Show Answer';
          });

          qaHeader.appendChild(toggleBtn);
          qaItem.appendChild(qaHeader);
          qaItem.appendChild(ansEl);
          qaWrap.appendChild(qaItem);
        });

        card.appendChild(qaWrap);
      }

      list.appendChild(card);
    });
  }

  /**
   * Returns MCQs for the active subject filtered by the selected difficulty.
   */
  function getVisibleMcqs(subject) {
    if (state.difficulty === 'All') {
      return subject.mcqs || [];
    }
    return (subject.mcqs || []).filter(function (q) {
      return q.difficulty === state.difficulty;
    });
  }

  /**
   * Renders the subject's MCQ quiz section with 4 options and score feedback.
   */
  function renderSubjectMcqs(subject) {
    const list = document.getElementById('subjectMcqList');
    const scoreBadge = document.getElementById('quizScoreBadge');
    const statusText = document.getElementById('quizAnsweredStatus');
    if (!list) return;

    const mcqs = getVisibleMcqs(subject);
    list.innerHTML = '';

    if (!mcqs.length) {
      list.appendChild(createEl('p', 'text-muted', 'No MCQs available for this difficulty filter.'));
      return;
    }

    let correctCount = 0;
    let answeredCount = 0;

    mcqs.forEach(function (mcq, idx) {
      const selectedIdx = state.mcqSelections[mcq.id];
      if (typeof selectedIdx === 'number') {
        answeredCount += 1;
        if (selectedIdx === mcq.correctIndex) correctCount += 1;
      }

      const card = createEl('div', 'mcq-card');
      const top = createEl('div', 'topic-title-group');
      top.appendChild(
        createEl('span', 'meta-chip diff-' + mcq.difficulty.toLowerCase(), 'Q' + (idx + 1) + ' \u2022 ' + mcq.difficulty)
      );

      const prompt = createEl('p', '', mcq.prompt);
      prompt.style.fontWeight = '600';

      const optionsGrid = createEl('div', 'mcq-options');

      mcq.options.forEach(function (optText, optIdx) {
        let optClass = 'mcq-opt-btn';
        if (state.mcqChecked) {
          if (optIdx === mcq.correctIndex) {
            optClass += ' is-correct';
          } else if (selectedIdx === optIdx) {
            optClass += ' is-wrong';
          }
        } else if (selectedIdx === optIdx) {
          optClass += ' is-selected';
        }

        const optBtn = createEl('button', optClass);
        optBtn.type = 'button';
        optBtn.disabled = state.mcqChecked;
        optBtn.appendChild(createEl('strong', '', OPTION_LETTERS[optIdx] + '.'));
        optBtn.appendChild(createEl('span', '', optText));

        optBtn.addEventListener('click', function () {
          if (state.mcqChecked) return;
          state.mcqSelections[mcq.id] = optIdx;
          renderSubjectMcqs(subject);
        });

        optionsGrid.appendChild(optBtn);
      });

      const explanation = createEl(
        'div',
        'mcq-explanation' + (state.mcqChecked ? ' is-visible' : ''),
        'Explanation: ' + mcq.explanation
      );

      card.appendChild(top);
      card.appendChild(prompt);
      card.appendChild(optionsGrid);
      card.appendChild(explanation);
      list.appendChild(card);
    });

    if (state.mcqChecked) {
      const pct = Math.round((correctCount / mcqs.length) * 100);
      scoreBadge.textContent = 'Score: ' + correctCount + ' / ' + mcqs.length + ' (' + pct + '%)';
      scoreBadge.classList.remove('is-hidden');
      statusText.textContent = 'Review the explanations above or click Reset Quiz to try again.';
    } else {
      scoreBadge.classList.add('is-hidden');
      statusText.textContent = answeredCount + ' of ' + mcqs.length + ' questions answered';
    }
  }

  /**
   * Opens a selected subject's learning & quiz view.
   */
  function openSubject(subjectId) {
    const subjects = (window.HireReady.technicalData && window.HireReady.technicalData.subjects) || [];
    const subject = subjects.find(function (s) {
      return s.id === subjectId;
    });
    if (!subject) return;

    state.activeSubjectId = subject.id;
    state.mcqSelections = {};
    state.mcqChecked = false;

    document.getElementById('subjectDirectoryView').classList.add('is-hidden');
    document.getElementById('subjectDetailView').classList.remove('is-hidden');

    document.getElementById('techPageTitle').innerHTML =
      subject.name + ' <span class="text-gradient">Preparation</span>';
    document.getElementById('techPageSubtitle').textContent = subject.summary;

    const badge = document.getElementById('detailSubjectBadge');
    badge.textContent = subject.shortCode;
    badge.style.background = subject.accent;

    document.getElementById('detailSubjectCategory').textContent = subject.category;
    document.getElementById('detailSubjectName').textContent = subject.name;
    document.getElementById('detailSubjectSummary').textContent = subject.summary;

    updateDetailProgress(subject);
    renderSubjectTopics(subject);
    renderSubjectMcqs(subject);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Returns from Subject Detail View back to the Subject Directory.
   */
  function showSubjectDirectory() {
    state.activeSubjectId = null;
    document.getElementById('subjectDetailView').classList.add('is-hidden');
    document.getElementById('subjectDirectoryView').classList.remove('is-hidden');

    document.getElementById('techPageTitle').innerHTML =
      'Technical <span class="text-gradient">Preparation</span>';
    document.getElementById('techPageSubtitle').textContent =
      'Master Programming Languages, Core CS & AI/ML with structured topics and MCQs.';

    renderSubjectDirectory();
  }

  /**
   * Returns the currently opened subject object, if any.
   */
  function getActiveSubject() {
    const subjects = (window.HireReady.technicalData && window.HireReady.technicalData.subjects) || [];
    return subjects.find(function (s) {
      return s.id === state.activeSubjectId;
    });
  }

  /**
   * Initializes search, difficulty filters, quiz buttons, and navigation.
   */
  function initControls() {
    const searchInput = document.getElementById('techSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = searchInput.value;
        renderSubjectDirectory();
      });
    }

    document.querySelectorAll('.diff-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.difficulty =
          pill.getAttribute('data-difficulty') ||
          pill.getAttribute('data-detail-difficulty') ||
          'All';
        syncDifficultyPills();

        if (state.activeSubjectId) {
          const subject = getActiveSubject();
          if (subject) {
            state.mcqSelections = {};
            state.mcqChecked = false;
            renderSubjectTopics(subject);
            renderSubjectMcqs(subject);
          }
        } else {
          renderSubjectDirectory();
        }
      });
    });

    document.getElementById('backToSubjectsBtn').addEventListener('click', showSubjectDirectory);

    document.getElementById('checkMcqBtn').addEventListener('click', function () {
      const subject = getActiveSubject();
      if (!subject) return;
      state.mcqChecked = true;
      renderSubjectMcqs(subject);
    });

    document.getElementById('resetMcqBtn').addEventListener('click', function () {
      const subject = getActiveSubject();
      if (!subject) return;
      state.mcqSelections = {};
      state.mcqChecked = false;
      renderSubjectMcqs(subject);
    });
  }

  /**
   * Wires up shared mobile sidebar drawer & logout redirect.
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
    initControls();
    renderSubjectDirectory();
    window.HireReady.modules.technicalPrep = true;
  });
})();
