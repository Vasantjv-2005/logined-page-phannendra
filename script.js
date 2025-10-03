(function () {
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const togglePassword = document.getElementById('togglePassword');
  const submitBtn = document.getElementById('submitBtn');
  const successDialog = document.getElementById('successDialog');
  const closeDialogBtn = document.getElementById('closeDialogBtn');

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('loading', isLoading);
  }

  function validateEmail(value) {
    if (!value) return 'Email is required';
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return ok ? '' : 'Enter a valid email address';
  }

  function validatePassword(value) {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Must be at least 6 characters';
    return '';
  }

  function showFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  // Toggle password visibility
  togglePassword?.addEventListener('click', () => {
    if (!password) return;
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    togglePassword.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });

  // Live validation
  email?.addEventListener('input', () => {
    showFieldError(email, emailError, validateEmail(email.value.trim()));
  });
  password?.addEventListener('input', () => {
    showFieldError(password, passwordError, validatePassword(password.value));
  });

  // Submit handling
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailMsg = validateEmail(email.value.trim());
    const passMsg = validatePassword(password.value);

    showFieldError(email, emailError, emailMsg);
    showFieldError(password, passwordError, passMsg);

    if (emailMsg || passMsg) {
      (emailMsg ? email : password).focus();
      return;
    }

    setLoading(true);

    // Simulate async login
    setTimeout(() => {
      setLoading(false);
      openSuccessDialog();
    }, 800);
  });

  function openSuccessDialog() {
    try {
      if (successDialog && typeof successDialog.showModal === 'function') {
        // Close on backdrop click
        successDialog.addEventListener('click', (ev) => {
          const dialogRect = successDialog.getBoundingClientRect();
          const inDialog =
            ev.clientX >= dialogRect.left &&
            ev.clientX <= dialogRect.right &&
            ev.clientY >= dialogRect.top &&
            ev.clientY <= dialogRect.bottom;
          if (!inDialog) successDialog.close('backdrop');
        }, { once: true });

        successDialog.showModal();
      } else {
        alert('Logged in successfully');
      }
    } catch (err) {
      alert('Logged in successfully');
    }
  }

  closeDialogBtn?.addEventListener('click', () => {
    if (successDialog && successDialog.open) successDialog.close('ok');
  });
})();
