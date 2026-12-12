/* ==========================================================================
   HireReady AI - Main Application Entry Point
   Purpose: Provide the global HireReady namespace and shared UI helpers
            (like responsive navbar toggle and lightweight toast notifications).
   ========================================================================== */

(function () {
  'use strict';

  // Global namespace so each module stays organized without polluting window
  window.HireReady = window.HireReady || {
    version: '0.2.0',
    modules: {},
    utils: {}
  };

  let toastTimer = null;

  /**
   * Displays a temporary status toast message at the bottom-right corner.
   * @param {string} message - Text to show the user.
   */
  window.HireReady.utils.showToast = function (message) {
    const toast = document.getElementById('appToast');
    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3200);
  };

  /**
   * Initializes the responsive mobile navigation menu toggle.
   */
  function initNavbarMenu() {
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const navMenu = document.getElementById('navMenu');

    if (!menuToggleBtn || !navMenu) {
      return;
    }

    menuToggleBtn.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu after clicking any navigation link or button
    navMenu.addEventListener('click', function (event) {
      if (event.target.closest('a, button') && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavbarMenu();
  });
})();
