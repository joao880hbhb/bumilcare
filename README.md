# bumil

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Panduan Aset Foto & Video

Semua path dan nama file ada di satu tempat: `src/constants/assets.ts` (`PHOTO_ASSETS` dan `VIDEO_ASSETS`).

Struktur folder:

```
public/assets/
├── images/   <- 30 foto/thumbnail placeholder (format .png)
└── videos/   <- 11 video edukasi (belum ada, tinggal ditaruh)
```

Cara ganti aset:

1. Taruh file kamu di folder yang sesuai.
2. **Samakan nama filenya** dengan daftar di bawah (termasuk ekstensinya).
3. Kalau format foto kamu bukan `.png` (misal `.jpg`), ganti ekstensi di `src/constants/assets.ts` pada baris yang bersangkutan.
4. Refresh browser. Tidak perlu mengubah kode halaman.

Placeholder `.png` dibuat otomatis oleh `scripts/ensure-placeholders.mjs` saat `npm run dev` / `npm run build` dijalankan. Script hanya membuat file yang belum ada, jadi file asli kamu tidak akan ditimpa.

Daftar nama file:

| Halaman / bagian | Folder | Nama file |
| --- | --- | --- |
| Avatar Bunda (Home, Profile) | `images/` | `avatar-bunda.png` |
| Banner edukasi (Home) | `images/` | `banner-edukasi.png` |
| Mood Bahagia / Senang / Biasa / Sedih / Marah / Stres | `images/` | `mood-bahagia.png`, `mood-senang.png`, `mood-biasa.png`, `mood-sedih.png`, `mood-marah.png`, `mood-stres.png` |
| Menu HPL / Nutrisi / Notes / Edukasi | `images/` | `menu-hpl.png`, `menu-nutrisi.png`, `menu-notes.png`, `menu-edukasi.png` |
| Piring nutrisi (6 segmen) | `images/` | `nutrisi-karbohidrat.png`, `nutrisi-protein.png`, `nutrisi-sayur-buah.png`, `nutrisi-kalsium.png`, `nutrisi-lemak-sehat.png`, `nutrisi-air-putih.png` |
| Ilustrasi HPL | `images/` | `hpl-ilustrasi.png` |
| 11 thumbnail edukasi | `images/` | `edukasi-<id>.png` (id ada di `src/data/education.ts`) |
| 11 video edukasi | `videos/` | `edukasi-<id>.mp4` (id sama seperti thumbnail) |

Selama file `.mp4` belum ada, halaman detail edukasi otomatis menampilkan thumbnail placeholder. Begitu filenya ditaruh, halaman otomatis memakainya tanpa perlu mengubah kode.

