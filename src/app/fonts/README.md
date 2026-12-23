# Local fonts

These fonts are stored in the repository so production builds do not depend on
a Google Fonts response. `src/app/layout.tsx` loads them with `next/font/local`:
Barlow for body and controls, Barlow Condensed for headings and every number.

| Files | Source | License |
| --- | --- | --- |
| `barlow-{regular,medium,semibold,bold}.ttf` | [Google Fonts Barlow](https://github.com/google/fonts/tree/main/ofl/barlow) | `OFL-barlow.txt` |
| `barlow-condensed-{semibold,bold,extrabold}.ttf` | [Google Fonts Barlow Condensed](https://github.com/google/fonts/tree/main/ofl/barlowcondensed) | `OFL-barlow-condensed.txt` |

The font files and their accompanying copyright notices and licenses are from
the Google Fonts repository. Each family is licensed under the SIL Open Font
License 1.1.
