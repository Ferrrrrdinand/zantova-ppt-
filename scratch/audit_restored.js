const fs = require('fs');

console.log('=== RUNNING RESTORED ZANTOVA AUDIT & INTEGRITY SUITE ===\n');

const html = fs.readFileSync('index.html', 'utf8');

// 1. Slides count and titles
const slideMatches = html.match(/<section class="presentation-slide[^"]*"[^>]*data-title="([^"]*)"/g) || [];
console.log(`✓ Presentation Slides: ${slideMatches.length} / 22`);
if (slideMatches.length !== 22) {
    console.error('✗ Expected 22 slides, found:', slideMatches.length);
    process.exit(1);
}

slideMatches.forEach((m, idx) => {
    const titleMatch = m.match(/data-title="([^"]*)"/);
    console.log(`  Slide ${(idx + 1).toString().padStart(2, '0')}: ${titleMatch[1]}`);
});

// 2. Counter in HTML
const counterMatch = html.match(/<span id="totalSlideNum">(\d+)<\/span>/);
console.log(`\n✓ Slide counter totalSlideNum: ${counterMatch ? counterMatch[1] : 'NOT FOUND'} (Target: 22)`);
if (!counterMatch || counterMatch[1] !== '22') {
    console.error('✗ Slide counter totalSlideNum is not 22!');
    process.exit(1);
}

// 3. Tag balance
const openDivs = (html.match(/<div[\s>]/g) || []).length;
const closeDivs = (html.match(/<\/div>/g) || []).length;
console.log(`✓ Div balance: open=${openDivs}, close=${closeDivs}, diff=${openDivs - closeDivs}`);
if (openDivs !== closeDivs) {
    console.error('✗ Div tags unbalanced!');
    process.exit(1);
}

const openSec = (html.match(/<section[\s>]/g) || []).length;
const closeSec = (html.match(/<\/section>/g) || []).length;
console.log(`✓ Section balance: open=${openSec}, close=${closeSec}, diff=${openSec - closeSec}`);
if (openSec !== closeSec) {
    console.error('✗ Section tags unbalanced!');
    process.exit(1);
}

// 4. Critical Photo Upload & Audience Cam IDs
const photoUploadIds = [
    'laptopFileInput', 'btnWebcamLaptop', 'audienceQrImage', 'btnDemoSimulate', 'btnDeletePhotosSlide03',
    'finalPhoto1', 'finalPhoto2', 'finalCardSlot1', 'finalCardSlot2', 'finalName1', 'finalName2',
    'btnDeletePhotoSlot1', 'btnDeletePhotoSlot2', 'finalAudienceSpotlight',
    'giftLockedStage', 'giftUnlockedStage', 'giftCurrentCount', 'giftProgressBar',
    'slide21Questions'
];

let missingPhotoIds = 0;
photoUploadIds.forEach(id => {
    if (!html.includes(`id="${id}"`)) {
        console.error(`✗ Missing Photo/Audience ID: ${id}`);
        missingPhotoIds++;
    }
});
if (missingPhotoIds === 0) {
    console.log(`✓ All ${photoUploadIds.length} Photo Upload & Audience Cam IDs verified present!`);
} else {
    process.exit(1);
}

// 5. Critical Topbar & Remote IDs
const topbarAndRemoteIds = [
    'pptSyncPill', 'pptSyncText', 'pptSystemRuntime', 'pptRuntimeDisplay',
    'btnOpenAuthModal', 'authRoleIcon', 'authRoleLabel',
    'btnOpenRemoteTop', 'presenterRemoteModal', 'presenterRemoteQrImg', 'presenterRemoteDirectLink', 'btnCopyRemoteLink',
    'toggleLaser', 'toggleSpotlight', 'toggleDraw', 'triggerHype', 'toggleBlackout',
    'openStandbyLounge', 'toggleSound', 'soundIcon', 'toggleAutoplay', 'autoplayIcon',
    'openGrid', 'openHelp', 'toggleFullscreen', 'fsIcon', 'closePresentation',
    'presenterFxDock', 'fxDockToggleBtn', 'fxBtnLaser', 'fxBtnSpotlight', 'fxBtnDraw',
    'fxBtnClearDraw', 'fxBtnLoupe', 'fxBtnHype', 'fxBtnBlackout', 'fxBtnTransition',
    'fxBtnRemote', 'fxDockTimer', 'fxTimerDigits'
];

let missingTopbarIds = 0;
topbarAndRemoteIds.forEach(id => {
    if (!html.includes(`id="${id}"`)) {
        console.error(`✗ Missing Topbar/Remote ID: ${id}`);
        missingTopbarIds++;
    }
});
if (missingTopbarIds === 0) {
    console.log(`✓ All ${topbarAndRemoteIds.length} Topbar, Remote & FX Dock IDs verified present!`);
} else {
    process.exit(1);
}

// 6. Critical Slide 08 Video Showcase IDs
const videoShowcaseIds = [
    'slideVideoShowcase', 'videoCinemaFrame', 'deckMainVideo', 'deckVideoSource',
    'videoPosterOverlay', 'btnBigPlayVideo', 'videoCurrentTitle', 'videoCurrentStatus',
    'btnPlayPauseVideo', 'btnPlayPauseIcon', 'btnPlayPauseText', 'btnMuteVideo',
    'btnMuteIcon', 'btnMuteText', 'btnFullscreenVideo', 'btnResetVideoPlayer',
    'videoLocalFileInput', 'btnOpenVideoUrlPrompt'
];

let missingVideoIds = 0;
videoShowcaseIds.forEach(id => {
    if (!html.includes(`id="${id}"`)) {
        console.error(`✗ Missing Video ID: ${id}`);
        missingVideoIds++;
    }
});
if (missingVideoIds === 0) {
    console.log(`✓ All ${videoShowcaseIds.length} Slide 08 Video Showcase IDs verified present!`);
} else {
    process.exit(1);
}

console.log('\n🎉 AUDIT SUCCESS: All 22 slides, tags, video elements and interactive features 100% VERIFIED!');
