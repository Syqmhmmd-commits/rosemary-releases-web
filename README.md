# Eclipse Releases — Kernel & Recovery Web Portal (`rosemary-releases-web`)

Static web portal built for Vercel to index, search, and verify custom kernels and custom recoveries for **Xiaomi Redmi Note 10S / POCO M5s** (`rosemary` / `maltose` / `secret`).

> **Important Notice:** DO NOT flash Eclipse 4.19 kernel on Android 17 ROMs. Always flash a KernelSU mount module (`meta-overlayfs` / `magic_mount`) before installing other modules.

---

## 🌐 Portal Features

- **Unified Release Catalog:** Aggregates **Eclipse Kernel (Linux 4.19)**, **Zenith Kernel (Linux 4.14)**, and **Custom Recoveries** (OrangeFox, PBRP, TWRP) in one searchable interface.
- **Category Filtering & Live Search:** Filter instantly by **All**, **Kernel**, or **Recovery**, or search by clock speed (`2.20 GHz`), compiler optimization (`Full LTO`), network stack (`BBR`), or recovery name (`OFox`, `PBRP`, `TWRP`).
- **One-Click SHA256 Verification:** Displays verified SHA256 checksums with a one-click copy button on every release card.
- **Flashing Quick Reference:** Built-in AnyKernel3, Fastboot, and recovery flashing notes directly below the catalog.

---

## 📋 Portal Changelog

### v1.0.0 — Initial Separate Web Portal Release (`2026-11-30`)
- Separated web portal repository (`rosemary-releases-web`) from kernel and recovery source/binary repositories.
- Indexed **4 Kernel Releases**:
  - **Eclipse Kernel — OC CPU + GPU** (`2.20 GHz` BIG / `950 MHz` GPU, Clang Full LTO, 300 Hz, TCP BBR + FQ, 16ms PELT, KernelSU Next)
  - **Eclipse Kernel — OC GPU Only** (`950 MHz` GPU + stock CPU curve, KernelSU Next)
  - **Eclipse Kernel — OC CPU Only** (`2.20 GHz` BIG + stock `900 MHz` GPU, KernelSU Next)
  - **Zenith Kernel — v3.0** (Linux 4.14)
- Indexed **6 Recovery Releases** hosted on [`recovery-rosemary`](https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery):
  - `OrangeFox-R12.1_A12+-Stable-rosemary.zip` (Android 12+)
  - `OrangeFox-R11.3_0_Stable-4.19-Unofficial-rosemary.img` (Kernel 4.19)
  - `OrangeFox-R11.3_0_Stable-4.14-Unofficial-rosemary.img` (MIUI 14 / Android 13 T-Vendor, Kernel 4.14, A15 decryption)
  - `PBRP-rosemary-4.0-20260315-1727-UNOFFICIAL.img` (by **Mnskkyy**, Android 16–17)
  - `pbrp4.14.img` (Kernel 4.14)
  - `twrp_a11_rosemary.img` (Android 11)
- Added direct Telegram contact link ([`@youthfxx`](https://t.me/youthfxx)) and GitHub profile link.

---

## 🗂️ Related Repositories

- **Web Portal (Vercel):** [`Syqmhmmd-commits/rosemary-releases-web`](https://github.com/Syqmhmmd-commits/rosemary-releases-web)
- **Eclipse Kernel (Linux 4.19):** [`Syqmhmmd-commits/Eclipse-rosemary`](https://github.com/Syqmhmmd-commits/Eclipse-rosemary)
- **Zenith Kernel (Linux 4.14):** [`Syqmhmmd-commits/Zenith-rosemary`](https://github.com/Syqmhmmd-commits/Zenith-rosemary)
- **Custom Recoveries:** [`Syqmhmmd-commits/recovery-rosemary`](https://github.com/Syqmhmmd-commits/recovery-rosemary)

---

## 🚀 Deployment (Vercel)

This project is a zero-build static site (`index.html`, `data.js`, `vercel.json`):
1. Import `Syqmhmmd-commits/rosemary-releases-web` in **Vercel**.
2. Keep the default framework preset (**Other** / static) with no build command required.
3. Click **Deploy** — any future updates to `data.js` pushed to `main` will automatically trigger a redeployment.

---

## ⚠️ Disclaimer

Maintained by **youthfx** • [Telegram](https://t.me/youthfxx) • [GitHub](https://github.com/Syqmhmmd-commits). Always back up `boot.img` and `dtbo.img` before flashing. *Flash at your own risk.*
