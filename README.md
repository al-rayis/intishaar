# Intishaar GIS Ltd. — إنتشار في كل مكان

**Established April 2018** | On-Vehicle Advertising, Programmatic Digital Screens, Geomarketing Spatial Intelligence & Field Data Collection Platform.

Official Facebook Page: [facebook.com/IntishaarTech](https://www.facebook.com/IntishaarTech/)

---

## Platform Architecture (Branch: `intishaar`)

This branch contains the complete, bilingual (**English / Arabic RTL**), Material Design 3 **Intishaar** web platform and interactive Brand & Driver prototype portals, while preserving the original 2018 PHP/MySQL/Firebase tracker under [`legacy-tracker/`](./legacy-tracker/).

### Pages & Interactive Modules

| Page | Purpose |
| :--- | :--- |
| `index.html` | Flagship landing page preserving the original golden-yellow Intishaar hero, 6-service ecosystem, App Store & Google Play "Coming Soon" mobile app showcase, dual-audience wrap calculator, and Golden/Diamond packages |
| `services.html` | Full on-vehicle advertising catalog: 360° / 270° / 180° wraps, interactive Smart Digital Taxi-Top & Airport LED dayparting simulator, Event Swarms, BLE D15N retargeting, and channel comparison |
| `gis-services.html` | Dedicated Geomarketing & Field Data Collection services with an interactive GIS Layer Explorer (`Traffic`, `Catchments`, `POIs`, `Spending Power`) and live GeoJSON sample export |
| `campaign-builder.html` | 5-step self-serve Brand Campaign Builder with live SVG vehicle wrap studio preview; launches campaigns directly into `brand-portal.html` and `drivers.html` via shared state |
| `brand-portal.html` | Live Brand Portal (Ad Dash 2.0): GPS route/heatmap/BLE map, clickable vehicle telemetry inspector, Event Swarm dispatch simulation, attribution lift bars, and CSV report export |
| `drivers.html` | Driver & Field Agent Portal with an interactive mobile app simulator (live GPS trip tracking, BLE D15N pairing, earnings ticker), active wrap & data-collection marketplace, payout ledger, and onboarding form |
| `news.html` | Filterable company newsroom featuring SITEX 2018 (Pavilion 2 with ANKAGEO & Khartoum360), official Facebook archive posts, and product announcements |
| `about.html` | Company story (Est. April 1, 2018), 2018–2026 heritage timeline, leadership, certified installer network, bilingual FAQ, and contact form |
| `case-studies.html` | Measured OOH, Event Swarm, and Geomarketing/POI field-data case studies |

### Core Modules
* `css/main.css` — Material Design 3 tonal surface system, responsive breakpoints, and RTL support
* `js/store.js` — Client-side state store modeled on the original `intishaar_db` schema (`brand`, `campaign`, `car`, `driver`, `location`)
* `js/auth.js` — Google Account registration & sign-in module (ready for Google Identity Services / Firebase Google OAuth)
* `js/shared.js` — Global navigation bar, signed-in Google user chip, footer, toasts, and EN/AR switching
* `legacy-tracker/` — Preserved original 2018 PHP/MySQL/Firebase location-tracking source code

---

## Run Locally

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765/](http://localhost:8765/).
