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
            if (statusMsg) statusMsg.textContent = 'Tombol aksi navbar (3D Artist) diklik!';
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
    
      const cv = document.getElementById('nav-poly-cv');
      if (cv) {
        const ctx = cv.getContext('2d');
        let a = 0;
        function draw() {
          ctx.clearRect(0,0,cv.width,cv.height);
          ctx.strokeStyle = '#a855f7';
          ctx.strokeRect(6 + Math.sin(a)*4, 4, 16, 14);
          a += 0.05;
          requestAnimationFrame(draw);
        }
        draw();
      }
});