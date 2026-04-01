# Kinanti Telur Website

Website e-commerce sederhana untuk toko telur segar lokal "Kinanti Telur".
Dibangun menggunakan HTML, Tailwind CSS (CDN), dan JavaScript murni — tanpa framework backend.

---

## Deskripsi

Platform toko online yang memungkinkan pelanggan memilih produk telur segar berdasarkan berat (1–5 kg),
menambahkan ke keranjang, mengisi form pemesanan, memilih jasa kirim, memilih metode pembayaran,
lalu mengkonfirmasi pesanan. Semua data keranjang disimpan di `localStorage`.

---

## Fitur Lengkap

- Navbar sticky + responsif dengan hamburger menu mobile
- Hero section dengan ilustrasi dan tombol CTA
- Stats bar (pelanggan, produk, rating)
- Grid 4 produk dengan pilihan berat 1–5 kg dan harga dinamis
- Keranjang belanja (cart modal) — tambah, kurangi qty, hapus item
- Perhitungan total harga otomatis
- Penyimpanan cart di `localStorage`
- Form pemesanan dengan validasi JavaScript
- Ringkasan pesanan otomatis di form
- Checkout 3 langkah: Pilih Jasa Kirim → Pilih Pembayaran → Konfirmasi
- Notifikasi toast animasi
- Animasi hover kartu produk
- Halaman Tentang Kami
- Footer dengan kontak dan media sosial
- Desain responsif mobile-first

---

## Teknologi

- HTML5
- Tailwind CSS (via CDN)
- JavaScript Vanilla ES6+

---

## Struktur Folder

```
kinanti-telur/
├── index.html    # Markup HTML + konfigurasi Tailwind + semua section halaman
├── script.js     # Semua logika JS (cart, produk, checkout, validasi, event)
└── README.md     # Dokumentasi project
```

---

## Cara Menjalankan

1. Download atau clone project ini
2. Pastikan `index.html` dan `script.js` berada dalam satu folder
3. Buka `index.html` langsung di browser (double-click atau drag ke browser)
4. Tidak perlu server lokal atau instalasi apapun

> Koneksi internet diperlukan untuk memuat Tailwind CSS dari CDN.

---

## Cara Menggunakan

1. Buka halaman di browser
2. Scroll ke bagian Produk atau klik menu "Produk" di navbar
3. Pilih berat (1–5 kg) pada produk yang diinginkan — harga otomatis muncul
4. Klik "+ Tambah ke Keranjang"
5. Klik ikon keranjang di navbar untuk melihat isi cart
6. Klik "Lanjut Pesan" → isi form nama, alamat, nomor HP
7. Klik "Lanjut ke Pengiriman" → pilih jasa kirim
8. Klik "Lanjut ke Pembayaran" → pilih metode bayar
9. Cek ringkasan → klik "Konfirmasi Pesanan"

---

## PANDUAN GANTI GAMBAR & IKON

Saat ini semua visual menggunakan emoji karena tidak memerlukan file gambar eksternal.
Panduan di bawah menjelaskan cara mengganti setiap bagian — baik tetap pakai emoji
maupun diganti dengan file gambar nyata (`<img>`).

---

### 1. Logo Navbar (Teks + Emoji)

Lokasi: `index.html`, sekitar baris 50

```html
<!-- SEBELUM -->
<a href="#beranda" class="text-white text-xl font-bold tracking-wide flex items-center gap-2">
  🥚 Kinanti Telur
</a>

<!-- GANTI DENGAN GAMBAR LOGO -->
<a href="#beranda" class="flex items-center gap-2">
  <img src="images/logo.png" alt="Kinanti Telur" class="h-9 w-auto" />
</a>
```

> Simpan file logo di folder `images/logo.png`. Ukuran rekomendasi: tinggi 36–48px, format PNG transparan.

---

### 2. Logo di Footer

Lokasi: `index.html`, sekitar baris 230

```html
<!-- SEBELUM -->
<h3 class="text-xl font-bold mb-3">🥚 Kinanti Telur</h3>

<!-- GANTI DENGAN GAMBAR -->
<img src="images/logo-white.png" alt="Kinanti Telur" class="h-10 w-auto mb-3" />
```

> Gunakan versi logo putih agar kontras di atas background coklat footer.

---

### 3. Ilustrasi Hero Section (Emoji Dekoratif)

Lokasi: `index.html`, sekitar baris 105–118

```html
<!-- SEBELUM: emoji dekoratif -->
<div class="absolute inset-0 flex items-center justify-center text-9xl select-none">
  🥚
</div>
<div class="absolute top-6 right-6 text-5xl animate-bounce select-none">🐔</div>
<div class="absolute bottom-8 left-6 text-4xl select-none">🌾</div>

<!-- GANTI DENGAN GAMBAR PRODUK / ILUSTRASI -->
<img src="images/hero-telur.png" alt="Telur Segar" class="w-full h-full object-contain drop-shadow-xl" />
```

> Rekomendasi: gambar PNG transparan ukuran 400×400px. Bisa pakai foto produk atau ilustrasi vektor.

---

### 4. Gambar / Ikon Produk (Kartu Produk)

Lokasi: `script.js`, array `products`, field `emoji` — sekitar baris 9–40

```js
// SEBELUM: pakai emoji
const products = [
  { id: 1, name: "Telur Ayam Kampung", emoji: "🥚", ... },
  { id: 2, name: "Telur Ayam Negeri",  emoji: "🍳", ... },
  { id: 3, name: "Telur Omega",        emoji: "💛", ... },
  { id: 4, name: "Telur Bebek",        emoji: "🦆", ... },
];
```

Untuk mengganti dengan gambar nyata, ubah field `emoji` menjadi `image` lalu update template kartu:

```js
// LANGKAH 1 — ubah data produk di script.js
const products = [
  { id: 1, name: "Telur Ayam Kampung", image: "images/telur-kampung.jpg", ... },
  { id: 2, name: "Telur Ayam Negeri",  image: "images/telur-negeri.jpg",  ... },
  { id: 3, name: "Telur Omega",        image: "images/telur-omega.jpg",   ... },
  { id: 4, name: "Telur Bebek",        image: "images/telur-bebek.jpg",   ... },
];
```

```js
// LANGKAH 2 — ubah bagian template di fungsi renderProducts() (script.js ~baris 195)
// SEBELUM:
<div class="bg-background flex items-center justify-center h-36 text-7xl relative">
  ${p.emoji}

// GANTI DENGAN:
<div class="bg-background flex items-center justify-center h-36 relative overflow-hidden">
  <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
```

```js
// LANGKAH 3 — ubah emoji di renderCart() (script.js ~baris 148) agar cart juga pakai gambar
// SEBELUM:
<span class="text-3xl">${item.emoji}</span>

// GANTI DENGAN:
<img src="${item.image}" alt="${item.name}" class="w-10 h-10 rounded-lg object-cover" />
```

> Simpan semua gambar produk di folder `images/`. Format JPG/PNG, ukuran rekomendasi 400×400px.
> Jangan lupa tambahkan field `image` ke setiap objek di array `products`.

---

### 5. Ikon Jasa Kirim

Lokasi: `script.js`, array `shippingOptions`, field `emoji` — sekitar baris 44–50

```js
// SEBELUM: pakai emoji warna
const shippingOptions = [
  { id: "gosend",  name: "GoSend Instant", emoji: "🟢", ... },
  { id: "jne",     name: "JNE Reguler",    emoji: "🔵", ... },
  { id: "jnt",     name: "J&T Express",    emoji: "🔴", ... },
  { id: "sicepat", name: "SiCepat HALU",   emoji: "🟡", ... },
  { id: "ambil",   name: "Ambil Sendiri",  emoji: "🏠", ... },
];
```

Untuk mengganti dengan logo resmi jasa kirim:

```js
// LANGKAH 1 — ubah field emoji menjadi image di script.js
const shippingOptions = [
  { id: "gosend",  name: "GoSend Instant", image: "images/logo-gosend.png",  ... },
  { id: "jne",     name: "JNE Reguler",    image: "images/logo-jne.png",     ... },
  { id: "jnt",     name: "J&T Express",    image: "images/logo-jnt.png",     ... },
  { id: "sicepat", name: "SiCepat HALU",   image: "images/logo-sicepat.png", ... },
  { id: "ambil",   name: "Ambil Sendiri",  image: "images/icon-store.png",   ... },
];
```

```js
// LANGKAH 2 — ubah template di fungsi renderShippingOptions() (script.js ~baris 270)
// SEBELUM:
<span class="text-2xl">${s.emoji}</span>

// GANTI DENGAN:
<img src="${s.image}" alt="${s.name}" class="w-10 h-10 object-contain rounded" />
```

> Ukuran rekomendasi logo jasa kirim: 80×80px, format PNG transparan.

---

### 6. Ikon Metode Pembayaran

Lokasi: `script.js`, array `paymentOptions`, field `emoji` — sekitar baris 53–60

```js
// SEBELUM: pakai emoji
const paymentOptions = [
  { id: "transfer_bca", name: "Transfer BCA",       emoji: "🏦", ... },
  { id: "transfer_bri", name: "Transfer BRI",       emoji: "🏦", ... },
  { id: "gopay",        name: "GoPay",              emoji: "💚", ... },
  { id: "ovo",          name: "OVO",                emoji: "💜", ... },
  { id: "dana",         name: "DANA",               emoji: "💙", ... },
  { id: "cod",          name: "Bayar di Tempat",    emoji: "💵", ... },
];
```

Untuk mengganti dengan logo resmi:

```js
// LANGKAH 1 — ubah field emoji menjadi image di script.js
const paymentOptions = [
  { id: "transfer_bca", name: "Transfer BCA",    image: "images/logo-bca.png",   ... },
  { id: "transfer_bri", name: "Transfer BRI",    image: "images/logo-bri.png",   ... },
  { id: "gopay",        name: "GoPay",           image: "images/logo-gopay.png", ... },
  { id: "ovo",          name: "OVO",             image: "images/logo-ovo.png",   ... },
  { id: "dana",         name: "DANA",            image: "images/logo-dana.png",  ... },
  { id: "cod",          name: "Bayar di Tempat", image: "images/icon-cod.png",   ... },
];
```

```js
// LANGKAH 2 — ubah template di fungsi renderPaymentOptions() (script.js ~baris 290)
// SEBELUM:
<span class="text-2xl">${p.emoji}</span>

// GANTI DENGAN:
<img src="${p.image}" alt="${p.name}" class="w-10 h-10 object-contain rounded" />
```

> Ukuran rekomendasi logo pembayaran: 80×80px, format PNG transparan.

---

### 7. Ilustrasi Section Tentang

Lokasi: `index.html`, sekitar baris 215

```html
<!-- SEBELUM: emoji besar -->
<div class="flex-1 flex justify-center text-8xl select-none">
  🐔🥚🌾
</div>

<!-- GANTI DENGAN FOTO / ILUSTRASI -->
<div class="flex-1 flex justify-center">
  <img src="images/foto-peternakan.jpg" alt="Peternakan Kinanti"
    class="rounded-2xl shadow-lg w-full max-w-sm object-cover" />
</div>
```

> Rekomendasi: foto peternakan atau produk, ukuran 600×500px, format JPG.

---

### 8. Favicon (Ikon Tab Browser)

Lokasi: `index.html`, di dalam `<head>` setelah tag `<title>`

```html
<!-- TAMBAHKAN baris ini di dalam <head> -->
<link rel="icon" type="image/png" href="images/favicon.png" />
```

> Ukuran favicon: 32×32px atau 64×64px, format PNG atau ICO.

---

### Ringkasan Lokasi Semua Visual

| Visual | File | Lokasi | Field/Tag |
|--------|------|--------|-----------|
| Logo navbar | `index.html` | ~baris 50 | Teks + emoji dalam `<a>` |
| Logo footer | `index.html` | ~baris 230 | Teks + emoji dalam `<h3>` |
| Ilustrasi hero | `index.html` | ~baris 105–118 | Emoji dalam `<div>` |
| Gambar produk | `script.js` | array `products`, field `emoji` | Dirender oleh `renderProducts()` |
| Ikon produk di cart | `script.js` | fungsi `renderCart()` ~baris 148 | `${item.emoji}` |
| Logo jasa kirim | `script.js` | array `shippingOptions`, field `emoji` | Dirender oleh `renderShippingOptions()` |
| Logo pembayaran | `script.js` | array `paymentOptions`, field `emoji` | Dirender oleh `renderPaymentOptions()` |
| Ilustrasi tentang | `index.html` | ~baris 215 | Emoji dalam `<div>` |
| Favicon tab browser | `index.html` | `<head>` | Tag `<link rel="icon">` |

---

### Struktur Folder Rekomendasi Setelah Tambah Gambar

```
kinanti-telur/
├── index.html
├── script.js
├── README.md
└── images/
    ├── logo.png              ← logo navbar (transparan)
    ├── logo-white.png        ← logo footer (putih)
    ├── favicon.png           ← ikon tab browser
    ├── hero-telur.png        ← ilustrasi hero section
    ├── foto-peternakan.jpg   ← foto section tentang
    ├── telur-kampung.jpg     ← gambar produk 1
    ├── telur-negeri.jpg      ← gambar produk 2
    ├── telur-omega.jpg       ← gambar produk 3
    ├── telur-bebek.jpg       ← gambar produk 4
    ├── logo-gosend.png       ← logo jasa kirim
    ├── logo-jne.png
    ├── logo-jnt.png
    ├── logo-sicepat.png
    ├── logo-bca.png          ← logo pembayaran
    ├── logo-bri.png
    ├── logo-gopay.png
    ├── logo-ovo.png
    └── logo-dana.png
```

---

## Dokumentasi index.html

### Baris 1–7 — Deklarasi Dokumen & Meta
Mendefinisikan HTML5, bahasa Indonesia, encoding UTF-8, viewport responsif, judul tab, dan memuat Tailwind CSS dari CDN.

### Baris 8–22 — Konfigurasi Tailwind Custom Colors
Mendaftarkan 4 warna custom: `primary` (#A98B76), `secondary` (#BFA28C), `background` (#F3E4C9), `accent` (#BABF94).
Dipakai sebagai class Tailwind seperti `bg-primary`, `text-accent`, dll.

### Baris 23–47 — Custom CSS (style tag)
Animasi yang tidak bisa dilakukan murni Tailwind:
- `pop` — animasi badge keranjang saat item ditambahkan
- `slideIn` / `fadeOut` — animasi toast notification
- `product-card` — efek angkat saat hover
- `.shipping-card.selected` / `.payment-card.selected` — highlight saat dipilih
- `.weight-btn` — transisi tombol pilih berat

### Baris 49–87 — Navbar
Sticky navbar dengan logo, menu desktop (hidden di mobile), tombol keranjang dengan badge counter,
tombol hamburger mobile, dan dropdown mobile menu.

### Baris 90–120 — Hero Section
Dua kolom: kiri berisi badge, heading H1, deskripsi, dua tombol CTA.
Kanan berisi ilustrasi dekoratif emoji dengan animasi bounce.

### Baris 122–130 — Stats Bar
Strip penuh lebar berisi 4 statistik: pelanggan, jenis produk, kesegaran, rating.

### Baris 132–142 — Produk Section
Container kosong `#product-grid` yang diisi oleh `renderProducts()` di JavaScript.
Grid responsif: 1 kolom (mobile) → 2 kolom (tablet) → 4 kolom (desktop).

### Baris 144–172 — Cart Modal
Modal fullscreen tersembunyi. Overlay gelap + panel slide-in dari kanan.
Berisi header, area scroll item (`#cart-items`), total harga, dan tombol "Lanjut Pesan".

### Baris 174–218 — Form Pemesanan
Form dengan `novalidate` (validasi ditangani JS). Berisi input nama, textarea alamat,
input HP, kotak ringkasan pesanan otomatis, dan tombol submit "Lanjut ke Pengiriman".

### Baris 220–310 — Checkout Modal (3 Langkah)
Modal dengan step indicator visual (1 → 2 → 3):
- Step 1: pilih jasa kirim (diisi `renderShippingOptions()`)
- Step 2: pilih pembayaran (diisi `renderPaymentOptions()`)
- Step 3: konfirmasi ringkasan lengkap (diisi `renderConfirmation()`)

### Baris 312–344 — Tentang Section
Dua kolom: kiri ilustrasi emoji, kanan teks cerita usaha dan 4 badge keunggulan.

### Baris 346–372 — Footer / Kontak
Grid 3 kolom: brand + tagline, info kontak, tombol media sosial dummy.

### Baris 374–375 — Toast Container & Script
Container toast di pojok kanan bawah. Script `script.js` dimuat di akhir `<body>`.

---

## Dokumentasi script.js

### Baris 8–40 — Data Produk (`products`)
Array 4 objek produk. Setiap objek: `id`, `name`, `pricePerKg`, `emoji`, `badge`, `desc`.
Harga dihitung dinamis: `pricePerKg × kg` yang dipilih user.

### Baris 42 — `weightOptions`
Array `[1, 2, 3, 4, 5]` — pilihan berat dalam kg yang ditampilkan sebagai tombol di kartu produk.

### Baris 44–50 — Data Jasa Kirim (`shippingOptions`)
Array 5 opsi pengiriman. Setiap objek: `id`, `name`, `emoji`, `eta`, `price`.
GoSend, JNE, J&T, SiCepat, dan Ambil Sendiri (gratis).

### Baris 52–60 — Data Pembayaran (`paymentOptions`)
Array 6 metode bayar. Setiap objek: `id`, `name`, `emoji`, `info`.
Transfer BCA, BRI, GoPay, OVO, DANA, COD.

### Baris 63–68 — State Global
- `cart` — array item keranjang, diinisialisasi dari localStorage
- `selectedShipping` — objek jasa kirim yang dipilih
- `selectedPayment` — objek metode bayar yang dipilih
- `orderData` — data form pemesan (nama, alamat, hp)
- `selectedWeights` — objek `{ productId: kg }` pilihan berat per produk

### Baris 71–73 — `formatRupiah(amount)`
Mengubah integer ke format Rupiah. Contoh: `35000` → `"Rp 35.000"`.

### Baris 75–81 — `loadCart()`
Membaca cart dari `localStorage` key `"kinanti_cart"`. Dibungkus try/catch, fallback array kosong.

### Baris 83–85 — `saveCart()`
Menyimpan state `cart` ke `localStorage` sebagai JSON string.

### Baris 88–113 — `addToCart(productId, kg)`
Menambahkan produk ke cart. Harga dihitung `pricePerKg × kg`.
Cart key unik: `"productId_kg"` — produk sama tapi beda berat = entri terpisah.
Jika sudah ada, tambah qty. Jika baru, push objek baru. Lalu save, render, update badge, toast.

### Baris 115–120 — `removeFromCart(cartKey)`
Hapus item dari cart berdasarkan `cartKey` menggunakan `Array.filter()`.

### Baris 122–133 — `changeQty(cartKey, delta)`
Ubah qty item. Delta `+1` atau `-1`. Jika qty ≤ 0, otomatis hapus item.

### Baris 135–137 — `calculateTotal()`
Hitung total semua item: `price × qty` dijumlahkan dengan `Array.reduce()`.

### Baris 139–175 — `renderCart()`
Render ulang isi cart modal. Jika kosong tampilkan pesan kosong.
Jika berisi, render kartu item dengan nama, berat, harga, tombol +/−, tombol hapus.

### Baris 177–190 — `updateCartCount()`
Update badge angka di ikon keranjang navbar. Animasi `pop` 300ms saat berubah. Sembunyikan jika kosong.

### Baris 193–210 — `updateOrderSummary()`
Update kotak ringkasan di form pemesanan. Tampil/sembunyikan otomatis sesuai isi cart.
Menampilkan daftar item dengan format "emoji nama Xkg × qty — harga".

### Baris 213–255 — `renderProducts()`
Render semua kartu produk ke `#product-grid`. Setiap kartu berisi:
area gambar/emoji, badge opsional, nama, deskripsi, 5 tombol berat (1–5 kg),
area harga dinamis (`#price-{id}`), dan tombol "Tambah ke Keranjang".

### Baris 258–290 — `selectWeight(productId, kg)`
Dipanggil saat tombol berat diklik. Menyimpan pilihan ke `selectedWeights`.
Highlight tombol aktif (bg-primary), reset tombol lain.
Update tampilan harga: `pricePerKg × kg` ditampilkan di `#price-{id}`.

### Baris 292–298 — `addSelectedToCart(productId)`
Wrapper untuk tombol "Tambah ke Keranjang". Cek apakah berat sudah dipilih.
Jika belum, tampilkan toast peringatan. Jika sudah, panggil `addToCart()`.

### Baris 301–308 — `showToast(message)`
Buat elemen toast dinamis, tambahkan ke `#toast-container`, hapus otomatis setelah 3200ms.

### Baris 311–325 — `validateForm()`
Validasi 3 field: nama (tidak kosong), alamat (tidak kosong), HP (minimal 10 digit angka).
Tampilkan/sembunyikan pesan error per field. Return `true` jika semua valid.

### Baris 328–340 — `openCheckoutModal()` & `closeCheckoutModal()`
Buka/tutup modal checkout. Reset pilihan shipping & payment saat dibuka.
Render ulang opsi pengiriman dan pembayaran. Kunci/buka scroll body.

### Baris 342–351 — `goToStep(step)`
Navigasi antar step checkout. Sembunyikan semua step, tampilkan step aktif.
Update class step indicator: `done` (sudah lewat), `active` (sekarang), default (belum).

### Baris 354–370 — `renderShippingOptions()`
Render kartu pilihan jasa kirim ke `#shipping-options`.
Setiap kartu: emoji/logo, nama, estimasi waktu, harga ongkir.

### Baris 372–378 — `selectShipping(id)`
Simpan pilihan jasa kirim ke `selectedShipping`. Toggle class `selected` pada kartu.

### Baris 381–397 — `renderPaymentOptions()`
Render kartu pilihan metode bayar ke `#payment-options`.
Setiap kartu: emoji/logo, nama metode, info rekening/nomor.

### Baris 399–405 — `selectPayment(id)`
Simpan pilihan pembayaran ke `selectedPayment`. Toggle class `selected` pada kartu.

### Baris 408–445 — `renderConfirmation()`
Render ringkasan lengkap di step 3: data pemesan, daftar produk + berat + qty,
jasa kirim + ongkir, metode bayar + info, dan grand total (subtotal + ongkir).

### Baris 448–510 — `DOMContentLoaded` Event Listener
Entry point utama. Semua event listener didaftarkan di sini:

| Event | Elemen | Aksi |
|-------|--------|------|
| DOMContentLoaded | — | Init: renderProducts, renderCart, updateCartCount |
| click | `#cart-btn` | Buka cart modal, kunci scroll |
| click | `#close-cart` | Tutup cart modal |
| click | `#cart-overlay` | Tutup cart modal |
| click | `#checkout-btn` | Tutup cart modal, scroll ke form |
| click | `#menu-btn` | Toggle mobile menu |
| click | `#mobile-menu a` | Tutup mobile menu |
| submit | `#order-form` | Validasi → simpan orderData → buka checkout modal |
| click | `#close-checkout` | Tutup checkout modal |
| click | `#checkout-overlay` | Tutup checkout modal |
| click | `#btn-to-payment` | Validasi shipping → goToStep(2) |
| click | `#btn-back-shipping` | goToStep(1) |
| click | `#btn-to-confirm` | Validasi payment → renderConfirmation → goToStep(3) |
| click | `#btn-back-payment` | goToStep(2) |
| click | `#btn-confirm-order` | Konfirmasi → toast → reset semua |

---

## Color Palette

| Nama | Hex | Penggunaan |
|------|-----|------------|
| `primary` | `#A98B76` | Navbar, tombol utama, heading, border aktif, step aktif |
| `secondary` | `#BFA28C` | Hover state, border input, elemen sekunder |
| `background` | `#F3E4C9` | Background halaman, area gambar produk, form |
| `accent` | `#BABF94` | Badge, tag keunggulan, step selesai |

---

## Author

**Kinanti Telur**
Peternakan lokal, Jawa Tengah
📞 0812-3456-7890
✉️ kinantitelur@email.com

---

## Catatan

- Project berjalan sepenuhnya di sisi klien (frontend only), tidak ada backend
- Data keranjang disimpan di `localStorage` dengan key `"kinanti_cart"`
- Form pemesanan tidak terhubung ke server — untuk integrasi nyata, tambahkan endpoint API atau redirect ke WhatsApp Business
- Tailwind CSS dimuat via CDN, koneksi internet diperlukan
- Semua visual saat ini menggunakan emoji — lihat panduan "Ganti Gambar & Ikon" di atas untuk upgrade ke gambar nyata
