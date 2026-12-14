# David Wasfy — personal portfolio

A single-page static site. Hand-written HTML, CSS and JavaScript, no build step, no
dependencies, no framework. Every fact on the page comes from `David_Wasfy_CV_2026.docx`.

```
index.html              the whole page
assets/css/style.css    all styling (one file, tokens at the top)
assets/js/main.js       scroll reveals, nav state, mobile menu (no dependencies)
assets/fonts/           Instrument Serif + Inter, self-hosted latin subsets
assets/img/favicon.svg  the DW mark
assets/img/og.png       social share card (1200 x 630)
robots.txt, sitemap.xml
```

## Publishing to GitHub Pages

Repository name: **`david-wasfy-portfolio`**, public.

The site is plain files, so publishing is: push these files to the `main` branch, then
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder: `/ (root)` → Save.
The first build takes a minute or two, then the site serves at
`https://<your-github-username>.github.io/david-wasfy-portfolio/`.

If you push from a terminal:

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/david-wasfy-portfolio.git
git push -u origin main
```

## Site URL and photo

The absolute URLs are already set to `https://davidwasfy11.github.io/david-wasfy-portfolio/`
in `index.html` (canonical, Open Graph, Twitter, JSON-LD), `sitemap.xml` and `robots.txt`.
If the site ever moves, update those three files.

The portrait lives in `assets/img/` as `portrait-880.webp` and `portrait-880.jpg`. Replace
both with the same names to change the photo; delete the `<picture>` block in the hero to
fall back to the profile card instead.

## Editing content

Everything is in `index.html`, in the order it appears on the page: hero, about, skills,
experience, training, education, contact. The design tokens (colours, type scale, spacing)
are the `:root` block at the top of `assets/css/style.css`.

## Notes

- Animations respect `prefers-reduced-motion`.
- No tracking, no cookies, no third-party requests: fonts are self-hosted.
