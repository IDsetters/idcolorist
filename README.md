# IDcolorist Open Aesthetic Audit

A privacy-first, browser-based tool that turns a photograph into an explainable color report:

- extracts a dominant palette locally in the browser;
- converts colors to HEX, RGB and OKLCH;
- audits contrast, perceptual separation and near-duplicates;
- reports **aesthetic affinities** using a transparent color-only heuristic;
- explains possible emotional effects of the palette with cultural caveats;
- exports JSON, CSS variables and an SVG palette card.

> **Important:** Color alone cannot determine an image's definitive aesthetic. Composition, material, history, symbols, typography, context and community all matter. This tool reports color-based affinities—not identity, diagnosis or cultural authority.

## Privacy

Images never leave the device. Analysis runs in the browser with Canvas and JavaScript. There is no upload endpoint, tracking script or API key.

## Run

```bash
python -m http.server 8080
# open http://localhost:8080/web/
```

On mobile, tap **Photograph or choose an image** and use the camera.

## Test

```bash
npm test
```

## Public vs. proprietary boundary

This repository opens generic color math, local palette extraction, accessibility checks and a small documented demo taxonomy. It does **not** contain IDsetters' private Color Library, HEX Registry, 1,001 palettes, IDcolor names, production prompts, palette-selection logic, emotional programming system or links between private palettes and encyclopedia entries.

## Responsible interpretation

Color associations are probabilistic, context-sensitive and culturally variable. The report uses language such as “may support” and “often reads as,” never psychological diagnosis or universal biological fact. Aesthetic results should be treated as prompts for research and human review.

## License and trademark

Code is available under **MPL-2.0**. Documentation is CC BY 4.0 unless marked otherwise. `IDcolorist`, `IDsetters` and related marks remain the property of IDsetters. Forks may describe compatibility but may not imply official endorsement.
