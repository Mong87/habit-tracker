<div align="center">

# Habit Tracker

**A crisp, local-first daily habit tracker with 6 curated themes, personalized local profile, tactile check-ins, live 12-week per-habit heatmaps, multi-step goals, and 26-week consistency insights.**

Built with pure **HTML5, Modern CSS, and Vanilla JavaScript** — zero frameworks, zero build step, no forced login wall.

[![Live Demo](https://img.shields.io/badge/Live_Demo-mong87.github.io%2Fhabit--tracker-059669?style=for-the-badge)](https://mong87.github.io/habit-tracker/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/Modern_CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-181715?style=for-the-badge&logo=javascript&logoColor=F7DF1E)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/preview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/preview-light.png" />
    <img src="./assets/preview-light.png" width="100%" alt="Habit Tracker workspace preview — automatically adapts to GitHub light and dark mode" />
  </picture>
</p>

## Highlights

- **3-Zone Modern App Workspace** — Desktop navigation sidebar, airy daily focus feed, and a live right-side inspector panel (collapses cleanly into a mobile bottom navigation bar + detail drawer on phones).
- **6 Curated Themes + Match System** — Switch instantly in one click from the sidebar swatch bar or browse miniature live previews in the Appearance gallery:
  - **Light**: `Porcelain` (clean studio), `Warm Paper` (editorial linen & terracotta), `Nordic Frost` (cool slate & cobalt)
  - **Dark**: `Obsidian` (matte charcoal), `Forest Night` (botanical pine), `Midnight Ink` (deep slate & sky)
  - Supports **Match system** (`prefers-color-scheme` via CSS `light-dark()`) with zero-FOUC persistence.
- **Personal Local Profile (Zero Login Friction)** — Set an optional display name, personal motto, and avatar accent color for contextual time-of-day greetings (`Good morning / afternoon / evening`). Saved privately in `localStorage` with zero forced signup wall or insecure fake password storage.
- **Tactile Daily Check-ins & Multi-Step Goals** — Tap a circle for binary habits or use the `− / +` capsule counter for target-based habits (e.g., `8 glasses`, `3 blocks`), with a subtle celebration burst when hitting 100% for the day.
- **Smart Quick-Add & Custom Habit Builder (`<dialog>`)** — Press `Enter` to add habits instantly with smart icon/color detection, or customize with **16 crisp SVG icons**, **8 curated accent colors**, optional trigger cues, time-of-day blocks (`Morning`, `Afternoon`, `Evening`, `Anytime`), daily targets (`1–20`), and custom repeat days (`M–S`).
- **Interactive 7-Day Week Scrubber & 12-Week Inspector Heatmap** — Switch dates across weeks, log forgotten days directly on any heatmap tile, and track schedule-aware streaks (rest days never break your streak).
- **Insights & Portable JSON Backups** — 30-day consistency rate, longest streak, total check-ins, perfect days, **26-week combined activity heatmap**, **14-day momentum bar chart**, per-habit consistency ranking, instant **Undo** recovery via `popover="manual"` toasts, and **Export / Import JSON** (including habits, profile, and theme).

<details>
<summary><strong>Preview Appearance Theme Gallery (6 Palettes)</strong></summary>
<br />
<p align="center">
  <img src="./assets/preview-themes.png" width="100%" alt="Habit Tracker Appearance gallery showing 3 Light and 3 Dark theme previews over the live Warm Paper workspace" />
</p>
</details>

<details>
<summary><strong>Preview Insights &amp; Analytics View</strong></summary>
<br />
<p align="center">
  <img src="./assets/preview-insights.png" width="100%" alt="Habit Tracker Insights view with 26-week activity heatmap, 14-day momentum chart, and consistency ranking" />
</p>
</details>

## Project Structure

```text
habit-tracker/
├── index.html          # Semantic 3-zone app shell, native <dialog> modals & popover toast
├── style.css           # Cascade-layered modern CSS (@layer, 6 theme palettes, responsive grid)
├── script.js           # State, themes, local profile, heatmaps, streaks, insights & JSON backup
├── assets/
│   ├── preview-light.png
│   ├── preview-dark.png
│   ├── preview-themes.png
│   └── preview-insights.png
└── README.md
```

## Running Locally

Because this project has zero build steps or dependencies, you can open `index.html` directly or serve it locally:

```bash
git clone https://github.com/Mong87/habit-tracker.git
cd habit-tracker
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

<details>
<summary><strong>Baca dalam Bahasa Indonesia</strong></summary>

### Tentang Project

**Habit Tracker** adalah aplikasi web pelacak kebiasaan harian berbasis *local-first* yang dibangun murni dengan **HTML, CSS modern, dan Vanilla JavaScript** tanpa framework maupun proses build, serta siap langsung digunakan di GitHub Pages tanpa ribet buat akun.

### Fitur Utama

- **Tampilan Aplikasi 3-Zona** — Sidebar navigasi, daftar fokus harian yang bersih, dan panel inspektor kanan (otomatis berubah menjadi bottom navigation bar & detail drawer di layar mobile).
- **6 Pilihan Tema Kurasi + Ikuti Sistem** — Ganti tema instan 1 klik dari swatch di sidebar atau buka galeri **Appearance**: `Porcelain`, `Warm Paper`, `Nordic Frost` (Light) dan `Obsidian`, `Forest Night`, `Midnight Ink` (Dark), lengkap dengan opsi **Match system**.
- **Profil Lokal Personal (Tanpa Tembok Login)** — Atur nama tampilan, motto pribadi, dan warna avatar untuk sapaan dinamis sesuai waktu (`Good morning / afternoon / evening`). Semua tersimpan privat di browser tanpa login palsu yang merepotkan.
- **Check-in Taktil & Target Harian Bertahap** — Mendukung habit centang harian (`1x`) maupun target bertahap (misalnya `8 glasses` atau `3 blocks`) lengkap dengan animasi selebrasi saat target hari ini 100% tercapai.
- **Quick-Add Cerdas & Modal Kustomisasi** — Tambah habit instan lewat `Enter` dengan deteksi ikon/warna otomatis, atau atur detailnya (16 ikon SVG, 8 warna aksen, trigger/cue, waktu pelaksanaan, target harian, dan jadwal hari `M–S`).
- **Navigasi 7 Hari & Heatmap 12 Minggu** — Pindah tanggal antar minggu, klik langsung kotak heatmap untuk mencatat hari lampau, dan hitung streak otomatis yang menghormati hari libur (*rest day*).
- **Halaman Insights & Backup JSON** — Kalender aktivitas gabungan 26 minggu (6 bulan), grafik momentum 14 hari, ranking konsistensi per habit, fitur **Undo**, serta **Export / Import JSON** (mencakup habit, profil, dan tema) dengan migrasi otomatis dari data `localStorage` versi lama.

### Cara Menjalankan

Buka file `index.html` langsung di browser atau jalankan server statis lokal:

```bash
python3 -m http.server 8000
```

</details>