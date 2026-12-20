# Images

Every image of tsroj in one place. roj, tsroj and pyroj share one logo and one look: roj is the app, and tsroj and pyroj are the libraries it is built on.

| Folder | What is in it | Sizes |
| --- | --- | --- |
| [brand/](brand/) | The logo as vectors for any size: `logo.svg` (web), `logo.pdf` (print and most apps), `logo.ai` (Adobe Illustrator, PDF-compatible) and `logo.eps` (older print tools); as PNG `logo-16.png` to `logo-1024.png`; and `social-preview.png`, the GitHub social preview and README hero | vectors any size, PNG 16 to 1024 px square, preview 1280x640 |
| [terminal/](terminal/) | Real terminal output, used in the README and guides | 1400 px wide |
| [marketing/](marketing/) | `terminal.png`: the pitch beside a live session, for websites and posts | 1600x1000 |
| [ads/](ads/) | Social media ads | 1080x1080 (feed), 1080x1350 (portrait), 1080x1920 (story), 1200x675 (X and link cards) |
| [screenshots/](screenshots/) | The live demo at kanilabs.github.io/tsroj: `demo.png` (desktop) and `demo-mobile.png` (phone, 2x pixels) | 1440x1024, 390x844 @2x |
## Logo use

- Use the logo as it is: no recolouring, stretching or added effects. The master is `brand/logo.svg`. For print, signs, video and anything large use a vector (`logo.svg`, `logo.pdf`, `logo.ai` or `logo.eps`); use a PNG only where a vector is not accepted, picking the size nearest what you need.
- Leave clear space around it of at least a quarter of its width.
- Brand colours: sun `#f5cd0e`, background `#111217`, Gregorian `#62a0ea`, Persian `#57e389`, Islamic `#c061cb`.
- Fonts: Manrope for Latin text and Vazirmatn for Kurdish (Sorani), both under the SIL Open Font License (see `scripts/marketing/fonts/licenses/`).

## Making the images again

Everything except the logo is rendered from real output:

```bash
npm run build
python3 scripts/marketing/render.py
```

It runs the sessions listed in `scripts/marketing/config.json`, then takes the pictures with headless Google Chrome (or Chromium; set `CHROME` to point at another build). Pass `--only brand|terminal|marketing|ads` to make one group. The logo itself comes from [roj](https://github.com/kanilabs/roj); copy a new version into `brand/` rather than editing it here.

The demo screenshots are taken from the built demo (`npm run build:demo`, then serve `demo/dist` at `/tsroj/`) with headless Chrome at the sizes above.
