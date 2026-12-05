# Petrocount – Workflow and Methods

Petrocount is an offline, browser-based tool for modal analysis of thin sections and drill cuttings by point counting, with grain tracing, measurements and figure export. This document describes the workflow and methods of version 1.8.

## Workflow at a glance

![Petrocount workflow](img/workflow.png)

Steps 1–4 repeat for every field of view of the sample. The tools on the right can be used at any point and feed the same exports.

## Step by step

One project file holds one sample: the photos of one thin section, or of one cuttings depth.

### 1. Start a project

- Open a photo (JPEG, PNG or TIFF) with **New project from image**, or drop it on the window.
- Choose the counting mode: **point counting** on a regular grid (area %), or **grain counting** (number %).
- Lay the grid by number of columns, or type a target number of points and the columns are worked out. Cells are square: rows = ⌊cols · H / W⌋.
- Record sample metadata: sample ID, type (core, cuttings, outcrop), well and depth or interval, analyst, objective, notes.

### 2. Build the component list

- Add components from the built-in library (minerals, lithic fragments, a Gazzi–Dickinson sandstone framework group) or type your own.
- Every component has a key, name, abbreviation, colour and **category**: mineral, lithic, matrix, cement, secondary, porosity, excluded or other.
- **Porosity** stays in the total and is reported. **Excluded** (mounting resin outside the section, mud, holes) is left out of every percentage.
- Component lists can be saved and reused as **well templates**, so every depth of one well uses the same names, keys and colours. Rock.AR `.mtf` lists can be imported and exported.

### 3. Count

- **Keyboard-first:** select a point, type its key; the selection moves on by itself. Shift + arrow carries the component into the next cell. Tab jumps to the next uncounted point.
- **Paint and Erase** count or clear many cells with a drag.
- **Fill** counts every empty cell inside an outline of counted cells, like a bucket fill; clicking a filled area changes its component.
- **Grain counting:** hover a grain and type its key. Three guides: Fleet (every grain), ribbons (grains inside bands) and lines (grains crossed by traverses).
- PPL, XPL and XPL + gypsum-plate photos of the same field can be loaded and switched with one key (X, G).
- Everything can be undone and redone (Ctrl Z, Ctrl Shift Z).

### 4. Several photos per sample

- Cuttings and large sections need several fields of view. Add each photo to the same project; the composition pools all photos.
- The results also show each photo separately, with the spread between photos (see *Statistics*).
- **Summary of several project files** compares depths: components are matched by name and the table goes to .xlsx or .csv.

### 5. Scale and measurements

- **Scale from scale bar:** draw along the scale bar in the photo and type its length. Scales can be saved as templates per microscope and objective.
- **Measure length** (straight or along a bending vein) and **area**; nodes can be edited, extended and snapped.
- Measurements export to .csv.

### 6. Trace grains

- Outline grains with **polygon** (click) or **lasso** (freehand) tools, then reshape with Select and edit.
- Each grain gets area, perimeter, equivalent circle diameter, major and minor axis of the best-fit ellipse, aspect ratio and circularity, in the manner of ImageJ *Measure*.
- Grid points inside a traced grain can be counted as that grain's component in one step.
- **Grain statistics** summarise size and shape per component; grains export to .csv.

### 7. Classification diagrams

- Map components to the poles of a ternary diagram and plot the sample:
    - QAPF plutonic and volcanic (Streckeisen 1976; Le Bas & Streckeisen 1991; Le Maitre et al. 2002);
    - QFR (Folk 1980) and QFL (Pettijohn et al. 1987);
    - QFL and QmFLt provenance (Dickinson et al. 1983).
- The diagram gives a rock name with warnings, for example when fewer than 300 framework grains are counted. It exports to PNG or editable SVG.

### 8. Figures and annotation

- **Annotate** a photo with text, arrows, callouts, boxes, ellipses, polygons, freehand shapes and grain labels. Size is in points, as in a word processor, relative to the printed width of the figure.
- A **scale bar and legend** are added automatically and can be moved, resized or placed outside the photo.
- Figures export to **SVG with Inkscape layers** or PNG.

### 9. Results and reports

- Results workbook (.xlsx), results table (.csv), every counted point (.csv), composition chart (PNG or SVG), the photo with its overlay, and a written report summary with per-photo tables and figure captions.
- Save writes one `.petrocount` file that holds the photos, counts, measurements, traced grains and annotations.

## Statistics

Every percentage comes with two uncertainties: the counting error of the points, and the spread between photos of the same sample.

**Composition.** In point counting, the area percentage of component *i* is the share of its points among all counted points, without Excluded components:

```math
p_i = 100 \cdot \frac{n_i}{N}
```

In grain counting the same ratio gives a number percentage.

**Counting error** (Van der Plas & Tobi 1965). With N points, one standard deviation of p (in %) is:

```math
\sigma = \sqrt{\frac{p\,(100 - p)}{N}}
```

Petrocount reports ±2σ (about 95 % confidence). For grain counting it uses the Wilson 95 % interval, which behaves better for rare components.

**Between-photo error.** Cuttings and patchy sections differ from photo to photo, so the counting error alone is too optimistic. Petrocount treats each photo as a cluster and uses the ratio estimator (Cochran 1977). With k photos, nᵢ points on photo i, its percentage pᵢ, and the pooled percentage p:

```math
\operatorname{Var}(p) = \frac{1}{k(k-1)} \sum_{i=1}^{k} \left(\frac{n_i}{\bar n}\right)^2 (p_i - p)^2
```

The report shows ±2 SE = ±2√Var(p) beside the counting error.

**When to stop.** The stop indicator compares both errors with a target chosen by the analyst (±3, ±5 or ±10 percentage points). It shows whether more points on this photo, or more photos, would make the main components meet the target. A table gives the numbers behind the verdict.

## Design choices

| Choice | Why |
| --- | --- |
| One HTML file, no install | Runs in Chrome or Edge on any lab computer; can also be installed as a PWA from a local server |
| Fully offline, data stays local | Lab photos are often confidential; nothing is uploaded. Work is autosaved in the browser (IndexedDB) |
| One portable `.petrocount` file per sample | JSON with the photos embedded, so a project moves between computers as one file |
| English and Indonesian interface | Switchable at any time |
| Rock.AR compatibility | Opens Rock.AR `.rck` projects and `.mtf` component lists; Petrocount is an independent rewrite inspired by Rock.AR (Larrea et al. 2014), with no code copied |
| Keyboard-first counting | Typing keys keeps the eyes on the microscope image |

## References

- Cochran, W.G. (1977). *Sampling Techniques*, 3rd ed. Wiley.
- Dickinson, W.R. et al. (1983). Provenance of North American Phanerozoic sandstones in relation to tectonic setting. *GSA Bulletin* 94, 222–235. [doi:10.1130/0016-7606(1983)94<222:PONAPS>2.0.CO;2](https://doi.org/10.1130/0016-7606(1983)94%3C222:PONAPS%3E2.0.CO;2)
- Folk, R.L. (1980). *Petrology of Sedimentary Rocks*. Hemphill.
- Larrea, M.L., Castro, S.M., Bjerg, E.A. (2014). A software solution for point counting. Petrographic thin section analysis as a case study. *Arabian Journal of Geosciences* 7, 2981–2989. [doi:10.1007/s12517-013-1032-0](https://doi.org/10.1007/s12517-013-1032-0)
- Le Bas, M.J., Streckeisen, A.L. (1991). The IUGS systematics of igneous rocks. *Journal of the Geological Society* 148, 825–833. [doi:10.1144/gsjgs.148.5.0825](https://doi.org/10.1144/gsjgs.148.5.0825)
- Le Maitre, R.W. et al. (2002). *Igneous Rocks: A Classification and Glossary of Terms*, 2nd ed. Cambridge University Press.
- Pettijohn, F.J., Potter, P.E., Siever, R. (1987). *Sand and Sandstone*, 2nd ed. Springer.
- Streckeisen, A. (1976). To each plutonic rock its proper name. *Earth-Science Reviews* 12, 1–33. [doi:10.1016/0012-8252(76)90052-0](https://doi.org/10.1016/0012-8252(76)90052-0)
- Van der Plas, L., Tobi, A.C. (1965). A chart for judging the reliability of point counting results. *American Journal of Science* 263, 87–90. [doi:10.2475/ajs.263.1.87](https://doi.org/10.2475/ajs.263.1.87)
- Wilson, E.B. (1927). Probable inference, the law of succession, and statistical inference. *Journal of the American Statistical Association* 22, 209–212. [doi:10.1080/01621459.1927.10502953](https://doi.org/10.1080/01621459.1927.10502953)
