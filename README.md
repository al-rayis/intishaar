# Intishaar GIS Ltd. — إنتشار في كل مكان

**Established April 2018** | On-Vehicle Advertising, Programmatic Digital Screens, Geomarketing Spatial Intelligence & Field Data Collection Platform.

Official Facebook Page: [facebook.com/IntishaarTech](https://www.facebook.com/IntishaarTech/)

---

## Platform Architecture (Branch: `intishaar`)

This branch contains the complete bilingual (**English / Arabic RTL**) **Intishaar** website: static HTML, CSS and JavaScript with no build step, and interactive Brand & Driver prototype portals, while preserving the original 2018 PHP/MySQL/Firebase tracker under [`legacy-tracker/`](./legacy-tracker/).

### Pages & Interactive Modules

| Page | Purpose |
| :--- | :--- |
| `index.html` | Home page: gold hero, service overview, wrap estimator with a photographic preview, app showcase, packages |
| `services.html` | Vehicle ads: 360° / 270° / 180° wraps, LED roof-screen simulator, event swarms, retargeting, channel comparison |
| `gis-services.html` | Geomarketing and field data, with an interactive map (`Traffic`, `Catchments`, `POIs`, `Spending power`) and GeoJSON export |
| `campaign-builder.html` | 5-step campaign builder with a live wrap preview; launches into `brand-portal.html` and `drivers.html` through shared state |
| `brand-portal.html` | Demo portal: routes / heatmap / BLE map, event swarm, vehicle inspector, lift, CSV export |
| `drivers.html` | Driver page: app simulator, campaign offers, payouts, registration |
| `news.html` | Filterable news with full stories, including SITEX 2018 |
| `about.html` | Company story, 2018–2026 timeline, partners, FAQ, contact form |
| `case-studies.html` | Three case studies, installer network, FAQ, contact form |

### Core Modules
* `css/main.css`: design tokens, components, page styles, RTL and responsive rules
* `js/i18n.js`: language helpers, plus the dictionary for values kept in the store
* `js/shared.js`: header, footer, icons, dialogs, toasts, language switch, form hand-off
* `js/store.js`: browser state store (localStorage) modeled on the original `intishaar_db` schema
* `js/auth.js`: sign-in dialog
* `js/studio.js`: photographic wrap previews, composited from the `assets/studio-*.webp` layers
* `js/map.js`: vector map of Khartoum on canvas (schematic geometry, simulated fleet and POIs)
* `legacy-tracker/` — Preserved original 2018 PHP/MySQL/Firebase location-tracking source code

### Editing notes
* **Arabic:** write the English in the HTML and the Arabic in `data-ar` on the same element. Use `data-ar-placeholder`, `data-ar-label` (for `aria-label`) and `data-ar-alt` for attributes, and `IntishaarI18n.t(en, ar)` in scripts. `?lang=ar` opens a page in Arabic.
* **Google sign-in:** real Google sign-in turns on when `window.INTISHAAR_GOOGLE_CLIENT_ID` is set before `js/auth.js` loads. Without it, the dialog saves a profile in the visitor's browser only.
* **Forms:** there is no server. Forms open the visitor's email app with a message addressed to info@intishaar.com.
* **Images:** each photo has a `.webp` copy that pages load first. Regenerate it when you replace a photo.

---

## Run Locally

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765/](http://localhost:8765/).
