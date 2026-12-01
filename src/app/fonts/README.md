# Local fonts

These variable fonts are stored in the repository so production builds do not
depend on a Google Fonts response. `src/app/layout.tsx` loads them with
`next/font/local` and keeps the original display, body, and score roles.

| File | Source | License |
| --- | --- | --- |
| `bricolage-grotesque.ttf` | [Google Fonts Bricolage Grotesque](https://github.com/google/fonts/blob/main/ofl/bricolagegrotesque/BricolageGrotesque%5Bopsz%2Cwdth%2Cwght%5D.ttf) | `OFL-bricolage.txt` |
| `familjen-grotesk.ttf` | [Google Fonts Familjen Grotesk](https://github.com/google/fonts/blob/main/ofl/familjengrotesk/FamiljenGrotesk%5Bwght%5D.ttf) | `OFL-familjen.txt` |
| `spline-sans-mono.ttf` | [Google Fonts Spline Sans Mono](https://github.com/google/fonts/blob/main/ofl/splinesansmono/SplineSansMono%5Bwght%5D.ttf) | `OFL-spline.txt` |

The font files and their accompanying copyright notices and licenses are from
the Google Fonts repository. Each family is licensed under the SIL Open Font
License 1.1.
