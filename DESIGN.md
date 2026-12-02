# DESIGN.md: PERSPEBSI

Dial: ENERGY 1 / RHYTHM 2 / MOTION 2

Design Read: situs profil organisasi profesi kedokteran untuk dokter, residen, dan publik, bergaya editorial jurnal medis.

## Identitas

Kredibel, tenang, dan tertata seperti halaman jurnal ilmiah. Tidak ada dekorasi yang tidak membawa informasi.

## Palet (2 warna inti + 1 aksen, plus netral)

| Peran | Terang | Gelap | Alasan |
|---|---|---|---|
| Kertas (inti 1) | #F4F0E8 | #14181F | Putih kekuningan hangat meniru kertas cetak jurnal, lebih manusiawi dari putih murni |
| Tinta (inti 2) | #1B2430 | #ECE7DC | Biru-hitam pekat untuk teks, kontras tinggi dan terbaca lama |
| Aksen | #A8391C | #E2785A | Vermilion tua, dipakai hanya untuk tautan aktif, garis penanda, dan satu tombol utama |
| Garis | tinta 18% | tinta 18% | Hairline pemisah, bagian dari motif |

Tidak ada gradien, glow, blur, atau bayangan besar. Elevasi hanya lewat garis.

## Tipografi

- Judul: Fraunces (serif variabel). Alasan: karakter editorial jurnal medis, tegas tanpa terkesan teknologi.
- Isi: Instrument Sans. Alasan: bersih dan terbaca di ukuran kecil, bukan pilihan default model.
- Tidak ada huruf kapital dengan letter-spacing lebar dan tidak ada monospace sebagai gaya.

## Motif identitas

Indeks bernomor: nomor bagian dengan huruf serif miring (01, 02, 03) di samping garis tipis horizontal yang "tergambar" saat masuk layar. Meniru daftar isi jurnal. Dipakai berulang di setiap bagian.

## Aksen

Satu aksen vermilion pada: tombol utama, tautan aktif, dan nomor bagian. Tidak di tempat lain.

## Tema

Toggle terang/gelap yang berfungsi penuh. Alasan: situs organisasi publik dengan pembaca beragam, tidak ada alasan kuat mengunci satu tema.

## Layout dan ritme (RHYTHM 2)

Satu bahasa komposisi (kolom editorial dengan nomor di margin kiri), dengan beberapa patahan: hero asimetris, daftar subspesialisasi berbentuk baris, daftar pusat pendidikan berbentuk tabel, dan penutup bergelombang gelap.

## Gerak (MOTION 2)

Lenis untuk scroll halus. GSAP: judul hero muncul per baris, bagian muncul satu kali saat masuk layar, garis motif tergambar. Tidak ada loop, parallax, atau animasi tak berujung. Berhenti total saat prefers-reduced-motion.

## Konten

- Tanpa angka statistik sampai ada data resmi.
- Tanpa testimoni, FAQ, atau logo "trusted by".
- Agenda dan berita ditampilkan sebagai keadaan kosong yang jujur dengan tautan ke ins.or.id.
- Kontak sekretariat tetap placeholder berlabel sampai diisi data resmi.
