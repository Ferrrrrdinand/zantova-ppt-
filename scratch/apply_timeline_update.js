const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const timelineUpdates = [
    // 1. SLIDE 01 COVER META PILL
    {
        name: 'Slide 01 Status Pill',
        search: `<span class="meta-pill"><span class="bullet-purple"></span> [STATUS] Tahap MVP / Pra-Peluncuran</span>`,
        replace: `<span class="meta-pill"><span class="bullet-purple"></span> [STATUS] Perancangan (2026) ➔ Target Website Live (Paling Lambat 2027)</span>`
    },

    // 2. SLIDE 09 & SECTION 5W1H (WHEN - KAPAN)
    {
        name: 'Slide 09 & Web 5W1H WHEN desc',
        search: `Tahun 2026 uji coba awal & peluncuran pertama, tahun 2027 dibuka untuk umum, hingga tahun 2028+ siap menjangkau pasar internasional.`,
        replace: `Berawal dari awal tahun 2026 (perancangan &amp; riset), hingga kini bersiap meluncurkan, dengan target paling lambat tahun 2027 website resmi sudah live ke publik, dan berlanjut ke ekspansi 2028+.`
    },

    // 3. SLIDE 16 & SECTION PROFITABILITAS (4 TAHAP MENUJU UNTUNG)
    {
        name: 'Slide 16 Fase 1',
        search: `<span class="phase-step-tag">FASE 1 • BULAN 1–6</span>
                                    <h4 class="phase-step-title">Peluncuran &amp; Uji Coba</h4>
                                    <p class="phase-step-milestone">Rilis 100 karya perdana (@Rp 10 rb). Target 2.000 transaksi awal dan mengumpulkan 250 kreator perintis.</p>
                                    <span class="phase-step-status status-burn">Fokus Uji Coba Pasar</span>`,
        replace: `<span class="phase-step-tag">FASE 1 • AWAL 2026</span>
                                    <h4 class="phase-step-title">Perancangan &amp; Uji Coba</h4>
                                    <p class="phase-step-milestone">Perancangan ide, rilis 100 karya prototipe (@Rp 10 rb), dan kurasi 250 kreator perintis awal.</p>
                                    <span class="phase-step-status status-burn">Perancangan &amp; Riset MVP</span>`
    },
    {
        name: 'Slide 16 Fase 2',
        search: `<span class="phase-step-tag">FASE 2 • BULAN 7–12</span>
                                    <h4 class="phase-step-title">Mulai Hasilkan Pendapatan</h4>
                                    <p class="phase-step-milestone">Target 15.000 karya terjual/bln (Omset Rp 150 Jt/bln). Pendapatan sudah menutup 50% biaya server &amp; operasional.</p>
                                    <span class="phase-step-status status-traction">Penjualan Mulai Naik</span>`,
        replace: `<span class="phase-step-tag">FASE 2 • PALING LAMBAT 2027</span>
                                    <h4 class="phase-step-title">Peluncuran Website Resmi</h4>
                                    <p class="phase-step-milestone">Website resmi live ke publik. Target 15.000 transaksi/bln (Omset Rp 150 Jt/bln), menutup 50% biaya server.</p>
                                    <span class="phase-step-status status-traction">Website Resmi Live</span>`
    },
    {
        name: 'Slide 16 Fase 4',
        search: `<span class="phase-step-tag">FASE 4 • BULAN 19+</span>`,
        replace: `<span class="phase-step-tag">FASE 4 • BULAN 19+ (2028+)</span>`
    },

    // 4. SLIDE 19 & SECTION TRAKSI
    {
        name: 'Slide 19 & Section Traksi Banner',
        search: `<div class="stage-indicator-banner">
                            <div class="stage-tag-group">
                                <span class="stage-pulse-dot"></span>
                                <span class="stage-name">FASE SAAT INI: TAHAP PENGUJIAN AWAL &amp; VALIDASI PASAR</span>
                            </div>
                            <div style="font-family: var(--font-mono); font-size: 11px; color: var(--cyan);">
                                TARGET PELUNCURAN RESMI: 2026-2027
                            </div>
                        </div>`,
        replace: `<div class="stage-indicator-banner">
                            <div class="stage-tag-group">
                                <span class="stage-pulse-dot"></span>
                                <span class="stage-name">FASE SAAT INI: PERANCANGAN (AWAL 2026) ➔ KINI BERSIAP MELUNCURKAN</span>
                            </div>
                            <div style="font-family: var(--font-mono); font-size: 11px; color: var(--cyan);">
                                TARGET WEBSITE LIVE: PALING LAMBAT 2027
                            </div>
                        </div>`
    },
    {
        name: 'Section Traksi Banner (web)',
        search: `<div class="stage-indicator-banner">
                        <div class="stage-tag-group">
                            <span class="stage-pulse-dot"></span>
                            <span class="stage-name">FASE SAAT INI: TAHAP PENGUJIAN AWAL &amp; VALIDASI PASAR</span>
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 11px; color: var(--cyan);">
                            TARGET PELUNCURAN RESMI: 2026-2027
                        </div>
                    </div>`,
        replace: `<div class="stage-indicator-banner">
                        <div class="stage-tag-group">
                            <span class="stage-pulse-dot"></span>
                            <span class="stage-name">FASE SAAT INI: PERANCANGAN (AWAL 2026) ➔ KINI BERSIAP MELUNCURKAN</span>
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 11px; color: var(--cyan);">
                            TARGET WEBSITE LIVE: PALING LAMBAT 2027
                        </div>
                    </div>`
    },
    {
        name: 'Slide 19 Tonggak Validasi (Deck)',
        search: `<div class="validation-milestones-track">
                            <div class="v-track-title">TONGGAK VALIDASI YANG SEDANG BERJALAN:</div>
                            <div class="v-steps-row">
                                <div class="v-step-item">
                                    <span>01</span>
                                    <div>Wawancara mendalam dengan 200+ kreator untuk memahami kendala nyata yang mereka hadapi.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>02</span>
                                    <div>Menuntaskan pembuatan sistem platform dan tampilan website yang nyaman digunakan.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>03</span>
                                    <div>Uji coba tertutup bersama kelompok 250 kreator perintis terpilih.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>04</span>
                                    <div>Mempersiapkan peluncuran terbuka untuk umum pada kuartal mendatang.</div>
                                </div>
                            </div>
                        </div>`,
        replace: `<div class="validation-milestones-track">
                            <div class="v-track-title">TONGGAK PERJALANAN &amp; VALIDASI PLATFORM:</div>
                            <div class="v-steps-row">
                                <div class="v-step-item">
                                    <span>01</span>
                                    <div><strong>Awal 2026:</strong> Riset mendalam &amp; wawancara 200+ kreator untuk perancangan fondasi platform.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>02</span>
                                    <div><strong>Pertengahan 2026:</strong> Menuntaskan prototipe sistem dan arsitektur website yang terstandarisasi.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>03</span>
                                    <div><strong>Sekarang:</strong> Uji coba tertutup &amp; kurasi 250+ kreator perintis, bersiap untuk peluncuran.</div>
                                </div>
                                <div class="v-step-item">
                                    <span>04</span>
                                    <div><strong>Paling Lambat 2027:</strong> Peluncuran resmi website ZANTOVA secara terbuka untuk publik.</div>
                                </div>
                            </div>
                        </div>`
    },
    {
        name: 'Section Traksi Tonggak Validasi (Web)',
        search: `<div class="validation-milestones-track">
                        <div class="v-track-title">TONGGAK VALIDASI YANG SEDANG BERJALAN:</div>
                        <div class="v-steps-row">
                            <div class="v-step-item">
                                <span>01</span>
                                <div>Wawancara mendalam dengan 200+ kreator untuk memahami kendala nyata yang mereka hadapi.</div>
                            </div>
                            <div class="v-step-item">
                                <span>02</span>
                                <div>Menuntaskan pembuatan sistem platform dan tampilan website yang nyaman digunakan.</div>
                            </div>
                            <div class="v-step-item">
                                <span>03</span>
                                <div>Uji coba tertutup bersama kelompok 250 kreator perintis terpilih.</div>
                            </div>
                            <div class="v-step-item">
                                <span>04</span>
                                <div>Mempersiapkan peluncuran terbuka untuk umum pada kuartal mendatang.</div>
                            </div>
                        </div>
                    </div>`,
        replace: `<div class="validation-milestones-track">
                        <div class="v-track-title">TONGGAK PERJALANAN &amp; VALIDASI PLATFORM:</div>
                        <div class="v-steps-row">
                            <div class="v-step-item">
                                <span>01</span>
                                <div><strong>Awal 2026:</strong> Riset mendalam &amp; wawancara 200+ kreator untuk perancangan fondasi platform.</div>
                            </div>
                            <div class="v-step-item">
                                <span>02</span>
                                <div><strong>Pertengahan 2026:</strong> Menuntaskan prototipe sistem dan arsitektur website yang terstandarisasi.</div>
                            </div>
                            <div class="v-step-item">
                                <span>03</span>
                                <div><strong>Sekarang:</strong> Uji coba tertutup &amp; kurasi 250+ kreator perintis, bersiap untuk peluncuran.</div>
                            </div>
                            <div class="v-step-item">
                                <span>04</span>
                                <div><strong>Paling Lambat 2027:</strong> Peluncuran resmi website ZANTOVA secara terbuka untuk publik.</div>
                            </div>
                        </div>
                    </div>`
    },

    // 5. SLIDE 20: ROADMAP 4 TAHAP (DECK)
    {
        name: 'Slide 20 Roadmap (Deck)',
        search: `<!-- PETA JALAN 4 TAHAP -->
                        <div class="roadmap-lean-track">
                            <div class="road-step-card">
                                <div class="road-badge">2026</div>
                                <div class="road-phase">FASE 01 / MVP</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Fondasi &amp; Validasi</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Pengujian sistem bersama 250+ kreator perintis pertama.</p>
                            </div>

                            <div class="road-step-card active-road">
                                <div class="road-badge active-badge">2027</div>
                                <div class="road-phase">FASE 02 / TRAKSI</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Marketplace Terbuka</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Platform dibuka untuk umum dengan target 10.000+ pengguna aktif.</p>
                            </div>

                            <div class="road-step-card">
                                <div class="road-badge">2028</div>
                                <div class="road-phase">FASE 03 / SKALA</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekspansi Bisnis (B2B)</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Kerjasama lisensi skala besar untuk kantor, agensi, dan Asia Tenggara.</p>
                            </div>

                            <div class="road-step-card">
                                <div class="road-badge">2029+</div>
                                <div class="road-phase">FASE 04 / EKOSISTEM</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekosistem Mandiri</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Menjadi platform nomor satu pilihan kreator untuk berkarya dan berbisnis.</p>
                            </div>
                        </div>`,
        replace: `<!-- PETA JALAN 4 TAHAP -->
                        <div class="roadmap-lean-track">
                            <div class="road-step-card">
                                <div class="road-badge">AWAL 2026</div>
                                <div class="road-phase">FASE 01 / PERANCANGAN</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Riset &amp; Konsep Awal</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Ideasi ZANTOVA, riset kebutuhan 200+ kreator, dan perancangan desain sistem.</p>
                            </div>

                            <div class="road-step-card active-road">
                                <div class="road-badge active-badge">SEKARANG</div>
                                <div class="road-phase" style="color: var(--cyan);"><span style="display:inline-block; width:6px; height:6px; background:var(--cyan); border-radius:50%; margin-right:4px; box-shadow:0 0 6px var(--cyan);"></span>FASE 02 / BERSIAP RILIS (2026)</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Penyelesaian MVP &amp; Uji Coba</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Penyelesaian website, kurasi 250+ kreator perintis, dan persiapan matang peluncuran.</p>
                            </div>

                            <div class="road-step-card">
                                <div class="road-badge" style="color: #67E8F9;">2027</div>
                                <div class="road-phase" style="color: #67E8F9;">FASE 03 / PELUNCURAN UTAMA</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Peluncuran Resmi Website</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Paling lambat 2027 website resmi live ke publik dengan target 10.000+ pengguna aktif.</p>
                            </div>

                            <div class="road-step-card">
                                <div class="road-badge">2028+</div>
                                <div class="road-phase">FASE 04 / EKSPANSI</div>
                                <h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekspansi Bisnis &amp; Skala</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Kerjasama lisensi korporat B2B, paket langganan Pro, dan ekosistem mandiri.</p>
                            </div>
                        </div>`
    },

    // 6. SECTION TIM-ROADMAP (WEB)
    {
        name: 'Section Tim-Roadmap (Web)',
        search: `<!-- PETA JALAN TAHAP EKSEKUSI -->
                    <div class="roadmap-lean-track" style="margin-top: 10px;">
                        <div class="road-step-card">
                            <div class="road-badge">2026</div>
                            <div class="road-phase">FASE 01 / MVP</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Fondasi &amp; Validasi</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Validasi masalah nyata, prototipe MVP, dan onboarding 250+ kreator perintis.</p>
                        </div>

                        <div class="road-step-card active-road">
                            <div class="road-badge active-badge">2027</div>
                            <div class="road-phase">FASE 02 / TRAKSI</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Marketplace Terbuka</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Peluncuran publik marketplace, etalase mandiri, dan capaian 10.000+ pengguna aktif.</p>
                        </div>

                        <div class="road-step-card">
                            <div class="road-badge">2028</div>
                            <div class="road-phase">FASE 03 / SKALA</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Ekspansi B2B &amp; AI</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Integrasi alat kecerdasan buatan, lisensi enterprise, dan ekspansi Asia Tenggara.</p>
                        </div>

                        <div class="road-step-card">
                            <div class="road-badge">2029+</div>
                            <div class="road-phase">FASE 04 / EKOSISTEM</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Ekosistem Mandiri</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Menjadi platform global nomor satu bagi seluruh pelaku ekonomi kreatif digital.</p>
                        </div>
                    </div>`,
        replace: `<!-- PETA JALAN TAHAP EKSEKUSI -->
                    <div class="roadmap-lean-track" style="margin-top: 10px;">
                        <div class="road-step-card">
                            <div class="road-badge">AWAL 2026</div>
                            <div class="road-phase">FASE 01 / PERANCANGAN</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Riset &amp; Konsep Awal</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Ideasi ZANTOVA, riset kebutuhan 200+ kreator, dan perancangan desain antarmuka fondasi.</p>
                        </div>

                        <div class="road-step-card active-road">
                            <div class="road-badge active-badge">SEKARANG</div>
                            <div class="road-phase" style="color: var(--cyan);"><span style="display:inline-block; width:6px; height:6px; background:var(--cyan); border-radius:50%; margin-right:4px; box-shadow:0 0 6px var(--cyan);"></span>FASE 02 / BERSIAP RILIS (2026)</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Penyelesaian MVP &amp; Uji Coba</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Penyelesaian website, kurasi 250+ kreator perintis, dan persiapan matang peluncuran.</p>
                        </div>

                        <div class="road-step-card">
                            <div class="road-badge" style="color: #67E8F9;">2027</div>
                            <div class="road-phase" style="color: #67E8F9;">FASE 03 / PELUNCURAN RESMI</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Peluncuran Resmi Website</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Paling lambat tahun 2027 website resmi live ke publik dengan target 10.000+ pengguna aktif.</p>
                        </div>

                        <div class="road-step-card">
                            <div class="road-badge">2028+</div>
                            <div class="road-phase">FASE 04 / EKSPANSI</div>
                            <h4 style="color: var(--white); font-size: 14px; margin-bottom: 6px;">Ekspansi Bisnis &amp; Skala</h4>
                            <p style="font-size: 12px; color: var(--neutral-muted);">Kerjasama lisensi korporat B2B, paket langganan Pro, dan kemandirian ekosistem global.</p>
                        </div>
                    </div>`
    }
];

let applied = 0;
let failed = 0;

timelineUpdates.forEach(u => {
    if (html.includes(u.search)) {
        html = html.split(u.search).join(u.replace);
        applied++;
        console.log(`✓ Applied: ${u.name}`);
    } else {
        console.warn(`✗ NOT FOUND: ${u.name}`);
        failed++;
    }
});

console.log(`\nResults: ${applied} applied, ${failed} failed.`);

// Verify tags
const openDivs = (html.match(/<div[\s>]/g) || []).length;
const closeDivs = (html.match(/<\/div>/g) || []).length;
console.log(`Divs: ${openDivs} / ${closeDivs} (diff = ${openDivs - closeDivs})`);

const openSec = (html.match(/<section[\s>]/g) || []).length;
const closeSec = (html.match(/<\/section>/g) || []).length;
console.log(`Sections: ${openSec} / ${closeSec} (diff = ${openSec - closeSec})`);

if (openDivs === closeDivs && openSec === closeSec && failed === 0) {
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('\n🎉 Successfully updated index.html with new timeline!');
} else {
    console.error('\n⚠️ Did not write to index.html due to errors.');
}
