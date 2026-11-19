document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi semua ikon dari library Lucide
    lucide.createIcons();

    // Ambil elemen yang dibutuhkan dari DOM
    const fabContainer = document.querySelector('.fab-container');
    const fabButton = document.querySelector('.fab');

    // Tambahkan event listener untuk klik pada tombol utama
    fabButton.addEventListener('click', () => {
        // Toggle kelas 'active' pada kontainer utama
        // CSS akan menangani semua animasi berdasarkan kelas ini
        fabContainer.classList.toggle('active');
    });
});
