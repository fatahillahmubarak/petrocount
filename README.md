# Petrocount

**Offline point counting for petrography: thin sections and drill cuttings, in one HTML file.**

Petrocount is a browser app for modal analysis of rocks. You open a microscope photo, lay a grid, and count each point by typing a component key. The app pools several photos of one sample, reports every percentage with its uncertainty, and exports tables, figures and a written summary. Nothing is uploaded: the app and your data stay on your computer.

> **Ringkasan (Bahasa Indonesia):** Petrocount adalah aplikasi point counting petrografi yang berjalan offline di browser (satu file HTML). Bisa untuk sayatan tipis dan cuttings: banyak foto per sampel, galat ±2σ dan galat antar-foto, pengukuran dan trace butir, diagram klasifikasi (QAPF, QFL, Dickinson), anotasi gambar, serta ekspor ke Excel, CSV, SVG dan PNG. Data tidak pernah diunggah.

![Counting plagioclase phenocrysts in a porphyritic andesite (PPL)](docs/img/screenshot-counting.jpg)

<sub>Demo project FT.9.5: counted cells take the colour of their component; the panel on the right shows n, % and ±2σ for each component.</sub>

## Features

- **Point counting** on a square grid, keyboard-first (select a point, type its key), with paint, erase and bucket fill.
- **Grain counting** for loose grains and heavy minerals: Fleet, ribbon and line methods.
- **Several photos per sample** with PPL, XPL and gypsum-plate views of each field; pooled composition plus per-photo results.
- **Uncertainty built in:** ±2σ counting error (Van der Plas & Tobi 1965), ±2 SE between photos (ratio estimator), and an indicator of when you have counted enough.
- **Component categories:** porosity stays in the total, mounting resin and holes are excluded from every percentage. Reusable component templates.
- **Scale and measurements:** scale from the scale bar, lengths, areas, editable nodes, snapping.
- **Grain tracing** (polygon, lasso) with size and shape parameters.
- **Classification diagrams:** QAPF (plutonic, volcanic), Folk QFR, Pettijohn QFL, Dickinson provenance (QFL, QmFLt).
- **Publication figures:** text, arrows, callouts, shapes, grain labels, scale bar and legend; export SVG with Inkscape layers or PNG.
- **Exports:** results workbook (.xlsx), tables (.csv), every counted point, composition chart, report summary.
- **English and Indonesian** interface. Opens Rock.AR `.rck` projects and `.mtf` component lists.

## Quick start

1. Download this repository (green **Code** button → *Download ZIP*) and unzip it.
2. Open `app/Petrocount.html` in Chrome or Edge.
3. Try the demo: **File → Open project** and choose `demo/FT9.5-demo.petrocount`, or start with **File → New project from image**.
4. Click the first point, type a component key (1, 2, 3 …), and keep going. **Ctrl S** saves a `.petrocount` file that holds your photos and counts.

To install Petrocount as an app (PWA) that also works offline, run `app/run-local-server.bat` (Windows, needs Python) or `python -m http.server 8080` inside `app/`, then open `http://localhost:8080/Petrocount.html` and choose *Install*.

## Demo data

`demo/FT9.5-demo.petrocount` holds two fields of view (PPL and XPL) of sample FT.9.5, a porphyritic andesite from the author's undergraduate thesis, with the scale set from the 500 µm scale bar (1.67 µm per pixel). Field 2 is partly counted (186 of 420 points) to show the workflow; it is a demonstration, not a finished modal analysis.

![The same field under crossed polars (XPL); press X to switch](docs/img/screenshot-xpl.jpg)

## How it works

The workflow, the statistics behind the numbers and the design choices are described in [docs/WORKFLOW.md](docs/WORKFLOW.md).

![Petrocount workflow](docs/img/workflow.png)

## Acknowledgements

Petrocount was inspired by **Rock.AR** (Larrea, Castro & Bjerg 2014, *Arabian Journal of Geosciences* 7, 2981–2989, [doi:10.1007/s12517-013-1032-0](https://doi.org/10.1007/s12517-013-1032-0)). It is an independent rewrite: no Rock.AR code or icons were copied; Petrocount reads Rock.AR files for compatibility.

The app was written by the author with the help of an AI coding assistant (Anthropic's Claude). The petrographic requirements, design decisions and testing on real samples are the author's.

## Author

**Muhammad Fatahillah Mubarak** — geologist (petrography, fluid inclusions, XRD/XRF).
GitHub: [@fatahillahmubarak](https://github.com/fatahillahmubarak)

## License

[MIT](LICENSE)
