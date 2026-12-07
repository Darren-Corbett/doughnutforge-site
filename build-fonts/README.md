# Build fonts

The Noto fonts that draw the social preview images (`scripts/make-og.mjs`, through `scripts/og-fonts.mjs`). They are **build tools only**: the site never serves a font, and nothing here is copied into `public/` or `dist/`. `tests/checks/og-fonts.spec.ts` checks that no font file is anywhere the site serves.

They are used on every machine, the deploy and a Mac alike, so the images look the same everywhere and the deploy downloads nothing. `fonts.conf` tells fontconfig to use this folder and no other. `make-og.mjs` checks every title against these fonts before drawing, and stops if a character is missing.

| File | Draws | Source |
|---|---|---|
| `NotoSans-ExtraBold.ttf` | "Doughnut Forge" on every image | notofonts/latin-greek-cyrillic, release NotoSans-v2.015, `hinted/ttf` |
| `NotoSans-Black.ttf` | Titles in Latin, Greek and Cyrillic scripts (including Vietnamese), and Latin words in other titles | the same release |
| `NotoSansCJK-Black.ttc` | Japanese, Simplified Chinese, Traditional Chinese and Korean titles | notofonts/noto-cjk, tag Sans2.004, `Sans/OTC` |
| `NotoSansThai-Black.ttf` | Thai titles | notofonts/thai, release NotoSansThai-v2.002, `hinted/ttf` |
| `NotoSansDevanagari-Black.ttf` | Hindi titles | notofonts/devanagari, release NotoSansDevanagari-v2.007, `hinted/ttf` |
| `NotoSansArabic-Black.ttf` | Arabic and Persian titles (from 3.1) | notofonts.github.io, `fonts/NotoSansArabic/hinted/ttf`, downloaded 7 December 2026 |
| `NotoSansHebrew-Black.ttf` | Hebrew titles (from 3.1) | notofonts.github.io, `fonts/NotoSansHebrew/hinted/ttf`, downloaded 7 December 2026 |
| `NotoNastaliqUrdu-wght.ttf` | Urdu titles (from 3.1), the app's own Urdu font | the app repo, `src/assets/fonts/` (release/3.1.0) |

All are licensed under the SIL Open Font License 1.1. Each source's licence file is kept here as published: `OFL-NotoSans.txt`, `OFL-NotoSansCJK.txt`, `OFL-NotoSansThai.txt`, `OFL-NotoSansDevanagari.txt`, `OFL-NotoSansArabic.txt`, `OFL-NotoSansHebrew.txt` and `OFL-NotoNastaliqUrdu.txt`.

To add a language whose script none of these cover, add its Noto font and licence here, and its family to `FAMILIES` in `scripts/og-fonts.mjs`.
