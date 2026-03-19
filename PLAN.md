# Kuma Watch – Projektplan

## Übersicht

Ein **Next.js 16** Dashboard zur Überwachung von Server- und Website-Statusse, das sich über das npm-Paket **`uptime-kuma-rest-api`** mit der Uptime Kuma Instanz unter `https://uptime.kaempf.dev` verbindet.

- **Öffentlich zugänglich** – kein Login nötig
- **Dark/Light Mode** Toggle via Tailwind Themes
- **Farbschema:** Modernes Dunkel-Grau-Blau
- **Charts** für Response-Times (Recharts)
- **Gruppierung** der Monitore nach Tags
- **Deployment** auf Coolify unter eigener Domain
- **i18n** Mehrsprachig (DE/EN) via `next-intl`

---

## Technologie-Stack

| Komponente | Technologie | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.x |
| UI Library | React | 19.x |
| Styling | Tailwind CSS | 4.x |
| API Client | `uptime-kuma-rest-api` | latest |
| Charts | Recharts | latest |
| Icons | Lucide React | latest |
| i18n | `next-intl` | latest |
| TypeScript | TypeScript | 5.x |

---

## Environment Variables (`.env.local`)

```env
# Uptime Kuma Instanz
UPTIME_KUMA_URL=https://uptime.kaempf.dev
UPTIME_KUMA_API_KEY=uk1_xxxxxxxxxxxxxxxxxxxxxxxx

# Status Page Slug (Name der Status Page in Uptime Kuma)
UPTIME_KUMA_STATUS_PAGE=watch

# Dashboard Einstellungen
NEXT_PUBLIC_REFRESH_INTERVAL=30
NEXT_PUBLIC_APP_TITLE=Kuma Watch
NEXT_PUBLIC_DEFAULT_LOCALE=de
```

> **API Key erstellen:** In Uptime Kuma unter `Settings` → `API Keys` → `Add API Key`.
> Der API Key wird als Password verwendet, Username bleibt leer.

---

## Projektstruktur

```
kuma-watch/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx            # Locale Layout (next-intl Provider)
│   │   ├── page.tsx              # Dashboard Hauptseite
│   │   ├── loading.tsx           # Loading State
│   │   ├── error.tsx             # Error Boundary
│   │   └── monitor/
│   │       └── [id]/
│   │           └── page.tsx      # Monitor Detail-Seite
│   ├── layout.tsx                # Root Layout (Tailwind, Fonts, Meta)
│   └── api/
│       ├── monitors/
│       │   └── route.ts          # GET: Alle Monitore + Status
│       ├── monitors/[id]/
│       │   └── route.ts          # GET: Einzelner Monitor Detail
│       ├── heartbeats/[id]/
│       │   └── route.ts          # GET: Heartbeat-Historie
│       └── status/
│           └── route.ts          # GET: Gesamtstatus-Zusammenfassung
├── components/
│   ├── dashboard/
│   │   ├── DashboardHeader.tsx   # Header mit Statistiken
│   │   ├── MonitorGrid.tsx       # Grid-Layout aller Monitore
│   │   ├── MonitorGroup.tsx      # Gruppierung nach Tags
│   │   ├── StatusSummary.tsx     # Zusammenfassung (Up/Down/Paused)
│   │   └── RefreshButton.tsx     # Manueller Refresh
│   ├── monitor/
│   │   ├── MonitorCard.tsx       # Einzelner Monitor als Card
│   │   ├── StatusBadge.tsx       # Status-Indikator (Up/Down/Pending)
│   │   ├── UptimeBar.tsx         # Uptime-Prozent Visualisierung
│   │   ├── ResponseTime.tsx      # Response-Time Anzeige
│   │   └── ResponseChart.tsx     # Response-Time Chart (Recharts)
│   ├── theme/
│   │   └── ThemeToggle.tsx       # Dark/Light Mode Toggle
│   └── ui/
│       ├── Skeleton.tsx          # Loading Skeleton
│       └── ErrorMessage.tsx      # Fehlermeldungen
├── lib/
│   ├── kuma.ts                   # Uptime Kuma API Client Wrapper
│   ├── types.ts                  # TypeScript Interfaces
│   └── utils.ts                  # Hilfsfunktionen
├── messages/
│   ├── de.json                   # Deutsche Übersetzungen
│   └── en.json                   # Englische Übersetzungen
├── i18n/
│   ├── request.ts                # next-intl Request Config
│   └── routing.ts                # Locale Routing Config
├── hooks/
│   └── useMonitors.ts            # Client-side Hook für Auto-Refresh
├── .env.local                    # Umgebungsvariablen (nicht in Git)
├── .env.example                  # Beispiel-Env (in Git)
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Umsetzungs-Phasen

### Phase 1 – Projekt-Setup
- [ ] Next.js 16 Projekt initialisieren (`create-next-app`)
- [ ] Tailwind CSS 4 konfigurieren
- [ ] Dependencies installieren (`uptime-kuma-rest-api`, `lucide-react`, `recharts`, `next-themes`, `next-intl`)
- [ ] TypeScript konfigurieren
- [ ] `.env.local` und `.env.example` anlegen
- [ ] Basis-Layout mit Dark/Light Theme Toggle erstellen
- [ ] Dunkel-Grau-Blau Farbpalette in Tailwind definieren
- [ ] `next-intl` einrichten:
  - [ ] `i18n/routing.ts` – Locales (de, en) + Default Locale (de)
  - [ ] `i18n/request.ts` – Request-basierte Locale-Erkennung
  - [ ] `messages/de.json` – Deutsche Übersetzungen
  - [ ] `messages/en.json` – Englische Übersetzungen
  - [ ] `middleware.ts` – Locale-Redirect Middleware
  - [ ] `app/[locale]/layout.tsx` – Locale-spezifisches Layout

### Phase 2 – API Client & Server-Side Logic
- [ ] `lib/kuma.ts` – Wrapper um `uptime-kuma-rest-api`
  - Client mit API Key initialisieren
  - Status Page Daten abrufen
  - Heartbeats abrufen
  - Badges abrufen (Status, Uptime, Ping, Certificate)
- [ ] `lib/types.ts` – TypeScript Interfaces definieren
- [ ] API Routes implementieren:
  - `GET /api/monitors` – Alle Monitore mit aktuellem Status
  - `GET /api/monitors/[id]` – Einzelner Monitor mit Details
  - `GET /api/heartbeats/[id]` – Heartbeat-Historie
  - `GET /api/status` – Aggregierte Statistiken

### Phase 3 – Dashboard UI Komponenten
- [ ] `DashboardHeader` – App-Titel, Gesamtstatus, letzter Refresh, Theme Toggle, Locale Switcher
- [ ] `StatusSummary` – Kreisdiagramm oder Badges (X Up, Y Down, Z Paused)
- [ ] `MonitorGroup` – Monitore gruppiert nach Tags anzeigen
- [ ] `MonitorGrid` – Responsive Grid aller Monitore innerhalb einer Gruppe
- [ ] `MonitorCard` – Pro Monitor:
  - Name & URL
  - Status Badge (grün/rot/gelb/grau)
  - Uptime-Prozent (24h)
  - Letzte Response Time
  - Letzter Check-Zeitpunkt
- [ ] `StatusBadge` – Farbiger Status-Indikator
- [ ] `UptimeBar` – Visueller Uptime-Balken (letzte 24h/7d)

### Phase 4 – Monitor Detail-Seite & Charts
- [ ] Route `/monitor/[id]` erstellen
- [ ] Detailansicht mit:
  - Vollständige Monitor-Infos
  - Heartbeat-Tabelle (letzte 50 Einträge)
  - Response-Time Line Chart (Recharts)
  - Uptime-Statistiken (24h, 7d, 30d)
- [ ] `ResponseChart.tsx` – Recharts Line/Area Chart für Ping-Zeiten

### Phase 5 – Auto-Refresh & Echtzeit
- [ ] `useMonitors` Hook mit konfigurierbarem Polling-Intervall
- [ ] Auto-Refresh Indikator im Header
- [ ] Manueller Refresh-Button
- [ ] Visuelles Feedback bei Status-Änderungen

### Phase 6 – Styling & Polish
- [ ] Responsive Design (Mobile, Tablet, Desktop)
- [ ] Dark/Light Mode Toggle via `next-themes` + Tailwind `dark:`
- [ ] Dunkel-Grau-Blau Farbpalette (Slate/Blue Töne)
- [ ] Loading Skeletons für alle Komponenten
- [ ] Error States & Retry-Logik
- [ ] Animationen (Status-Wechsel, fade-in)
- [ ] Favicon & Meta Tags

### Phase 7 – Deployment & Finalisierung
- [ ] `.env.example` mit allen Variablen
- [ ] README.md mit Setup-Anleitung
- [ ] Error Handling für API-Ausfälle
- [ ] Build testen (`next build`)
- [ ] Coolify Deployment konfigurieren (Nixpacks, Build: `npm run build`, Start: `npm start`)
- [ ] Custom Domain einrichten

---

## API Client Design (`lib/kuma.ts`)

```typescript
// Konzept-Skizze
import { UptimeKumaClient } from "uptime-kuma-rest-api";

// Client mit API Key (kein Username nötig)
const client = new UptimeKumaClient({
  host: process.env.UPTIME_KUMA_URL!,
  authentication: {
    username: "",
    password: process.env.UPTIME_KUMA_API_KEY!
  }
});

// Status Page Daten abrufen
const slug = process.env.UPTIME_KUMA_STATUS_PAGE!;
const status = await client.main.getStatus(slug);
const heartbeat = await client.main.getHeartbeat(slug);

// Badges
const overallBadge = await client.badges.getOverallStatusBadge(slug);
const monitorBadge = await client.badges.getMonitorBadge(monitorId);
const uptimeBadge = await client.badges.getMonitorUptimeBadge(monitorId, "24h");
const pingBadge = await client.badges.getMonitorPingBadge(monitorId, "24h");
```

---

## API Routes Übersicht

| Methode | Route | Beschreibung |
|---|---|---|
| GET | `/api/monitors` | Alle Monitore via Status Page |
| GET | `/api/monitors/[id]` | Einzelner Monitor + Badges |
| GET | `/api/heartbeats` | Heartbeat-Historie der Status Page |
| GET | `/api/status` | Aggregierte Statistiken + Overall Badge |

---

## Monitor Status-Mapping

| Kuma Status | Anzeige | Farbe | Tailwind Class |
|---|---|---|---|
| 1 (Up) | Online | Grün | `bg-emerald-500` / `dark:bg-emerald-400` |
| 0 (Down) | Offline | Rot | `bg-red-500` / `dark:bg-red-400` |
| 2 (Pending) | Prüfung | Gelb | `bg-amber-500` / `dark:bg-amber-400` |
| 3 (Maintenance) | Wartung | Blau | `bg-blue-500` / `dark:bg-blue-400` |
| – (Paused) | Pausiert | Grau | `bg-slate-400` / `dark:bg-slate-500` |

---

## Entscheidungen (bestätigt)

- [x] **Authentifizierung:** Öffentlich – kein Login nötig
- [x] **Dark Mode:** Toggle (Dark/Light) via `next-themes`, Default: Dark
- [x] **Farbschema:** Modernes Dunkel-Grau-Blau (Slate/Blue)
- [x] **Charts Library:** Recharts (Response-Time Charts)
- [x] **Deployment:** Coolify (Nixpacks, kein Docker) unter eigener Domain
- [x] **Gruppierung:** Ja – Monitore nach Tags gruppieren
- [x] **Status Page Slug:** `watch`
- [x] **Uptime Kuma URL:** `https://uptime.kaempf.dev`
- [x] **i18n:** Deutsch (de) + Englisch (en), Default: Deutsch, via `next-intl`

---

## Nächster Schritt

→ **Phase 1 starten:** Projekt-Setup mit Next.js 16, Tailwind CSS 4, Recharts, next-themes und allen Dependencies.

---

## Farbpalette (Dunkel-Grau-Blau)

| Element | Light Mode | Dark Mode |
|---|---|---|
| Background | `slate-50` | `slate-950` |
| Card BG | `white` | `slate-900` |
| Card Border | `slate-200` | `slate-800` |
| Text Primary | `slate-900` | `slate-100` |
| Text Secondary | `slate-500` | `slate-400` |
| Accent | `blue-600` | `blue-400` |
| Accent Hover | `blue-700` | `blue-300` |

---

## Deployment (Coolify – Nixpacks)

- **Builder:** Nixpacks (automatische Node.js-Erkennung, kein Dockerfile nötig)
- **Build Command:** `npm run build`
- **Start Command:** `npm run start`
- **Environment Variables:** Über Coolify UI konfigurieren
- **Custom Domain:** Über Coolify DNS/Proxy einrichten
- **Health Check:** `/api/status` Endpunkt

---

## i18n Struktur (`next-intl`)

**Routing:** `/de/...` (Default) und `/en/...`

**Middleware:** Automatische Locale-Erkennung via `Accept-Language` Header, Redirect auf `/de` als Fallback.

### Beispiel `messages/de.json`

```json
{
  "dashboard": {
    "title": "Kuma Watch",
    "subtitle": "Server & Website Status",
    "allSystems": "Alle Systeme betriebsbereit",
    "someDown": "{count} {count, plural, one {System} other {Systeme}} offline",
    "lastUpdated": "Zuletzt aktualisiert: {time}",
    "refresh": "Aktualisieren"
  },
  "monitor": {
    "online": "Online",
    "offline": "Offline",
    "pending": "Prüfung",
    "maintenance": "Wartung",
    "paused": "Pausiert",
    "uptime": "Verfügbarkeit",
    "responseTime": "Antwortzeit",
    "lastCheck": "Letzter Check",
    "history": "Verlauf"
  },
  "common": {
    "loading": "Laden...",
    "error": "Fehler beim Laden der Daten",
    "retry": "Erneut versuchen",
    "noData": "Keine Daten verfügbar"
  }
}
```

### Beispiel `messages/en.json`

```json
{
  "dashboard": {
    "title": "Kuma Watch",
    "subtitle": "Server & Website Status",
    "allSystems": "All systems operational",
    "someDown": "{count} {count, plural, one {system} other {systems}} down",
    "lastUpdated": "Last updated: {time}",
    "refresh": "Refresh"
  },
  "monitor": {
    "online": "Online",
    "offline": "Offline",
    "pending": "Pending",
    "maintenance": "Maintenance",
    "paused": "Paused",
    "uptime": "Uptime",
    "responseTime": "Response Time",
    "lastCheck": "Last Check",
    "history": "History"
  },
  "common": {
    "loading": "Loading...",
    "error": "Failed to load data",
    "retry": "Retry",
    "noData": "No data available"
  }
}
```
