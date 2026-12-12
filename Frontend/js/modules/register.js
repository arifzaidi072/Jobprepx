/* ==========================================================================
   HireReady AI - Registration Page Module
   Purpose: Handle client-side validation for Full Name, Email, Password,
            Confirm Password, live password strength indicator, and toggles.
   ========================================================================== */

(function () {
  'use strict';

  const LETTER_REGEX = /[a-zA-Z]/;
  const NUMBER_REGEX = /[0-9]/;

  document.addEventListener('DOMContentLoaded', function () {
    const validation = window.HireReady.utils.validation;
    const showToast = window.HireReady.utils.showToast;

    const registerForm = document.getElementById('registerForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('registerEmail');
    const passwordInput = document.getElementById('registerPassword');
    const confirmInput = document.getElementById('confirmPassword');

    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('registerEmailError');
    const passwordError = document.getElementById('registerPasswordError');
    const confirmError = document.getElementById('confirmPasswordError');
    const strengthFill = document.getElementById('passwordStrengthFill');
    const registerStatus = document.getElementById('registerStatus');

    if (!registerForm || !validation) return;

    // Enable Show/Hide toggles for both Password and Confirm Password
    validation.initPasswordToggles();

    function validateFullName() {
      const value = fullNameInput.value.trim();
      if (!value) {
        validation.showFieldError(fullNameInput, fullNameError, 'Please enter your full name.');
        return false;
      }
      if (value.length < 2) {
        validation.showFieldError(fullNameInput, fullNameError, 'Name must be at least 2 characters.');
        return false;
      }
      validation.clearFieldError(fullNameInput, fullNameError, true);
      return true;
    }

    function validateEmail() {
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

    function updatePasswordStrength(password) {
      if (!strengthFill) return;

      let score = 0;
      if (password.length >= 8) score += 1;
      if (LETTER_REGEX.test(password) && NUMBER_REGEX.test(password)) score += 1;
      if (password.length >= 12 || /[^a-zA-Z0-9]/.test(password)) score += 1;

      const widths = ['0%', '33%', '66%', '100%'];
      const colors = ['transparent', '#f43f5e', '#8b5cf6', '#22d3ee'];

      strengthFill.style.width = password ? widths[score] || '20%' : '0%';
      strengthFill.style.background = password ? colors[score] || '#f43f5e' : 'transparent';
    }

    function validatePassword() {
      const value = passwordInput.value;
      if (!value) {
        validation.showFieldError(passwordInput, passwordError, 'Please create a password.');
        return false;
      }
      if (value.length < 8) {
        validation.showFieldError(passwordInput, passwordError, 'Password must be at least 8 characters.');
        return false;
      }
      if (!LETTER_REGEX.test(value) || !NUMBER_REGEX.test(value)) {
        validation.showFieldError(
          passwordInput,
          passwordError,
          'Include at least one letter and one number.'
        );
        return false;
      }
      validation.clearFieldError(passwordInput, passwordError, true);
      return true;
    }

    function validateConfirmPassword() {
      const value = confirmInput.value;
      if (!value) {
        validation.showFieldError(confirmInput, confirmError, 'Please confirm your password.');
        return false;
      }
      if (value !== passwordInput.value) {
        validation.showFieldError(confirmInput, confirmError, 'Passwords do not match.');
        return false;
      }
      validation.clearFieldError(confirmInput, confirmError, true);
      return true;
    }

    // Real-time feedback listeners
    fullNameInput.addEventListener('input', function () {
      if (fullNameInput.classList.contains('is-invalid')) validateFullName();
    });

    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) validateEmail();
    });

    passwordInput.addEventListener('input', function () {
      updatePasswordStrength(passwordInput.value);
      if (passwordInput.classList.contains('is-invalid')) validatePassword();
      if (confirmInput.value) validateConfirmPassword();
    });

    confirmInput.addEventListener('input', function () {
      if (confirmInput.classList.contains('is-invalid') || confirmInput.value.length > 0) {
        validateConfirmPassword();
      }
    });

    // Submit handler with frontend validation
    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const isNameOk = validateFullName();
      const isEmailOk = validateEmail();
      const isPasswordOk = validatePassword();
      const isConfirmOk = validateConfirmPassword();

      if (!isNameOk || !isEmailOk || !isPasswordOk || !isConfirmOk) {
        registerStatus.className = 'form-status';
        registerStatus.textContent = '';
        return;
      }

      registerStatus.className = 'form-status is-success';
      registerStatus.textContent =
        'Account details validated! Redirecting to the Login page...';
      showToast('Registration validated!');

      setTimeout(function () {
        window.location.href = 'login.html';
      }, 1500);
    });

    window.HireReady.modules.register = true;
  });
})();
