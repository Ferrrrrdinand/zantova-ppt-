const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const replacements = [
    // ----------------- SLIDE 01 (Sampul) -----------------
    {
        name: 'Slide 01 tagline-sub-indo',
        search: `<div class="tagline-sub-indo">MENDEFINISIKAN ULANG EKONOMI KREATIF DIGITAL</div>`,
        replace: `<div class="tagline-sub-indo">RUMAH DIGITAL BAGI SELURUH KREATOR KREATIF</div>`
    },
    {
        name: 'Slide 01 cover-subtext',
        search: `Infrastruktur ekosistem digital generasi baru yang memberdayakan kreator untuk mengubah ide menjadi aset bernilai tinggi, membuka akses pasar global, dan meraih kemandirian ekonomi yang berkelanjutan.`,
        replace: `Platform digital terpadu yang membantu para kreator mengubah ide kreatif menjadi karya bernilai jual, menjangkau pembeli di seluruh dunia, dan meraih penghasilan mandiri.`
    },

    // ----------------- SECTION HOME -----------------
    {
        name: 'Section Home eyebrow',
        search: `<div class="eyebrow">MENDEFINISIKAN ULANG EKONOMI KREATIF</div>`,
        replace: `<div class="eyebrow">RUMAH DIGITAL BAGI KREATOR KREATIF</div>`
    },
    {
        name: 'Section Home hero-description',
        search: `Sebuah infrastruktur ekosistem digital terpadu yang membantu para kreator mengubah ide menjadi aset bernilai tinggi, membuka akses pasar global, dan meraih kemandirian ekonomi.`,
        replace: `Platform digital terpadu yang membantu para kreator mengubah ide kreatif menjadi karya bernilai jual, menjangkau pembeli di seluruh dunia, dan meraih penghasilan mandiri.`
    },

    // ----------------- SLIDE 04 & SECTION HOOK -----------------
    {
        name: 'Slide 04 subheading',
        search: `<p class="slide-subheading">Kesenjangan fundamental dalam industri kreatif modern saat ini.</p>`,
        replace: `<p class="slide-subheading">Masalah nyata yang dialami jutaan kreator saat ini: Karya hebat sering terhenti hanya sebagai draf.</p>`
    },
    {
        name: 'Slide 04 hook-subheadline',
        search: `Jutaan talenta kreatif di seluruh dunia menghasilkan ide brilian setiap hari. Namun, lebih dari 80% karya tersebut terhenti di tahap draf karena ketiadaan alur kerja terpadu, tingginya hambatan pasar, dan minimnya infrastruktur bisnis yang berkelanjutan.`,
        replace: `Banyak kreator berbakat punya karya luar biasa setiap hari. Sayangnya, lebih dari 80% karya tersebut hanya tersimpan di komputer karena bingung cara menjualnya, potongan komisi aplikasi lain terlalu tinggi, dan belum ada wadah yang mendukung secara menyeluruh.`
    },
    {
        name: 'Section Hook description',
        search: `Jutaan talenta kreatif berbakat di seluruh dunia memproduksi konsep dan prototipe luar biasa setiap harinya. Namun, sebagian besar ide tersebut tidak pernah menemukan jalan menuju pasar komersial, monetisasi, atau skala bisnis yang berkelanjutan.`,
        replace: `Banyak kreator berbakat punya karya luar biasa setiap hari. Sayangnya, lebih dari 80% karya tersebut hanya tersimpan di komputer karena bingung cara menjualnya, potongan komisi aplikasi lain terlalu tinggi, dan belum ada wadah yang mendukung secara menyeluruh.`
    },
    {
        name: 'Section Hook subheadline',
        search: `Kreator membutuhkan lebih dari sekadar aplikasi desain mandiri; mereka membutuhkan <strong>infrastruktur terpadu</strong> yang menjembatani ide mentah langsung ke pasar komersial global.`,
        replace: `Kreator membutuhkan lebih dari sekadar aplikasi gambar biasa; mereka butuh <strong>platform satu atap</strong> yang menghubungkan ide kreatif langsung ke pembeli lokal maupun global.`
    },
    {
        name: 'Visual network flow (both slide 04 and section hook)',
        search: `<span>💡 Ide Kreatif (Belum Terwujud)</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill">
                                <span class="hook-node-dot"></span>
                                <span>⚡ Fragmentasi Alat (Friksi Alur Kerja)</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill">
                                <span class="hook-node-dot"></span>
                                <span>🔒 Hambatan Pasar (Tembok Monetisasi)</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill" style="border-color: var(--purple-light); background: rgba(139, 92, 246, 0.15);">
                                <span class="hook-node-dot" style="background: var(--cyan); box-shadow: 0 0 8px var(--cyan);"></span>
                                <strong style="color: var(--white);">🚀 Solusi: Ekosistem ZANTOVA</strong>`,
        replace: `<span>💡 Ide Kreatif (Masih di Draf)</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill">
                                <span class="hook-node-dot"></span>
                                <span>⚡ Aplikasi Terpisah-pisah (Ribet)</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill">
                                <span class="hook-node-dot"></span>
                                <span>🔒 Sulit Jual & Potongan Besar</span>
                            </div>
                            <span style="color: var(--neutral-subtle);">→</span>
                            <div class="hook-node-pill" style="border-color: var(--purple-light); background: rgba(139, 92, 246, 0.15);">
                                <span class="hook-node-dot" style="background: var(--cyan); box-shadow: 0 0 8px var(--cyan);"></span>
                                <strong style="color: var(--white);">🚀 Solusi: Ekosistem Satu Atap ZANTOVA</strong>`
    },

    // ----------------- SLIDE 05 & SECTION MASALAH -----------------
    {
        name: 'Slide 05 subheading',
        search: `<p class="slide-subheading">Tiga hambatan struktural yang melumpuhkan potensi ekonomi para kreator digital.</p>`,
        replace: `<p class="slide-subheading">Tiga masalah utama yang membuat kreator sulit berkembang dan belum bisa hidup mandiri dari karyanya.</p>`
    },
    {
        name: 'Section Masalah description',
        search: `<p class="section-description">
                        Tiga hambatan struktural yang menghalangi kreator mengubah keahlian mereka menjadi bisnis yang mandiri.
                    </p>`,
        replace: `<p class="section-description">
                        Tiga masalah utama yang membuat kreator sulit berkembang dan belum bisa hidup mandiri dari karyanya.
                    </p>`
    },
    {
        name: 'Slide 05 Problem 01 title',
        search: `<h3 class="problem-title">Alur Kerja Terfragmentasi</h3>`,
        replace: `<h3 class="problem-title">Aplikasi Terpisah-pisah &amp; Ribet</h3>`
    },
    {
        name: 'Slide 05 Problem 01 desc',
        search: `Kreator terpaksa berpindah-pindah antara 5 hingga 7 aplikasi terpisah untuk mendesain, membuat prototipe, mengemas berkas, dan mengelola portofolio tanpa satupun sistem terpadu.`,
        replace: `Kreator harus berganti 5 hingga 7 aplikasi berbeda hanya untuk membuat portofolio, memajang karya, dan menagih pembayaran. Sangat melelahkan dan boros waktu.`
    },
    {
        name: 'Section Masalah Problem 01 desc',
        search: `Kreator harus beralih di antara 5 hingga 7 perangkat lunak berbeda untuk mendesain, membuat prototipe, mengemas berkas, dan mengelola portofolio tanpa satu alur kerja yang kohesif.`,
        replace: `Kreator harus berganti 5 hingga 7 aplikasi berbeda hanya untuk membuat portofolio, memajang karya, dan menagih pembayaran. Sangat melelahkan dan boros waktu.`
    },
    {
        name: 'Slide 05 Problem 02 title',
        search: `<h3 class="problem-title">Friksi Pasar &amp; Potongan Tinggi</h3>`,
        replace: `<h3 class="problem-title">Potongan Komisi Terlalu Besar (30%–50%)</h3>`
    },
    {
        name: 'Slide 05 Problem 02 desc',
        search: `Platform distribusi konvensional memotong komisi 30%–50%, algoritma pencarian tertutup yang bias, serta ketiadaan proteksi hak cipta digital yang transparan bagi pemilik karya.`,
        replace: `Platform luar negeri memotong komisi sangat tinggi hingga separuh harga, karya sulit ditemukan pembeli baru, dan rawan dibajak tanpa perlindungan hak cipta yang jelas.`
    },
    {
        name: 'Section Masalah Problem 02 desc',
        search: `Platform distribusi aset tradisional memungut komisi hingga 30%–50%, distribusi terhambat oleh algoritma tertutup, dan minim perlindungan hak cipta digital yang transparan.`,
        replace: `Platform luar negeri memotong komisi sangat tinggi hingga separuh harga, karya sulit ditemukan pembeli baru, dan rawan dibajak tanpa perlindungan hak cipta yang jelas.`
    },
    {
        name: 'Slide 05 Problem 03 title',
        search: `<h3 class="problem-title">Pendapatan Tidak Berkelanjutan</h3>`,
        replace: `<h3 class="problem-title">Penghasilan Naik-Turun (Tidak Pasti)</h3>`
    },
    {
        name: 'Slide 05 Problem 03 desc',
        search: `Mayoritas kreator terjebak dalam proyek lepas jangka pendek yang tidak menentu, tanpa infrastruktur penagihan resmi, lisensi bisnis, dan analitik retensi pelanggan global.`,
        replace: `Mayoritas kreator hanya mengandalkan proyek lepas sekali selesai. Saat sepi proyek pemasukan langsung berhenti, karena belum punya produk digital yang bisa menghasilkan uang terus-menerus.`
    },
    {
        name: 'Section Masalah Problem 03 desc',
        search: `Sebagian besar kreator hidup dari proyek lepas yang tidak teratur, ketiadaan sistem penagihan (invoicing) legal terstandarisasi, dan sulit menjangkau klien korporat berskala global.`,
        replace: `Mayoritas kreator hanya mengandalkan proyek lepas sekali selesai. Saat sepi proyek pemasukan langsung berhenti, karena belum punya produk digital yang bisa menghasilkan uang terus-menerus.`
    },

    // ----------------- SLIDE 06 & SECTION PELUANG -----------------
    {
        name: 'Slide 06 subheading',
        search: `<p class="slide-subheading">Pasar ekonomi kreator bertumbuh secara eksponensial dengan kebutuhan mendesak akan platform terpadu.</p>`,
        replace: `<p class="slide-subheading">Kebutuhan karya digital di seluruh dunia melonjak pesat, membuka peluang emas bagi kreator lokal untuk menjual karyanya.</p>`
    },
    {
        name: 'Section Peluang description',
        search: `<p class="section-description">
                        Pasar ekonomi kreator tumbuh lebih cepat daripada media konvensional, didukung oleh digitalisasi global dan ledakan permintaan aset visual.
                    </p>`,
        replace: `<p class="section-description">
                        Kebutuhan karya digital di seluruh dunia melonjak pesat, membuka peluang emas bagi kreator lokal untuk menjual karyanya.
                    </p>`
    },
    {
        name: 'TAM label (both slide and web)',
        search: `Total valuasi pasar ekonomi kreator dan media konten digital global saat ini [DATA TERVERIFIKASI].`,
        replace: `Total perputaran uang di industri kreatif dan konten digital dunia saat ini [DATA TERVERIFIKASI].`
    },
    {
        name: 'SAM label (slide)',
        search: `Segmen perdagangan aset digital, template, lisensi komersial &amp; SaaS kreatif [DATA TERVERIFIKASI].`,
        replace: `Pasar jual-beli desain digital, template web, aset 3D, dan lisensi komersial [DATA TERVERIFIKASI].`
    },
    {
        name: 'SAM label (web)',
        search: `Segmen perdagangan aset digital, template, lisensi komersial &amp; alat kerja berbasis SaaS [DATA TERVERIFIKASI].`,
        replace: `Pasar jual-beli desain digital, template web, aset 3D, dan lisensi komersial [DATA TERVERIFIKASI].`
    },
    {
        name: 'SOM label (slide)',
        search: `Target awal pangsa pasar kreator digital independen, studio desain &amp; agensi perintis [TARGET].`,
        replace: `Target awal ZANTOVA untuk melayani kreator mandiri, desainer, dan studio perintis [TARGET].`
    },
    {
        name: 'SOM label (web)',
        search: `Target awal pangsa pasar kreator independen, studio desain &amp; agensi digital regional [TARGET].`,
        replace: `Target awal ZANTOVA untuk melayani kreator mandiri, desainer, dan studio perintis [TARGET].`
    },

    // ----------------- SLIDE 07 & SECTION SOLUSI -----------------
    {
        name: 'Slide 07 subheading',
        search: `<p class="slide-subheading">Infrastruktur menyeluruh untuk generasi kreator masa depan: Satu Ekosistem, Siklus Lengkap.</p>`,
        replace: `<p class="slide-subheading">Satu tempat untuk semua kebutuhan kreator: Dari menuangkan ide, jualan karya, hingga terima uang.</p>`
    },
    {
        name: 'Section Solusi description',
        search: `<p class="section-description">
                        Infrastruktur satu atap yang menghubungkan seluruh siklus hidup kreator dalam satu alur ekosistem terpadu.
                    </p>`,
        replace: `<p class="section-description">
                        Satu tempat untuk semua kebutuhan kreator: Dari menuangkan ide, jualan karya, hingga terima uang.
                    </p>`
    },
    {
        name: 'Big idea CIPTAKAN (slide)',
        search: `<div class="pipe-desc">Ideasi &amp; produksi karya tanpa friksi teknis atau alur kerja yang terpecah-pecah.</div>`,
        replace: `<div class="pipe-desc">Tuangkan ide kreatif tanpa repot urusan teknis yang membingungkan.</div>`
    },
    {
        name: 'Big idea CIPTAKAN (web)',
        search: `<div class="pipe-desc">Ideasi &amp; produksi karya tanpa friksi teknis atau alur kerja terpecah.</div>`,
        replace: `<div class="pipe-desc">Tuangkan ide kreatif tanpa repot urusan teknis yang membingungkan.</div>`
    },
    {
        name: 'Big idea BANGUN (both)',
        search: `<div class="pipe-desc">Mengubah berkas mentah menjadi produk digital &amp; aset terstandardisasi.</div>`,
        replace: `<div class="pipe-desc">Ubah file desain mentah menjadi produk digital rapi yang siap dijual.</div>`
    },
    {
        name: 'Big idea BANGUN (web)',
        search: `<div class="pipe-desc">Mengubah karya mentah menjadi produk digital &amp; aset terstandardisasi.</div>`,
        replace: `<div class="pipe-desc">Ubah file desain mentah menjadi produk digital rapi yang siap dijual.</div>`
    },
    {
        name: 'Big idea PASARKAN (both)',
        search: `<div class="pipe-desc">Distribusi langsung ke pasar global dengan sistem bagi hasil yang adil.</div>`,
        replace: `<div class="pipe-desc">Jual langsung ke pembeli lokal dan internasional dengan bagi hasil adil.</div>`
    },
    {
        name: 'Big idea KEMBANGKAN (slide)',
        search: `<div class="pipe-desc">Kembangkan audiens, jangkau korporasi, dan pantau analitik penjualan real-time.</div>`,
        replace: `<div class="pipe-desc">Bangun basis penggemar setia dan dapatkan pesanan proyek dari perusahaan besar.</div>`
    },
    {
        name: 'Big idea KEMBANGKAN (web)',
        search: `<div class="pipe-desc">Kembangkan audiens, jangkau korporasi, dan pantau analitik penjualan secara langsung.</div>`,
        replace: `<div class="pipe-desc">Bangun basis penggemar setia dan dapatkan pesanan proyek dari perusahaan besar.</div>`
    },
    {
        name: 'Big idea BERDAYAKAN (slide)',
        search: `<div class="pipe-desc">Capai kemandirian finansial penuh dengan perlindungan hak cipta mutlak.</div>`,
        replace: `<div class="pipe-desc">Raih penghasilan mandiri dengan perlindungan hak cipta 100% milik Anda.</div>`
    },
    {
        name: 'Big idea BERDAYAKAN (web)',
        search: `<div class="pipe-desc">Capai kemandirian ekonomi dengan kepemilikan hak cipta mutlak.</div>`,
        replace: `<div class="pipe-desc">Raih penghasilan mandiri dengan perlindungan hak cipta 100% milik Anda.</div>`
    },

    // ----------------- SLIDE 08 & SECTION VIDEO SHOWCASE -----------------
    {
        name: 'Slide 08 subheading',
        search: `<p class="slide-subheading">Saksikan demonstrasi platform, teaser ekosistem, dan visi masa depan ekonomi kreator ZANTOVA.</p>`,
        replace: `<p class="slide-subheading">Tonton demonstrasi langsung bagaimana ZANTOVA bekerja membantu para kreator menghasilkan karya bernilai jual.</p>`
    },
    {
        name: 'Section Video Showcase description',
        search: `<p class="section-description">
                        Saksikan video demonstrasi produk, teaser inovasi, dan visualisasi ekosistem ZANTOVA secara langsung dalam format layar sinematik 16:9.
                    </p>`,
        replace: `<p class="section-description">
                        Tonton demonstrasi langsung bagaimana ZANTOVA bekerja membantu para kreator menghasilkan karya bernilai jual.
                    </p>`
    },

    // ----------------- SLIDE 09 & SECTION 5W1H -----------------
    {
        name: 'Slide 09 subheading',
        search: `<p class="slide-subheading">Menjawab tuntas esensi, pelaku, urgensi, tahapan waktu, jangkauan, dan mekanisme kerja platform.</p>`,
        replace: `<p class="slide-subheading">Penjelasan lengkap dan mudah dipahami: Apa itu ZANTOVA, untuk siapa, mengapa dibuat, dan bagaimana cara kerjanya.</p>`
    },
    {
        name: 'Section 5w1h description',
        search: `<p class="section-description">
                        Pendalaman komprehensif mengenai hakikat, sasaran, urgensi, jadwal pelaksanaan, lokasi operasional, dan metode kerja ZANTOVA.
                    </p>`,
        replace: `<p class="section-description">
                        Penjelasan lengkap dan mudah dipahami: Apa itu ZANTOVA, untuk siapa, mengapa dibuat, dan bagaimana cara kerjanya.
                    </p>`
    },
    {
        name: '5W1H WHAT title',
        search: `<h4 class="five-w-title">Ekosistem Kreator Terpadu</h4>`,
        replace: `<h4 class="five-w-title">Platform Kreator Satu Atap</h4>`
    },
    {
        name: '5W1H WHAT desc',
        search: `ZANTOVA adalah platform digital yang menghubungkan kreator, konsumen, dan mitra bisnis dalam satu ekosistem kreatif terpadu untuk berkarya, bertransaksi, dan berkembang.`,
        replace: `ZANTOVA adalah website terpadu tempat kreator memamerkan portofolio, menjual karya digital, dan menerima pembayaran aman di satu tempat.`
    },
    {
        name: '5W1H WHO desc',
        search: `Kreator digital (desainer, seniman 3D, ilustrator, musisi, developer), konsumen pembeli karya kreatif, UMKM, perusahaan agensi, serta mitra industri dan kampus.`,
        replace: `Pengguna: Desainer grafis, ilustrator, kreator 3D, musisi, dan developer web. Pembeli: Masyarakat umum, UMKM, agensi kreatif, hingga kantor perusahaan.`
    },
    {
        name: '5W1H WHY title',
        search: `<h4 class="five-w-title">Menjawab Friksi Pasar</h4>`,
        replace: `<h4 class="five-w-title">Membantu Kreator Mandiri</h4>`
    },
    {
        name: '5W1H WHY desc',
        search: `Masih banyak kreator yang kesulitan memasarkan karya dan monetisasi, sementara konsumen dan bisnis membutuhkan akses mudah terhadap produk serta jasa kreatif berkualitas.`,
        replace: `Karena saat ini kreator sulit menjual karya dan sering terpotong biaya tinggi, sementara pembeli kesulitan mencari aset desain legal yang terpercaya.`
    },
    {
        name: '5W1H WHEN title',
        search: `<h4 class="five-w-title">Eksekusi Bertahap (2026+)</h4>`,
        replace: `<h4 class="five-w-title">Langkah Bertahap (Mulai 2026)</h4>`
    },
    {
        name: '5W1H WHEN desc',
        search: `Dirancang untuk dikembangkan secara terukur: validasi masalah dan peluncuran MVP (2026), traksi pasar terbuka (2027), hingga ekosistem mandiri skala global (2029+).`,
        replace: `Tahun 2026 uji coba awal & peluncuran pertama, tahun 2027 dibuka untuk umum, hingga tahun 2028+ siap menjangkau pasar internasional.`
    },
    {
        name: '5W1H WHERE title',
        search: `<h4 class="five-w-title">Berbasis Cloud &amp; Global</h4>`,
        replace: `<h4 class="five-w-title">Online &amp; Bisa Diakses di Mana Saja</h4>`
    },
    {
        name: '5W1H WHERE desc',
        search: `Beroperasi secara digital-native di komputasi awan yang dapat diakses secara online dari mana saja, menghubungkan talenta regional langsung ke pasar internasional.`,
        replace: `Berjalan di sistem online (cloud), sehingga kreator dari kota mana pun di Indonesia bisa langsung menjual karyanya ke pembeli di seluruh dunia.`
    },
    {
        name: '5W1H HOW title',
        search: `<h4 class="five-w-title">Sistem Kerja &amp; Monetisasi</h4>`,
        replace: `<h4 class="five-w-title">Alur Mudah &amp; Bagi Hasil Adil</h4>`
    },
    {
        name: '5W1H HOW desc',
        search: `Kreator mengunggah aset/jasa, pembeli bertransaksi aman, dan ZANTOVA memperoleh pendapatan melalui komisi adil, langganan Creator Pro, layanan B2B, dan kemitraan.`,
        replace: `Kreator upload karya ➔ Pembeli bayar via QRIS/transfer ➔ Uang langsung diteruskan ke kreator dengan potongan komisi yang adil dan transparan.`
    },

    // ----------------- SLIDE 10 & SECTION CARA KERJA -----------------
    {
        name: 'Slide 10 subheading',
        search: `<p class="slide-subheading">Alur terintegrasi 7 langkah yang mengubah kreativitas menjadi bisnis mandiri berskala luas.</p>`,
        replace: `<p class="slide-subheading">7 langkah mudah dari punya ide di kepala hingga menjadi uang di rekening Anda.</p>`
    },
    {
        name: 'Section Cara Kerja description',
        search: `<p class="section-description">
                        Proses berkelanjutan dari konseptualisasi awal hingga penerimaan dividen pendapatan dan penskalaan karya.
                    </p>`,
        replace: `<p class="section-description">
                        7 langkah mudah dari punya ide di kepala hingga menjadi uang di rekening Anda.
                    </p>`
    },
    {
        name: 'Alur 7 tahap 01 IDE',
        search: `<div class="chain-node-desc">Konseptualisasi ide &amp; riset tren kebutuhan pasar.</div>`,
        replace: `<div class="chain-node-desc">Mencari ide segar &amp; melihat apa yang sedang dicari pembeli.</div>`
    },
    {
        name: 'Alur 7 tahap 02 KREASI',
        search: `<div class="chain-node-name">KREASI</div>
                            <div class="chain-node-desc">Produksi desain visual, 3D, tipografi, audio, atau kode.</div>`,
        replace: `<div class="chain-node-name">BERKARYA</div>
                            <div class="chain-node-desc">Membuat desain, gambar 3D, ilustrasi, musik, atau template web.</div>`
    },
    {
        name: 'Alur 7 tahap 03 PRODUK',
        search: `<div class="chain-node-name">PRODUK</div>
                            <div class="chain-node-desc">Pengemasan aset terstandarisasi &amp; lisensi komersial.</div>`,
        replace: `<div class="chain-node-name">KEMAS</div>
                            <div class="chain-node-desc">Merapikan file produk digital dan menentukan aturan izin pemakaiannya.</div>`
    },
    {
        name: 'Alur 7 tahap ZANTOVA hub',
        search: `<div class="chain-node-desc">Kurasi cerdas, katalogisasi terindeks &amp; proteksi HKI.</div>`,
        replace: `<div class="chain-node-desc">Pemeriksaan kualitas karya &amp; pengamanan hak cipta digital.</div>`
    },
    {
        name: 'Alur 7 tahap 05 PEMBELI',
        search: `<div class="chain-node-desc">Akses langsung oleh agensi, klien global &amp; korporasi.</div>`,
        replace: `<div class="chain-node-desc">Karya langsung dilihat dan dibeli oleh UMKM, kantor, dan agensi.</div>`
    },
    {
        name: 'Alur 7 tahap 06 HASIL',
        search: `<div class="chain-node-name">HASIL</div>
                            <div class="chain-node-desc">Pencairan instan multi-mata uang dengan komisi adil.</div>`,
        replace: `<div class="chain-node-name">TERIMA UANG</div>
                            <div class="chain-node-desc">Pembayaran otomatis masuk ke rekening atau e-wallet dengan bagi hasil adil.</div>`
    },
    {
        name: 'Alur 7 tahap 07 SKALA',
        search: `<div class="chain-node-name">SKALA</div>
                            <div class="chain-node-desc">Penskalaan audiens melalui analitik &amp; komunitas.</div>`,
        replace: `<div class="chain-node-name">BERKEMBANG</div>
                            <div class="chain-node-desc">Penjualan jalan terus dan jumlah pelanggan setia Anda makin bertambah.</div>`
    },

    // ----------------- SLIDE 11 & SECTION PRODUK -----------------
    {
        name: 'Slide 11 subheading',
        search: `<p class="slide-subheading">Rangkaian modul cerdas terintegrasi untuk mendukung seluruh aktivitas komersial kreator.</p>`,
        replace: `<p class="slide-subheading">Fitur-fitur lengkap yang siap memudahkan kreator berkarya dan berjualan setiap hari.</p>`
    },
    {
        name: 'Section Produk description',
        search: `<p class="section-description">
                        Modul-modul cerdas berkinerja tinggi yang disatukan untuk mendukung pertumbuhan komersial kreator.
                    </p>`,
        replace: `<p class="section-description">
                        Fitur-fitur lengkap yang siap memudahkan kreator berkarya dan berjualan setiap hari.
                    </p>`
    },
    {
        name: 'Product desc Dashboard Kreator',
        search: `Pusat komando analitik kinerja, manajemen portofolio aset, dan arus kas harian terpadu.`,
        replace: `Laman utama untuk memantau pengunjung, penjualan karya harian, dan pemasukan secara langsung.`
    },
    {
        name: 'Product desc Marketplace Global',
        search: `Pasar terkurasi untuk memperjualbelikan UI kit, aset 3D, tipografi, dan template digital premium.`,
        replace: `Pasar online resmi tempat memajang dan menjual template, ilustrasi, 3D, dan font berkualitas tinggi.`
    },
    {
        name: 'Product desc Etalase Mandiri',
        search: `Laman toko digital pribadi bagi kreator dengan domain kustom dan identitas merek personal.`,
        replace: `Website jualan pribadi atas nama Anda sendiri, tanpa perlu pusing belajar coding web.`
    },
    {
        name: 'Product desc Analitik Cerdas',
        search: `Wawasan mendalam mengenai konversi pembeli, retensi pelanggan, dan tren produk terlaris.`,
        replace: `Informasi praktis tentang produk apa yang paling laris dan siapa saja pembeli setia Anda.`
    },
    {
        name: 'Product desc Proteksi Lisensi',
        search: `Manajemen hak cipta otomatis, perlindungan aset digital, dan kontrak lisensi bisnis terverifikasi.`,
        replace: `Sertifikat digital otomatis agar karya tidak mudah dibajak dan aman saat dibeli orang lain.`
    },
    {
        name: 'Product desc Pembayaran Instan',
        search: `Gerbang pembayaran multi-mata uang dengan pembagian hasil otomatis dan biaya transaksi rendah.`,
        replace: `Pembeli bisa bayar pakai QRIS, e-wallet, atau kartu, uang langsung tercatat otomatis.`
    },
    {
        name: 'Product desc Komunitas',
        search: `Jaringan kolaboratif kreator untuk saling bertukar masukan, bimbingan mentor industri, dan proyek bersama.`,
        replace: `Ruang diskusi sesama kreator untuk saling belajar, bertukar masukan, dan menggarap proyek bareng.`
    },

    // ----------------- SLIDE 12 & SECTION EKOSISTEM -----------------
    {
        name: 'Slide 12 heading & subheading',
        search: `<h2 class="slide-heading">Jaringan yang Saling Menguatkan</h2>
                        <p class="slide-subheading">Flywheel multi-sisi di mana setiap partisipan melipatgandakan nilai seluruh ekosistem.</p>`,
        replace: `<h2 class="slide-heading">Ekosistem yang Saling Menguntungkan</h2>
                        <p class="slide-subheading">Semua pihak saling terhubung: Kreator menjual karya, pembeli mendapat aset bagus, dan ekosistem terus membesar.</p>`
    },
    {
        name: 'Section Ekosistem description',
        search: `<p class="section-description">
                        Jaringan multi-sisi yang saling memperkuat untuk menciptakan nilai jangka panjang bagi seluruh anggota komunitas.
                    </p>`,
        replace: `<p class="section-description">
                        Semua pihak saling terhubung: Kreator menjual karya, pembeli mendapat aset bagus, dan ekosistem terus membesar.
                    </p>`
    },
    {
        name: 'Eco top node',
        search: `SISI PASOKAN ↔ SISI PERMINTAAN ↔ NILAI FLYWHEEL`,
        replace: `KREATOR BERKARYA ↔ PEMBELI MEMBUTUHKAN ↔ KEUNTUNGAN BERSAMA`
    },
    {
        name: 'Eco branches',
        search: `<h4>🎨 KREATOR (PASOKAN)</h4>
                                <p>Desainer UI/UX, seniman 3D, animator, musisi, developer kode, dan kreator mandiri.</p>
                            </div>

                            <div class="eco-branch-card">
                                <h4>🏢 PEMBELI (PERMINTAAN)</h4>
                                <p>Agensi periklanan, studio desain, startup teknologi, UMKM, dan korporasi enterprise.</p>
                            </div>

                            <div class="eco-branch-card">
                                <h4>🤝 MITRA &amp; KOMUNITAS</h4>
                                <p>Penyedia alat kreatif, mentor industri, asosiasi desain, dan penyedia gerbang transaksi.</p>`,
        replace: `<h4>🎨 KREATOR (PEMBUAT KARYA)</h4>
                                <p>Desainer grafis, seniman 3D, ilustrator, musisi, pembuat template website, dan kreator mandiri.</p>
                            </div>

                            <div class="eco-branch-card">
                                <h4>🏢 PEMBELI (PENGGUNA KARYA)</h4>
                                <p>Agensi iklan, studio desain, pemilik bisnis UMKM, kantor perusahaan, dan masyarakat umum.</p>
                            </div>

                            <div class="eco-branch-card">
                                <h4>🤝 MITRA PENDUKUNG</h4>
                                <p>Kampus seni &amp; teknologi, komunitas kreatif, mentor industri, dan penyedia layanan pembayaran aman.</p>`
    },
    {
        name: 'Eco bottom flow',
        search: `<span>↻ FLYWHEEL:</span> Lebih Banyak Kreator → Aset Lebih Berkualitas → Meningkatkan Minat Pembeli → Pendapatan Meningkat`,
        replace: `<span>↻ PERPUTARAN POSITIF:</span> Makin Banyak Kreator Bergabung → Koleksi Karya Makin Lengkap &amp; Bagus → Makin Banyak Pembeli Datang → Penghasilan Kreator Terus Meningkat`
    },

    // ----------------- SLIDE 13 & SECTION PASAR -----------------
    {
        name: 'Slide 13 subheading',
        search: `<p class="slide-subheading">Empat segmen pasar bernilai tinggi dengan kebutuhan monetisasi dan efisiensi mendesak.</p>`,
        replace: `<p class="slide-subheading">Empat kelompok utama yang langsung merasakan manfaat nyata dari ZANTOVA.</p>`
    },
    {
        name: 'Section Pasar description',
        search: `<p class="section-description">
                        Fokus pada empat pilar segmen pasar dengan daya beli dan kebutuhan efisiensi yang sangat tinggi.
                    </p>`,
        replace: `<p class="section-description">
                        Empat kelompok utama yang langsung merasakan manfaat nyata dari ZANTOVA.
                    </p>`
    },
    {
        name: 'Market Segmen 01 list',
        search: `<li>Desainer UI/UX, ilustrator visual, dan animator gerak.</li>
                                <li>Ingin beralih dari proyek freelance satu kali ke produk digital berulang.</li>
                                <li>Membutuhkan toko mandiri dan sistem transaksi global yang aman.</li>`,
        replace: `<li>Desainer grafis, ilustrator gambar, animator gerak, dan fotografer.</li>
                                <li>Ingin punya penghasilan rutin dari produk digital, bukan cuma dari proyek lepas sesekali.</li>
                                <li>Butuh toko online pribadi yang praktis dan sistem pembayaran otomatis.</li>`
    },
    {
        name: 'Market Segmen 02 list',
        search: `<li>Front-end developer, pembuat template kode, dan pembuat skrip automasi.</li>
                                <li>Membangun pustaka komponen web, plugin, dan alat bantu digital.</li>
                                <li>Mencari platform terpercaya untuk monetisasi produk teknis mereka.</li>`,
        replace: `<li>Programmer web, pembuat template coding, dan pembuat script automasi.</li>
                                <li>Ingin menjual komponen web, plugin, dan alat digital siap pakai secara berulang.</li>
                                <li>Mencari wadah terpercaya untuk menjual karya teknis ke pasar yang lebih luas.</li>`
    },
    {
        name: 'Market Segmen 03 list',
        search: `<li>Boutique agency dan rumah produksi konten digital.</li>
                                <li>Membutuhkan aset berkualitas tinggi secara instan dengan lisensi komersial legal yang jelas.</li>
                                <li>Menghemat ratusan jam produksi untuk proyek klien berharga tinggi.</li>`,
        replace: `<li>Kantor periklanan, tim media sosial, dan studio animasi.</li>
                                <li>Butuh aset desain berkualitas tinggi secara cepat dengan surat lisensi resmi yang aman.</li>
                                <li>Menghemat puluhan jam kerja tim saat mengerjakan proyek klien penting.</li>`
    },
    {
        name: 'Market Segmen 04 list',
        search: `<li>Perusahaan skala besar dengan kebutuhan pengadaan aset rutin.</li>
                                <li>Membutuhkan lisensi tim multi-pengguna dan kepatuhan hak cipta terjamin.</li>
                                <li>Integrasi langsung ke sistem desain internal perusahaan.</li>`,
        replace: `<li>Perusahaan yang rutin membutuhkan materi promosi, presentasi, dan visual merek.</li>
                                <li>Butuh paket izin pemakaian untuk banyak staf sekaligus tanpa takut masalah hak cipta.</li>
                                <li>Kemudahan berlangganan dengan bukti kuitansi / invoice resmi perusahaan.</li>`
    },

    // ----------------- SLIDE 14 & SECTION BISNIS -----------------
    {
        name: 'Slide 14 heading & subheading',
        search: `<h2 class="slide-heading">Menciptakan Nilai. Dirancang untuk Tumbuh Pesat.</h2>
                        <p class="slide-subheading">Arsitektur pendapatan multi-aliran berulang dengan margin tinggi dan insentif yang selaras dengan kreator.</p>`,
        replace: `<h2 class="slide-heading">Cara ZANTOVA Menghasilkan Pendapatan</h2>
                        <p class="slide-subheading">Empat sumber penghasilan yang jelas, adil bagi kreator, dan menguntungkan bagi platform.</p>`
    },
    {
        name: 'Section Bisnis description',
        search: `<p class="section-description">
                        Model pendapatan multi-aliran berulang yang dirancang untuk skala bisnis masif dan profitabilitas sehat.
                    </p>`,
        replace: `<p class="section-description">
                        Empat sumber penghasilan yang jelas, adil bagi kreator, dan menguntungkan bagi platform.
                    </p>`
    },
    {
        name: 'Biz model card 01',
        search: `<span class="biz-num-pill">ALIRAN 01</span>
                            <h4 class="biz-card-title">Komisi Marketplace</h4>
                            <div class="biz-card-type">BERBASIS TRANSAKSI (TAKE RATE)</div>
                            <p class="biz-card-desc">
                                Komisi kompetitif 5%–15% dari setiap transaksi penjualan aset digital dan layanan kreatif yang sukses di marketplace.
                            </p>`,
        replace: `<span class="biz-num-pill">SUMBER 01</span>
                            <h4 class="biz-card-title">Komisi Penjualan Karya</h4>
                            <div class="biz-card-type">BAGI HASIL DARI TRANSAKSI</div>
                            <p class="biz-card-desc">
                                Potongan komisi wajar 15%–20% dari setiap karya digital yang sukses dibeli pelanggan di marketplace ZANTOVA.
                            </p>`
    },
    {
        name: 'Biz model card 02',
        search: `<span class="biz-num-pill">ALIRAN 02</span>
                            <h4 class="biz-card-title">Langganan Kreator</h4>
                            <div class="biz-card-type">SAAS BERULANG (PRO &amp; STUDIO)</div>
                            <p class="biz-card-desc">
                                Biaya langganan bulanan/tahunan untuk fitur etalase personal domain kustom, analitik lanjutan, dan bebas biaya transaksi platform.
                            </p>`,
        replace: `<span class="biz-num-pill">SUMBER 02</span>
                            <h4 class="biz-card-title">Langganan Akun Pro</h4>
                            <div class="biz-card-type">BIAYA BULANAN / TAHUNAN</div>
                            <p class="biz-card-desc">
                                Fitur khusus bagi kreator yang ingin toko dengan nama domain sendiri, laporan penjualan lengkap, dan potongan komisi lebih kecil.
                            </p>`
    },
    {
        name: 'Biz model card 03',
        search: `<span class="biz-num-pill">ALIRAN 03</span>
                            <h4 class="biz-card-title">Lisensi Korporasi (B2B)</h4>
                            <div class="biz-card-type">MULTI-SEAT &amp; LISENSI KUSTOM</div>
                            <p class="biz-card-desc">
                                Pengadaan aset komersial korporasi skala besar, integrasi API sistem desain enterprise, dan dukungan SLA khusus.
                            </p>`,
        replace: `<span class="biz-num-pill">SUMBER 03</span>
                            <h4 class="biz-card-title">Paket Lisensi Bisnis (B2B)</h4>
                            <div class="biz-card-type">LANGGANAN KANTOR &amp; AGENSI</div>
                            <p class="biz-card-desc">
                                Paket langganan resmi untuk kantor dan agensi yang membutuhkan banyak aset desain sekaligus untuk seluruh staf mereka.
                            </p>`
    },
    {
        name: 'Biz model card 04',
        search: `<span class="biz-num-pill">ALIRAN 04</span>
                            <h4 class="biz-card-title">Kemitraan Ekosistem</h4>
                            <div class="biz-card-type">SPONSOR &amp; INTEGRASI ALAT</div>
                            <p class="biz-card-desc">
                                Integrasi teknologi alat pihak ketiga, program inkubasi kreator terkurasi, dan kolaborasi kampanye brand terkemuka.
                            </p>`,
        replace: `<span class="biz-num-pill">SUMBER 04</span>
                            <h4 class="biz-card-title">Kerjasama Brand &amp; Kampus</h4>
                            <div class="biz-card-type">KOLABORASI &amp; WORKSHOP</div>
                            <p class="biz-card-desc">
                                Sponsorship alat kreatif, program pelatihan bersama kampus seni, dan proyek promosi bareng brand terkemuka.
                            </p>`
    },

    // ----------------- SLIDE 17 & SECTION KOMPETISI (CHAT SHOWCASE) -----------------
    {
        name: 'Slide 17 subheading',
        search: `<p class="slide-subheading">Eksplorasi dialog interaktif mengenai nilai unggul, proteksi hak cipta, dan keandalan ekosistem ZANTOVA.</p>`,
        replace: `<p class="slide-subheading">Tanya jawab interaktif seputar keunggulan utama, perlindungan hak cipta, dan keuntungan bergabung di ZANTOVA.</p>`
    },
    {
        name: 'Chat feature 01 (All-in-One)',
        search: `<p class="chat-feat-desc">Studio kreasi, etalase portofolio, marketplace global, dan pembayaran instan dalam satu platform tanpa repot berpindah tool.</p>`,
        replace: `<p class="chat-feat-desc">Portofolio, toko jualan online, dan pembayaran langsung dalam satu tempat tanpa perlu repot gonta-ganti aplikasi.</p>`
    },
    {
        name: 'Chat feature 02 (Smart IP Shield)',
        search: `<p class="chat-feat-desc">Perlindungan hak cipta dengan watermark dinamis, hashing enkripsi unik, dan automasi sertifikat lisensi komersial terverifikasi.</p>`,
        replace: `<p class="chat-feat-desc">Perlindungan hak cipta otomatis dengan watermark digital dan sertifikat izin resmi, aman dari pembajakan.</p>`
    },
    {
        name: 'Chat feature 03 (Bagi Hasil)',
        search: `<p class="chat-feat-desc">Kreator memegang kendali penuh atas nilai karyanya. Skema bagi hasil transparan tanpa potongan tersembunyi yang merugikan.</p>`,
        replace: `<p class="chat-feat-desc">Kreator menerima hingga 80%–95% dari harga jual karyanya, transparan tanpa potongan tersembunyi.</p>`
    },
    {
        name: 'Chat feature 04 (B2B)',
        search: `<p class="chat-feat-desc">Jembatan langsung yang menghubungkan talenta ke pesanan riil UMKM, agensi komersial, studio, hingga korporasi enterprise.</p>`,
        replace: `<p class="chat-feat-desc">Menghubungkan karya kreator langsung ke pembeli serius seperti kantor perusahaan, agensi iklan, dan UMKM.</p>`
    },
    {
        name: 'Chat feature 05 (Cloud & AI)',
        search: `<p class="chat-feat-desc">Mesin pencarian semantik cerdas, performa cepat, analitik penjualan real-time, dan transaksi multi-mata uang global.</p>`,
        replace: `<p class="chat-feat-desc">Pencarian produk yang cepat &amp; cerdas, laporan penjualan langsung, dan transaksi pembayaran aman.</p>`
    },
    {
        name: 'Chat answer final Zantova',
        search: `<p>Pasti! Setiap transaksi di ZANTOVA otomatis menerbitkan invoice resmi, klausul lisensi digital standar industri, dan perlindungan dana aman. Bersama ZANTOVA, Anda fokus berkarya — urusan legal dan monetisasi kami amankan. 🚀</p>`,
        replace: `<p>Tentu saja! Setiap transaksi di ZANTOVA otomatis menerbitkan kuitansi resmi dan sertifikat lisensi standar industri yang sah. Anda fokus berkarya dengan tenang — urusan jualan dan keamanan hukum kami yang tangani. 🚀</p>`
    },

    // ----------------- SLIDE 18 & SECTION KEUNGGULAN -----------------
    {
        name: 'Slide 18 subheading',
        search: `<p class="slide-subheading">Lima fondasi keunggulan yang menempatkan ZANTOVA di garis depan industri.</p>`,
        replace: `<p class="slide-subheading">Lima alasan utama mengapa kreator dan pembeli lebih memilih ZANTOVA dibandingkan platform lain.</p>`
    },
    {
        name: 'Section Keunggulan desc',
        search: `<p class="section-description">
                        Lima fondasi strategis yang memastikan keunggulan bersaing berkelanjutan bagi ZANTOVA.
                    </p>`,
        replace: `<p class="section-description">
                        Lima alasan utama mengapa kreator dan pembeli lebih memilih ZANTOVA dibandingkan platform lain.
                    </p>`
    },
    {
        name: 'Diff 01',
        search: `<h4 class="diff-title">DNA BERORIENTASI KREATOR</h4>
                            <p class="diff-desc">Dibangun dari sudut pandang kreator sejati; insentif platform 100% selaras dengan pertumbuhan ekonomi pengguna.</p>`,
        replace: `<h4 class="diff-title">MENGUTAMAKAN KREATOR</h4>
                            <p class="diff-desc">Dibuat dari sudut pandang kreator sendiri. Sistem bagi hasil transparan dan adil, kreator memegang kendali penuh atas karyanya.</p>`
    },
    {
        name: 'Diff 02 (slide)',
        search: `<h4 class="diff-title">EKOSISTEM TERINTEGRASI</h4>
                            <p class="diff-desc">Menggantikan 5 langganan perangkat lunak terpisah dengan satu platform lengkap yang hemat waktu dan biaya operasional.</p>`,
        replace: `<h4 class="diff-title">SEMUA DALAM SATU TEMPAT</h4>
                            <p class="diff-desc">Tidak perlu lagi berlangganan banyak aplikasi terpisah. Desain, portofolio, lisensi, dan pencairan uang ada di satu platform.</p>`
    },
    {
        name: 'Diff 02 (web)',
        search: `<h4 class="diff-title">EKOSISTEM TERINTEGRASI</h4>
                        <p class="diff-desc">Menggantikan 5 langganan perangkat lunak terpisah dengan satu platform all-in-one yang menghemat waktu dan biaya operasional.</p>`,
        replace: `<h4 class="diff-title">SEMUA DALAM SATU TEMPAT</h4>
                        <p class="diff-desc">Tidak perlu lagi berlangganan banyak aplikasi terpisah. Desain, portofolio, lisensi, dan pencairan uang ada di satu platform.</p>`
    },
    {
        name: 'Diff 03 (slide)',
        search: `<h4 class="diff-title">MUTU TERKURASI KETAT</h4>
                            <p class="diff-desc">Standar kurasi profesional yang menjamin seluruh aset digital memiliki kualitas komersial berkelas industri dunia.</p>`,
        replace: `<h4 class="diff-title">KUALITAS TERJAMIN &amp; TERKURASI</h4>
                            <p class="diff-desc">Setiap karya yang tayang dipastikan rapi dan memenuhi standar profesional, sehingga pembeli puas dan percaya.</p>`
    },
    {
        name: 'Diff 03 (web)',
        search: `<h4 class="diff-title">MUTU TERKURASI KETAT</h4>
                        <p class="diff-desc">Standar kurasi ketat yang menjamin seluruh aset digital memiliki kualitas komersial berkelas industri dunia.</p>`,
        replace: `<h4 class="diff-title">KUALITAS TERJAMIN &amp; TERKURASI</h4>
                        <p class="diff-desc">Setiap karya yang tayang dipastikan rapi dan memenuhi standar profesional, sehingga pembeli puas dan percaya.</p>`
    },
    {
        name: 'Diff 04',
        search: `<h4 class="diff-title">INFRASTRUKTUR BISNIS RESMI</h4>
                            <p class="diff-desc">Automasi lisensi legal, penerbitan invoice resmi, konversi multi-mata uang, dan kepatuhan pajak global.</p>`,
        replace: `<h4 class="diff-title">AMAN HAK CIPTA &amp; LISENSI SAH</h4>
                            <p class="diff-desc">Karya kreator terlindungi dari pembajakan, dan pembeli otomatis mendapatkan surat izin resmi yang diakui hukum.</p>`
    },
    {
        name: 'Diff 04 (web)',
        search: `<h4 class="diff-title">INFRASTRUKTUR BISNIS RESMI</h4>
                        <p class="diff-desc">Automasi lisensi legal, penerbitan invoice resmi, konversi multi-mata uang, dan kepatuhan pajak global.</p>`,
        replace: `<h4 class="diff-title">AMAN HAK CIPTA &amp; LISENSI SAH</h4>
                        <p class="diff-desc">Karya kreator terlindungi dari pembajakan, dan pembeli otomatis mendapatkan surat izin resmi yang diakui hukum.</p>`
    },
    {
        name: 'Diff 05',
        search: `<h4 class="diff-title">PELUANG PASAR GLOBAL</h4>
                            <p class="diff-desc">Membuka jalan bagi talenta kreatif di pasar berkembang langsung ke klien korporat dan pembeli global bernilai tinggi.</p>`,
        replace: `<h4 class="diff-title">PELUANG PASAR LEBIH LUAS</h4>
                            <p class="diff-desc">Membuka jalan bagi talenta kreatif dari mana saja untuk langsung terhubung dengan klien kantor, agensi, dan pembeli internasional.</p>`
    },
    {
        name: 'Diff 05 (web)',
        search: `<h4 class="diff-title">PELUANG PASAR GLOBAL</h4>
                        <p class="diff-desc">Membuka jalan bagi talenta kreatif di pasar berkembang langsung ke klien korporat dan pembeli global bernilai tinggi.</p>`,
        replace: `<h4 class="diff-title">PELUANG PASAR LEBIH LUAS</h4>
                        <p class="diff-desc">Membuka jalan bagi talenta kreatif dari mana saja untuk langsung terhubung dengan klien kantor, agensi, dan pembeli internasional.</p>`
    },

    // ----------------- SLIDE 19 & SECTION TRAKSI -----------------
    {
        name: 'Slide 19 subheading',
        search: `<p class="slide-subheading">Eksekusi disiplin dengan tonggak pencapaian terverifikasi dan sasaran pertumbuhan terukur.</p>`,
        replace: `<p class="slide-subheading">Rencana nyata dan langkah terarah ZANTOVA menuju peluncuran resmi yang sukses.</p>`
    },
    {
        name: 'Section Traksi desc',
        search: `<p class="section-description">
                        Pencapaian validasi dini dan sasaran pertumbuhan terukur menuju peluncuran platform secara luas.
                    </p>`,
        replace: `<p class="section-description">
                        Rencana nyata dan langkah terarah ZANTOVA menuju peluncuran resmi yang sukses.
                    </p>`
    },
    {
        name: 'Traksi stage-name',
        search: `<span class="stage-name">FASE SAAT INI: TAHAP MVP / PRA-PELUNCURAN / VALIDASI PASAR</span>`,
        replace: `<span class="stage-name">FASE SAAT INI: TAHAP PENGUJIAN AWAL &amp; VALIDASI PASAR</span>`
    },
    {
        name: 'Traksi metric 01 label',
        search: `<div class="t-metric-label">DAFTAR TUNGGU PENGGUNA</div>`,
        replace: `<div class="t-metric-label">PEMINAT AWAL</div>`
    },
    {
        name: 'Traksi metric 03 label',
        search: `<div class="t-metric-label">ASET DIGITAL SIAP EDAR</div>`,
        replace: `<div class="t-metric-label">KOLEKSI KARYA AWAL</div>`
    },
    {
        name: 'Traksi milestone 01',
        search: `Wawancara mendalam dengan 200+ kreator untuk validasi friksi alur kerja nyata.`,
        replace: `Wawancara mendalam dengan 200+ kreator untuk memahami kendala nyata yang mereka hadapi.`
    },
    {
        name: 'Traksi milestone 02',
        search: `Finalisasi arsitektur teknologi terukur &amp; prototipe antarmuka sistem.`,
        replace: `Menuntaskan pembuatan sistem platform dan tampilan website yang nyaman digunakan.`
    },
    {
        name: 'Traksi milestone 03',
        search: `Uji coba alpha tertutup bersama kelompok kreator perintis terpilih.`,
        replace: `Uji coba tertutup bersama kelompok 250 kreator perintis terpilih.`
    },
    {
        name: 'Traksi milestone 04',
        search: `Persiapan peluncuran program beta publik terkurasi kuartal mendatang.`,
        replace: `Mempersiapkan peluncuran terbuka untuk umum pada kuartal mendatang.`
    },

    // ----------------- SLIDE 20 & SECTION TIM-ROADMAP -----------------
    {
        name: 'Slide 20 subheading',
        search: `<p class="slide-subheading">Kombinasi kepemimpinan berdedikasi dan peta jalan eksekusi yang disiplin.</p>`,
        replace: `<p class="slide-subheading">Para penggagas ZANTOVA dan rencana bertahap membangun masa depan ekonomi kreatif.</p>`
    },
    {
        name: 'Section Tim-Roadmap desc',
        search: `<p class="section-description">
                        Digerakkan oleh sinergi kepemimpinan produk dan arsitektur teknologi teruji dengan peta jalan strategis yang jelas.
                    </p>`,
        replace: `<p class="section-description">
                        Para penggagas ZANTOVA dan rencana bertahap membangun masa depan ekonomi kreatif.
                    </p>`
    },
    {
        name: 'Ferdinand quote',
        search: `"Membangun ekosistem yang mengubah talenta kreatif menjadi nilai ekonomi berkelanjutan bagi jutaan kreator."`,
        replace: `"Membangun rumah bagi para kreator agar karya hebat mereka dihargai pantas dan menghasilkan penghasilan mandiri yang berkelanjutan."`
    },
    {
        name: 'Taufiiqul quote',
        search: `"Membangun arsitektur cerdas, infrastruktur komputasi berkecepatan tinggi, dan integrasi AI agar kreator fokus berkarya tanpa batas teknologi."`,
        replace: `"Menyediakan teknologi canggih dan sistem yang mudah digunakan, agar siapa pun bisa fokus berkarya tanpa dipusingkan urusan teknis."`
    },
    {
        name: 'Roadmap step 1 (slide)',
        search: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Fondasi &amp; Validasi</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Pengujian beta, kurasi 250+ kreator perintis awal.</p>`,
        replace: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Fondasi &amp; Validasi</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Pengujian sistem bersama 250+ kreator perintis pertama.</p>`
    },
    {
        name: 'Roadmap step 2 (slide)',
        search: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Marketplace Terbuka</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Peluncuran publik &amp; capaian 10.000+ pengguna aktif.</p>`,
        replace: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Marketplace Terbuka</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Platform dibuka untuk umum dengan target 10.000+ pengguna aktif.</p>`
    },
    {
        name: 'Roadmap step 3 (slide)',
        search: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekspansi B2B &amp; AI</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Solusi enterprise &amp; ekspansi pasar Asia Tenggara.</p>`,
        replace: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekspansi Bisnis (B2B)</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Kerjasama lisensi skala besar untuk kantor, agensi, dan Asia Tenggara.</p>`
    },
    {
        name: 'Roadmap step 4 (slide)',
        search: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekosistem Mandiri</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Platform global nomor satu untuk ekonomi kreatif.</p>`,
        replace: `<h4 style="color: var(--white); font-size: 13px; margin-bottom: 4px;">Ekosistem Mandiri</h4>
                                <p style="font-size: 11px; color: var(--neutral-muted);">Menjadi platform nomor satu pilihan kreator untuk berkarya dan berbisnis.</p>`
    },

    // ----------------- SLIDE 21 & SECTION THE-ASK -----------------
    {
        name: 'Slide 21 subheading',
        search: `<p class="slide-subheading">Bergabunglah bersama kami membangun ekonomi kreatif yang mandiri dan berdaya saing global.</p>`,
        replace: `<p class="slide-subheading">Mari bersama-sama membuka pintu kesuksesan bagi generasi kreator kreatif masa depan.</p>`
    },
    {
        name: 'Section The-Ask desc',
        search: `<p class="section-description">
                        Peluang kolaborasi eksklusif untuk investor strategis, kreator visioner, dan mitra korporasi.
                    </p>`,
        replace: `<p class="section-description">
                        Mari bersama-sama membuka pintu kesuksesan bagi generasi kreator kreatif masa depan.
                    </p>`
    },
    {
        name: 'The Ask looking list',
        search: `<li><span>✦</span> <strong>Investor Strategis (Pre-Seed / Seed):</strong> Akselerasi pengembangan platform dan pertumbuhan tim inti.</li>
                                <li><span>✦</span> <strong>Kreator &amp; Studio Perintis:</strong> Onboarding ke dalam gelombang awal kreator terverifikasi ZANTOVA.</li>
                                <li><span>✦</span> <strong>Mitra Agensi &amp; Enterprise:</strong> Uji coba pengadaan lisensi komersial dan alur pasokan aset digital terpadu.</li>
                                <li><span>✦</span> <strong>Mitra Teknologi &amp; Pembayaran:</strong> Kolaborasi integrasi infrastruktur digital dan ekosistem AI.</li>`,
        replace: `<li><span>✦</span> <strong>Investor &amp; Mentor Bisnis:</strong> Membantu mempercepat pengembangan teknologi dan jangkauan pasar ZANTOVA.</li>
                                <li><span>✦</span> <strong>Kreator &amp; Studio Desain:</strong> Bergabung menjadi bagian dari gelombang pertama kreator resmi ZANTOVA.</li>
                                <li><span>✦</span> <strong>Agensi, UMKM &amp; Kantor:</strong> Dapatkan akses ke ribuan aset kreatif berkualitas dengan lisensi resmi yang aman.</li>
                                <li><span>✦</span> <strong>Kampus &amp; Komunitas Kreatif:</strong> Kerjasama pelatihan, workshop keterampilan digital, dan sertifikasi mahasiswa.</li>`
    }
];

let applied = 0;
let failed = 0;

replacements.forEach(r => {
    if (html.includes(r.search)) {
        html = html.split(r.search).join(r.replace);
        applied++;
        console.log(`✓ Applied: ${r.name}`);
    } else {
        console.warn(`✗ NOT FOUND: ${r.name}`);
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
    console.log('\n🎉 Successfully updated index.html with all simplified copy!');
} else {
    console.error('\n⚠️ Did not write to index.html due to errors.');
}
