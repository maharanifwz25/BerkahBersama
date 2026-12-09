BERKAH BERSAMA - FRONTEND MODERN (REVISI KATALOG & BERANDA)

Halaman utama:
- index.php dan index.html: beranda dengan hero visual baru, highlight kategori, layanan, dan CTA.
- katalog.html: satu halaman katalog gabungan untuk tenda/dekorasi, kursi/perlengkapan acara, dan furniture kantor.
- about.html: tentang kami.
- news.php: arsip berita dari konten yang tersedia di backup.
- contact.html: informasi kontak.
- event.php dan product.php: halaman layanan/perlengkapan dari hasil backup.

Kompatibilitas URL lama:
- portfolio.html otomatis mengarahkan pengunjung ke katalog.html.
- furniture.html otomatis mengarahkan pengunjung ke katalog.html.

Fitur katalog:
- Filter kategori: Semua, Tenda & Dekorasi, Kursi & Perlengkapan, Furniture Kantor.
- Kolom pencarian nama/jenis perlengkapan.
- Foto dapat dibuka dalam ukuran lebih besar.
- Layout responsif untuk desktop dan perangkat mobile.

Aset dan kode:
- css/modern.css: tampilan responsif.
- js/modern.js: navigasi mobile, filter kategori, dan pencarian katalog.
- Folder images/ dan foto_berita/ tetap menggunakan aset dari backup awal.

PENTING:
1. Ini adalah pembaruan frontend berdasarkan file yang berhasil diekstrak, bukan pemulihan backend/database.
2. Form kontak lama tidak dipertahankan karena action sendmail.php tidak ditemukan dalam backup. Halaman kontak baru memakai tautan telepon, email, WhatsApp, dan Google Maps.
3. Konten berita yang ditampilkan adalah arsip ringkas yang tersedia pada backup.
4. Pastikan nomor telepon, alamat, email, foto, dan informasi layanan diperiksa kembali sebelum dipublikasikan.
5. Unggah isi folder WebsiteBackup-PenyewaanAlatPesta ke document root hosting (misalnya public_html). Pastikan index.php/index.html berada langsung di document root.
6. Uji dahulu pada hosting/server lokal sebelum mengganti website produksi.


VERSI FRONTEND STATIS (TANPA BACKEND)
- Halaman utama: index.html
- Berita: news.html
- Katalog: katalog.html
- Semua navigasi internal menggunakan file .html.
- Website ini dapat dijalankan dengan VS Code Live Server atau hosting statis; tidak membutuhkan PHP, database, maupun backend.
- Untuk hosting, upload seluruh isi folder website ke public_html (atau document root hosting).
- File .php yang masih ada hanya salinan kompatibilitas/arsip; tidak digunakan oleh navigasi website.


OPTIMASI SEO DASAR (VERSI 1)
- Ditambahkan title dan meta description unik untuk halaman utama.
- Ditambahkan canonical URL yang konsisten dengan URL tanpa ekstensi .html.
- Ditambahkan Open Graph metadata dasar.
- Ditambahkan LocalBusiness JSON-LD pada halaman beranda menggunakan informasi kontak/alamat yang tersedia di file website.
- Ditambahkan robots.txt dan sitemap.xml.
- Tautan navigasi internal utama diarahkan ke URL bersih: /, /about, /katalog, /news, dan /contact.
- Tidak ada perubahan desain/CSS utama.
