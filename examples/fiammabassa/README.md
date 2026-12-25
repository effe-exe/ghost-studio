# Fiammabassa

Live: [fiammabassa.effedotexe.com](https://fiammabassa.effedotexe.com). An advertisement, in the form
of a shonen anime, for a café that doesn't exist. Tecla, the barista, fights Macinone, a grinder that
burns every bean, and each blow is a step of making coffee with a moka: beans, grind, water up to the
valve, low flame, gurgle, cup.

Made with [Ghost Scroll](../../skills/ghost-scroll) by Federico Vietti ([@effe-exe](https://github.com/effe-exe)).
Characters, names and place are original. Pictures: GPT Image. Clips: Kling 4.5. Both through Higgsfield.

| Measured on 25 December 2026 | |
|---|---|
| Film, phone and desktop | 9.3 MB and 11.7 MB, 361 frames each |
| Everything else | 1.1 MB |
| Largest picture on a simulated 9 Mbit/s line | 0.6 s phone, 0.3 s desktop |
| Layout shift | 0 |
| Cookies, storage, scripts from others | none |
| Widths looked at | 320 to 1920 px |
| Not tested | real iPhone and Android hardware, screen readers |

The films aren't in this repository because of their size, so a local copy shows the page without them:

```bash
node serve.js   # http://127.0.0.1:8123
```

To add yours, make the packs with `skills/ghost-scroll/scripts/pack-film.py --out site/film` and put
the stills in `site/s/` as `0-v.webp` … `6-v.webp` and `0-o.webp` … `6-o.webp`.

Code and pictures: CC BY 4.0. Fonts: SIL Open Font License, see `site/f/OFL.txt`.
