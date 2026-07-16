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

Hinweis: Der Prototyp verwendet vorhandenes Pressebildmaterial der öffentlichen Two-Sides-Webseite als externe Bildquelle. Die Streaming-Buttons führen zu den jeweiligen Artist-Suchen und können vor Veröffentlichung durch verifizierte Profil-URLs ersetzt werden.
