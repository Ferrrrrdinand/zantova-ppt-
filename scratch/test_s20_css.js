const fs = require('fs');

// Baca CSS yang ada
let css = fs.readFileSync('style.css', 'utf8');

const s20Rules = `
/* =========================================================
   OPTIMASI PRESISI SLIDE 20 (ANTI-TERPOTONG / 100% FIT 16:9)
   ========================================================= */
.presentation-slide[data-title*="Kemitraan"],
#slide20Partnership {
    padding: clamp(6px, 1.2vh, 14px) clamp(16px, 2.5vw, 40px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .slide-inner,
#slide20Partnership .slide-inner {
    max-height: calc(100vh - 120px);
    height: auto;
    justify-content: flex-start;
    margin: auto;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: thin;
    scrollbar-color: rgba(139, 92, 246, 0.35) transparent;
}

.presentation-slide[data-title*="Kemitraan"] .slide-header,
#slide20Partnership .slide-header {
    margin-bottom: clamp(6px, 1vh, 10px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .section-number-pill,
#slide20Partnership .section-number-pill {
    padding: 2px 8px !important;
    font-size: 9px !important;
    margin-bottom: 2px !important;
}

.presentation-slide[data-title*="Kemitraan"] .slide-heading,
#slide20Partnership .slide-heading {
    font-size: clamp(19px, 2.2vh, 25px) !important;
    margin-bottom: 2px !important;
}

.presentation-slide[data-title*="Kemitraan"] .slide-subheading,
#slide20Partnership .slide-subheading {
    font-size: clamp(10.5px, 1.15vh, 12px) !important;
    margin-bottom: 0 !important;
    line-height: 1.3 !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-audience-spotlight,
#slide20Partnership .ask-audience-spotlight {
    padding: clamp(8px, 1.1vh, 12px) clamp(12px, 1.5vw, 16px) !important;
    margin-bottom: clamp(6px, 1vh, 10px) !important;
    border-radius: 14px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-locked-stage,
#slide20Partnership .gift-locked-stage {
    gap: 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-locked-header .spotlight-badge,
#slide20Partnership .gift-locked-header .spotlight-badge {
    font-size: 9px !important;
    padding: 2px 8px !important;
    margin-bottom: 2px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-locked-header .spotlight-title,
#slide20Partnership .gift-locked-header .spotlight-title {
    font-size: clamp(12.5px, 1.4vh, 14px) !important;
    margin-bottom: 2px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-locked-header .spotlight-subtitle,
#slide20Partnership .gift-locked-header .spotlight-subtitle {
    font-size: clamp(10px, 1.1vh, 11px) !important;
    line-height: 1.25 !important;
    margin: 0 !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-interactive-grid,
#slide20Partnership .gift-interactive-grid {
    grid-template-columns: 1fr clamp(200px, 20vw, 240px) !important;
    gap: clamp(8px, 1vw, 14px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-box-card,
#slide20Partnership .gift-box-card {
    padding: clamp(6px, 1vh, 10px) clamp(10px, 1.2vw, 14px) !important;
    gap: clamp(8px, 1.2vw, 14px) !important;
    border-radius: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-box-visual,
#slide20Partnership .gift-box-visual {
    width: clamp(52px, 6vh, 64px) !important;
    height: clamp(52px, 6vh, 64px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-emoji,
#slide20Partnership .gift-emoji {
    font-size: clamp(30px, 3.8vh, 38px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-lock-badge,
#slide20Partnership .gift-lock-badge {
    width: 20px !important;
    height: 20px !important;
    font-size: 10px !important;
    bottom: -2px !important;
    right: -4px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-meter-details,
#slide20Partnership .gift-meter-details {
    gap: 3px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-meter-title,
#slide20Partnership .gift-meter-title {
    font-size: 9px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-count-val,
#slide20Partnership .gift-count-val {
    font-size: clamp(20px, 2.4vh, 24px) !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-count-target,
#slide20Partnership .gift-count-target {
    font-size: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-heart-pulse,
#slide20Partnership .gift-heart-pulse {
    font-size: 16px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-progress-track,
#slide20Partnership .gift-progress-track {
    height: 6px !important;
    margin: 2px 0 !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-status-label,
#slide20Partnership .gift-status-label {
    font-size: 9.5px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-presenter-actions,
#slide20Partnership .gift-presenter-actions {
    gap: 5px !important;
    margin-top: 3px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-ctrl-btn,
#slide20Partnership .gift-ctrl-btn {
    padding: 2px 7px !important;
    font-size: 9.5px !important;
    border-radius: 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-qr-card,
#slide20Partnership .gift-qr-card {
    padding: 6px 10px !important;
    gap: 3px !important;
    border-radius: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-qr-inner,
#slide20Partnership .gift-qr-inner {
    width: clamp(58px, 6.8vh, 72px) !important;
    height: clamp(58px, 6.8vh, 72px) !important;
    padding: 3px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-qr-pill,
#slide20Partnership .gift-qr-pill {
    font-size: 8px !important;
    padding: 1px 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-qr-desc,
#slide20Partnership .gift-qr-desc {
    font-size: 9px !important;
    line-height: 1.2 !important;
    margin: 0 !important;
}

.presentation-slide[data-title*="Kemitraan"] .direct-hearts-link,
#slide20Partnership .direct-hearts-link {
    font-size: 9px !important;
    margin-top: 1px !important;
}

.presentation-slide[data-title*="Kemitraan"] .btn-configure-qr-host,
#slide20Partnership .btn-configure-qr-host {
    font-size: 8px !important;
    padding: 1px 5px !important;
    margin-top: 1px !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-closing-stage,
#slide20Partnership .ask-closing-stage {
    display: grid !important;
    grid-template-columns: 1.3fr 0.7fr !important;
    gap: clamp(8px, 1.2vw, 14px) !important;
    align-items: stretch !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-looking-card,
#slide20Partnership .ask-looking-card {
    padding: clamp(8px, 1.2vh, 12px) clamp(10px, 1.5vw, 16px) !important;
    border-radius: 12px !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-looking-title,
#slide20Partnership .ask-looking-title {
    font-size: 9.5px !important;
    margin-bottom: 4px !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-looking-list,
#slide20Partnership .ask-looking-list {
    margin: 0 0 6px 0 !important;
    gap: 3px !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-looking-list li,
#slide20Partnership .ask-looking-list li {
    font-size: clamp(10px, 1.05vh, 11.5px) !important;
    gap: 5px !important;
    line-height: 1.3 !important;
}

.presentation-slide[data-title*="Kemitraan"] .hero-buttons,
#slide20Partnership .hero-buttons {
    margin-top: 6px !important;
    gap: 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .hero-buttons .button,
#slide20Partnership .hero-buttons .button {
    font-size: 10px !important;
    padding: 4px 10px !important;
    border-radius: 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-contact-card,
#slide20Partnership .ask-contact-card {
    padding: clamp(8px, 1.2vh, 12px) clamp(8px, 1vw, 12px) !important;
    border-radius: 12px !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
}

.presentation-slide[data-title*="Kemitraan"] .closing-social-qr-row,
#slide20Partnership .closing-social-qr-row {
    gap: 6px !important;
    margin-bottom: 4px !important;
}

.presentation-slide[data-title*="Kemitraan"] .social-qr-item,
#slide20Partnership .social-qr-item {
    padding: 3px 5px !important;
    border-radius: 6px !important;
    gap: 2px !important;
}

.presentation-slide[data-title*="Kemitraan"] .social-qr-item .qr-placeholder-box,
#slide20Partnership .social-qr-item .qr-placeholder-box {
    width: clamp(42px, 5vh, 52px) !important;
    height: clamp(42px, 5vh, 52px) !important;
    padding: 3px !important;
    border-radius: 6px !important;
}

.presentation-slide[data-title*="Kemitraan"] .social-qr-item span,
#slide20Partnership .social-qr-item span {
    font-size: 7.5px !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-contact-card h4,
#slide20Partnership .ask-contact-card h4 {
    font-size: 13px !important;
    margin-bottom: 0 !important;
}

.presentation-slide[data-title*="Kemitraan"] .ask-contact-card div[style*="CIPTAKAN"],
#slide20Partnership .ask-contact-card div[style*="CIPTAKAN"] {
    font-size: 8px !important;
    letter-spacing: 0.12em !important;
    margin-bottom: 3px !important;
}

.presentation-slide[data-title*="Kemitraan"] .contact-meta-links,
#slide20Partnership .contact-meta-links {
    gap: 1.5px !important;
    font-size: 9.5px !important;
    line-height: 1.25 !important;
}

/* Tahap Unlocked */
.presentation-slide[data-title*="Kemitraan"] .gift-unlocked-banner,
#slide20Partnership .gift-unlocked-banner {
    padding: 8px 14px !important;
    margin-bottom: 10px !important;
    border-radius: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .unlocked-fanfare-icon,
#slide20Partnership .unlocked-fanfare-icon {
    font-size: 26px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-unlocked-banner .spotlight-title,
#slide20Partnership .gift-unlocked-banner .spotlight-title {
    font-size: 13px !important;
    margin-bottom: 1px !important;
}

.presentation-slide[data-title*="Kemitraan"] .gift-unlocked-banner .spotlight-subtitle,
#slide20Partnership .gift-unlocked-banner .spotlight-subtitle {
    font-size: 10px !important;
}

.presentation-slide[data-title*="Kemitraan"] .audience-photos-grid,
#slide20Partnership .audience-photos-grid {
    gap: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .audience-photo-card,
#slide20Partnership .audience-photo-card {
    padding: 8px 12px !important;
    gap: 12px !important;
    border-radius: 12px !important;
}

.presentation-slide[data-title*="Kemitraan"] .audience-photo-frame,
#slide20Partnership .audience-photo-frame {
    width: 58px !important;
    height: 58px !important;
    border-radius: 10px !important;
}

.presentation-slide[data-title*="Kemitraan"] .audience-name,
#slide20Partnership .audience-name {
    font-size: 12.5px !important;
}

.presentation-slide[data-title*="Kemitraan"] .audience-meta,
#slide20Partnership .audience-meta {
    font-size: 9.5px !important;
}
`;

console.log('CSS rules generated, length:', s20Rules.length);
