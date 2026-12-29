# DELTA AQSA Website

Laman React yang disediakan untuk deployment melalui OpenAI Sites.

## Jalankan secara lokal

Keperluan: Node.js 22.13 atau lebih baharu dan npm.

```bash
npm ci
npm run dev
```

## Semakan sebelum deployment

```bash
npm run lint
npm run build
npm run start
```

Build production akan dijana di dalam `dist/`. Gunakan Node.js 22.13 atau lebih baharu.

## Dashboard admin (`/admin`)

Jadual kelas dan jenis kelas disimpan dalam pangkalan data D1 Sites (`DB` dalam `.openai/hosting.json`) dan diubah di `/admin`.

- Log masuk guna "Sign in with ChatGPT". Hanya e-mel dalam rahsia `ADMIN_EMAILS` (dipisah dengan koma) boleh ubah data. Tetapkan di Sites: More actions > Settings, tanda sebagai secret.
- Skema: `db/schema.ts`. Migrasi: `drizzle/` (`0001_seed_timetable.sql` isi jadual asal). Jana migrasi baru dengan `npm run db:generate`.
- Jika pangkalan data tiada, laman utama guna jadual asal dalam `src/data.ts`.

Uji secara lokal: letak `ADMIN_EMAILS=admin@contoh.my` dalam `.dev.vars`, jalankan `npm run build`, kemudian untuk setiap fail dalam `drizzle/`:

```bash
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_init.sql
```

Lepas itu `npm run dev` dan buka `/admin` dengan pengepala tempatan `oai-authenticated-user-id: local-admin` dan `oai-authenticated-user-email: admin@contoh.my`.

## Ahli kariah & pengumuman

- Borang awam "Daftar Ahli Kariah" (`#daftar`) hantar ke `/api/daftar` dan simpan dalam jadual `members` (nombor telefon unik, persetujuan PDPA wajib).
- Di `/admin`: tab **Ahli kariah** (cari, muat turun CSV, salin nombor/e-mel) dan tab **Pengumuman & blast** (tulis pengumuman yang dipaparkan di atas laman utama, kemudian hantar satu-satu melalui pautan WhatsApp `wa.me` atau sekali gus melalui Gmail BCC). Tiada bayaran API.
- Migrasi: `drizzle/0002_members_announcements.sql`.

## Galeri gambar

- Bahagian "Suasana kelas" (`#galeri`) di laman utama dipaparkan bila ada sekurang-kurangnya satu gambar.
- Di `/admin` tab **Galeri**: muat naik gambar (dikecilkan dalam pelayar ke ~1600px dan ~600px), tukar kapsyen, susun dan padam.
- Sebelum memilih gambar, admin mesti mengesahkan persetujuan ibu bapa atau penjaga setiap kanak-kanak yang boleh dikenal pasti dalam gambar. Masa pengesahan direkodkan bagi setiap gambar.
- Gambar disimpan dalam D1 (jadual `photos`, base64) dan dihantar oleh `/api/galeri/[id]` (`?saiz=kecil` untuk grid). Tiada storan R2 diperlukan.
- Migrasi: `drizzle/0003_photos.sql`.

## Game Juara Kongsi

- Selepas daftar, setiap ahli dapat pautan sendiri `/?ref=KOD#infak` dengan butang Kongsi di WhatsApp. Ahli lama dapat kod melalui migrasi `drizzle/0004_referrals.sql`.
- Pelawat yang buka pautan disimpan dalam pelayar (`localStorage`); bila dia daftar, `members.referred_by` = ahli yang kongsi. Lawatan dikira sekali bagi setiap pelayar (`ref_visits`).
- Laman utama `#juara`: Papan Juara (nama ringkas sahaja, contoh "Ahmad R.") + markah sendiri. API awam: `/api/kongsi`.
- `/admin` tab **Juara Kongsi**: kedudukan bulan ini / semua masa, siapa dijemput, CSV, WhatsApp tahniah, hantar pautan kepada ahli.
- Infak sebenar (QR/bank) tidak dapat dijejak; markah = ahli baru yang daftar melalui pautan.

## Penting sebelum go-live

Jangan masukkan API key atau rahsia ke dalam pembolehubah `VITE_*`; nilainya boleh dilihat oleh pelawat laman.

## Kelas dibuka (kekosongan kelas)

- Bahagian "Kelas masih dibuka" (`#kelas-dibuka`) dipaparkan di atas laman utama bila ada sekurang-kurangnya satu kelas yang dipaparkan. Setiap slot ada butang **Daftar** yang buka WhatsApp admin dengan mesej siap ditulis (nama kelas + slot), dan setiap kelas ada pautan **Kongsi di WhatsApp**.
- `/admin` tab **Kelas dibuka**: tambah, ubah, susun, sembunyikan (bila penuh) atau padam. Slot dan maklumat ditulis satu baris satu perkara.
- Jadual `open_classes`. Migrasi `drizzle/0005_open_classes.sql` (juga isi dua kelas: Hafazan dan Tashih & Tahsin).

## Siaran kuliah Surau Ar-Rawdhah (`/surau`)

- Logo Surau Ar-Rawdhah di menu atas (sebelah logo DELTA) buka `/surau`: satu pautan tetap untuk jemaah simpan atau kongsi di grup WhatsApp.
- Bahagian atas ikut keadaan siaran terbaru: **Sedang Live** → **Rakaman Kuliah Hari Ini** (selepas admin tekan Tamat live, atau sendiri selepas 3 jam) → **Rakaman Terakhir** dengan tarikh jelas jika siaran hari ini belum bermula. Halaman semak `/api/siaran` setiap minit.
- Bawah video: aktiviti terdekat (dari jadual kelas), pengumuman, WhatsApp dan lokasi, dan plugin halaman Facebook surau (hantaran terkini dikemas kini sendiri oleh Facebook).
- `/admin` tab **Siaran surau**: tampal pautan video Facebook dari telefon (Kongsi > Salin pautan), pilih Sedang live / Rakaman, tanda video tegak, Tamat live, padam.
- Pilihan automatik: tetapkan rahsia `FB_PAGE_TOKEN` (Page access token halaman Facebook surau, dari admin Page tersebut) dan jika perlu `FB_PAGE_ID`. Siaran live baru diambil dari Graph API (`/live_videos`) sendiri, disemak paling kerap setiap 2 minit.
- Migrasi: `drizzle/0006_broadcasts.sql`.

## Notifikasi azan dan tahajud (Web Push)

- Pengguna tekan "Hidupkan notifikasi azan" di kad waktu solat. Pelayar simpan langganan di `/api/push` (jadual `push_subscriptions`, hanya alamat push dan pilihan tahajud, tiada data peribadi). iPhone perlu "Tambah ke Skrin Utama" dahulu (`public/manifest.webmanifest`).
- Kunci VAPID dijana sendiri kali pertama dan disimpan dalam jadual `settings`; tiada rahsia perlu ditetapkan.
- Sites tiada penjadual, jadi **sesuatu mesti memanggil `https://<domain>/api/push/hantar` setiap minit** (contoh akaun percuma cron-job.org). Panggilan itu selamat diulang: setiap waktu solat dihantar sekali sahaja, dan hanya dalam 20 minit selepas masuk waktu.
- Push dihantar tanpa isi; `public/sw.js` tanya `/api/push/semasa` untuk dapatkan tajuk dan isi notifikasi.
- Setiap notifikasi azan bawa satu ayat Al-Quran atau hadis sahih dari `src/amalan.ts` (7 bagi setiap waktu, bertukar setiap hari). Terjemahan ayat: Abdullah Basmeih; hadis: Sahih al-Bukhari dan Sahih Muslim sahaja.
- Tahajud: pengguna pilih 4.30 atau 5.00 pagi; bunyinya sentiasa selawat. Masa disimpan dalam `push_subscriptions.tahajud` (migrasi `drizzle/0009_tahajud.sql`; lajur `tahajud_isi` tidak digunakan lagi). Penghantaran guna panggilan `/api/push/hantar` yang sama.
- Audio azan: `public/audio/` (CC BY 3.0; kredit dalam `src/azan.ts` dan dipaparkan di kad amalan). `selawat.mp3` ialah rakaman yang diberi Faiz. **Pelayar tidak benarkan notifikasi web guna fail bunyi sendiri**, jadi bila laman ditutup telefon guna bunyi notifikasi biasa dan azan dimainkan selepas notifikasi ditekan. Bila laman sedang dibuka, azan berbunyi sendiri tepat pada waktunya (tidak bergantung pada cron).

## Maksud bacaan dalam solat

- Bahagian "Maksud dalam solat" (`#maksud-solat`) di bawah waktu solat, pada laman utama dan `/waktu-solat`. Pautan terus: `/waktu-solat#maksud-solat`.
- Teks, maksud dan sumber: `src/bacaanSolat.ts`. Gambar orang bersolat (SVG): `src/components/GambarSolat.tsx`.
