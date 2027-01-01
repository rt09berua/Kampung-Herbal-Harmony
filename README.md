# Kampung Herbal Harmony Berua

Aplikasi RT Perumahan Bukit Deltamas: iuran air, keamanan, dan sampah, laporan keuangan, berat sampah per rumah, surat dengan QR, data keluarga, dan pengumuman.

- **Halaman depan:** website umum (sambutan, galeri herbal, sampah per blok, kegiatan, pengumuman, pengurus). Warga dan pengelola masuk lewat tombol **Masuk**.
- **Tampilan:** repo ini, dijalankan di GitHub Pages dan bisa dipasang di HP.
- **Server:** `apps-script/Code.gs`, dipasang di Google Sheets milik Gmail RT.
- **Data:** Google Sheets dan Google Drive milik Gmail RT, tetap privat.

> Repo ini terlihat umum. Jangan mengunggah data warga, PIN, sandi, atau gambar tanda tangan ke sini.

## 1. Siapkan Google Sheets (pakai laptop, akun Gmail RT)

1. Buka [sheets.new](https://sheets.new), beri nama misalnya `Data Kampung Herbal`. Jangan dibagikan ke siapa pun.
2. Buka **Ekstensi > Apps Script**. Hapus isi `Code.gs`, tempel seluruh isi `apps-script/Code.gs`, lalu simpan.
3. Kembali ke Google Sheets dan muat ulang halamannya. Tunggu sampai menu **Kampung Herbal** muncul.
4. Pilih **Kampung Herbal > Siapkan awal**. Google meminta izin. Karena ini skrip buatan sendiri, akan muncul peringatan "belum diverifikasi": pilih **Advanced/Lanjutan**, lalu lanjutkan ke proyek ini.
5. Jalankan **Siapkan awal** sekali lagi bila belum berjalan. Catat empat sandi sementara yang tampil (ketua, sekretaris, bendahara, petugas). Sandi hanya tampil sekali.

## 2. Isi data rumah dan data sampah

File `Data_Awal.gs` dikirim terpisah karena berisi nama warga. **Jangan diunggah ke GitHub.**

1. Di Apps Script, tekan **+ > Script**, beri nama `Data_Awal`, lalu tempel seluruh isi `Data_Awal.gs` dan simpan.
2. Kembali ke Google Sheets, muat ulang, lalu pilih **Kampung Herbal > Isi data awal**.
3. Hasilnya harus: 105 rumah dan 385 catatan sampah (4.263,75 kg, Juli sampai November 2026).
4. Hapus lagi file `Data_Awal` dari Apps Script.

Rumah atau catatan yang sudah ada tidak ditimpa, jadi aman bila terpencet dua kali. Setelah itu periksa lembar **Rumah**, terutama baris yang punya isi di kolom `catatan`. Nilai kolom `status`: `menetap`, `kontrak`, `kosong`, atau `fasilitas`.

**Lakukan ini sebelum aplikasi pertama kali dibuka**, karena tagihan bulan berjalan dibuat dari nominal di lembar Rumah.

### Data warga (anggota keluarga)

File `Data_Warga.gs` juga dikirim terpisah dan **tidak boleh diunggah ke GitHub**. Caranya sama: tempel sebagai skrip baru `Data_Warga`, simpan, muat ulang Sheet, pilih **Kampung Herbal > Isi data warga**, lalu hapus lagi skripnya. Tiap rumah hanya diisi sekali, jadi perbaikan pengurus tidak tertimpa. Perbaikan anggota keluarga dilakukan dari aplikasi. Nomor yang diawali huruf R dipakai untuk rumah di Jl. Berua Raya, misalnya `R20`.

## 3. Pasang sebagai Web app

1. Di Apps Script: **Deploy > New deployment**, pilih jenis **Web app**.
2. **Execute as: Me** dan **Who has access: Anyone**.
3. Salin alamat yang berakhiran `/exec`. Bila dibuka di browser, seharusnya tampil `"Server Kampung Herbal aktif."`.

"Anyone" berarti alamatnya bisa dihubungi, bukan berarti datanya terbuka. Setiap permintaan tetap diperiksa lewat PIN dan peran.

## 4. Pasang tampilannya di GitHub Pages

1. Buka `config.js`, tempel alamat `/exec` di antara tanda petik.
2. Buat repo baru, unggah semua isi folder ini ke bagian utama repo. GitHub hanya menerima 100 file sekali unggah, jadi unggah `assets/herbal` dan `assets/jalan` lebih dulu, lalu sisanya.
3. **Settings > Pages > Deploy from a branch**, pilih `main` dan `/ (root)`.
4. Buka alamat Pages yang muncul, lalu masuk sebagai `ketua` memakai sandi sementara.

## 5. Pengaturan pertama (akun ketua)

Menu **Lainnya > Pengaturan**:

1. Nama pengurus dan nama Ketua RW (untuk kolom Mengetahui di surat). Kelurahan Berua dan Kecamatan Biringkanaya sudah terisi.
2. Bulan mulai pencatatan dan saldo sebelum bulan itu (boleh minus).
3. Rekening transfer, atau matikan fitur transfer.
4. Unggah tanda tangan dan stempel (PNG transparan).

Setelah itu buka **Warga**, pilih rumah, isi nomor WA, lalu tekan **Buat PIN dan kirim lewat WA**. Coba dulu dengan 2–3 rumah sebelum dibagikan ke semua warga.

## Mengisi website

Menu **Lainnya > Isi website** (Ketua dan Sekretaris):

- **Galeri herbal:** 87 tanaman masuk otomatis saat **Siapkan awal** dan langsung tampil. Foto dan semua keterangan bisa diubah. Tekan **Tandai ditanam** untuk tanaman yang memang ada di kampung.
- **Jalan tematik:** 9 jalan masuk bersamaan. Foto papan, tema, nomor blok, dan daftar tanamannya bisa diubah.
- Isian awal hanya masuk sekali. Yang sudah diubah tidak ditimpa, yang sudah dihapus tidak muncul lagi.
- Foto bawaan ada di `assets/herbal` dan `assets/jalan`. Foto pengganti masuk ke Drive, dan keterangan sumber fotonya hilang otomatis. Jangan hapus keterangan sumber selama fotonya masih dipakai.
- **Kegiatan** dan **foto sampah:** unggah sampai 6 foto sekali kirim. Foto dikecilkan dan data lokasinya dibuang di HP sebelum dikirim. Foto dari petugas dicek dulu sebelum tampil.
- **Halaman depan:** sambutan, nomor WA resmi RT, jumlah alat.
- **Pengumuman** hanya muncul di website bila dicentang "Tampilkan juga di website".

Foto disimpan di folder Drive `Kampung Herbal - foto website`. Tiap foto hanya terbuka untuk umum selama ditampilkan. Bukti transfer, nota, TTD, dan stempel ada di folder privat yang terpisah. Website tidak pernah memuat nama warga, iuran, atau data keluarga. Perubahan langsung di Google Sheets muncul paling lambat 10 menit.

## Siapa bisa apa

| | Ketua | Sekretaris | Bendahara | Warga |
|---|---|---|---|---|
| Iuran, transfer, kas | ya | tidak | ya | miliknya |
| Data keluarga | ya | ya | tidak | miliknya |
| Periksa surat | ya | ya | tidak | ajukan |
| Setujui atau batalkan surat | ya | tidak | tidak | tidak |
| Berat sampah | semua rumah | semua rumah | tidak | miliknya |
| Isi website | ya | ya | tidak | tidak |
| Pengumuman | ya | ya | baca | baca |
| Pengaturan, TTD, stempel | ya | tidak | tidak | tidak |

Akun **petugas** hanya membuka menu Sampah (semua rumah), mengirim foto untuk dicek, dan membaca pengumuman. Akun ini tidak melihat iuran, keluarga, surat, atau nomor WA.

Akun **pendamping** dipakai orang yang membantu Ketua RT. Ketua mengaktifkan dan mematikannya di **Lainnya > Pengaturan > Akun pendamping**. Akun ini melihat menu yang sama dengan Ketua tetapi tidak bisa mengubah apa pun, dan pembatasannya dijaga di server. NIK, agama, nomor WA, foto bukti transfer, nota, dan tanda tangan tidak dikirim ke akun ini. Waktu masuknya tercatat di lembar Log.

## Memperbarui aplikasi

- **Tampilan:** unggah file yang berubah dan naikkan angka `VERSI` di `sw.js`.
- **Server:** tempel `Code.gs` baru, lalu **Deploy > Manage deployments > Edit > Version: New version > Deploy**. Jangan membuat deployment baru, karena alamatnya akan berganti. Setelah menempel versi baru, jalankan juga **Kampung Herbal > Siapkan awal** sekali supaya kolom baru ditambahkan. Data lama dan sandi tidak berubah.

## Bila ada masalah

- **Belum terhubung:** `config.js` masih kosong.
- **Server belum menjawab dengan benar:** cek akses "Anyone", atau versi baru belum di-deploy.
- **Ketua lupa sandi:** di Google Sheets, **Kampung Herbal > Reset sandi Ketua**.
- **Sekretaris/bendahara lupa sandi:** Ketua, menu Pengaturan > Akun pengurus.
- **Warga lupa PIN:** Ketua atau Sekretaris, menu Warga > Reset PIN.

## Lisensi

Huruf surat: turunan TeX Gyre Bonum (lihat `fonts/LISENSI.txt`).

## Aturan yang perlu diketahui

- Uang dicatat pada bulan **diterimanya**. Pelunasan tunggakan Oktober yang dibayar Desember masuk laporan Desember, sehingga laporan lama tidak berubah.
- Berat sampah diisi per rumah per minggu: minggu 1 (tanggal 1–7), 2 (8–14), 3 (15–21), 4 (22–akhir bulan). Warga bisa mengisi bulan ini dan bulan lalu, pengurus sampai 12 bulan ke belakang.
- Rekap bulanan (Excel dan PDF) memakai susunan kolom yang sama dengan Google Sheets lama. Rumah yang belum mengisi tampil 0 di rekap, dan "Belum mengisi" di aplikasi.
- Lima kali salah PIN mengunci akun 15 menit.
- Surat memakai formulir Surat Pengantar RT/RW ukuran F4. Tanda tangan Ketua RW tetap dibubuhkan setelah dicetak.
- NIK dan agama dihapus otomatis 90 hari setelah surat terbit. Sesudah itu surat tidak bisa diunduh lagi, tetapi QR-nya tetap bisa diperiksa.
- Boleh mengedit lembar **Rumah** langsung di Google Sheets. Untuk lembar lain, lakukan lewat aplikasi. Jangan mengubah nama lembar atau judul kolom.
- Saat ketua RT berganti: serahkan akun Gmail RT, ganti sandinya, reset semua akun pengurus, dan ganti TTD.
