# Slot aset brand

Letakkan logo resmi Simpul Seni di sini. `components/Logo.tsx` membacanya
langsung — tidak ada kode yang perlu diubah.

| Berkas | Dipakai di | Catatan |
|---|---|---|
| `logo.svg` | Header | Lockup penuh: wordmark merah + subtitle "Dewan Kesenian Jakarta" teal |
| `logo-terang.svg` | Footer | Varian untuk latar gelap (`#001E21`) |
| `logo-mark.svg` | Favicon, OG | Mark/ikon saja, tanpa teks |

Selama berkas belum ada, `Logo` menampilkan wordmark tipografis dengan warna
brand yang sama sebagai fallback.

## Palet brand

| Token | Hex | Peran |
|---|---|---|
| `merah` | `#EB3B39` | Aksen utama — wordmark, penanda aktif |
| `teal` | `#0198A6` | Aksen sekunder — subtitle, kepadatan peta |
| `kuning` | `#FFBC00` | Aksen tersier, dipakai hemat |
| `paper` | `#FFFFFF` | Latar utama |
| `ink` | `#001E21` | Teks utama & latar gelap |

Dua turunan gelap dipakai khusus untuk teks dan tautan agar lolos kontras
WCAG AA di atas `paper` — `merah-deep #B62825` dan `teal-deep #016A74`.
Warna brand aslinya tetap dipakai untuk elemen besar dan non-teks.
