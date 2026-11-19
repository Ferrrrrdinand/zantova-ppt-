/**
 * =========================================================================
 *  EVERLASTING WEDDING - PUSAT KONFIGURASI TEMPLATE (config.js)
 * =========================================================================
 * 
 *  Petunjuk Penggunaan untuk Pembeli Template:
 *  - Cukup edit data di bawah ini untuk mengubah seluruh isi website secara instan!
 *  - Tidak perlu paham koding HTML/CSS yang rumit.
 *  - Setelah diedit, simpan file ini dan refresh halaman web Anda di browser.
 * =========================================================================
 */

const WEDDING_CONFIG = {
    // ---------------------------------------------------------------------
    // 1. IDENTITAS BRAND & USAHA
    // ---------------------------------------------------------------------
    branding: {
        brandName: "Everlasting Wedding",
        tagline: "Premier Luxury Wedding Organizer & Event Planner",
        logoTitle: "Everlasting",
        logoSub: "WEDDING ORGANIZER",
        badgeText: "Premier Luxury Wedding Organizer",
        heroTitle: "Create Your",
        heroHighlight: "Perfect Moment",
        heroDescription: "Wujudkan hari bahagia pernikahan Anda dengan keanggunan abadi, konsep personal yang memukau, dan pelayanan terpercaya dari tim profesional berdedikasi.",
        trustCount: "250+ Pasangan Bahagia",
        trustSubtitle: "di seluruh Indonesia",
        experienceYears: "8+",
        satisfactionRate: "99%",
        weddingsHandled: "250+",
        copyrightText: "© 2026 Everlasting Wedding Organizer. All Rights Reserved."
    },

    // ---------------------------------------------------------------------
    // 2. KONTAK & MEDIA SOSIAL (DISCORD ZANTOFA)
    // ---------------------------------------------------------------------
    contact: {
        // Tautan Resmi Discord Zantofa
        discordUrl: "https://discord.gg/zantofa",
        discordUsername: "zantofa",
        discordDisplay: "discord.gg/zantofa (@zantofa)",
        
        // Email & Alamat
        email: "hello@everlastingwedding.id",
        address: "Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan",
        operatingHours: "Senin - Minggu: 09.00 - 21.00 WIB",

        // Link Media Sosial
        social: {
            discord: "https://discord.gg/zantofa",
            instagram: "https://instagram.com",
            tiktok: "https://tiktok.com",
            facebook: "https://facebook.com",
            youtube: "https://youtube.com"
        }
    },

    // ---------------------------------------------------------------------
    // 3. PAKET PERNIKAHAN UTAMA
    // ---------------------------------------------------------------------
    packages: [
        {
            id: "bronze",
            name: "Bronze",
            priceDisplay: "15 Juta",
            rawPrice: 15000000,
            capacity: "Hingga 100 Tamu Undangan",
            description: "Pilihan ideal untuk intimate wedding yang hangat & berkesan bersama keluarga inti.",
            badge: null,
            featured: false,
            features: [
                "Wedding Organizer Hari-H (4 Kru Profesional)",
                "Dekorasi Pelaminan Basic Elegance (4-6 Meter)",
                "Dokumentasi Foto 1 Hari Penuh (All Softcopy HD)",
                "Standard Sound System & Mic Wireless",
                "Make Up & Busana Pengantin (Akad/Pemberkatan)",
                "100 Pax Menu Katering Pilihan",
                "Buku Tamu & Kotak Angpao Eksklusif"
            ]
        },
        {
            id: "silver",
            name: "Silver",
            priceDisplay: "25 Juta",
            rawPrice: 25000000,
            capacity: "Hingga 200 Tamu Undangan",
            description: "Paket lengkap dan seimbang untuk perayaan pernikahan modern & terorganisir rapi.",
            badge: "Recommended",
            featured: false,
            features: [
                "Wedding Organizer Hari-H (6 Kru Profesional)",
                "Dekorasi Pelaminan Modern (6-8 Meter) & Lorong Bunga",
                "Foto & Video Liputan Hari-H (Teaser 1 Menit)",
                "Premium Sound System & Operator",
                "Make Up Bride & Groom + 2 Ibu Pengantin",
                "200 Pax Katering Prasmanan + 2 Menu Gubukan",
                "Acoustic Live Music Entertainment (Vokal + Piano)",
                "Undangan Digital Basic & QR Code Check-in"
            ]
        },
        {
            id: "gold",
            name: "Gold",
            priceDisplay: "40 Juta",
            rawPrice: 40000000,
            capacity: "Hingga 400 Tamu Undangan",
            description: "Pilihan paling favorit pasangan pengantin dengan kemewahan menyeluruh dan kepuasan maksimal.",
            badge: "Most Popular",
            featured: true,
            features: [
                "Full Wedding Organizer & Konsultan Konsep (8 Kru)",
                "Dekorasi Floral Premium Panggung Pelaminan (8-10 Meter)",
                "Foto & Sinematik Video Film Teaser + Full Documentary",
                "Sound System Premium 5000 Watt & Lighting Ambiance",
                "Make Up & Busana Pengantin + 2 Pasang Orang Tua",
                "400 Pax Prasmanan + 4 Macam Food Stall Eksklusif",
                "Full Band Acoustic / Chamber Music Entertainment",
                "Undangan Digital Custom Interaktif & Wedding Website",
                "Free Confetti Gun & Efek Dry Ice First Dance"
            ]
        },
        {
            id: "premium",
            name: "Premium VIP",
            priceDisplay: "65 Juta",
            rawPrice: 65000000,
            capacity: "Hingga 600+ Tamu Undangan",
            description: "Pengalaman pernikahan termegah dengan standar VIP, pelayanan eksklusif, dan dekorasi spektakuler.",
            badge: "Luxury VIP",
            featured: false,
            features: [
                "Full Service Wedding Planner & Organizer (12 Kru VIP)",
                "Dekorasi Kemegahan Ballroom Custom (Fresh Imported Flowers)",
                "Sesi Foto & Sinematik Pre-Wedding (Termasuk Kostum)",
                "Tim Dokumentasi 4 Kamera + Drone Aerial Footage",
                "Professional Sound System Concert Quality & Full Lighting Show",
                "Make Up Artist Ternama + Busana Resepsi Desainer",
                "600 Pax Royal Buffet Banquet + 6 Gourmet Stalls",
                "Live Romantic Orchestra / Mini Band + MC Profesional",
                "Live Streaming Multi-Kamera High Definition (YouTube/Zoom)",
                "Menginap 1 Malam di Honeymoon Suite Hotel Berbintang"
            ]
        }
    ],

    // ---------------------------------------------------------------------
    // 5. OPSI ADD-ON UNTUK KALKULATOR ESTIMASI BIAYA
    // ---------------------------------------------------------------------
    calculatorAddons: [
        {
            id: "addon-drone",
            name: "Dokumentasi Drone Aerial 4K",
            category: "Dokumentasi",
            price: 2500000,
            description: "Pengambilan video sinematik dari udara untuk keindahan venue"
        },
        {
            id: "addon-streaming",
            name: "Live Streaming Multi-Cam HD",
            category: "Teknologi",
            price: 3500000,
            description: "Siaran langsung resolusi tinggi via YouTube / Zoom berdurasi 3 jam"
        },
        {
            id: "addon-photobooth",
            name: "Photobooth 360 Spin Unlimited (3 Jam)",
            category: "Hiburan",
            price: 3000000,
            description: "Video spin 360 derajat instan dengan QR download untuk seluruh tamu"
        },
        {
            id: "addon-catering-extra",
            name: "Extra Katering +100 Pax Prasmanan",
            category: "Katering",
            price: 7500000,
            description: "Penambahan 100 porsi menu prasmanan lengkap & dessert mewah"
        },
        {
            id: "addon-live-band",
            name: "Full Acoustic Band + MC Profesional",
            category: "Hiburan",
            price: 4500000,
            description: "Band akustik 4 musisi (vokal, piano, saksofon, bass) + MC acara"
        },
        {
            id: "addon-dry-ice",
            name: "Efek Dry Ice & Fireworks Cold Spark",
            category: "Spesial Efek",
            price: 1800000,
            description: "Kabut tebal awan lantai & 4 kembang api dingin bebas asap (First Dance)"
        },
        {
            id: "addon-mua-family",
            name: "Make Up & Hairdo Tambahan 4 Orang Keluarga",
            category: "Tata Rias",
            price: 2000000,
            description: "Perias profesional untuk saudara kandung atau bridesmaid"
        },
        {
            id: "addon-honeymoon",
            name: "Voucher Honeymoon Suite Hotel Bintang 5 (2D1N)",
            category: "Akomodasi",
            price: 3200000,
            description: "Kamar romantis dengan dekorasi kelopak mawar & breakfast buffet"
        }
    ],

    // ---------------------------------------------------------------------
    // 6. TEMA WARNA TERSEDIA
    // ---------------------------------------------------------------------
    themes: [
        {
            id: "champagne",
            name: "Royal Champagne",
            color: "#c5a059",
            badgeText: "Classic Luxury"
        },
        {
            id: "rose-gold",
            name: "Blush Rose Gold",
            color: "#d4827d",
            badgeText: "Romantic Floral"
        },
        {
            id: "sage-green",
            name: "Sage Botanical",
            color: "#5f7e67",
            badgeText: "Rustic Garden"
        },
        {
            id: "royal-navy",
            name: "Midnight & Gold",
            color: "#1e2c4c",
            badgeText: "Grand Ballroom"
        }
    ],

    // ---------------------------------------------------------------------
    // 7. FOTO GALERI DOKUMENTASI (LIGHTBOX PREVIEW)
    // ---------------------------------------------------------------------
    gallery: [
        {
            title: "Royal Elegance Celebration",
            category: "Grand Ballroom",
            caption: "Resepsi megah dengan sentuhan kristal dan bunga impor di Ballroom Bintang 5.",
            image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
            isLarge: true
        },
        {
            title: "Romantic Sunset Vows",
            category: "Outdoor Garden",
            caption: "Prosesi ikrar suci bernuansa alam terbuka berlatar pemandangan senja nan syahdu.",
            image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85",
            isLarge: false
        },
        {
            title: "Eternal Promise & Ring Details",
            category: "Details & Rings",
            caption: "Detail cincin pernikahan bertabur permata diapit buket mawar segar pilihan.",
            image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
            isLarge: false
        },
        {
            title: "Luxury Floral Centerpiece",
            category: "Banquet Styling",
            caption: "Penataan meja jamuan VIP dengan peralatan makan emas dan bunga segar bermekaran.",
            image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85",
            isLarge: false
        },
        {
            title: "Magical First Dance",
            category: "First Dance",
            caption: "Momen tarian pertama pengantin diselimuti kabut awan lembut dan gemerlap lampu temaram.",
            image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85",
            isLarge: false
        },
        {
            title: "Intimate Wedding Arch",
            category: "Ceremony Backdrop",
            caption: "Dekorasi gapura pelaminan minimalis bernuansa rustic floral bernilai estetika tinggi.",
            image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
            isLarge: false
        }
    ],

    // ---------------------------------------------------------------------
    // 8. TESTIMONI KLIEN
    // ---------------------------------------------------------------------
    testimonials: [
        {
            names: "Andi & Sarah",
            initials: "A&S",
            venue: "Pernikahan di The Ritz-Carlton, Jakarta",
            year: "2026",
            rating: 5,
            featured: false,
            quote: "Tim Everlasting benar-benar totalitas! Acara pernikahan kami berjalan begitu tenang dan tertata rapi. Keluarga besar sangat terkesan dengan keramahan tim WO-nya."
        },
        {
            names: "Rizky & Amanda",
            initials: "R&A",
            venue: "Pernikahan di Plataran Dharmawangsa, Jakarta",
            year: "2026",
            rating: 5,
            featured: true,
            quote: "Dekorasi bunga segarnya luar biasa harum dan mewah, persis seperti moodboard impian saya di Pinterest. Dokumentasi videonya pun bikin nangis haru saat nonton bareng keluarga."
        },
        {
            names: "Fajar & Nabila",
            initials: "F&N",
            venue: "Pernikahan di InterContinental Pondok Indah",
            year: "2025",
            rating: 5,
            featured: false,
            quote: "Sangat responsif dan komunikatif sejak pertama kali konsultasi via Discord. Semua vendor dipersiapkan dengan baik tanpa ada kendala sama sekali di hari-H."
        }
    ],

    // ---------------------------------------------------------------------
    // 9. FAQ (PERTANYAAN UMUM)
    // ---------------------------------------------------------------------
    faqs: [
        {
            question: "Apakah paket pernikahan dapat di-custom sesuai kebutuhan?",
            answer: "Tentu saja! Seluruh paket yang kami sediakan bersifat modular dan fleksibel. Anda dapat menambah, mengurangi, atau mengganti item vendor (misalnya menyesuaikan jumlah pax catering, venue khusus, atau upgrade dokumentasi) sesuai dengan konsep dan anggaran Anda."
        },
        {
            question: "Bagaimana tahapan konsultasi dan pembayaran?",
            answer: "Konsultasi awal bersifat 100% gratis tanpa komitmen. Setelah menyepakati konsep dan paket, Anda cukup membayar Down Payment (DP) untuk mengunci tanggal acara. Sisa pembayaran dapat dicicil melalui beberapa termin hingga menjelang hari-H pelaksanaan acara."
        },
        {
            question: "Berapa lama waktu ideal untuk memesan paket sebelum hari-H?",
            answer: "Waktu ideal berkisar antara 6 hingga 12 bulan sebelum tanggal pernikahan untuk memastikan ketersediaan venue favorit dan persiapan yang leluasa. Namun, kami juga melayani program express wedding (3-4 bulan) dengan koordinasi intensif."
        },
        {
            question: "Apakah Everlasting melayani pernikahan di luar kota / Destination Wedding?",
            answer: "Ya, kami melayani destination wedding di seluruh wilayah Indonesia (seperti Bali, Bandung, Yogyakarta, Surabaya) dan luar negeri. Tim kami akan mengurus koordinasi logistik vendor secara menyeluruh."
        },
        {
            question: "Bagaimana cara melakukan estimasi budget sebelum meeting?",
            answer: "Anda dapat menggunakan fitur 'Kalkulator Estimasi Biaya' di website ini. Pilih paket utama dan centang add-on yang diinginkan, lalu klik 'Kirim Estimasi ke Discord' untuk langsung terhubung dengan tim kami."
        }
    ]
};

// Pastikan konfigurasi tersedia di window scope
if (typeof window !== "undefined") {
    window.WEDDING_CONFIG = WEDDING_CONFIG;
}
