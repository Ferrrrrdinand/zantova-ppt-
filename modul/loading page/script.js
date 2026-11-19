/**
 * 5-IN-1 LOADING TEMPLATES - SHOWCASE HUB SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
    const tplButtons = document.querySelectorAll('.tpl-btn');
    const iframe = document.getElementById('previewIframe');
    const currentTitle = document.getElementById('currentTitle');
    const currentBadge = document.getElementById('currentBadge');
    const reloadPreviewBtn = document.getElementById('reloadPreviewBtn');
    const openTabBtn = document.getElementById('openTabBtn');

    tplButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tplButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const src = btn.getAttribute('data-src');
            const badge = btn.getAttribute('data-badge');
            const name = btn.querySelector('.tpl-name').textContent;

            if (iframe) iframe.src = src;
            if (currentTitle) currentTitle.textContent = name;
            if (currentBadge) currentBadge.textContent = badge;
            if (openTabBtn) openTabBtn.href = src;
        });
    });

    if (reloadPreviewBtn && iframe) {
        reloadPreviewBtn.addEventListener('click', () => {
            const currentSrc = iframe.src;
            iframe.src = '';
            setTimeout(() => {
                iframe.src = currentSrc;
            }, 80);
        });
    }
});