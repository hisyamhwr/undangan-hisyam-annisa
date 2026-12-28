# Memasang RSVP ke Google Sheets

1. Buka https://sheets.new dan beri nama, misalnya "RSVP Annisa & Hisyam".
2. Pilih **Ekstensi > Apps Script**. Hapus isi editor, tempel seluruh isi `Code.gs`, lalu simpan.
3. Klik **Terapkan (Deploy) > Deployment baru**, pilih jenis **Aplikasi web**:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja** (bukan "Siapa saja yang memiliki Akun Google")
4. Klik **Terapkan** dan izinkan aksesnya. Google menampilkan peringatan "belum diverifikasi" karena skrip ini buatan sendiri: pilih **Lanjutan > Buka**.
5. Salin **URL aplikasi web** (berakhiran `/exec`) dan isikan ke `RSVP_URL` di `index.html`.

Tab "RSVP" dibuat otomatis. Total tamu yang hadir:

    =SUMIF(RSVP!C:C;"Hadir";RSVP!D:D)

- Sembunyikan ucapan: isi kolom **Tampilkan** dengan `Tidak`.
- Jangan ubah urutan kolom.
- Setelah mengubah skrip: **Terapkan > Kelola deployment > Edit > Versi baru**, supaya URL tetap sama.
