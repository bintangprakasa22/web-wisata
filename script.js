// --- 1. Fungsi Menu Navigasi Mobile (Hamburger) ---
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

// Menambahkan event click pada burger icon
menu.addEventListener('click', function() {
    // Menambahkan/menghilangkan class 'active' untuk menampilkan menu
    menuLinks.classList.toggle('active');
    
    // Animasi burger menu jadi 'X'
    menu.classList.toggle('is-active');
});

// Menutup menu mobile saat salah satu link diklik
const navLinksArr = document.querySelectorAll('.nav-links a');
navLinksArr.forEach(link => {
    link.addEventListener('click', () => {
        if(menuLinks.classList.contains('active')) {
            menuLinks.classList.remove('active');
            menu.classList.remove('is-active');
        }
    });
});


// --- 2. Simulasi Detail Button (Destinasi) ---
const detailButtons = document.querySelectorAll('.detail-btn');

detailButtons.forEach(button => {
    button.addEventListener('click', () => {
        const destinasiNama = button.getAttribute('data-target');
        alert(`Sedang menyiapkan detail untuk: ${destinasiNama}. (Karena ini web statis di GitHub Pages, kita tidak bisa navigasi ke PHP/Database, tapi JS bisa menanganinya di sini)`);
    });
});


// --- 3. Menangani Formulir Kontak (Simulasi) ---
const contactForm = document.getElementById('contact-form');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Mencegah reload halaman
        e.preventDefault();
        
        // Ambil data (opsional)
        const name = this.querySelector('input[type="text"]').value;

        // Tampilkan pesan
        alert(`Terima kasih ${name}! Pesan kamu (disimulasikan) berhasil terkirim. GitHub Pages tidak memiliki server untuk mengirim email asli, tapi kode ini membuktikan JS berjalan.`);
        
        // Reset form
        this.reset();
    });
}