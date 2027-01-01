# introduction

Personal portfolio site of Seungkyum Kim, served with GitHub Pages: https://naneunya-tech.github.io/introduction/

- `index.html`: home page
- `projects/oda-report/`: Korea's ODA flows, 2016–2025
- `projects/migration-map/`: global migration flows, 2019–2022
- `projects/earthquake-change/`: radar change map of Antakya after the February 2023 earthquakes
- `projects/assets/`: shared styles (`base.css` for every page, `project.css` for project pages), small data runtime (`dash.js`) and D3

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

## Data sources

- OECD, Creditor Reporting System (CRS), accessed 27 December 2026. Aggregated from the original under the [OECD terms](https://www.oecd.org/en/about/terms-conditions.html).
- Data for Good at Meta, [International Migration Flows](https://data.humdata.org/dataset/international-migration-flows), CC BY. Aggregated from the original.
- Country borders: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Copernicus Sentinel-1 data (2022–2023), processed with [ASF HyP3](https://hyp3-docs.asf.alaska.edu/).
- Damage grades: Copernicus Emergency Management Service, [EMSR648](https://mapping.emergency.copernicus.eu/activations/EMSR648/).
- Before-and-after photos in `projects/earthquake-change/img/` (`riverside-*`, `centre-*`, `oldtown-*`, `mosque-*`): © Maxar Technologies, [Maxar Open Data Program](https://registry.opendata.aws/maxar-open-data/), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (non-commercial use only). Cropped and resized.
- Wide photo of the study area: contains modified Copernicus Sentinel-2 data (2022).
- [Microsoft Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), ODbL. Aggregated from the original.
- Facilities: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Counts only.

## Design

The pages follow Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines): shared colors, type and navigation live in `projects/assets/base.css`, and light or dark appearance follows the visitor's system setting.
