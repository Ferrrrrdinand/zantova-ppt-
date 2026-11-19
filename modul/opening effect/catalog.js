// Master Bagan Opening Effect Catalog Controller
(function () {
  'use strict';

  let allThemes = [];
  let allDomains = [];
  let currentTheme = null;
  let currentFilter = 'all';
  let searchQuery = '';
  let activeCodeLang = 'html';

  // DOM Elements
  const baganNav = document.getElementById('bagan-nav');
  const moduleList = document.getElementById('module-list');
  const moduleSearch = document.getElementById('module-search');
  const clearSearch = document.getElementById('clear-search');
  const categoryTitle = document.getElementById('active-category-title');
  const categoryCount = document.getElementById('active-category-count');

  // Preview elements
  const previewIframe = document.getElementById('preview-iframe');
  const iframeBox = document.getElementById('iframe-canvas-box');
  const currentBadge = document.getElementById('current-badge');
  const currentTitle = document.getElementById('current-title');
  const currentTagline = document.getElementById('current-tagline');
  const metaFolder = document.getElementById('meta-folder');
  const metaEffect = document.getElementById('meta-effect');
  const btnOpenTab = document.getElementById('btn-open-tab');
  const btnStageReplay = document.getElementById('btn-stage-replay');

  // Modal elements
  const codeModal = document.getElementById('code-modal');
  const btnCopyCode = document.getElementById('btn-copy-code');
  const modalClose = document.getElementById('modal-close');
  const codeViewer = document.getElementById('code-viewer');
  const btnClipboard = document.getElementById('btn-clipboard');
  const modalModuleTitle = document.getElementById('modal-module-title');

  // Load Data
  fetch('themes.json')
    .then(res => res.json())
    .then(data => {
      allDomains = data.domains || [];
      allThemes = data.themes || [];
      initApp();
    })
    .catch(err => {
      console.error('Gagal memuat themes.json:', err);
    });

  function initApp() {
    renderBaganNav();
    renderModuleList();
    if (allThemes.length > 0) {
      selectModule(allThemes[0]);
    }
    setupEvents();
  }

  // Render Bagan Navigation Tabs
  function renderBaganNav() {
    allDomains.forEach(domain => {
      const btn = document.createElement('button');
      btn.className = 'bagan-tab';
      btn.dataset.domain = domain.name;
      btn.innerHTML = `<span class="tab-icon">💼</span><span class="tab-name">${domain.name} (10)</span>`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.bagan-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = domain.name;
        categoryTitle.textContent = domain.name;
        renderModuleList();
      });
      baganNav.appendChild(btn);
    });

    // Reset All tab listener
    const allTab = baganNav.querySelector('[data-domain="all"]');
    if (allTab) {
      allTab.addEventListener('click', () => {
        document.querySelectorAll('.bagan-tab').forEach(t => t.classList.remove('active'));
        allTab.classList.add('active');
        currentFilter = 'all';
        categoryTitle.textContent = 'Semua Modul Opening Effect';
        renderModuleList();
      });
    }
  }

  // Render Filtered Module List
  function renderModuleList() {
    moduleList.innerHTML = '';
    
    const filtered = allThemes.filter(theme => {
      const matchFilter = (currentFilter === 'all' || theme.domain === currentFilter);
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q || (
        theme.num.includes(q) ||
        theme.title.toLowerCase().includes(q) ||
        theme.domain.toLowerCase().includes(q) ||
        theme.desc.toLowerCase().includes(q) ||
        theme.effectKey.toLowerCase().includes(q)
      );
      return matchFilter && matchSearch;
    });

    categoryCount.textContent = `${filtered.length} Tema`;

    if (filtered.length === 0) {
      moduleList.innerHTML = '<div style="padding: 24px; text-align: center; color: #94a3b8; font-size: 12px;">Tidak ada modul yang cocok dengan pencarian.</div>';
      return;
    }

    filtered.forEach(theme => {
      const card = document.createElement('div');
      card.className = 'module-card';
      if (currentTheme && currentTheme.id === theme.id) {
        card.classList.add('active');
      }

      card.innerHTML = `
        <div class="card-top-row">
          <span class="card-num-pill">MOD-${theme.num}</span>
          <span class="card-domain-pill">${theme.badge}</span>
        </div>
        <div class="card-item-title">${theme.title}</div>
        <div class="card-item-desc">${theme.tagline}</div>
      `;

      card.addEventListener('click', () => {
        selectModule(theme);
      });

      moduleList.appendChild(card);
    });
  }

  // Select and Preview Module
  function selectModule(theme) {
    currentTheme = theme;

    // Highlight active card
    document.querySelectorAll('.module-card').forEach(card => {
      card.classList.remove('active');
    });
    const activeCards = Array.from(document.querySelectorAll('.module-card'));
    const target = activeCards.find(c => c.querySelector('.card-num-pill') && c.querySelector('.card-num-pill').textContent === `MOD-${theme.num}`);
    if (target) target.classList.add('active');

    // Update Toolbar Meta
    currentBadge.textContent = `${theme.domain} • ${theme.badge}`;
    currentTitle.textContent = `Module ${theme.num} - ${theme.title}`;
    currentTagline.textContent = theme.tagline;
    metaFolder.textContent = `Folder: ${theme.folderName}`;
    metaEffect.textContent = `Effect: ${theme.effectKey}`;

    const folderEncoded = encodeURIComponent(theme.folderName);
    const targetUrl = `${folderEncoded}/index.html`;
    previewIframe.src = targetUrl;
    btnOpenTab.href = targetUrl;
  }

  // Setup Event Listeners
  function setupEvents() {
    // Search
    moduleSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearSearch.style.display = searchQuery ? 'block' : 'none';
      renderModuleList();
    });

    clearSearch.addEventListener('click', () => {
      moduleSearch.value = '';
      searchQuery = '';
      clearSearch.style.display = 'none';
      renderModuleList();
    });

    // Viewport switch
    document.querySelectorAll('.vp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const vp = btn.dataset.vp;
        iframeBox.className = 'iframe-canvas-box';
        if (vp === 'tablet') iframeBox.classList.add('vp-tablet');
        if (vp === 'mobile') iframeBox.classList.add('vp-mobile');
      });
    });

    // Replay Stage
    btnStageReplay.addEventListener('click', () => {
      if (previewIframe && previewIframe.contentWindow) {
        if (typeof previewIframe.contentWindow.triggerOpening === 'function') {
          previewIframe.contentWindow.triggerOpening();
        } else {
          previewIframe.src = previewIframe.src;
        }
      }
    });

    // Salin Kode Modal
    btnCopyCode.addEventListener('click', openCodeModal);
    modalClose.addEventListener('click', closeCodeModal);
    codeModal.addEventListener('click', (e) => {
      if (e.target === codeModal) closeCodeModal();
    });

    // Code Tabs
    document.querySelectorAll('.code-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCodeLang = tab.dataset.lang;
        loadModuleCode();
      });
    });

    // Clipboard Copy
    btnClipboard.addEventListener('click', () => {
      const code = codeViewer.textContent;
      navigator.clipboard.writeText(code).then(() => {
        const origText = btnClipboard.innerHTML;
        btnClipboard.innerHTML = '<span>✓</span> Berhasil Disalin!';
        btnClipboard.style.background = '#10b981';
        setTimeout(() => {
          btnClipboard.innerHTML = origText;
          btnClipboard.style.background = '';
        }, 2000);
      });
    });
  }

  function openCodeModal() {
    if (!currentTheme) return;
    modalModuleTitle.textContent = `Kode: Module ${currentTheme.num} - ${currentTheme.title}`;
    codeModal.classList.add('active');
    loadModuleCode();
  }

  function closeCodeModal() {
    codeModal.classList.remove('active');
  }

  function loadModuleCode() {
    if (!currentTheme) return;
    codeViewer.textContent = 'Memuat kode modul...';

    let fileName = 'index.html';
    if (activeCodeLang === 'css') fileName = 'style.css';
    if (activeCodeLang === 'js') fileName = 'script.js';

    const fileUrl = `${encodeURIComponent(currentTheme.folderName)}/${fileName}`;
    fetch(fileUrl)
      .then(res => res.text())
      .then(text => {
        codeViewer.textContent = text;
      })
      .catch(err => {
        codeViewer.textContent = `Gagal memuat file ${fileName}: ${err.message}`;
      });
  }

  // Global Guide Modal Helpers
  window.openGuideModal = function () {
    document.getElementById('guide-modal').classList.add('active');
  };

  window.closeGuideModal = function () {
    document.getElementById('guide-modal').classList.remove('active');
  };
})();
