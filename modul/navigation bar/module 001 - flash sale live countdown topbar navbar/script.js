document.addEventListener('DOMContentLoaded', () => {
    const navbarRoot = document.getElementById('navbar-root');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navCtaBtn = document.getElementById('nav-cta-btn');
    const statusMsg = document.getElementById('testing-status-msg');
    const btnDemoAction = document.getElementById('btn-toggle-demo-cart');
    const btnMobileDemo = document.getElementById('btn-toggle-mobile-demo');

    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbarRoot.classList.add('is-scrolled');
        } else {
            navbarRoot.classList.remove('is-scrolled');
        }
    });

    // Mobile Hamburger Toggle
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
            if (statusMsg) {
                statusMsg.textContent = mobileDrawer.classList.contains('open') ? 'Drawer menu mobile terbuka.' : 'Drawer menu mobile ditutup.';
            }
        });
    }

    // CTA Button Click Simulation
    if (navCtaBtn) {
        navCtaBtn.addEventListener('click', () => {
            if (statusMsg) statusMsg.textContent = 'Tombol aksi navbar (Flash Sale) diklik!';
            navCtaBtn.style.transform = 'scale(0.95)';
            setTimeout(() => { navCtaBtn.style.transform = 'none'; }, 150);
        });
    }

    if (btnDemoAction && navCtaBtn) {
        btnDemoAction.addEventListener('click', () => {
            navCtaBtn.click();
        });
    }

    if (btnMobileDemo && mobileToggle) {
        btnMobileDemo.addEventListener('click', () => {
            mobileToggle.click();
        });
    }

    // Dynamic Effect Specific Logic
    
      const cdEl = document.getElementById('nav-cd-val');
      let totalSec = 3 * 3600 + 45 * 60 + 20;
      setInterval(() => {
        if (totalSec > 0) totalSec--;
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        if (cdEl) cdEl.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      }, 1000);
});