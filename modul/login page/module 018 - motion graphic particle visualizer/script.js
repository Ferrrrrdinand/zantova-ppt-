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
    
      const pCv = document.getElementById('fx-part-cv');
      if (pCv) {
        const pCtx = pCv.getContext('2d');
        const pts = Array.from({length: 22}, () => ({
          x: Math.random()*pCv.width, y: Math.random()*pCv.height,
          vx: (Math.random()-0.5)*1.2, vy: (Math.random()-0.5)*1.2
        }));
        function loop() {
          pCtx.clearRect(0,0,pCv.width,pCv.height);
          pCtx.fillStyle = '#2dd4bf';
          pts.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x<0 || p.x>pCv.width) p.vx*=-1;
            if (p.y<0 || p.y>pCv.height) p.vy*=-1;
            pCtx.beginPath(); pCtx.arc(p.x,p.y,2,0,Math.PI*2); pCtx.fill();
          });
          requestAnimationFrame(loop);
        }
        loop();
      }
});