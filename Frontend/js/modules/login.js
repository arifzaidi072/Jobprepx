/* ==========================================================================
   HireReady AI - Login Page Module
   Purpose: Handle login form validation, Remember Me email persistence,
            Forgot Password frontend feedback, and password toggle setup.
   ========================================================================== */

(function () {
  'use strict';

  const REMEMBER_EMAIL_KEY = 'hireready_remembered_email';

  document.addEventListener('DOMContentLoaded', function () {
    const validation = window.HireReady.utils.validation;
    const showToast = window.HireReady.utils.showToast;

    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    const loginStatus = document.getElementById('loginStatus');

    if (!loginForm || !validation) return;

    // Enable Show/Hide password toggle
    validation.initPasswordToggles();

    // Restore remembered email if previously saved
    const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (savedEmail && emailInput) {
      emailInput.value = savedEmail;
      if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
    }

    function validateEmailField() {
      const value = emailInput.value.trim();
      if (!value) {
        validation.showFieldError(emailInput, emailError, 'Please enter your email address.');
        return false;
      }
      if (!validation.isValidEmail(value)) {
        validation.showFieldError(emailInput, emailError, 'Please enter a valid email address.');
        return false;
      }
      validation.clearFieldError(emailInput, emailError, true);
      return true;
    }

    function validatePasswordField() {
      const value = passwordInput.value;
      if (!value) {
        validation.showFieldError(passwordInput, passwordError, 'Please enter your password.');
        return false;
      }
      if (value.length < 6) {
        validation.showFieldError(passwordInput, passwordError, 'Password must be at least 6 characters.');
        return false;
      }
      validation.clearFieldError(passwordInput, passwordError, true);
      return true;
    }

    // Clear errors interactively as the user corrects inputs
    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) {
        validateEmailField();
      }
    });

    passwordInput.addEventListener('input', function () {
      if (passwordInput.classList.contains('is-invalid')) {
        validatePasswordField();
      }
    });

    // Forgot Password frontend interaction (no backend yet)
    if (forgotPasswordBtn) {
      forgotPasswordBtn.addEventListener('click', function () {
        const email = emailInput.value.trim();
        loginStatus.className = 'form-status is-info';

        if (email && validation.isValidEmail(email)) {
          loginStatus.textContent =
            'Password reset preview: when backend auth is connected, a reset link will be sent to ' +
            email +
            '.';
        } else {
          loginStatus.textContent =
            'Enter your email address above, then click Forgot password? (Backend reset coming soon).';
          emailInput.focus();
        }
      });
    }

    // Submit handler with frontend validation
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const isEmailOk = validateEmailField();
      const isPasswordOk = validatePasswordField();

      if (!isEmailOk || !isPasswordOk) {
        loginStatus.className = 'form-status';
        loginStatus.textContent = '';
        return;
      }

      // Persist only the email (never the password) if Remember Me is checked
      if (rememberMeCheckbox && rememberMeCheckbox.checked) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, emailInput.value.trim());
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }

      loginStatus.className = 'form-status is-success';
      loginStatus.textContent =
        'Login validated! Redirecting to your Student Dashboard...';
      showToast('Welcome back, Student!');

      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 900);
    });

    window.HireReady.modules.login = true;
  });
})();
