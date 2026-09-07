# Local site fonts

These unmodified, authentic Google Fonts WOFF2 files replace the downloads
previously requested by `next/font/google` in `src/app/layout.tsx`. Development
and production builds consume only the repository files through `next/font/local`.

Downloaded on 2026-09-07 from the exact Latin font URLs recorded in the failing
Next.js development log:

| File | Official source | SHA-256 |
| --- | --- | --- |
| `geist/Geist-Latin-Variable.woff2` | https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFWNOITd.woff2 | `9b6f5ff45b278c744b5f379a2c4ecbaf858a842b8eaf82ac8d21b699ca16c608` |
| `newsreader/Newsreader-Latin-Variable.woff2` | https://fonts.gstatic.com/s/newsreader/v26/cY9VfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBAbNJYQ5ayZC.woff2 | `2a69ec1c0fb79a464de0e19957cdb3a65b5f626d85fffd164f9de557d3a64878` |

Geist retains its continuous `wght` axis from 100–900. Newsreader retains
`wght` 200–800 and the existing Google Fonts optical-size instance (16pt),
rather than enabling the upstream TTF's additional `opsz` axis. Both files
are normal style with `font-display: swap`. The current site uses no italic
styles or italic markup, so no unused italic faces are declared. Latin coverage
matches the previous preload subset and includes the site's English typography.

Each family is distributed under the SIL Open Font License 1.1. The adjacent
`OFL.txt` files are the complete licences from the official Google Fonts repository:

- Geist: https://github.com/google/fonts/tree/main/ofl/geist
- Newsreader: https://github.com/google/fonts/tree/main/ofl/newsreader

The downloads used normal HTTPS certificate verification. No download or font
conversion command is needed for development or builds.
