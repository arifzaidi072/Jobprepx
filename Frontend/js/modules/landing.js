/* ==========================================================================
   HireReady AI - Landing Page Module
   Purpose: Handle landing-page interactions: sticky navbar scroll effect,
            active link highlighting, scroll-reveal animations, stat counters,
            Watch Demo modal, and placeholder actions for Login / Get Started.
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Adds a subtle shadow/background transition to the navbar when scrolling.
   */
  function initStickyNavbarEffect() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    function onScroll() {
      navbar.classList.toggle('is-scrolled', window.scrollY > 20);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /**
   * Highlights the matching navbar link as the user scrolls through sections.
   */
  function initActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id], footer[id]');

    if (!navLinks.length || !sections.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const activeId = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + activeId;
            link.classList.toggle('active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /**
   * Animates elements with the .reveal class when they enter the viewport.
   */
  function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  /**
   * Smoothly animates numeric statistics (Students & Companies) once visible.
   */
  function initStatCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = Number(el.getAttribute('data-counter'));
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1100;
          const startTime = performance.now();

          function updateCount(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const currentValue = Math.floor(progress * target);
            el.textContent = currentValue.toLocaleString() + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              el.textContent = target.toLocaleString() + suffix;
            }
          }

          requestAnimationFrame(updateCount);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /**
   * Controls the "Watch Demo" interactive preview modal.
   */
  function initDemoModal() {
    const watchDemoBtn = document.getElementById('watchDemoBtn');
    const demoModal = document.getElementById('demoModal');
    const closeDemoBtn = document.getElementById('closeDemoBtn');
    const demoGotItBtn = document.getElementById('demoGotItBtn');

    if (!watchDemoBtn || !demoModal) return;

    function openModal() {
      demoModal.classList.add('is-open');
    }

    function closeModal() {
      demoModal.classList.remove('is-open');
    }

    watchDemoBtn.addEventListener('click', openModal);
    if (closeDemoBtn) closeDemoBtn.addEventListener('click', closeModal);

    if (demoGotItBtn) {
      demoGotItBtn.addEventListener('click', function () {
        closeModal();
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
          featuresSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Close modal when clicking the dark backdrop or pressing Escape
    demoModal.addEventListener('click', function (event) {
      if (event.target === demoModal) closeModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && demoModal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /**
   * Handles Hero Get Started button cleanly until the Dashboard module is built.
   */
  function initActionButtons() {
    const heroGetStartedBtn = document.getElementById('heroGetStartedBtn');

    function handleGetStarted() {
      const featuresSection = document.getElementById('features');
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth' });
      }
      window.HireReady.utils.showToast('Explore the core modules below — Dashboard coming next!');
    }

    if (heroGetStartedBtn) heroGetStartedBtn.addEventListener('click', handleGetStarted);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initStickyNavbarEffect();
    initActiveNavHighlight();
    initScrollReveal();
    initStatCounters();
    initDemoModal();
    initActionButtons();

    window.HireReady.modules.landing = true;
  });
})();
