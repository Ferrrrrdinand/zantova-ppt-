/**
 * DARKLIGHT MODE COMMERCIAL HUB - SCRIPT
 * Manages live preview switching, reloading, and fullscreen preview links
 */

document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const previewFrame = document.getElementById('previewFrame');
    const currentModuleName = document.getElementById('currentModuleName');
    const currentCategory = document.getElementById('currentCategory');
    const reloadFrameBtn = document.getElementById('reloadFrameBtn');
    const openTabLink = document.getElementById('openTabLink');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            const src = item.getAttribute('data-src');
            const num = item.getAttribute('data-num');
            const cat = item.getAttribute('data-cat');
            const title = item.querySelector('.item-title').textContent;

            if (previewFrame) previewFrame.src = src;
            if (currentModuleName) currentModuleName.textContent = `Module ${num}: ${title}`;
            if (currentCategory) currentCategory.textContent = cat;
            if (openTabLink) openTabLink.href = src;
        });
    });

    if (reloadFrameBtn && previewFrame) {
        reloadFrameBtn.addEventListener('click', () => {
            const currentSrc = previewFrame.src;
            previewFrame.src = '';
            setTimeout(() => {
                previewFrame.src = currentSrc;
            }, 60);
        });
    }
});
