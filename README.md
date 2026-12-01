# Portofolio Digital — Kelas X PPLG

Website portofolio statis berbasis **HTML, CSS, dan JavaScript murni**. Inspirasi datang dari portofolio monokrom modern, tetapi identitas visual, struktur, tipografi, dan interaksinya dibuat ulang: minimalis dengan **blok aksen biru tebal**, bukan tiruan langsung.

## Tujuan
Menampilkan identitas, keahlian, karya, pengalaman, pendidikan/sertifikat, dan kontak secara profesional, jujur, mudah diakses, serta relevan untuk bidang PPLG.

## Target pengunjung
Guru/pembimbing, teman sekelas, calon klien atau rekan kolaborasi, dan perguruan tinggi. Karena pembuat masih kelas X, bagian pengalaman diisi dengan aktivitas sekolah, bukan PKL.

## Fitur
**Wajib:** Beranda, Tentang Saya, Keahlian (teknis + nonteknis), minimal 3 Proyek, detail proyek, Pengalaman & aktivitas, Pendidikan & Sertifikat, Kontak, navigasi + footer, dan desain responsif.

**Nilai plus:** dark/light mode, pencarian & filter proyek, Bahasa Indonesia/Inggris, statistik karya, tombol CV (demo), animasi teks per kata, kursor pengikut, satu karakter latar hitam putih yang besar dan sedikit blur, serta mini-game “Tangkap Bug” yang tampil langsung sebelum footer. Fokus konten adalah pembuatan game.

## Teknologi
- HTML5 semantik + `<dialog>` untuk detail proyek; mini-game tampil inline
- CSS custom properties, grid/flexbox, `clamp()`, `prefers-reduced-motion`, noise SVG halus (grid sengaja dihapus)
- JavaScript vanilla: render data, i18n ringan, filter, validasi form, `IntersectionObserver`, `localStorage`, kursor pengikut, kartu proyek dengan label kategori + status
- Kartu proyek memakai sudut kotak (bukan round), gambar cover, meta “KATEGORI • TEKNOLOGI”, badge status, tombol detail, dan tombol “Mainkan game” bila demo tersedia
- Foto, karakter latar, dan screenshot proyek milik sendiri di folder `assets/`; ikon/SVG pendukung dibuat sendiri — tanpa library/CDN eksternal

## Menjalankan
Buka `index.html` langsung di browser, atau jalankan server statis:

```bash
cd "web porto"
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Mengisi data
Semua konten ada di objek `DATA` dalam `script.js`. Teks atau tautan yang masih berbentuk `[...]` adalah **TODO** dan ditampilkan dengan garis putus-putus.

Yang perlu diganti:
1. `profile`: nama, peran, intro, bio, sekolah, tahun masuk, minat, tujuan karier, email, LinkedIn, GitHub, colophon.
2. `assets/foto-formal.png` sudah dipakai di hero. Jika ingin lebih ringan, konversi ke `.webp`/`.jpg` terkompresi lalu ubah path di `index.html`.
3. `skills`: sesuaikan nama dan persentase secara jujur.
4. `projects`: minimal 3 karya lengkap dengan masalah, tujuan, peran, proses, tantangan, solusi, hasil, pembelajaran, demo, repository, dan screenshot. `Rumahku Bersih` memakai tautan Scratch `https://scratch.mit.edu/projects/1381633947`; `The House Mirror` diberi status “Dalam pengembangan” dan belum ada demo publik. Kategori yang dipakai: `Game` dan `Aset`.
5. `experiences`, `certificates`: isi sesuai bukti yang bisa dipertanggungjawabkan. Sertifikat saat ini sengaja menampilkan “Coming soon” karena belum tersedia; `certificates: []`.
6. Letakkan `cv.pdf` di folder `assets/` dan ubah `cvButton` di `script.js` dari toast menjadi tautan unduhan.
7. Ganti `assets/favicon.svg` sesuai identitasmu.

## Etika & keamanan
- Jangan tampilkan alamat lengkap, NIK, kata sandi, token API, atau data sensitif lain.
- Cantumkan sumber jika memakai aset/library pihak ketiga.
- Form kontak hanya simulasi: pesan tersimpan di `localStorage` browser pengunjung dengan status `pending`, bukan terkirim ke server. Gunakan tautan email untuk balasan nyata.

## Publikasi
Folder ini siap diunggah ke GitHub Pages, Netlify, atau Vercel sebagai static site. Setelah dipublikasikan, cantumkan tautan website dan repository sumber di dokumentasi pengumpulan.

## Dokumentasi tambahan
Lihat `dokumentasi/README.md` untuk daftar screenshot desktop/smartphone yang perlu disiapkan.

## Kendala & solusi yang diantisipasi
| Kendala | Solusi |
|---|---|
| Data pribadi belum tersedia | Placeholder jelas ditandai `[...]` dan link dinonaktifkan sampai diisi |
| Tidak ada backend form | Validasi client-side + `localStorage`, dengan pesan transparan dan fallback email |
| Template/asing terlihat terlalu mirip | Identitas, layout, tipografi, mini-game, dan sudut kartu dibuat berbeda dari referensi |
| Kinerja di ponsel | Kursor dinonaktifkan pada perangkat tanpa hover; karakter latar satu gambar saja; animasi CSS ringan, tanpa library eksternal |
| Karakter latar mengganggu teks | Satu karakter saja, hitam putih, blur halus, opacity rendah, dan berada di belakang konten (`z-index: -1`) |
| Belum punya sertifikat | Bagian sertifikat menampilkan “Coming soon” dan tidak menghitung angka palsu |

## Checklist sebelum dikumpulkan
- [ ] Profil berisi informasi yang benar
- [ ] Minimal 3 proyek dengan peran, teknologi, dan detail proses
- [ ] Semua menu, tombol, tautan, dan form diuji
- [ ] Responsif di desktop dan smartphone (tanpa scroll horizontal)
- [ ] Ejaan, gambar, dan tampilan diperiksa
- [ ] Website dipublikasikan dan tautannya dapat dibuka
- [ ] Screenshot desktop + smartphone disiapkan
- [ ] Siap menjelaskan kode, proses, tantangan, dan pembelajaran
