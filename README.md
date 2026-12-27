# FriendMap – Benutzerhandbuch

Dies ist das Benutzerhandbuch für [FriendMap](https://friendmap.ch): was FriendMap
ist und wie man alle Funktionen nutzt. Es beschreibt **nicht** den Quellcode und
**keine** Admin-Funktionen (diese sind nur für Administratoren).

Die Seite ist mit [Docusaurus](https://docusaurus.io) gebaut und läuft auf GitHub
Pages. Die Inhalte liegen direkt in diesem Repo – Deutsch in `docs/`, Englisch in
`i18n/en/docusaurus-plugin-content-docs/current/`.

## Lokal bauen

Voraussetzung: Node 20+ und npm.

```bash
npm install
npm start          # Vorschau (Deutsch) auf http://localhost:3000/FriendMapDoc/
npm start -- --locale en   # englische Vorschau
npm run build      # erzeugt beide Sprachen nach build/
```

## Aufbau

- `docs/` – die deutschen Seiten (Standardsprache). Reihenfolge in `sidebars.js`.
- `i18n/en/docusaurus-plugin-content-docs/current/` – die englischen Seiten,
  gleiche Dateinamen wie in `docs/`.
- `static/screens/` – Screenshots, benannt `<seite>.png` (z. B. `contacts.png`).
- `static/img/` – Logo, Favicon, Social-Card.

## Screenshots

- **Nur fiktive Demo-Daten** verwenden, niemals echte Kontakte oder persönliche Angaben.
- Immer im **hellen Thema** aufnehmen.
- Vor der Veröffentlichung jedes Bild auf Namen, Adressen, E-Mails, Telefonnummern
  und andere personenbezogene Daten prüfen.
- Dateiname = Seiten-ID, z. B. `contacts.png` wird auf der Seite `contacts` gezeigt.

## Veröffentlichung

Ein Push auf `main` baut die Seite und veröffentlicht sie über GitHub Pages
(`.github/workflows/pages.yml`). In den Repo-Einstellungen muss **Pages → Source
= GitHub Actions** einmalig aktiviert sein.
