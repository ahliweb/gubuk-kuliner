# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan proyek ini menganut [Semantic Versioning](https://semver.org/lang/id/) dengan skema tag `vX.Y.Z`.

## [Unreleased]

### Changed

- Astro 6.3.7 naik ke 7.5.2 dan Vite 7 ke 8. Tampilan halaman tidak berubah. Build kini membutuhkan Node.js 22.23.4 atau lebih baru; Cloudflare Pages membaca versinya dari `.node-version`.

### Security

- Celah yang dilaporkan `npm audit` pada dependensi build ditutup. `css-what` dan `domutils` dipasang lewat `overrides` karena `svgo` belum meminta versi yang sudah diperbaiki.

## [v0.0.1] - 2026-08-22

### Added

- Baseline versioning ditetapkan untuk repo ini (selaras dengan versi yang sudah ada).
