// Module 068 - International Stock Exchange Opening Bell Hammer
// Business Function Domain: Bagan Corporate & Enterprise

(function () {
  'use strict';

  const openingRoot = document.getElementById('opening-root');
  const mainContent = document.getElementById('main-content');
  const skipBtn = document.getElementById('opening-skip-btn');
  const replayBtn = document.getElementById('replay-btn');

  let autoDismissTimer = null;
  const ANIMATION_DURATION_MS = 2800;

  // Trigger Opening Animation
  function triggerOpening() {
    if (!openingRoot || !mainContent) return;

    if (autoDismissTimer) clearTimeout(autoDismissTimer);

    // Reset states
    openingRoot.classList.remove('dismissed');
    openingRoot.classList.add('opening-active');
    mainContent.classList.remove('revealed');

    // Run theme-specific widget logic if any
    // Stock Bell

    // Auto dismiss after animation duration
    autoDismissTimer = setTimeout(() => {
      dismissOpening();
    }, ANIMATION_DURATION_MS);
  }

  // Dismiss Opening and Reveal Main Content
  function dismissOpening() {
    if (!openingRoot || !mainContent) return;
    if (autoDismissTimer) clearTimeout(autoDismissTimer);

    openingRoot.classList.add('dismissed');
    mainContent.classList.add('revealed');

    // Dispatch Custom Event for external listeners
    document.dispatchEvent(new CustomEvent('openingCompleted', {
      detail: {
        moduleId: '068',
        title: 'International Stock Exchange Opening Bell Hammer',
        domain: 'Bagan Corporate & Enterprise'
      }
    }));
  }

  // Attach Event Listeners
  if (skipBtn) {
    skipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      dismissOpening();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      triggerOpening();
    });
  }

  // Expose Global APIs for plug-and-play integration
  window.triggerOpening = triggerOpening;
  window.dismissOpening = dismissOpening;

  // Auto-run on load
  document.addEventListener('DOMContentLoaded', () => {
    triggerOpening();
  });
})();
