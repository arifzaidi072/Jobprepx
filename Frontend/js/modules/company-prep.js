/* ==========================================================================
   HireReady AI - Company Preparation Module
   Purpose: Handle company search, category filtering (All / Product-Based /
            Service-Based), company selection, rendering all 7 preparation
            sections, and tracking per-category progress via localStorage.
   ========================================================================== */

(function () {
  'use strict';

  const PROGRESS_STORAGE_KEY = 'hireready_company_progress';

  const state = {
    activeFilter: 'all',
    searchQuery: '',
    selectedCompanyId: null,
    completedMap: loadProgressMap()
  };

  /**
   * Loads saved question-completion state from localStorage safely.
   * @returns {Object}
   */
  function loadProgressMap() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Saves updated completion state to localStorage.
   */
  function saveProgressMap() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state.completedMap));
    } catch (error) {
      // Ignore storage quota errors in restricted browser modes
    }
  }

  /**
   * Helper to create DOM elements cleanly without innerHTML injection risks.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Returns all companies matching BOTH the active type filter and search query.
   * @returns {Array}
   */
  function getFilteredCompanies() {
    const companies = window.HireReady.companiesData || [];
    const query = state.searchQuery.trim().toLowerCase();

    return companies.filter(function (company) {
      const matchesType =
        state.activeFilter === 'all' || company.type === state.activeFilter;

      const matchesSearch =
        !query ||
        company.name.toLowerCase().includes(query) ||
        company.typeLabel.toLowerCase().includes(query) ||
        company.tagline.toLowerCase().includes(query);

      return matchesType && matchesSearch;
    });
  }

  /**
   * Calculates per-category and overall completion statistics for one company.
   * @param {Object} company
   * @returns {Object}
   */
  function calculateCompanyProgress(company) {
    const categories = ['aptitude', 'technical', 'dsa', 'interview'];
    const summary = {};
    let totalQuestions = 0;
    let totalDone = 0;

    categories.forEach(function (cat) {
      const list = company.questions[cat] || [];
      const done = list.filter(function (q) {
        return Boolean(state.completedMap[q.id]);
      }).length;
      const pct = list.length ? Math.round((done / list.length) * 100) : 0;

      summary[cat] = { done: done, total: list.length, pct: pct };
      totalQuestions += list.length;
      totalDone += done;
    });

    summary.overallPct = totalQuestions
      ? Math.round((totalDone / totalQuestions) * 100)
      : 0;

    return summary;
  }

  /**
   * Renders the filtered company cards into #companiesGrid.
   */
  function renderCompanyCards() {
    const grid = document.getElementById('companiesGrid');
    const resultsMeta = document.getElementById('resultsMeta');
    if (!grid) return;

    const filtered = getFilteredCompanies();
    grid.innerHTML = '';

    if (resultsMeta) {
      resultsMeta.textContent =
        'Showing ' + filtered.length + (filtered.length === 1 ? ' company' : ' companies');
    }

    if (!filtered.length) {
      const empty = createEl('div', 'glass-card empty-state');
      empty.appendChild(createEl('h3', '', 'No matching companies found'));
      empty.appendChild(
        createEl('p', 'text-muted', 'Try clearing the search bar or switching to All Companies.')
      );
      grid.appendChild(empty);
      return;
    }

    filtered.forEach(function (company) {
      const progress = calculateCompanyProgress(company);
      const card = createEl('article', 'glass-card company-card');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Open ' + company.name + ' preparation');

      // Top row: logo + name + product/service badge
      const topRow = createEl('div', 'company-card-top');
      const identity = createEl('div', 'company-identity');

      const logo = createEl('div', 'company-logo-badge', company.shortCode);
      logo.style.background = company.accent;

      const nameWrap = createEl('div');
      nameWrap.appendChild(createEl('h2', 'company-name', company.name));

      identity.appendChild(logo);
      identity.appendChild(nameWrap);

      const typeTag = createEl(
        'span',
        'company-type-tag' + (company.type === 'product' ? ' is-product' : ''),
        company.typeLabel
      );

      topRow.appendChild(identity);
      topRow.appendChild(typeTag);

      // Tagline
      const tagline = createEl('p', 'company-tagline', company.tagline);

      // Available preparation categories
      const chips = createEl('div', 'category-chips');
      company.categories.forEach(function (catName) {
        chips.appendChild(createEl('span', 'category-chip', catName));
      });

      // Overall progress mini bar
      const progWrap = createEl('div', 'company-progress-row');
      const progLabel = createEl('div', 'company-progress-label');
      progLabel.appendChild(createEl('span', '', 'Progress'));
      progLabel.appendChild(createEl('span', '', progress.overallPct + '%'));

      const progTrack = createEl('div', 'mini-progress-track');
      const progFill = createEl('div', 'mini-progress-fill');
      progFill.style.width = progress.overallPct + '%';
      progTrack.appendChild(progFill);

      progWrap.appendChild(progLabel);
      progWrap.appendChild(progTrack);

      // Start Preparation Button
      const startBtn = createEl('button', 'btn btn-neon btn-start-prep', 'Start Preparation \u2192');
      startBtn.type = 'button';

      function openThisCompany(event) {
        event.stopPropagation();
        selectCompany(company.id, true);
      }

      card.addEventListener('click', openThisCompany);
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectCompany(company.id, true);
        }
      });
      startBtn.addEventListener('click', openThisCompany);

      card.appendChild(topRow);
      card.appendChild(tagline);
      card.appendChild(chips);
      card.appendChild(progWrap);
      card.appendChild(startBtn);
      grid.appendChild(card);
    });
  }

  /**
   * Updates the 4 category progress indicator cards in the company detail view.
   * @param {Object} company
   */
  function updateCategoryProgressUI(company) {
    const progress = calculateCompanyProgress(company);

    const mappings = [
      { key: 'aptitude', pctId: 'progAptPct', barId: 'progAptBar', countId: 'progAptCount' },
      { key: 'technical', pctId: 'progTechPct', barId: 'progTechBar', countId: 'progTechCount' },
      { key: 'dsa', pctId: 'progDsaPct', barId: 'progDsaBar', countId: 'progDsaCount' },
      { key: 'interview', pctId: 'progIntPct', barId: 'progIntBar', countId: 'progIntCount' }
    ];

    mappings.forEach(function (map) {
      const stats = progress[map.key];
      const pctEl = document.getElementById(map.pctId);
      const barEl = document.getElementById(map.barId);
      const countEl = document.getElementById(map.countId);

      if (pctEl) pctEl.textContent = stats.pct + '%';
      if (barEl) barEl.style.width = stats.pct + '%';
      if (countEl) countEl.textContent = stats.done + ' / ' + stats.total + ' completed';
    });

    const overallBadge = document.getElementById('detailOverallBadge');
    if (overallBadge) {
      overallBadge.textContent = progress.overallPct + '% Completed';
    }
  }

  /**
   * Renders interactive question cards (Show Answer + Mark Completed) for one category.
   */
  function renderQuestionCategory(company, categoryKey, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = company.questions[categoryKey] || [];
    container.innerHTML = '';

    list.forEach(function (item) {
      const isDone = Boolean(state.completedMap[item.id]);
      const card = createEl('div', 'question-card' + (isDone ? ' is-completed' : ''));

      if (item.meta) {
        card.appendChild(createEl('span', 'question-meta', item.meta));
      }

      card.appendChild(createEl('p', 'question-prompt', item.prompt));

      const answerBox = createEl('div', 'question-answer', item.answer);
      const actions = createEl('div', 'question-actions');

      const toggleAnsBtn = createEl('button', 'btn-xs', 'Show Solution');
      toggleAnsBtn.type = 'button';
      toggleAnsBtn.addEventListener('click', function () {
        const isOpen = answerBox.classList.toggle('is-open');
        toggleAnsBtn.textContent = isOpen ? 'Hide Solution' : 'Show Solution';
      });

      const markDoneBtn = createEl(
        'button',
        'btn-xs' + (isDone ? ' is-done' : ''),
        isDone ? '\u2713 Completed' : 'Mark Completed'
      );
      markDoneBtn.type = 'button';
      markDoneBtn.addEventListener('click', function () {
        const nextDone = !state.completedMap[item.id];
        if (nextDone) {
          state.completedMap[item.id] = true;
        } else {
          delete state.completedMap[item.id];
        }
        saveProgressMap();

        card.classList.toggle('is-completed', nextDone);
        markDoneBtn.classList.toggle('is-done', nextDone);
        markDoneBtn.textContent = nextDone ? '\u2713 Completed' : 'Mark Completed';

        updateCategoryProgressUI(company);
      });

      actions.appendChild(toggleAnsBtn);
      actions.appendChild(markDoneBtn);

      card.appendChild(answerBox);
      card.appendChild(actions);
      container.appendChild(card);
    });
  }

  /**
   * Opens the preparation page view for the selected company and renders all 7 sections.
   * @param {string} companyId
   * @param {boolean} updateHistory
   */
  function selectCompany(companyId, updateHistory) {
    const companies = window.HireReady.companiesData || [];
    const company = companies.find(function (c) {
      return c.id === companyId;
    });

    if (!company) return;

    state.selectedCompanyId = company.id;

    // Toggle Directory vs Detail view
    const directoryView = document.getElementById('companyDirectoryView');
    const detailView = document.getElementById('companyDetailView');
    if (directoryView) directoryView.classList.add('is-hidden');
    if (detailView) detailView.classList.remove('is-hidden');

    // Update top header title
    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');
    if (pageTitle) pageTitle.innerHTML = company.name + ' <span class="text-gradient">Preparation</span>';
    if (pageSubtitle) pageSubtitle.textContent = company.tagline;

    // Update Banner & Type Badge
    const detailLogo = document.getElementById('detailLogo');
    const detailName = document.getElementById('detailName');
    const detailTagline = document.getElementById('detailTagline');
    const detailTypeBadge = document.getElementById('detailTypeBadge');

    if (detailLogo) {
      detailLogo.textContent = company.shortCode;
      detailLogo.style.background = company.accent;
    }
    if (detailName) detailName.textContent = company.name + ' Placement Track';
    if (detailTagline) detailTagline.textContent = company.tagline;
    if (detailTypeBadge) {
      detailTypeBadge.textContent = company.typeLabel;
      detailTypeBadge.className =
        'company-type-tag' + (company.type === 'product' ? ' is-product' : '');
    }

    // 1. Company Overview
    document.getElementById('detailOverviewSummary').textContent = company.overview.summary;
    document.getElementById('detailRoles').textContent = company.overview.roles;
    document.getElementById('detailFocus').textContent = company.overview.focusAreas;

    // 2. Eligibility Criteria
    const eligList = document.getElementById('detailEligibilityList');
    eligList.innerHTML = '';
    company.eligibility.forEach(function (rule) {
      eligList.appendChild(createEl('li', '', rule));
    });

    // 3. Selection Process
    const timeline = document.getElementById('detailProcessTimeline');
    timeline.innerHTML = '';
    company.selectionProcess.forEach(function (step) {
      const box = createEl('div', 'process-step');
      const roundHeader = createEl('div', 'process-round');
      roundHeader.appendChild(createEl('span', '', step.round));
      roundHeader.appendChild(createEl('span', '', step.duration));

      box.appendChild(roundHeader);
      box.appendChild(createEl('h4', '', step.title));
      box.appendChild(createEl('p', '', step.details));
      timeline.appendChild(box);
    });

    // 4–7. Questions & Category Progress Indicators
    renderQuestionCategory(company, 'aptitude', 'aptitudeQuestionsList');
    renderQuestionCategory(company, 'technical', 'technicalQuestionsList');
    renderQuestionCategory(company, 'dsa', 'dsaQuestionsList');
    renderQuestionCategory(company, 'interview', 'interviewQuestionsList');
    updateCategoryProgressUI(company);

    if (updateHistory) {
      const nextUrl = '?company=' + encodeURIComponent(company.id);
      window.history.pushState({ companyId: company.id }, '', nextUrl);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Returns from a company's preparation view back to the Company Directory.
   * @param {boolean} updateHistory
   */
  function showDirectoryView(updateHistory) {
    state.selectedCompanyId = null;

    const directoryView = document.getElementById('companyDirectoryView');
    const detailView = document.getElementById('companyDetailView');
    if (detailView) detailView.classList.add('is-hidden');
    if (directoryView) directoryView.classList.remove('is-hidden');

    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');
    if (pageTitle) pageTitle.innerHTML = 'Company <span class="text-gradient">Preparation</span>';
    if (pageSubtitle) {
      pageSubtitle.textContent =
        'Choose a target company to explore rounds, eligibility & curated questions.';
    }

    renderCompanyCards();

    if (updateHistory) {
      window.history.pushState({}, '', window.location.pathname);
    }
  }

  /**
   * Wires up search input, category filter pills, and browser Back/Forward state.
   */
  function initSearchAndFilters() {
    const searchInput = document.getElementById('companySearchInput');
    const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
    const backBtn = document.getElementById('backToCompaniesBtn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = searchInput.value;
        renderCompanyCards();
      });
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        filterPills.forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');
        state.activeFilter = pill.getAttribute('data-filter') || 'all';
        renderCompanyCards();
      });
    });

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        showDirectoryView(true);
      });
    }

    window.addEventListener('popstate', function () {
      const params = new URLSearchParams(window.location.search);
      const companyId = params.get('company');
      if (companyId) {
        selectCompany(companyId, false);
      } else {
        showDirectoryView(false);
      }
    });
  }

  /**
   * Wires up the shared sidebar mobile drawer, placeholder links, and logout.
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
    initSearchAndFilters();

    const params = new URLSearchParams(window.location.search);
    const initialCompany = params.get('company');

    if (initialCompany) {
      selectCompany(initialCompany, false);
    } else {
      renderCompanyCards();
    }

    window.HireReady.modules.companyPrep = true;
  });
})();
