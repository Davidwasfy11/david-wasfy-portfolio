# David Wasfy — personal portfolio

A single-page static site. Hand-written HTML, CSS and JavaScript. No build step, no
dependencies, no framework. Every fact on the page comes from `David_Wasfy_CV_2026.docx`.

```
index.html              the whole page, sections in reading order with comments
assets/css/style.css    all styling; the theme tokens are the :root block at the top
assets/js/main.js       scroll reveals, rail highlighting, mobile menu
assets/fonts/           Instrument Sans + JetBrains Mono, self-hosted latin subsets
assets/img/             portrait (jpg + webp), favicon, social share card
robots.txt, sitemap.xml
```

## Editing it

- **Text**: everything is in `index.html`, in the order it appears on the page.
- **Colours, spacing, type sizes**: the `:root` block at the top of `assets/css/style.css`.
  The page also has a dark palette there, under `prefers-color-scheme: dark`.
- **Photo**: replace `assets/img/portrait-880.webp` and `assets/img/portrait-880.jpg`,
  keeping both names. A 4:5 crop at 880 x 1100 is what the layout expects. To remove the
  photo entirely, delete the `<picture>` block in the hero.
- **Social share card**: `assets/img/og.jpg`, 1200 x 630.
- **After any edit, raise the version number.** One number, currently `4`, appears after
  `?v=` in five places in `index.html` (the font preload, the stylesheet link, both photo
  references in the hero, and the script at the bottom) and in the two font URLs at the
  top of `assets/css/style.css`. Change it from `4` to `5` everywhere with find and
  replace. GitHub Pages tells browsers to keep every file for 10 minutes, so without a
  new number you can make an edit, reload, and still see the old version.

## Publishing

Repository: `david-wasfy-portfolio`, public. Pages serves it from `main`, folder `/ (root)`.

Live at https://davidwasfy11.github.io/david-wasfy-portfolio/

Absolute URLs (canonical, Open Graph, Twitter, JSON-LD) are already set to that address in
`index.html`, `sitemap.xml` and `robots.txt`. If the site ever moves, update those three files.

## Notes

- One accent colour, used only for section numbers, links in hover state, org names and
  the status dot.
- Animations respect `prefers-reduced-motion`.
- No tracking, no cookies, no third-party requests: fonts are self-hosted.
