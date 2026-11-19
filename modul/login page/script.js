document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('toggle-password');
    const loginContainer = document.querySelector('.login-container');

    const ADMIN_EMAIL = 'zantova@admin.com';
    const ADMIN_PASSWORD = 'zantova123';

    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.style.opacity = type === 'password' ? '0.6' : '1';
    });

    const errorMessage = document.createElement('p');
    errorMessage.classList.add('error-message');
    loginForm.insertBefore(errorMessage, document.querySelector('button'));

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        loginContainer.classList.remove('error');
        emailInput.classList.remove('input-error');
        passwordInput.classList.remove('input-error');
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';

        if (email === '' || password === '') {
            errorMessage.textContent = 'Email dan Password tidak boleh kosong!';
            errorMessage.classList.add('show');
            if (email === '') {
                emailInput.classList.add('input-error');
            }
            if (password === '') {
                passwordInput.classList.add('input-error');
            }
            loginContainer.classList.add('error');
            setTimeout(() => loginContainer.classList.remove('error'), 500);
            return;
        }

        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            loginContainer.classList.add('success');
            loginContainer.innerHTML = `
                <div class="success-message">
                    <div class="success-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    </div>
                    <h2>Login Berhasil!</h2>
                    <p>Selamat datang, Admin Zantova. Mengarahkan...</p>
                </div>
            `;

            setTimeout(() => {
                alert('Simulasi: Anda akan diarahkan ke halaman dasbor.');
            }, 3000);
        } else {
            errorMessage.textContent = 'Email atau Password salah!';
            errorMessage.classList.add('show');
            loginContainer.classList.add('error');
            emailInput.classList.add('input-error');
            passwordInput.classList.add('input-error');

            setTimeout(() => {
                loginContainer.classList.remove('error');
            }, 500);
        }
    });
});
