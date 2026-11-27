# IEM Vault — Katalog & Koleksi In-Ear Monitor

Aplikasi web single-page (PWA) berbahasa Indonesia untuk katalog, koleksi,
dan perbandingan In-Ear Monitor (IEM). Dark theme, clean, mobile-first —
ditujukan untuk dipakai sebagai aplikasi Android via PWA.

> Repurpose dari repo `day-2-Smart-Contract-Fundamentals-Solidity-Avalanche-`
> yang kosong: repo tersebut dipakai ulang menjadi aplikasi IEM ini.
> File-file di sini dibuat lokal saja dan **tidak di-push ke GitHub**.

## Fitur

- **Katalog 12 IEM nyata**: Moondrop Chu II, 7Hz Salnotes Zero:2, Tangzu
  Wan'er S.G, KZ ZS10 Pro X, Truthear Hexa, Moondrop Aria 2, Simgot EW200,
  Truthear Zero:RED, KZ Castor, Moondrop Kato, 7Hz Timeless II, Letshuoer
  S12 Pro.
- **Search** berdasarkan nama / brand.
- **Filter** berdasarkan sound signature, jenis driver, dan rentang harga;
  **sort** berdasarkan harga (termurah / termahal) atau nama (A–Z / Z–A).
- **Modal detail** tiap IEM: driver, signature, impedansi, sensitivitas,
  deskripsi, dan tips pairing.
- **Koleksi Saya & Wishlist**, tersimpan di `localStorage` perangkat.
- **Bandingkan** 2 IEM side-by-side (tabel perbandingan).
- **Kalkulator EQ preset sederhana**: preset Flat, Bass Boost, Vocal,
  Treble, Warm — plus slider manual Bass / Mid / Treble (±6 dB).
- **Tips pairing** per IEM + tips umum (eartips, sumber, EQ).
- **PWA installable**: `manifest.json` + service worker (`sw.js`,
  cache-first untuk halaman & aset utama).

> **Disclaimer:** semua harga (USD) dan spesifikasi teknis adalah
> perkiraan umum dan dapat berubah. Cek toko resmi sebelum membeli.
> Jangan jadikan data di sini satu-satunya sumber keputusan pembelian.

## Struktur file

| File | Keterangan |
| --- | --- |
| `index.html` | Single page app: header, search/filter, grid, koleksi/wishlist, compare, EQ/pairing, modal |
| `styles.css` | Dark theme, mobile-first, grid responsif |
| `app.js` | Data 12 IEM + semua logika (search, filter, sort, modal, localStorage, compare, EQ) |
| `manifest.json` | Manifest PWA (name `IEM Vault`, display standalone, warna gelap) |
| `sw.js` | Service worker cache-first |
| `README.md` | Dokumen ini |
| `.gitignore` | Abaikan file umum (node_modules, .env, log, dsb.) |

Ikon di `manifest.json` (`icons/icon-192.png` dan `icons/icon-512.png`)
baru dideklarasikan sebagai placeholder — file ikon biner belum dibuat.
Ganti dengan PNG 192×192 dan 512×512 sebelum memublikasikan PWA.

## Cara run

Buka langsung `index.html` di browser, atau lebih baik serve statis
(agar service worker & manifest bekerja — service worker butuh
http/https atau localhost):

```bash
cd iem-app
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Alternatif: `npx serve .` atau ekstensi Live Server di editor.

## Cara jadi APK Android

### Opsi 1 — Install PWA di Chrome Android (paling mudah)

1. Serve / hosting aplikasi di HTTPS (atau `localhost` untuk uji lokal).
2. Buka di Chrome Android.
3. Menu ⋮ → **Install app** / **Tambahkan ke layar utama**.
4. Aplikasi muncul sebagai ikon mandiri di layar utama.

### Opsi 2 — PWABuilder (APK / AAB)

1. Hosting aplikasi di URL HTTPS publik.
2. Buka <https://www.pwabuilder.com>, masukkan URL tersebut.
3. Ikuti pemeriksaan PWA, lalu pilih paket **Android** untuk mengunduh
   APK / AAB (PWABuilder membungkus PWA dengan Capacitor / TWA).
4. Instal APK hasil unduhan di perangkat Android.

### Opsi 3 — Capacitor (opsional, untuk pengembangan lanjut)

Bungkus folder ini sebagai aplikasi Capacitor dan build dengan
Android Studio. Perlu Node.js, Android SDK, dan ikon/splash asli.

## Catatan

- Tidak ada data pribadi dalam repo ini (tanpa NIM, email, atau nama).
- Data tersimpan lokal di browser (localStorage); tidak ada backend
  atau akun.
