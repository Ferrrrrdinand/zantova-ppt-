const fs = require('fs');
const path = require('path');
const { ALL_100_THEMES, FONTS } = require('./all-themes-data.js');
const WIDGET_REGISTRY = require('./widgets-registry.js');

const BASE_DIR = path.resolve(__dirname);

// Helper Generator HTML Tiap Modul
function generateLoginHTML(m) {
  const fDef = FONTS[m.font] || FONTS['Inter'];
  const widget = WIDGET_REGISTRY[m.effectKey] || { html: '' };

  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${m.name} - Login Portal</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="${fDef.url}" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="background-ambient"></div>

    <div class="split-layout-container" id="login-root">
        <!-- Kolom Visual Kiri: Khusus Sesuai Fungsi Bisnis Nyata -->
        <div class="showcase-side">
            <div class="domain-tag">
                <span class="domain-badge">${m.domain}</span>
                <span class="module-code">MOD-${m.id}</span>
            </div>
            
            <div class="brand-crest">
                <div class="icon-avatar">${m.icon}</div>
                <h2>${m.title}</h2>
                <p class="feature-description">${m.desc}</p>
            </div>

            <!-- Widget Interaktif Khusus Sesuai Fungsi Bisnis Nyata -->
            <div class="functional-widget-wrap">
                ${widget.html}
            </div>

            <div class="trust-footer">
                <span>Terhubung secara aman dengan standar kepatuhan industri internasional.</span>
            </div>
        </div>

        <!-- Kolom Formulir Kanan: Interaktif Daya Tinggi & Siap Plug and Play -->
        <div class="form-side">
            <div class="login-card">
                <div class="form-header">
                    <div class="badge-pill">${m.badge}</div>
                    <h1 class="login-title">Masuk ke Akun</h1>
                    <p class="login-subtitle">Silakan masukkan email dan kata sandi Anda</p>
                </div>

                <form id="login-form" autocomplete="off">
                    <div class="alert-box" id="alert-box"></div>

                    <div class="form-group">
                        <label for="email" class="form-label">Alamat Email</label>
                        <div class="input-wrapper">
                            <span class="input-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            </span>
                            <input type="email" id="email" class="form-input" placeholder="nama@perusahaan.com" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="label-row">
                            <label for="password" class="form-label">Kata Sandi</label>
                            <a href="#forgot" class="link-forgot">Lupa Sandi?</a>
                        </div>
                        <div class="input-wrapper">
                            <span class="input-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            </span>
                            <input type="password" id="password" class="form-input" placeholder="••••••••" required>
                            <button type="button" class="btn-toggle-pwd" id="toggle-password" aria-label="Toggle Password Visibility">
                                <svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg class="eye-closed" style="display:none;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9.88 9.88 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/><path d="M2 2l20 20"/></svg>
                            </button>
                        </div>
                        <div class="pwd-meter-container">
                            <div class="pwd-meter-bar" id="pwd-meter-bar"></div>
                        </div>
                    </div>

                    <div class="form-extra-row">
                        <label class="check-container">
                            <input type="checkbox" id="remember-me" checked>
                            <span class="checkmark"></span>
                            <span class="check-text">Ingat perangkat ini</span>
                        </label>
                    </div>

                    <button type="submit" class="btn-submit-action" id="submit-btn">
                        <span class="btn-text">Masuk ke Sistem</span>
                        <span class="btn-arrow">→</span>
                    </button>
                </form>

                <div class="demo-credential-box">
                    <span>Akun Demo: <b>admin@example.com</b> / <b>admin123</b></span>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>`;
}

// Helper Generator CSS Tiap Modul
function generateLoginCSS(m) {
  const fDef = FONTS[m.font] || FONTS['Inter'];
  const widget = WIDGET_REGISTRY[m.effectKey] || { css: '' };
  const r = parseInt(m.bgBody.slice(1, 3), 16);
  const g = parseInt(m.bgBody.slice(3, 5), 16);
  const b = parseInt(m.bgBody.slice(5, 7), 16);
  const bgCard = `rgba(${Math.min(255, r + 14)}, ${Math.min(255, g + 14)}, ${Math.min(255, b + 20)}, 0.94)`;

  return `:root {
    --bg-body: ${m.bgBody};
    --bg-card: ${bgCard};
    --accent: ${m.accent};
    --accent-glow: ${m.accent}35;
    --font-family: ${fDef.family};
    --text-main: #ffffff;
    --text-muted: #94a3b8;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-family);
    background-color: var(--bg-body);
    color: var(--text-main);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow-x: hidden;
}

.background-ambient {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: radial-gradient(circle at 20% 30%, var(--accent-glow) 0%, transparent 60%),
                radial-gradient(circle at 80% 80%, rgba(255,255,255,0.03) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
}

.split-layout-container {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 1080px;
    background: var(--bg-card);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 35px var(--accent-glow);
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    overflow: hidden;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    animation: layoutAppear 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes layoutAppear {
    from { opacity: 0; transform: translateY(20px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

.showcase-side {
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.04) 0%, rgba(0, 0, 0, 0.3) 100%);
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    padding: 44px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 28px;
}

.domain-tag {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.domain-badge {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-glow);
    padding: 6px 14px;
    border-radius: 20px;
    border: 1px solid var(--accent);
}

.module-code {
    font-size: 12px;
    color: var(--text-muted);
    font-family: monospace;
}

.brand-crest {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.icon-avatar {
    width: 60px;
    height: 60px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    box-shadow: 0 0 20px var(--accent-glow);
}

.brand-crest h2 {
    font-size: 28px;
    font-weight: 800;
    line-height: 1.25;
    color: var(--text-main);
    letter-spacing: -0.5px;
}

.feature-description {
    font-size: 14px;
    color: var(--text-muted);
    line-height: 1.6;
}

.functional-widget-wrap {
    width: 100%;
}

.trust-footer {
    font-size: 11.5px;
    color: var(--text-muted);
    line-height: 1.5;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    padding-top: 16px;
}

.form-side {
    padding: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.login-card {
    width: 100%;
    max-width: 380px;
    display: flex;
    flex-direction: column;
    gap: 22px;
}

.form-header {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.badge-pill {
    align-self: flex-start;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--accent);
    background: var(--accent-glow);
    padding: 4px 10px;
    border-radius: 6px;
}

.login-title {
    font-size: 24px;
    font-weight: 800;
    color: var(--text-main);
    letter-spacing: -0.5px;
}

.login-subtitle {
    font-size: 13.5px;
    color: var(--text-muted);
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-bottom: 14px;
}

.form-label {
    font-size: 13px;
    font-weight: 600;
    color: #e2e8f0;
}

.label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.link-forgot {
    font-size: 12px;
    color: var(--accent);
    text-decoration: none;
    font-weight: 600;
}

.link-forgot:hover {
    text-decoration: underline;
}

.input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 14px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.form-input {
    width: 100%;
    height: 48px;
    padding: 0 42px 0 42px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 12px;
    color: #ffffff;
    font-family: inherit;
    font-size: 14px;
    outline: none;
    transition: all 0.25s ease;
}

.form-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
}

.form-input.has-error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25) !important;
}

.btn-toggle-pwd {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-toggle-pwd:hover {
    color: var(--accent);
}

.pwd-meter-container {
    height: 3px;
    width: 100%;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 2px;
    margin-top: 6px;
    overflow: hidden;
}

.pwd-meter-bar {
    height: 100%;
    width: 0;
    transition: width 0.3s ease, background-color 0.3s ease;
}

.form-extra-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
}

.check-container {
    display: flex;
    align-items: center;
    position: relative;
    cursor: pointer;
    user-select: none;
}

.check-container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
}

.checkmark {
    width: 18px;
    height: 18px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 5px;
    margin-right: 10px;
    display: inline-block;
    position: relative;
    transition: all 0.2s ease;
}

.check-container:hover input ~ .checkmark {
    border-color: var(--accent);
}

.check-container input:checked ~ .checkmark {
    background-color: var(--accent);
    border-color: var(--accent);
}

.checkmark:after {
    content: "";
    position: absolute;
    display: none;
    left: 6px;
    top: 2px;
    width: 4px;
    height: 9px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
}

.check-container input:checked ~ .checkmark:after {
    display: block;
}

.check-text {
    font-size: 13px;
    color: var(--text-muted);
}

.btn-submit-action {
    width: 100%;
    height: 50px;
    background: var(--accent);
    color: #ffffff;
    border: none;
    border-radius: 12px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition: all 0.25s ease;
    box-shadow: 0 10px 25px var(--accent-glow);
}

.btn-submit-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px var(--accent-glow);
    filter: brightness(1.08);
}

.btn-submit-action:active {
    transform: translateY(0);
}

.alert-box {
    display: none;
    padding: 12px 14px;
    border-radius: 10px;
    font-size: 13px;
    line-height: 1.4;
    margin-bottom: 12px;
}

.alert-box.alert-error {
    background: rgba(239, 68, 68, 0.15);
    border: 1px solid rgba(239, 68, 68, 0.4);
    color: #fca5a5;
}

.alert-box.alert-success {
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #86efac;
}

.demo-credential-box {
    margin-top: 10px;
    padding: 10px 14px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px dashed rgba(255, 255, 255, 0.12);
    border-radius: 10px;
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
}

.demo-credential-box b {
    color: var(--accent);
}

@media (max-width: 900px) {
    .split-layout-container {
        grid-template-columns: 1fr;
        max-width: 480px;
    }
    .showcase-side {
        border-right: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        padding: 32px 24px;
    }
    .form-side {
        padding: 32px 24px;
    }
}

/* Custom Widget Styles */
${widget.css}
`;
}

// Helper Generator JS Tiap Modul
function generateLoginJS(m) {
  const widget = WIDGET_REGISTRY[m.effectKey] || { js: '' };

  return `document.addEventListener('DOMContentLoaded', () => {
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

            const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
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
    ${widget.js}
});`;
}

// Eksekusi Generate 100 Modul Fungsional
console.log('Memulai pembuatan 100 Modul Login Page Berbasis Fungsi Nyata dengan 100 Efek Berbeda...');

ALL_100_THEMES.forEach((m) => {
  const folderName = `Module ${m.id} - ${m.name}`;
  const folderPath = path.join(BASE_DIR, folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  fs.writeFileSync(path.join(folderPath, 'index.html'), generateLoginHTML(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'style.css'), generateLoginCSS(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'script.js'), generateLoginJS(m), 'utf8');
});

console.log('Semua 100 file HTML, CSS, dan JS berhasil diperbarui!');

// Simpan themes.json lengkap
fs.writeFileSync(path.join(BASE_DIR, 'themes.json'), JSON.stringify(ALL_100_THEMES, null, 2), 'utf8');
console.log('themes.json berhasil diperbarui dengan 100 tema terstandarisasi!');
