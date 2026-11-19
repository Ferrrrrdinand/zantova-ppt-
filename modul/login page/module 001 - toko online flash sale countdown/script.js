document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('toggle-password');
    const alertBox = document.getElementById('alert-box');
    const submitBtn = document.getElementById('submit-btn');
    const pwdMeterBar = document.getElementById('pwd-meter-bar');

    const DEMO_EMAIL = 'admin@example.com';
    const DEMO_PASS = 'admin123';

    if (togglePassword && passwordInput) {
        const eyeOpen = togglePassword.querySelector('.eye-open');
        const eyeClosed = togglePassword.querySelector('.eye-closed');

        togglePassword.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            if (eyeOpen && eyeClosed) {
                eyeOpen.style.display = isPassword ? 'none' : 'block';
                eyeClosed.style.display = isPassword ? 'block' : 'none';
            }
        });
    }

    if (passwordInput && pwdMeterBar) {
        passwordInput.addEventListener('input', () => {
            const val = passwordInput.value;
            let score = 0;
            if (val.length >= 6) score += 33;
            if (/[A-Z]/.test(val)) score += 33;
            if (/[0-9!@#$%^&*]/.test(val)) score += 34;

            pwdMeterBar.style.width = score + '%';
            if (score <= 33) {
                pwdMeterBar.style.backgroundColor = '#ef4444';
            } else if (score <= 66) {
                pwdMeterBar.style.backgroundColor = '#f59e0b';
            } else {
                pwdMeterBar.style.backgroundColor = '#10b981';
            }
        });
    }

    function showAlert(msg, type = 'error') {
        if (!alertBox) return;
        alertBox.className = 'alert-box alert-' + type;
        alertBox.textContent = msg;
        alertBox.style.display = 'block';
    }

    function clearAlert() {
        if (!alertBox) return;
        alertBox.style.display = 'none';
        alertBox.textContent = '';
        if (emailInput) emailInput.classList.remove('has-error');
        if (passwordInput) passwordInput.classList.remove('has-error');
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearAlert();

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (!email) {
                showAlert('Silakan masukkan alamat email Anda.', 'error');
                emailInput.classList.add('has-error');
                emailInput.focus();
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showAlert('Format alamat email tidak valid.', 'error');
                emailInput.classList.add('has-error');
                emailInput.focus();
                return;
            }

            if (!password) {
                showAlert('Silakan masukkan kata sandi Anda.', 'error');
                passwordInput.classList.add('has-error');
                passwordInput.focus();
                return;
            }

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.classList.add('loading');
            submitBtn.innerHTML = '<span>Mengautentikasi...</span>';

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.innerHTML = originalBtnHtml;

                if (email === DEMO_EMAIL && password === DEMO_PASS) {
                    showAlert('✓ Berhasil masuk! Mengarahkan ke sistem...', 'success');
                    window.dispatchEvent(new CustomEvent('loginSuccess', {
                        detail: { email: email, timestamp: new Date().toISOString() }
                    }));
                } else {
                    showAlert('Email atau kata sandi tidak cocok dengan data terdaftar.', 'error');
                    passwordInput.classList.add('has-error');
                }
            }, 700);
        });
    }

    // Dynamic Effect Specific Logic
    
      const hEl = document.getElementById('cd-hours');
      const mEl = document.getElementById('cd-mins');
      const sEl = document.getElementById('cd-secs');
      const msEl = document.getElementById('cd-ms');
      let totalMs = (3 * 3600 + 45 * 60 + 20) * 1000;
      setInterval(() => {
        if (totalMs > 0) totalMs -= 37;
        const h = Math.floor(totalMs / 3600000);
        const m = Math.floor((totalMs % 3600000) / 60000);
        const s = Math.floor((totalMs % 60000) / 1000);
        const ms = Math.floor((totalMs % 1000) / 10);
        if (hEl) hEl.textContent = String(h).padStart(2, '0');
        if (mEl) mEl.textContent = String(m).padStart(2, '0');
        if (sEl) sEl.textContent = String(s).padStart(2, '0');
        if (msEl) msEl.textContent = String(ms).padStart(2, '0');
      }, 37);
});