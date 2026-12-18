# Font sources for the generated share image

`app/opengraph-image.tsx` reads TTF files at build time: the image renderer
(satori) does not accept the WOFF2 webfont files the site itself uses. Both
fonts are SIL Open Font License 1.1, which permits bundling provided the
licence and copyright notice travel with them.

- **Montserrat Regular** (`Montserrat-Regular.ttf`):
  <https://github.com/JulietaUla/Montserrat>, Copyright 2011 The Montserrat
  Project Authors. Licence:
  <https://github.com/JulietaUla/Montserrat/blob/master/LICENSE> (OFL 1.1).
- **Glacial Indifference Bold** (`GlacialIndifference-Bold.ttf`):
  <https://github.com/marcologous/glacial-indifference>, Copyright 2019 The
  Glacial Indifference Project Authors. Licence:
  `app/fonts/glacial-indifference/LICENSE` (OFL 1.1).

The webfont pair (Glacial Indifference 400/700 WOFF2) lives in
`app/fonts/glacial-indifference/` with its licence.
