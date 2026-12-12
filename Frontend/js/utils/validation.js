/* ==========================================================================
   HireReady AI - Shared Form Validation & Password Toggle Utilities
   Purpose: Keep email checks, field error rendering, and show/hide password
            toggles reusable across Login, Registration, and future forms.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || { utils: {} };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Checks whether an email address has a valid basic structure.
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return EMAIL_REGEX.test(email.trim());
  }

  /**
   * Displays an inline error message below an input and marks it invalid.
   * @param {HTMLInputElement} inputEl
   * @param {HTMLElement} errorEl
   * @param {string} message
   */
  function showFieldError(inputEl, errorEl, message) {
    if (inputEl) {
      inputEl.classList.add('is-invalid');
      inputEl.classList.remove('is-valid');
      inputEl.setAttribute('aria-invalid', 'true');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  /**
   * Clears an input's error message and optionally marks it valid.
   * @param {HTMLInputElement} inputEl
   * @param {HTMLElement} errorEl
   * @param {boolean} markValid
   */
  function clearFieldError(inputEl, errorEl, markValid) {
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      if (markValid) {
        inputEl.classList.add('is-valid');
      } else {
        inputEl.classList.remove('is-valid');
      }
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  /**
   * Wires up all Show/Hide password toggle buttons using data-target="<inputId>".
   */
  function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle[data-target]');

    toggleButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const targetId = button.getAttribute('data-target');
        const passwordInput = document.getElementById(targetId);
        if (!passwordInput) return;

        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        button.textContent = isHidden ? 'Hide' : 'Show';
        button.setAttribute('aria-pressed', String(isHidden));
        button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      });
    });
  }

  window.HireReady.utils.validation = {
    isValidEmail: isValidEmail,
    showFieldError: showFieldError,
    clearFieldError: clearFieldError,
    initPasswordToggles: initPasswordToggles
  };
})();
