# Rhinoplastik Hamburg

Website von Dr. med. Hendrik Graefe (Nasenchirurgie, Asklepios Klinik St. Georg) – https://rhinoplasty-hamburg.de

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
```

## Static Export

```bash
npm run build
```

`next.config.ts` ist auf `output: 'export'` gestellt. Der fertige Export liegt danach in `out/` und kann auf jeden
statischen Webserver hochgeladen werden.

## Veröffentlichen auf ALL-INKL

Einmalig: `.env.example` nach `.env.local` kopieren und die FTP-Daten aus dem KAS eintragen.
`.env.local` wird nie committet.

```bash
npm run deploy:check   # bauen und anzeigen, was hochgeladen würde
npm run deploy         # bauen und per FTPS hochladen
```

Das Skript `scripts/deploy.mjs` lädt den Inhalt von `out/` (inklusive `.htaccess`) in `FTP_REMOTE_DIR` hoch.
Vorhandene Dateien werden überschrieben, alte Dateien auf dem Server werden nicht gelöscht.

## Struktur

| Pfad | Inhalt |
|---|---|
| `app/(de)/…`, `app/(en)/…` | Seiten je Sprache, jede Gruppe mit eigenem Root-Layout (`<html lang>`) |
| `app/_components/` | Seitenbausteine (Header, Footer, Banner, Inhaltsseiten) |
| `components/ui/` | shadcn/ui-Komponenten |
| `dictionary.json` | Alle Texte, je Schlüssel ein `de`- und ein `en`-Wert (`getTranslation` in `app/util.tsx`) |
| `lib/legal/` | Texte für Impressum und Datenschutz |
| `app/metadata.ts` | Seitentitel, Canonical- und hreflang-Links |
| `app/fonts.ts` | Selbst gehostete Schriften über `next/font` |

## Hinweise

- **Neue Seite:** Seite in beiden Sprachgruppen anlegen und `export const metadata = pageMetadata(...)` setzen.
- **Medflex:** Das Terminwidget wird erst nach einem Klick der Besucher*innen geladen (Zwei-Klick-Lösung,
  `app/_components/medflex.tsx`).
- `/` zeigt die deutsche Startseite. Die Canonical-URL zeigt auf `/de/`.
