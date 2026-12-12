/* ==========================================================================
   HireReady AI - Student Dashboard Module
   Purpose: Populate dashboard sections from dummy data, render and toggle
            the Chart.js preparation progress chart, and manage sidebar,
            notifications, interactive goals, and logout navigation.
   ========================================================================== */

(function () {
  'use strict';

  let progressChartInstance = null;

  /**
   * Helper to create a DOM element with optional className and textContent.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Populates the 4 summary statistic cards from dummy data.
   */
  function renderStats(stats) {
    const progressEl = document.getElementById('statProgressValue');
    const progressBar = document.getElementById('statProgressBar');
    const questionsEl = document.getElementById('statQuestionsValue');
    const mocksEl = document.getElementById('statMocksValue');
    const streakEl = document.getElementById('statStreakValue');

    if (progressEl) progressEl.textContent = stats.overallProgress + '%';
    if (progressBar) progressBar.style.width = stats.overallProgress + '%';
    if (questionsEl) questionsEl.textContent = String(stats.questionsSolved);
    if (mocksEl) mocksEl.textContent = String(stats.mockInterviews);
    if (streakEl) streakEl.textContent = stats.currentStreak + ' Days';
  }

  /**
   * Renders the "Continue Learning" progress items.
   */
  function renderContinueLearning(items) {
    const container = document.getElementById('continueLearningList');
    if (!container) return;

    container.innerHTML = '';

    items.forEach(function (item) {
      const card = createEl('div', 'learning-item');

      const topRow = createEl('div', 'learning-item-top');
      topRow.appendChild(createEl('span', 'learning-category', item.category));
      topRow.appendChild(createEl('span', 'learning-percent', item.progress + '%'));

      const title = createEl('div', 'learning-title', item.title);

      const track = createEl('div', 'mini-progress-track');
      const fill = createEl('div', 'mini-progress-fill');
      fill.style.width = item.progress + '%';
      track.appendChild(fill);

      const meta = createEl('div', 'learning-meta', item.meta);

      card.appendChild(topRow);
      card.appendChild(title);
      card.appendChild(track);
      card.appendChild(meta);
      container.appendChild(card);
    });
  }

  /**
   * Renders the "Recommended for You" AI suggestions.
   */
  function renderRecommended(items, showToast) {
    const container = document.getElementById('recommendedList');
    if (!container) return;

    container.innerHTML = '';

    items.forEach(function (item) {
      const card = createEl('div', 'recommend-item');
      card.appendChild(createEl('span', 'recommend-badge', item.badge));
      card.appendChild(createEl('h3', '', item.title));
      card.appendChild(createEl('p', '', item.reason));

      const actionBtn = createEl('button', 'recommend-action', item.actionLabel + ' \u2192');
      actionBtn.type = 'button';
      actionBtn.addEventListener('click', function () {
        showToast('Opening "' + item.title + '" soon!');
      });

      card.appendChild(actionBtn);
      container.appendChild(card);
    });
  }

  /**
   * Renders interactive "Upcoming Placement Goals" checkboxes.
   */
  function renderGoals(goals, showToast) {
    const container = document.getElementById('goalsList');
    if (!container) return;

    container.innerHTML = '';

    goals.forEach(function (goal) {
      const label = createEl('label', 'goal-item' + (goal.completed ? ' is-done' : ''));

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'goal-checkbox';
      checkbox.checked = goal.completed;

      const textWrap = createEl('div');
      textWrap.appendChild(createEl('span', 'goal-text', goal.title));
      textWrap.appendChild(createEl('span', 'goal-due', goal.due));

      checkbox.addEventListener('change', function () {
        goal.completed = checkbox.checked;
        label.classList.toggle('is-done', goal.completed);
        showToast(goal.completed ? 'Goal completed! Keep it up.' : 'Goal marked active.');
      });

      label.appendChild(checkbox);
      label.appendChild(textWrap);
      container.appendChild(label);
    });
  }

  /**
   * Renders the "Recent Activity" feed.
   */
  function renderActivity(activities) {
    const container = document.getElementById('activityList');
    if (!container) return;

    container.innerHTML = '';

    activities.forEach(function (act) {
      const row = createEl('div', 'activity-item');

      const left = createEl('div');
      left.appendChild(createEl('span', 'activity-tag', act.type));
      left.appendChild(createEl('div', 'activity-title', act.title));
      left.appendChild(createEl('div', 'activity-time', act.time));

      const score = createEl('span', 'activity-score', act.score);

      row.appendChild(left);
      row.appendChild(score);
      container.appendChild(row);
    });
  }

  /**
   * Renders notification items inside the header popover.
   */
  function renderNotifications(notifications) {
    const list = document.getElementById('notifList');
    if (!list) return;

    list.innerHTML = '';

    notifications.forEach(function (note) {
      const item = createEl('div', 'notif-item');
      item.appendChild(createEl('p', '', note.title));
      item.appendChild(createEl('span', '', note.time));
      list.appendChild(item);
    });
  }

  /**
   * Initializes and updates the Chart.js Preparation Progress chart.
   */
  function renderProgressChart(chartData, rangeKey) {
    const canvas = document.getElementById('prepProgressChart');
    const fallback = document.getElementById('chartFallback');

    if (!canvas) return;

    // Gracefully show fallback if Chart.js CDN did not load
    if (typeof window.Chart === 'undefined') {
      canvas.style.display = 'none';
      if (fallback) fallback.style.display = 'grid';
      return;
    }

    const series = chartData[rangeKey] || chartData.weekly;
    const ctx = canvas.getContext('2d');

    // Create neon purple-to-blue gradient fill under the readiness line
    const areaGradient = ctx.createLinearGradient(0, 0, 0, 260);
    areaGradient.addColorStop(0, 'rgba(168, 85, 247, 0.42)');
    areaGradient.addColorStop(0.6, 'rgba(59, 130, 246, 0.16)');
    areaGradient.addColorStop(1, 'rgba(3, 7, 18, 0.0)');

    if (progressChartInstance) {
      progressChartInstance.destroy();
    }

    progressChartInstance = new window.Chart(ctx, {
      type: 'line',
      data: {
        labels: series.labels,
        datasets: [
          {
            label: 'Readiness Score (%)',
            data: series.readiness,
            borderColor: '#a855f7',
            backgroundColor: areaGradient,
            borderWidth: 3,
            tension: 0.38,
            fill: true,
            pointBackgroundColor: '#22d3ee',
            pointBorderColor: '#030712',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
          },
          {
            label: 'Questions Solved',
            data: series.questions,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.12)',
            borderWidth: 2,
            borderDash: [6, 5],
            tension: 0.35,
            fill: false,
            pointBackgroundColor: '#60a5fa',
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            labels: {
              color: '#cbd5e1',
              usePointStyle: true,
              boxWidth: 8,
              font: {
                family: "'Plus Jakarta Sans', sans-serif",
                size: 12
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderColor: 'rgba(139, 92, 246, 0.5)',
            borderWidth: 1,
            titleColor: '#f8fafc',
            bodyColor: '#cbd5e1',
            padding: 10
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(148, 163, 184, 0.08)'
            },
            ticks: {
              color: '#94a3b8'
            }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(148, 163, 184, 0.08)'
            },
            ticks: {
              color: '#94a3b8'
            }
          }
        }
      }
    });
  }

  /**
   * Wires up Weekly/Monthly chart toggle buttons.
   */
  function initChartToggle(chartData) {
    const buttons = document.querySelectorAll('.chart-toggle-btn[data-range]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        renderProgressChart(chartData, btn.getAttribute('data-range'));
      });
    });
  }

  /**
   * Initializes mobile sidebar drawer, module clicks, header popover, and logout.
   */
  function initNavigationAndHeader(showToast) {
    const sidebar = document.getElementById('dashboardSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const moduleButtons = document.querySelectorAll('.sidebar-link[data-module]');
    const logoutBtn = document.getElementById('logoutBtn');

    const notifToggleBtn = document.getElementById('notifToggleBtn');
    const notifDropdown = document.getElementById('notifDropdown');
    const profileChipBtn = document.getElementById('profileChipBtn');

    function closeSidebar() {
      if (!sidebar) return;
      sidebar.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    function openSidebar() {
      if (!sidebar) return;
      sidebar.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    if (backdrop) backdrop.addEventListener('click', closeSidebar);

    // Handle sidebar module switching feedback (individual pages will be built next)
    moduleButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        moduleButtons.forEach(function (item) {
          item.classList.remove('active');
        });
        btn.classList.add('active');

        const moduleName = btn.getAttribute('data-module');
        if (moduleName && moduleName !== 'Dashboard') {
          showToast(moduleName + ' module will be built next!');
        }
        closeSidebar();
      });
    });

    // Handle Logout cleanly back to Login page
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        showToast('Logging out...');
        setTimeout(function () {
          window.location.href = 'login.html';
        }, 700);
      });
    }

    // Notification popover toggle
    if (notifToggleBtn && notifDropdown) {
      notifToggleBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        const isOpen = notifDropdown.classList.toggle('is-open');
        notifToggleBtn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', function (event) {
        if (!notifDropdown.contains(event.target) && event.target !== notifToggleBtn) {
          notifDropdown.classList.remove('is-open');
          notifToggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (profileChipBtn) {
      profileChipBtn.addEventListener('click', function () {
        showToast('Student Profile settings coming in the Profile module.');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    const data = window.HireReady && window.HireReady.dashboardData;
    const showToast =
      (window.HireReady && window.HireReady.utils && window.HireReady.utils.showToast) ||
      function () {};

    if (!data) return;

    renderStats(data.stats);
    renderContinueLearning(data.continueLearning);
    renderRecommended(data.recommendedForYou, showToast);
    renderGoals(data.upcomingGoals, showToast);
    renderActivity(data.recentActivity);
    renderNotifications(data.notifications);

    renderProgressChart(data.progressChart, 'weekly');
    initChartToggle(data.progressChart);
    initNavigationAndHeader(showToast);

    window.HireReady.modules.dashboard = true;
  });
})();
