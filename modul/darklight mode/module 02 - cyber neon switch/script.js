/**
 * MODULE 02: CYBER NEON SWITCH - SCRIPT
 * Plug & Play Theme Switcher for Cyber / Tech / Web3 Sites
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'cyber-theme-pref';
    const toggleBtn = document.getElementById('themeToggle');
    const modeLabel = document.getElementById('modeLabel');

    function getInitialTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
        return 'dark'; // Cyberpunk defaults to dark
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        if (modeLabel) {
            modeLabel.textContent = theme === 'dark' ? 'DARK_CYBER_V2' : 'LIGHT_SOLAR_V1';
        }

        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    }

    applyTheme(getInitialTheme());

    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleTheme);
    }
})();
