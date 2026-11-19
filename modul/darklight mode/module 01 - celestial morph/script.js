/**
 * MODULE 01: CELESTIAL MORPH - SCRIPT
 * Plug & Play Theme Switcher with LocalStorage and System Preference Detection
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'site-theme-preference';
    const toggleBtn = document.getElementById('themeToggle');
    const modeLabel = document.getElementById('modeLabel');

    // 1. Get saved theme or system preference
    function getInitialTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        if (savedTheme === 'light' || savedTheme === 'dark') {
            return savedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    // 2. Apply theme to <html> and update label
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        if (modeLabel) {
            modeLabel.textContent = theme === 'dark' ? 'Mode Gelap Aktif' : 'Mode Terang Aktif';
        }

        // Dispatch custom event for easy integration in host apps
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }

    // 3. Toggle action
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // 4. Initialize
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleTheme);
    }

    // 5. Listen for OS theme preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
})();
