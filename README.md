# Undangan Digital Annisa & Hisyam — Lanjutan di Claude

Situs: https://hisyamhwr.github.io/undangan-hisyam-annisa/ (GitHub Pages)

## Struktur
- `index.html` — seluruh HTML, CSS, dan JS
- `assets/` — gambar (`foto-*`, `frame-*`, dekorasi per section) dan `musik-sunda.mp3`; untuk mengganti foto, timpa file dengan nama dan rasio yang sama
- Foto baru: simpan sebagai file di `assets/`, jangan ditanam base64 di `index.html` karena cover jadi lambat
- `assets/og.jpg` — gambar preview saat link dibagikan (WhatsApp dll.), 1200×630
- Kalau alamat situs berubah, perbarui URL `og:image` di `index.html`

## Data final
- Annisa Fitriani (putri Bpk Deni Firmansah, S.Sos., M.Si. & Ibu Nunung Nurhayati, S.Kep., Ners.)
- Hisyam Hawari (putra Bpk Suroto, S.Pd. & Ibu Lilik Setyani)
- Rabu, 27 Januari 2027 — Akad 08.00–10.00 WIB, Resepsi 10.30–14.00 WIB
- Suwandie's Heritage, Jl. Pangeran Soeriaatmadja No.42, Kotakulon, Kec. Sumedang Sel., Kab. Sumedang, Jawa Barat
- Hashtag: #HIStheANNswer
- Nama tamu custom lewat parameter URL: `?to=Nama+Tamu` (alias ?kepada= ?nama=, hash #to= juga jalan)
- Meta `robots` noindex sengaja dipasang (halaman memuat nomor rekening dan alamat rumah), jangan dihapus
- Mode gelap paksa (Samsung Internet): di Android semua warna dikunci oleh skrip "kunci warna" di `index.html` supaya tampilan semua HP sama. Kartu baru yang punya latar harus ditambahkan ke daftar `KARTU`; teks baru terkunci otomatis
- Musik: instrumen Sunda (potongan satu putaran penuh, 2:56) terpasang, main saat BUKA UNDANGAN ditekan, loop, tombol musik pause/play

## Aturan design (jangan dilanggar)
- Semua dekorasi adalah aset gambar (oil pastel paint clean neat, detail halus, BUKAN crayon); jangan hardcode dekorasi CSS/SVG baru
- Palet: mint/hijau light + dusty red dari peony/mawar + krem + sage + emas lembut
- TIDAK ada background gelap/cokelat, TIDAK ada buah stroberi, TIDAK ada awan di sambungan section (transisi = fade blurry putih/mint)
- Ornamen rasio asli, tidak stretch/clip; teks di area tenang; 8pt grid
- Pohon = kanopi daun rimbun dari tepi, bukan pohon berbatang; intensitas tumbuhan bervariasi per section
- Frame elegan tidak rame bunga; sentuhan Sunda diterima (mega mendung, melati, angklung, pendopo)
- Animasi tempo lembut (gerak masuk 2–3 detik, mulai dan berhenti pelan, jarak geser kecil), smooth di HP, hormati prefers-reduced-motion
- Section yang sudah dihapus jangan ditambah lagi: Salam, Live Streaming, Ngunduh Mantu, Dress Code, Video, Album, Doa, Turut Mengundang, Penutup, stiker RSVP
- Cover nama pendek "Annisa & Hisyam"; hero nama lengkap

## Catatan
- RSVP/ucapan disimpan ke Google Sheets lewat Apps Script; pemasangan di `rsvp/README.md`. URL-nya ada di `RSVP_URL` pada `index.html`
- Tombol Instagram masih placeholder
- Deploy: push ke `main`, GitHub Pages terbit otomatis. Hosting lain: upload `index.html` beserta folder `assets/`
