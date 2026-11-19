/**
 * MODULE 06: ECLIPSE CORONA - SCRIPT
 * Plug & Play Theme Switcher with Cosmic Eclipse Animation
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'eclipse-theme-pref';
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
            modeLabel.textContent = theme === 'dark' ? 'Fase: Total Eclipse (Gelap)' : 'Fase: Solar Radiance (Terang)';
        }

        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    }

    applyTheme(getInitialTheme());

    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleTheme);
    }
})();
