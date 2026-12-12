/* ==========================================================================
   HireReady AI - DSA & Coding Practice Module
   Purpose: Manage Monaco Editor integration (with offline textarea fallback),
            multi-criteria filtering (Topic, Difficulty, Language), problem
            navigation, per-problem code drafts, demo Run/Submit output, and
            localStorage progress tracking (solved counts & success rate).
   ========================================================================== */

(function () {
  'use strict';

  const DSA_STORAGE_KEY = 'hireready_dsa_progress';

  const state = {
    topicFilter: 'all',
    difficultyFilter: 'all',
    language: 'java',
    activeProblemId: null,
    activeTestCaseIndex: 0,
    hintsVisible: false,
    codeDrafts: {},           // { "<problemId>:<lang>": "source code" }
    monacoEditor: null,
    fallbackTextarea: null,
    progress: loadProgress()  // { solvedIds: [], totalSubmissions: 0, acceptedDemoSubmissions: 0 }
  };

  /**
   * Loads DSA progress metrics from localStorage safely.
   */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(DSA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
          totalSubmissions: Number(parsed.totalSubmissions) || 0,
          acceptedDemoSubmissions: Number(parsed.acceptedDemoSubmissions) || 0
        };
      }
    } catch (error) {
      // Ignore invalid JSON
    }
    return { solvedIds: [], totalSubmissions: 0, acceptedDemoSubmissions: 0 };
  }

  /**
   * Saves DSA progress metrics to localStorage.
   */
  function saveProgress() {
    try {
      localStorage.setItem(DSA_STORAGE_KEY, JSON.stringify(state.progress));
    } catch (error) {
      // Ignore storage quota errors
    }
  }

  /**
   * Helper to create DOM elements cleanly.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Returns all problems matching the active Topic and Difficulty filters.
   */
  function getFilteredProblems() {
    const problems = (window.HireReady.dsaData && window.HireReady.dsaData.problems) || [];
    return problems.filter(function (problem) {
      const topicMatch = state.topicFilter === 'all' || problem.topic === state.topicFilter;
      const diffMatch =
        state.difficultyFilter === 'all' || problem.difficulty === state.difficultyFilter;
      return topicMatch && diffMatch;
    });
  }

  /**
   * Gets the currently selected problem object.
   */
  function getActiveProblem() {
    const problems = (window.HireReady.dsaData && window.HireReady.dsaData.problems) || [];
    return problems.find(function (p) {
      return p.id === state.activeProblemId;
    });
  }

  /**
   * Returns current editor text (from Monaco or fallback textarea).
   */
  function getEditorCode() {
    if (state.monacoEditor) {
      return state.monacoEditor.getValue();
    }
    if (state.fallbackTextarea) {
      return state.fallbackTextarea.value;
    }
    return '';
  }

  /**
   * Updates editor content and syntax language mode.
   */
  function setEditorContent(code, languageId) {
    if (state.monacoEditor && window.monaco) {
      const model = state.monacoEditor.getModel();
      if (model) {
        window.monaco.editor.setModelLanguage(model, languageId);
      }
      state.monacoEditor.setValue(code);
    } else if (state.fallbackTextarea) {
      state.fallbackTextarea.value = code;
    }
  }

  /**
   * Saves the current problem's draft before switching problems or languages.
   */
  function saveCurrentDraft() {
    if (!state.activeProblemId) return;
    const key = state.activeProblemId + ':' + state.language;
    state.codeDrafts[key] = getEditorCode();
  }

  /**
   * Initializes Monaco Editor via CDN loader, or falls back to a dark textarea if offline.
   */
  function initCodeEditor(initialCode, initialLang) {
    const host = document.getElementById('monacoEditorHost');
    if (!host) return;

    function mountFallbackTextarea() {
      if (state.fallbackTextarea) return;
      host.innerHTML = '';
      const textarea = document.createElement('textarea');
      textarea.className = 'fallback-textarea';
      textarea.spellcheck = false;
      textarea.value = initialCode;
      textarea.setAttribute('aria-label', 'Code Editor Fallback');
      host.appendChild(textarea);
      state.fallbackTextarea = textarea;
    }

    if (typeof window.require === 'undefined') {
      mountFallbackTextarea();
      return;
    }

    try {
      // Blob worker proxy prevents cross-origin worker restrictions on file:// or strict hosts
      window.MonacoEnvironment = {
        getWorkerUrl: function () {
          const proxyCode =
            'self.MonacoEnvironment={baseUrl:"https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/"};importScripts("https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/base/worker/workerMain.js");';
          return 'data:text/javascript;charset=utf-8,' + encodeURIComponent(proxyCode);
        }
      };

      window.require.config({
        paths: {
          vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs'
        }
      });

      window.require(
        ['vs/editor/editor.main'],
        function () {
          host.innerHTML = '';

          // Define custom dark navy IDE theme matching HireReady AI
          window.monaco.editor.defineTheme('hireready-dark', {
            base: 'vs-dark',
            inherit: true,
            rules: [],
            colors: {
              'editor.background': '#020617',
              'editor.lineHighlightBackground': '#0f172a',
              'editorLineNumber.foreground': '#475569',
              'editorCursor.foreground': '#22d3ee'
            }
          });

          const activeProblem = getActiveProblem();
          const draftKey = (activeProblem ? activeProblem.id : '') + ':' + state.language;
          const codeToLoad =
            state.codeDrafts[draftKey] ||
            (activeProblem ? activeProblem.starterCode[state.language] : initialCode);

          state.monacoEditor = window.monaco.editor.create(host, {
            value: codeToLoad,
            language: state.language,
            theme: 'hireready-dark',
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 12 }
          });
        },
        function () {
          mountFallbackTextarea();
        }
      );
    } catch (error) {
      mountFallbackTextarea();
    }
  }

  /**
   * Updates all progress tracking cards and the 13 topic-wise progress chips.
   */
  function renderProgressStats() {
    const data = window.HireReady.dsaData;
    const problems = data.problems || [];
    const solvedSet = new Set(state.progress.solvedIds);

    let easySolved = 0;
    let mediumSolved = 0;
    let hardSolved = 0;
    const practicedTopics = new Set();

    problems.forEach(function (p) {
      if (solvedSet.has(p.id)) {
        practicedTopics.add(p.topic);
        if (p.difficulty === 'Easy') easySolved += 1;
        if (p.difficulty === 'Medium') mediumSolved += 1;
        if (p.difficulty === 'Hard') hardSolved += 1;
      }
    });

    const totalSolved = solvedSet.size;
    const totalPct = problems.length ? Math.round((totalSolved / problems.length) * 100) : 0;
    const successRate = state.progress.totalSubmissions
      ? Math.round(
          (state.progress.acceptedDemoSubmissions / state.progress.totalSubmissions) * 100
        )
      : 0;

    document.getElementById('statSolvedTotal').textContent = totalSolved + ' / ' + problems.length;
    document.getElementById('statSolvedBar').style.width = totalPct + '%';
    document.getElementById('statEasySolved').textContent = 'Easy: ' + easySolved;
    document.getElementById('statMediumSolved').textContent = 'Medium: ' + mediumSolved;
    document.getElementById('statHardSolved').textContent = 'Hard: ' + hardSolved;
    document.getElementById('statSuccessRate').textContent = successRate + '%';
    document.getElementById('statSubmissionsMeta').textContent =
      state.progress.totalSubmissions + ' demo submissions';
    document.getElementById('statTopicsPracticed').textContent =
      practicedTopics.size + ' / ' + data.topics.length;

    // Render topic-wise progress chips
    const chipsWrap = document.getElementById('topicProgressChips');
    chipsWrap.innerHTML = '';

    data.topics.forEach(function (topicName) {
      const topicProblems = problems.filter(function (p) {
        return p.topic === topicName;
      });
      const topicSolved = topicProblems.filter(function (p) {
        return solvedSet.has(p.id);
      }).length;

      const isComplete = topicProblems.length > 0 && topicSolved === topicProblems.length;
      const chip = createEl(
        'button',
        'topic-progress-chip' +
          (state.topicFilter === topicName ? ' active' : '') +
          (isComplete ? ' is-complete' : ''),
        topicName + ' (' + topicSolved + '/' + topicProblems.length + ')'
      );
      chip.type = 'button';

      chip.addEventListener('click', function () {
        state.topicFilter = state.topicFilter === topicName ? 'all' : topicName;
        document.getElementById('topicFilter').value = state.topicFilter;
        applyFiltersAndRender();
      });

      chipsWrap.appendChild(chip);
    });
  }

  /**
   * Renders the filtered problem list in the left panel.
   */
  function renderProblemsList(filtered) {
    const listEl = document.getElementById('problemsList');
    const countEl = document.getElementById('filteredProblemCount');
    const solvedSet = new Set(state.progress.solvedIds);

    listEl.innerHTML = '';
    countEl.textContent = filtered.length + (filtered.length === 1 ? ' problem' : ' problems');

    if (!filtered.length) {
      listEl.appendChild(
        createEl('p', 'text-muted', 'No problems match your Topic and Difficulty filters.')
      );
      return;
    }

    filtered.forEach(function (problem) {
      const isSolved = solvedSet.has(problem.id);
      const isActive = problem.id === state.activeProblemId;

      const btn = createEl('button', 'problem-list-item' + (isActive ? ' active' : ''));
      btn.type = 'button';

      const top = createEl('div', 'problem-item-top');
      top.appendChild(createEl('span', 'problem-item-title', problem.title));
      if (isSolved) {
        top.appendChild(createEl('span', 'solved-check', '\u2713'));
      }

      const meta = createEl('div', 'problem-item-meta');
      meta.appendChild(createEl('span', '', problem.topic));
      meta.appendChild(
        createEl('span', 'diff-pill-tag diff-' + problem.difficulty.toLowerCase(), problem.difficulty)
      );

      btn.appendChild(top);
      btn.appendChild(meta);

      btn.addEventListener('click', function () {
        selectProblem(problem.id);
      });

      listEl.appendChild(btn);
    });
  }

  /**
   * Renders the selected problem's details, examples, constraints, hints, test cases, and starter code.
   */
  function renderActiveProblemDetails(filtered) {
    const problem = getActiveProblem();
    if (!problem) return;

    const currentIdx = filtered.findIndex(function (p) {
      return p.id === problem.id;
    });

    document.getElementById('problemIndexLabel').textContent =
      currentIdx >= 0
        ? 'Problem ' + (currentIdx + 1) + ' of ' + filtered.length
        : problem.topic;

    document.getElementById('prevProblemBtn').disabled = currentIdx <= 0;
    document.getElementById('nextProblemBtn').disabled =
      currentIdx < 0 || currentIdx >= filtered.length - 1;

    document.getElementById('problemTitle').textContent = problem.title;
    const diffBadge = document.getElementById('problemDifficultyBadge');
    diffBadge.textContent = problem.difficulty;
    diffBadge.className = 'diff-pill-tag diff-' + problem.difficulty.toLowerCase();

    document.getElementById('problemTopicBadge').textContent = problem.topic;
    document.getElementById('problemDescription').textContent = problem.description;

    // Examples
    const examplesWrap = document.getElementById('problemExamples');
    examplesWrap.innerHTML = '';
    problem.examples.forEach(function (ex, idx) {
      const box = createEl('div', 'example-box');
      let text =
        'Example ' + (idx + 1) + ':\nInput:  ' + ex.input + '\nOutput: ' + ex.output;
      if (ex.note) text += '\nNote:   ' + ex.note;
      box.textContent = text;
      examplesWrap.appendChild(box);
    });

    // Constraints
    const constraintsList = document.getElementById('problemConstraints');
    constraintsList.innerHTML = '';
    problem.constraints.forEach(function (c) {
      constraintsList.appendChild(createEl('li', '', c));
    });

    // Complexities
    document.getElementById('problemTimeComplexity').textContent = problem.complexity.time;
    document.getElementById('problemSpaceComplexity').textContent = problem.complexity.space;

    // Hints (collapsed by default on new problem)
    state.hintsVisible = false;
    const hintBtn = document.getElementById('toggleHintBtn');
    const hintsBox = document.getElementById('problemHintsBox');
    hintBtn.textContent = 'Show Hints';
    hintsBox.classList.remove('is-open');
    hintsBox.innerHTML = '';
    problem.hints.forEach(function (hint, idx) {
      hintsBox.appendChild(createEl('div', '', 'Hint ' + (idx + 1) + ': ' + hint));
    });

    // Sample test cases
    state.activeTestCaseIndex = 0;
    renderTestCases(problem);

    // Load draft or starter code into editor
    const draftKey = problem.id + ':' + state.language;
    const code = state.codeDrafts[draftKey] || problem.starterCode[state.language] || '';
    setEditorContent(code, state.language);

    // Reset output console cleanly
    const consoleEl = document.getElementById('outputConsole');
    consoleEl.className = 'output-console';
    consoleEl.textContent =
      'Ready for "' +
      problem.title +
      '" (' +
      state.language.toUpperCase() +
      '). Note: Execution uses Demo Mode because no backend compiler is connected yet.';
  }

  /**
   * Renders sample test case tabs and the active case box.
   */
  function renderTestCases(problem) {
    const tabsWrap = document.getElementById('testCaseTabs');
    const box = document.getElementById('activeTestCaseBox');
    const cases = problem.testCases || [];

    tabsWrap.innerHTML = '';
    cases.forEach(function (tc, idx) {
      const btn = createEl(
        'button',
        'testcase-tab' + (idx === state.activeTestCaseIndex ? ' active' : ''),
        tc.label
      );
      btn.type = 'button';
      btn.addEventListener('click', function () {
        state.activeTestCaseIndex = idx;
        renderTestCases(problem);
      });
      tabsWrap.appendChild(btn);
    });

    const activeCase = cases[state.activeTestCaseIndex];
    if (activeCase) {
      box.textContent =
        'Input:    ' + activeCase.input + '\nExpected: ' + activeCase.expected;
    }
  }

  /**
   * Selects a problem by ID, saves previous draft, and updates UI.
   */
  function selectProblem(problemId) {
    saveCurrentDraft();
    state.activeProblemId = problemId;
    const filtered = getFilteredProblems();
    renderProblemsList(filtered);
    renderActiveProblemDetails(filtered);
  }

  /**
   * Re-filters problems and ensures an active problem remains selected.
   */
  function applyFiltersAndRender() {
    const filtered = getFilteredProblems();
    if (
      filtered.length &&
      !filtered.some(function (p) {
        return p.id === state.activeProblemId;
      })
    ) {
      saveCurrentDraft();
      state.activeProblemId = filtered[0].id;
    }

    renderProgressStats();
    renderProblemsList(filtered);
    if (filtered.length) {
      renderActiveProblemDetails(filtered);
    }
  }

  /**
   * Switches active programming language across both Language dropdowns and Monaco Editor.
   */
  function changeLanguage(nextLang) {
    saveCurrentDraft();
    state.language = nextLang;

    document.getElementById('languageFilter').value = nextLang;
    document.getElementById('editorLanguageSelect').value = nextLang;

    const problem = getActiveProblem();
    if (problem) {
      const draftKey = problem.id + ':' + nextLang;
      const code = state.codeDrafts[draftKey] || problem.starterCode[nextLang] || '';
      setEditorContent(code, nextLang);
    }
  }

  /**
   * Transparent Demo Run handler (does NOT fake code compilation).
   */
  function handleDemoRun() {
    const problem = getActiveProblem();
    if (!problem) return;

    const code = getEditorCode().trim();
    const consoleEl = document.getElementById('outputConsole');
    const activeCase = problem.testCases[state.activeTestCaseIndex];

    if (!code) {
      consoleEl.className = 'output-console';
      consoleEl.textContent =
        '[Demo Check] Editor is empty. Please write code before running.';
      return;
    }

    consoleEl.className = 'output-console is-demo-success';
    consoleEl.textContent =
      '[DEMO EXECUTION — NO BACKEND COMPILER CONNECTED]\n' +
      'Language: ' +
      state.language.toUpperCase() +
      ' | Code Length: ' +
      code.length +
      ' chars\n' +
      'Sample ' +
      (activeCase ? activeCase.label : 'Case') +
      ' Input: ' +
      (activeCase ? activeCase.input : 'N/A') +
      '\n' +
      'Expected Output: ' +
      (activeCase ? activeCase.expected : 'N/A') +
      '\n\n' +
      'Notice: Live compilation & test-case execution for Java/Python/C++ will run once connected to a backend sandbox.';
  }

  /**
   * Transparent Demo Submit handler: records attempt and marks problem solved in tracker.
   */
  function handleDemoSubmit() {
    const problem = getActiveProblem();
    if (!problem) return;

    const code = getEditorCode().trim();
    const starter = (problem.starterCode[state.language] || '').trim();
    const consoleEl = document.getElementById('outputConsole');
    const showToast = window.HireReady.utils.showToast;

    if (!code) {
      consoleEl.className = 'output-console';
      consoleEl.textContent = '[Demo Submission] Cannot submit empty code.';
      return;
    }

    state.progress.totalSubmissions += 1;

    // Require code to be non-empty; differentiate untouched starter template vs edited attempt
    const isModified = code !== starter;
    if (isModified) {
      state.progress.acceptedDemoSubmissions += 1;
      if (!state.progress.solvedIds.includes(problem.id)) {
        state.progress.solvedIds.push(problem.id);
      }
      consoleEl.className = 'output-console is-demo-success';
      consoleEl.textContent =
        '[DEMO SUBMISSION RECORDED — NO LIVE COMPILER GRADING]\n' +
        'Problem: ' +
        problem.title +
        ' (' +
        state.language.toUpperCase() +
        ')\n' +
        'Status: Recorded as Practiced / Solved in your local progress tracker.\n' +
        'Note: Actual automated test grading requires a backend execution engine.';
      showToast('Demo submission saved to progress tracker!');
    } else {
      consoleEl.className = 'output-console';
      consoleEl.textContent =
        '[DEMO SUBMISSION — STARTER CODE UNCHANGED]\n' +
        'Edit the starter template with your solution approach before submitting.\n' +
        'Submission attempt recorded (Demo Mode).';
      showToast('Edit the starter code before submitting!');
    }

    saveProgress();
    renderProgressStats();
    renderProblemsList(getFilteredProblems());
  }

  /**
   * Populates Topic select dropdown and wires all IDE controls.
   */
  function initControls() {
    const data = window.HireReady.dsaData;
    const topicSelect = document.getElementById('topicFilter');

    data.topics.forEach(function (topic) {
      const option = createEl('option', '', topic);
      option.value = topic;
      topicSelect.appendChild(option);
    });

    topicSelect.addEventListener('change', function () {
      state.topicFilter = topicSelect.value;
      applyFiltersAndRender();
    });

    document.getElementById('difficultyFilter').addEventListener('change', function (e) {
      state.difficultyFilter = e.target.value;
      applyFiltersAndRender();
    });

    document.getElementById('languageFilter').addEventListener('change', function (e) {
      changeLanguage(e.target.value);
    });

    document.getElementById('editorLanguageSelect').addEventListener('change', function (e) {
      changeLanguage(e.target.value);
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', function () {
      state.topicFilter = 'all';
      state.difficultyFilter = 'all';
      topicSelect.value = 'all';
      document.getElementById('difficultyFilter').value = 'all';
      applyFiltersAndRender();
    });

    document.getElementById('prevProblemBtn').addEventListener('click', function () {
      const filtered = getFilteredProblems();
      const idx = filtered.findIndex(function (p) {
        return p.id === state.activeProblemId;
      });
      if (idx > 0) selectProblem(filtered[idx - 1].id);
    });

    document.getElementById('nextProblemBtn').addEventListener('click', function () {
      const filtered = getFilteredProblems();
      const idx = filtered.findIndex(function (p) {
        return p.id === state.activeProblemId;
      });
      if (idx >= 0 && idx < filtered.length - 1) selectProblem(filtered[idx + 1].id);
    });

    document.getElementById('toggleHintBtn').addEventListener('click', function () {
      state.hintsVisible = !state.hintsVisible;
      document.getElementById('problemHintsBox').classList.toggle('is-open', state.hintsVisible);
      document.getElementById('toggleHintBtn').textContent = state.hintsVisible
        ? 'Hide Hints'
        : 'Show Hints';
    });

    document.getElementById('resetCodeBtn').addEventListener('click', function () {
      const problem = getActiveProblem();
      if (!problem) return;
      const starter = problem.starterCode[state.language] || '';
      delete state.codeDrafts[problem.id + ':' + state.language];
      setEditorContent(starter, state.language);
      window.HireReady.utils.showToast('Starter code restored.');
    });

    document.getElementById('runCodeBtn').addEventListener('click', handleDemoRun);
    document.getElementById('submitCodeBtn').addEventListener('click', handleDemoSubmit);
  }

  /**
   * Shared mobile sidebar drawer & logout redirect.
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
    const problems = (window.HireReady.dsaData && window.HireReady.dsaData.problems) || [];
    if (!problems.length) return;

    state.activeProblemId = problems[0].id;

    initSidebar();
    initControls();
    initCodeEditor(problems[0].starterCode[state.language], state.language);
    applyFiltersAndRender();

    window.HireReady.modules.dsaCoding = true;
  });
})();
