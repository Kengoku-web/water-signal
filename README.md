# Water Signal
**Will this Bishkek water outage reach my block?** A bilingual, offline-first prototype for HackTheCure • Environmental Development.

### Try it in 30 seconds
Download **index.html** and open the downloaded file in a modern browser. No build, account, API key or paid service. The English and Russian UI switches at the top. The first screen uses a **sample** location and an archive notice. All times are Bishkek time (UTC+6).

1. Start with **7 October 2026**. Move the pin across the blue outline. Click close to a line to see why the app asks for confirmation.
2. Search **Гоголя 129** and choose the first result. Save a pin. Open the checklist. Copy the share message and check that the saved pin is absent.
3. Open **Notices → 15 December 2026**. No supported polygon is possible. The app keeps the date, links to the source and offers 1533.
4. Open **Paste notice**. Use an example or paste one body in Russian. A future same-day window offers a calendar download with a two-hour alert. Import it into your calendar and confirm the alert there. Existing alerts are not updated automatically.
5. Help → Clear local Water Signal data removes saved state in that browser.

For a consistent local origin, run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository and open http://127.0.0.1:8000. Opening index.html directly skips the optional bulletin index. Geolocation needs permission and a secure context on hosted sites. A pin works without GPS. Some browsers limit storage for local files.

### What is verified
These real municipal notices were checked as full article bodies. Tests confirm parsing, not water supply at individual buildings.

| Municipal record | Local hours | Behaviour |
|---|---|---|
| [7 October 2026](https://www.bishkek.gov.kg/ru/post/34494) | 09:00–20:00 | Four supported streets, sample point in estimated zone |
| [15 December 2026](https://www.bishkek.gov.kg/ru/post/34999) | 09:00–22:00 | Repeated boundary and insufficient geometry, no polygon |
| [26 March 2026](https://www.bishkek.gov.kg/ru/post/33227) | 09:00–15:00 | Two streets, avenue and railway, approximate outline |

### How it works
- **src/engine.js** handles date and street parsing. It expects a date like 7 октября 2026, two 24-hour times and a labelled boundary such as Район отключения: on one line. Paste the article body only. Multiple periods, overnight dates, cancellation language and complex lists may be rejected. Unsupported boundaries produce an unknown result. Verify all parsed data.
- **Boundaries.** The prototype uses 19 curated axes in central Bishkek, including a railway and approximate former Manas alignment. Street aliases and simplified bends reflect local map data. Two supported east–west and two north–south axes must intersect within the modelled extents. Their intersections and intermediate points form the polygon. Point-to-segment distance comes before ray crossing. The 65 metre review band is a heuristic, not a measured confidence interval. Street renaming, service lines and geocoding errors can affect any result. The tool cannot confirm water quality, restoration or service to a building.
- **src/ui.js** renders map layers on Canvas and searches 65,308 address records, including duplicates. The address extract covers more of Bishkek than the boundary engine. Search in Cyrillic. Manually check the pin against the map. GPS, if requested, uses the browser location provider. This code sends no coordinates to the city or a geocoding API. Storage contains one pin, language choice, checklist states and possibly the most recent pasted notice. Use only public notice text. Sharing copies boundary text and source details to the clipboard for review. No automatic sending.
- **Optional index.** Run `python3 tools/refresh.py` manually with internet access. This uses Python standard libraries to check up to three pages of Russian municipal headlines and at most ten candidate posts. It writes a local feed.json. Review it for errors, cancellations and stale entries before deployment. Previously captured items may remain. An empty list does not mean there are no outages. HTTP builds read the same-origin snapshot on load and may select a recent-index upcoming notice. No live monitoring, push service or automatic publishing. Visit [the municipality](https://www.bishkek.gov.kg/ru/post) for updates and [Bishkekvodokanal](https://www.bishkek.gov.kg/ru/structures/object/7) for confirmation.
- **Build.** Edit src and run `python3 tools/build.py` from the repository root. The included index.html embeds the offline map, two fonts and both licences. Optional static hosting can use the root index.html and feed.json on GitHub Pages. No backend is required.

### Tests
- `node tools/check.cjs` runs 20 deterministic checks, including invalid dates, ambiguous input, archive examples and inside, edge and outside points.
- Optional browser checks require Python Playwright and installed Chromium. Run `python3 tools/capture.py ./captures`. Set CHROME to a local Chromium executable if needed. It verifies a synthetic future ICS export, search, a saved pin, checklist persistence, no pin in shared text, reset, and widths from 320 to 1280 px. The scripted tests use a disposable browser profile.
- No field trial has been conducted. Next compare manual and assisted decisions with consenting residents, and validate building coverage with the utility. Measure errors and time separately, especially for ambiguous notices.

### Data and credits
Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/), via [Geofabrik Kyrgyzstan](https://download.geofabrik.de/asia/kyrgyzstan.html). The derived database in src/map.json and embedded in index.html is available under ODbL. Coordinates are approximate metres east and south of 74.60°E, 42.87°N. For an optional fresh extract install Python osmium, place kg.osm.pbf in an empty working folder and run the repository scripts tools/extract.py, tools/buildings.py and tools/data.py in order there. Verify new geometries and addresses, then rebuild. The included snapshot is sufficient for all functionality.

Inter and Manrope are bundled under the SIL Open Font License. See src/*-OFL.txt. Water Signal is an independent prototype. No affiliation with the municipality. The city's own My City app already provides alerts. This prototype focuses on interpreting the boundary in one public notice.

Generative AI helped design and generated application code, test scripts, documentation, demo narration, soundtrack and graphics. No AI model runs in the app. No clinical or real-world impact claim.

