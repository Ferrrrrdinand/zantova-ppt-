document.addEventListener('DOMContentLoaded', async () => {
    let allThemes = [];
    let currentTheme = null;
    let currentCodeFile = 'html';
    let currentDomain = 'all';

    const gridEl = document.getElementById('module-cards-grid');
    const iframe = document.getElementById('master-preview-iframe');
    const stageTitle = document.getElementById('stage-active-title');
    const stageFolderPath = document.getElementById('stage-folder-path');
    const btnOpenTab = document.getElementById('btn-open-tab');
    const searchInput = document.getElementById('catalog-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const resultsCount = document.getElementById('results-count');
    const tabPills = document.querySelectorAll('.tab-pill');
    const vpBtns = document.querySelectorAll('.vp-btn');
    
    // Modal elements
    const codeModal = document.getElementById('code-modal');
    const openModalBtn = document.getElementById('open-code-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalModCode = document.getElementById('modal-mod-code');
    const modalModTitle = document.getElementById('modal-mod-title');
    const codeTabs = document.querySelectorAll('.code-tab');
    const modalCodeDisplay = document.getElementById('modal-code-display');
    const btnDoCopy = document.getElementById('btn-do-copy');
    const copyStatusText = document.getElementById('copy-status-text');

    // Load Themes Data
    try {
        const res = await fetch('themes.json');
        allThemes = await res.json();
    } catch (e) {
        console.error('Gagal memuat themes.json:', e);
    }

    if (!allThemes || allThemes.length === 0) {
        gridEl.innerHTML = '<p style="color:#ef4444; padding:20px;">Gagal memuat data tema.</p>';
        return;
    }

    // Set initial theme
    selectTheme(allThemes[0]);

    // Render Cards Grid
    function renderCards(list) {
        if (!gridEl) return;
        gridEl.innerHTML = '';

        if (list.length === 0) {
            gridEl.innerHTML = '<div style="grid-column: 1/-1; padding: 40px; text-align: center; color: #94a3b8;">Tidak ada modul yang cocok dengan pencarian Anda.</div>';
            resultsCount.textContent = 'Menampilkan 0 modul';
            return;
        }

        resultsCount.textContent = `Menampilkan ${list.length} dari ${allThemes.length} modul`;

        list.forEach(t => {
            const card = document.createElement('div');
            card.className = 'mod-card' + (currentTheme && currentTheme.id === t.id ? ' active' : '');
            card.dataset.id = t.id;

            card.innerHTML = `
                <div class="mod-card-top">
                    <span class="mod-code-tag">MOD-${t.id}</span>
                    <span class="mod-badge-pill" style="background: ${t.accent}20; color: ${t.accent}; border: 1px solid ${t.accent}40;">${t.badge}</span>
                </div>
                <div class="mod-card-body">
                    <div class="mod-icon-box" style="border-color: ${t.accent}40; box-shadow: 0 0 12px ${t.accent}20;">
                        <span>${t.icon}</span>
                    </div>
                    <div class="mod-info">
                        <h4>${t.name}</h4>
                        <span class="mod-domain-name">${t.domain}</span>
                    </div>
                </div>
                <div class="mod-card-footer">
                    <span class="mod-effect-tag">✨ ${t.effectKey}</span>
                    <span class="mod-btn-preview">Pratinjau ➔</span>
                </div>
            `;

            card.onclick = () => {
                selectTheme(t);
                // Highlight active card
                document.querySelectorAll('.mod-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            };

            gridEl.appendChild(card);
        });
    }

    function selectTheme(t) {
        currentTheme = t;
        const folderName = `Module ${t.id} - ${t.name}`;
        const encodedPath = encodeURIComponent(folderName) + '/index.html';

        if (iframe) iframe.src = encodedPath;
        if (stageTitle) stageTitle.textContent = `Module ${t.id} - ${t.name}`;
        if (stageFolderPath) stageFolderPath.textContent = folderName + '/';
        if (btnOpenTab) btnOpenTab.href = encodedPath;
    }

    // Filter by Domain Tab
    tabPills.forEach(tab => {
        tab.onclick = () => {
            tabPills.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            currentDomain = tab.dataset.domain;
            applyFilter();
        };
    });

    // Search Input
    if (searchInput) {
        searchInput.oninput = () => {
            const val = searchInput.value.trim();
            if (clearSearchBtn) clearSearchBtn.style.display = val ? 'block' : 'none';
            applyFilter();
        };
    }

    if (clearSearchBtn) {
        clearSearchBtn.onclick = () => {
            searchInput.value = '';
            clearSearchBtn.style.display = 'none';
            applyFilter();
            searchInput.focus();
        };
    }

    function applyFilter() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let filtered = allThemes;

        if (currentDomain !== 'all') {
            filtered = filtered.filter(t => t.domain === currentDomain);
        }

        if (query) {
            filtered = filtered.filter(t => 
                t.name.toLowerCase().includes(query) ||
                t.id.includes(query) ||
                t.badge.toLowerCase().includes(query) ||
                t.domain.toLowerCase().includes(query) ||
                t.effectKey.toLowerCase().includes(query)
            );
        }

        renderCards(filtered);
    }

    // Viewport resize controls
    vpBtns.forEach(btn => {
        btn.onclick = () => {
            vpBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (iframe) iframe.style.width = btn.dataset.width;
        };
    });

    // Code Modal Functions
    async function loadModuleCode(fileType) {
        if (!currentTheme) return;
        currentCodeFile = fileType;
        modalCodeDisplay.textContent = 'Memuat kode ' + fileType + '...';

        const folderName = `Module ${currentTheme.id} - ${currentTheme.name}`;
        const fileName = fileType === 'html' ? 'index.html' : (fileType === 'css' ? 'style.css' : 'script.js');
        const url = encodeURIComponent(folderName) + '/' + fileName;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('File tidak ditemukan');
            const code = await res.text();
            modalCodeDisplay.textContent = code;
        } catch (e) {
            modalCodeDisplay.textContent = 'Gagal memuat file: ' + e.message;
        }
    }

    if (openModalBtn) {
        openModalBtn.onclick = () => {
            if (!currentTheme) return;
            modalModCode.textContent = 'MOD-' + currentTheme.id;
            modalModTitle.textContent = currentTheme.name;
            copyStatusText.textContent = 'Siap disalin ke clipboard';
            codeModal.classList.add('show');
            loadModuleCode('html');
        };
    }

    if (closeModalBtn) {
        closeModalBtn.onclick = () => {
            codeModal.classList.remove('show');
        };
    }

    codeModal.onclick = (e) => {
        if (e.target === codeModal) codeModal.classList.remove('show');
    };

    codeTabs.forEach(ct => {
        ct.onclick = () => {
            codeTabs.forEach(t => t.classList.remove('active'));
            ct.classList.add('active');
            loadModuleCode(ct.dataset.file);
        };
    });

    if (btnDoCopy) {
        btnDoCopy.onclick = () => {
            const textToCopy = modalCodeDisplay.textContent;
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyStatusText.textContent = '✓ Berhasil disalin ke clipboard!';
                setTimeout(() => { copyStatusText.textContent = 'Siap disalin ke clipboard'; }, 3000);
            }).catch(err => {
                copyStatusText.textContent = 'Gagal menyalin: ' + err;
            });
        };
    }

    // Initial render
    renderCards(allThemes);
});