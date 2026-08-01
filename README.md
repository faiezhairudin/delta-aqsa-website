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

## Penting sebelum go-live

Versi ini ialah prototaip frontend. Portal admin, pendaftaran, notifikasi, video dan rekod infak menggunakan `localStorage`, jadi data hanya wujud dalam pelayar/peranti yang sama. Gerbang FPX/kad ialah simulasi dan tidak memproses wang sebenar. Nombor WhatsApp serta beberapa video masih menggunakan nilai contoh.

Sebelum digunakan untuk operasi sebenar, sambungkan backend/database, autentikasi admin, gerbang pembayaran sebenar, dan gantikan semua nombor, video, gambar, tenaga pengajar, jadual serta kandungan contoh dengan maklumat DELTA AQSA yang telah disahkan.

Jangan masukkan API key atau rahsia ke dalam pembolehubah `VITE_*`; nilainya boleh dilihat oleh pelawat laman.
