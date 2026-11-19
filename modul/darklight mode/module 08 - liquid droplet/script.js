/**
 * MODULE 08: LIQUID DROPLET - SCRIPT
 * Plug & Play Theme Switcher with Organic Liquid Ripple Animations
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'liquid-theme-pref';
    const toggleBtn = document.getElementById('themeToggle');
    const modeLabel = document.getElementById('modeLabel');

    function getInitialTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        if (modeLabel) {
            modeLabel.textContent = theme === 'dark' ? 'Cairan: Bioluminesen Gelap (Neon Indigo)' : 'Cairan: Nektar Terang (Honey Sun)';
        }

        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }

    function triggerRipple() {
        if (!toggleBtn) return;
        toggleBtn.classList.remove('rippling');
        void toggleBtn.offsetWidth; // Force reflow
        toggleBtn.classList.add('rippling');
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        triggerRipple();
        applyTheme(next);
    }

    applyTheme(getInitialTheme());

    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleTheme);
    }
})();
