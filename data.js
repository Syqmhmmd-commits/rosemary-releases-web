const SITE_CONFIG = {
  brandName: "Eclipse Releases",
  tagline: "Custom Kernel & Recovery Archive for Redmi Note 10S / POCO M5s (rosemary / maltose / secret)",
  maintainer: "youthfx",
  githubUrl: "https://github.com/Syqmhmmd-commits",
  telegramUrl: "https://t.me/youthfxx",
  warningBanner:
    "DO NOT flash Eclipse 4.19 kernel on Android 17 ROMs. Always flash a KernelSU mount module (meta-overlayfs / magic_mount) before installing other modules."
};

const RELEASES = [
  {
    id: "eclipse-oc-gpu-only",
    category: "kernel",
    badge: "OC GPU ONLY",
    title: "Eclipse Kernel — OC GPU Only",
    version: "4.19.696-Eclipse-GPU-OC",
    author: "youthfx",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-30",
    size: "20M",
    sha256: "390a32acb4f9d562219e4260753fafb0d9e1fddd998e3ae10af1def9ba065c10",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/tag/Eclipse",
    mirrorUrl: "",
    keywords: ["950 mhz", "gpu oc", "eclipse", "ksun", "kernelsu next", "bbr", "fq", "pelt", "lto", "youthfx"],
    highlights: [
      "GPU overclock profile (up to 950 MHz) paired with stock CPU curve",
      "Clang 23.1.5 + LLD Full LTO, 300 Hz timer tick, TCP BBR + FQ, & 16ms PELT",
      "27W Fast Charging (bq2597x) & KernelSU Next (Manual Hooks)"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "twrp-a11-rosemary-img",
    category: "recovery",
    badge: "TWRP • A11 IMG",
    title: "TWRP Recovery (Android 11)",
    version: "a11",
    author: "",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 11",
    date: "2026-11-30",
    size: "67M",
    sha256: "2ef0718d8bc15e3ac3be3b049015cba408e4f1b860a11511d0522d61356919a7",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/twrp_a11_rosemary.img",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["twrp", "a11", "android 11", "img", "fastboot"],
    highlights: [
      "TWRP recovery image for rosemary"
    ],
    notes: "Recommended via fastboot; reflash ramdisk/recovery if flashing stock ROM."
  },
  {
    id: "eclipse-oc-cpu-gpu",
    category: "kernel",
    badge: "OC CPU + GPU",
    title: "Eclipse Kernel — OC CPU + GPU",
    version: "4.19.696-Eclipse-OC-CPU-GPU",
    author: "youthfx",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-28",
    size: "23M",
    sha256: "0e8a814950230fb6c3594a5eb537e4667cf7818d9ead62ddc2a708b767591dfa",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/tag/kernel",
    mirrorUrl: "",
    keywords: ["2.20 ghz", "2.05 ghz", "950 mhz", "cpu oc", "gpu oc", "eclipse", "ksun", "lto", "bbr", "youthfx"],
    highlights: [
      "Overclocked CPU (2.20 GHz BIG / 2.05 GHz LITTLE) & GPU (950 MHz) profile",
      "Clang 23.1.5 + LLD Full LTO, 300 Hz timer tick, TCP BBR + FQ, & 16ms PELT",
      "27W Fast Charging (bq2597x) & KernelSU Next (Manual Hooks)"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "eclipse-oc-cpu-only",
    category: "kernel",
    badge: "OC CPU ONLY",
    title: "Eclipse Kernel — OC CPU Only",
    version: "4.19.696-Eclipse-CPU-OC",
    author: "youthfx",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 13 – 16 (lineage-23.2 base)",
    date: "2026-11-21",
    size: "19M",
    sha256: "f8fda56185fd8cd1a5e7201f196854d8797a82472c7495f895d8d508cecf5b4d",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Eclipse-rosemary/releases/tag/eclipse",
    mirrorUrl: "",
    keywords: ["2.20 ghz", "cpu oc", "stock gpu", "eclipse", "ksun", "bbr", "youthfx"],
    highlights: [
      "CPU overclock profile (up to 2.20 GHz) with stock GPU clock",
      "27W Fast Charging (bq2597x) & KernelSU Next (Manual Hooks)"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "zenith-v30-rosemary",
    category: "kernel",
    badge: "ZENITH V3.0 • LINUX 4.14",
    title: "Zenith Kernel — v3.0",
    version: "zenithV3.0",
    author: "youthfx",
    device: "rosemary / maltose / secret",
    androidSupport: "Linux 4.14 base (check release notes for ROM support)",
    date: "2026-11-18",
    size: "15M",
    sha256: "b36ff26fc36a3a38dd185e91466bae02ae83813974e9f8b76753e865ea32df2e",
    downloadUrl: "https://github.com/Syqmhmmd-commits/Zenith-rosemary/releases/tag/zenithV3.0",
    mirrorUrl: "",
    keywords: ["zenith", "4.14", "v3.0", "kernel", "youthfx"],
    highlights: [
      "Zenith v3.0 Linux 4.14 release for rosemary / maltose / secret",
      "Verify base ROM & Android compatibility on the release tag before flashing"
    ],
    notes: "Flash via AnyKernel3. Backup stock boot.img & dtbo.img before flashing."
  },
  {
    id: "ofox-r121-rosemary-zip",
    category: "recovery",
    badge: "ORANGEFOX • ZIP",
    title: "OrangeFox Recovery R12.1 A12+ Stable",
    version: "R12.1_A12+-Stable",
    author: "",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 12+",
    date: "2026-11-03",
    size: "66M",
    sha256: "6a392043a995848f1aa951b1e253848701c0ffb118267475c3d8aab8846725e8",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/OrangeFox-R12.1_A12+-Stable-rosemary.zip",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["ofox", "orangefox", "r12.1", "zip", "android 12", "recovery"],
    highlights: [
      "OrangeFox Recovery R12.1 installer zip for rosemary"
    ],
    notes: "Flash directly from an existing custom recovery, then reboot recovery."
  },
  {
    id: "ofox-r113-rosemary-img",
    category: "recovery",
    badge: "ORANGEFOX • 4.19 IMG",
    title: "OrangeFox Recovery R11.3_0 Stable (4.19)",
    version: "R11.3_0_Stable-4.19",
    author: "",
    device: "rosemary / maltose / secret",
    androidSupport: "Kernel 4.19 base",
    date: "2026-10-11",
    size: "67M",
    sha256: "b144b1e892797a17506098ab17358c5b2dcb0df1ec78ec2154b8f0bbc392b584",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/OrangeFox-R11.3_0_Stable-4.19-Unofficial-rosemary.img",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["ofox", "orangefox", "r11.3", "4.19", "img", "fastboot"],
    highlights: [
      "Unofficial OrangeFox R11.3_0 recovery image for rosemary (Kernel 4.19)"
    ],
    notes: "Recommended via fastboot; reflash current OrangeFox if flashing stock ROM."
  },
  {
    id: "pbrp-414-rosemary-img",
    category: "recovery",
    badge: "PBRP • 4.14 IMG",
    title: "PBRP Recovery (4.14)",
    version: "4.14",
    author: "",
    device: "rosemary / maltose / secret",
    androidSupport: "Kernel 4.14 base",
    date: "2026-06-27",
    size: "67M",
    sha256: "b3e6ff2e29b8f1bef3d742cd7937ef093ae77e76523993efa438e0793977cdd2",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/pbrp4.14.img",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["pbrp", "pitch black", "4.14", "img", "fastboot"],
    highlights: [
      "PBRP recovery image (4.14) for rosemary"
    ],
    notes: "Recommended via fastboot; reflash ramdisk/recovery if flashing stock ROM."
  },
  {
    id: "pbrp-40-rosemary-img",
    category: "recovery",
    badge: "PBRP • IMG • A16–17",
    title: "Pitch Black Recovery Project (PBRP) 4.0 — by Mnskkyy",
    version: "4.0-20260315-1727-UNOFFICIAL",
    author: "Mnskkyy",
    device: "rosemary / maltose / secret",
    androidSupport: "Android 16 – 17",
    date: "2026-03-16",
    size: "67M",
    sha256: "4da10d7210c99f666ad9902cd29af9a3e7e344406f815b809a88ee15e69b5f03",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/PBRP-rosemary-4.0-20260315-1727-UNOFFICIAL.img",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["pbrp", "4.0", "mnskkyy", "android 16", "android 17", "img", "fastboot"],
    highlights: [
      "PBRP 4.0 unofficial recovery image built by Mnskkyy for rosemary / maltose / secret",
      "For Android 16 – 17"
    ],
    notes: "by: Mnskkyy • FOR: Android 16-17"
  },
  {
    id: "ofox-r113-414-t-vendor-rosemary",
    category: "recovery",
    badge: "ORANGEFOX • 4.14 • T VENDOR",
    title: "OrangeFox Recovery R11.3_0 Stable (4.14 — T Vendor)",
    version: "R11.3_0_Stable-4.14-Unofficial",
    author: "",
    device: "rosemary / rosemary_p / maltose / secret",
    androidSupport: "MIUI 14 - Android 13 (T Vendor) • Kernel 4.14 • A15 Decryption",
    date: "2025-06-06",
    size: "67M",
    sha256: "f086d7c806f012661d5ad5ce3e6b16fa4a6be31c8280ad35001026e1374a55b1",
    downloadUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/download/recovery/OrangeFox-R11.3_0_Stable-4.14-Unofficial-rosemary.img",
    mirrorUrl: "https://github.com/Syqmhmmd-commits/recovery-rosemary/releases/tag/recovery",
    keywords: ["ofox", "orangefox", "r11.3", "4.14", "t vendor", "miui 14", "android 13", "a15"],
    highlights: [
      "Firmware: MIUI 14 - Android 13 (T Vendor), build date 06/06/2025, Kernel 4.14",
      "AOSP or MIUI supported; HW GUI controls & Android 15 lockscreen decryption fixed"
    ],
    notes: "Recommended via fastboot; reflash current OrangeFox if flashing stock ROM."
  }
];