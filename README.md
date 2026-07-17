# Two Sides — Website Prototype

Ein responsiver, statischer Website-Prototyp für das Berliner Musiklabel Two Sides.

## Start

Die `index.html` direkt öffnen oder im Projektordner einen lokalen Webserver starten, zum Beispiel:

```sh
python -m http.server 4173
```

Danach `http://localhost:4173` öffnen.

## Enthalten

- Label-Startseite mit Roster-Filtern, Services, Zahlen und Studio-Sektion
- 20 individuelle Artist-Ansichten unter `?artist=<slug>`
- Spotify, Apple Music, Amazon Music, YouTube Music, Deezer und TIDAL pro Artist
- Responsive Navigation, Scroll-Reveals, Orbit-, Ticker- und Hover-Animationen
- Respektiert `prefers-reduced-motion`
- Lokaler `assets`-Ordner für Brand-, Artist- und Studio-Material

Hinweis: Der Prototyp verwendet vorhandenes Pressebildmaterial der öffentlichen Two-Sides-Webseite, das für den Prototyp lokal unter `assets/` organisiert wurde. Die Streaming-Buttons führen zu den jeweiligen Artist-Suchen und können vor Veröffentlichung durch verifizierte Profil-URLs ersetzt werden.

## Instagram-Feed

Die Artist-Seiten laden die drei neuesten Instagram-Posts über die Serverless Function `api/instagram.js`. Das Access-Token bleibt ausschließlich auf dem Server. Ohne konfigurierte API oder bei nicht unterstützten Accounts werden automatisch die lokalen Artist-Bilder angezeigt.

Für ein Vercel-Deployment müssen folgende Environment Variables gesetzt werden:

```text
META_ACCESS_TOKEN=...
META_IG_USER_ID=...
META_GRAPH_VERSION=v25.0
```

Die erlaubten Instagram-Handles stehen als Whitelist in `api/instagram.js`. Die Zuordnung zu Artists befindet sich in `instagramHandles` in `script.js`.
