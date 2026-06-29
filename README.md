# Labrador Energy Platform — Proto

**Last updated: 2026-06-20**

Domestic energy switching and green upgrade demo site. Next.js 16 (App Router) + Tailwind CSS v4 + Recharts.

---

## Stack

- **Framework:** Next.js 16, App Router, TypeScript
- **Styles:** Tailwind CSS v4 (`@import "tailwindcss"` — no config file)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Theme:** Dark premium (`#0A0F1E` bg, `#AAFF00` accent, glassmorphism cards)

## Run

```bash
npm run dev      # dev server (default port 3000)
npm run build    # production build
```

---

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Landing — animated hero, postcode search, How It Works, Key Features |
| `/dashboard` | `app/dashboard/page.tsx` | Address selector, energy overview, tariff switching + filters, energy saving cards, HH tab |
| `/solar` | `app/solar/page.tsx` | Solar & Battery detail — savings, EPC impact (horizontal bar), property info |
| `/heatpump` | `app/heatpump/page.tsx` | Heat Pump detail — cost breakdown, carbon savings, upgrades table |
| `/hh-analysis` | `app/hh-analysis/page.tsx` | HH tariff analysis — 4 Recharts charts, 4 tariff types, insight callouts |

---

## API Layer (`lib/api.ts`)

All functions return typed mock data. Swap bodies for real endpoints later — interfaces are stable.

```ts
getAddresses(postcode)          → Address[]
getEnergyDetails(uprn)          → EnergyDetails
getQuotes(uprn)                 → Tariff[]
getRecommendations(uprn)        → Recommendation[]
getHHProfile(uprn, annualKwh)   → HHDataPoint[]   // 17,520 pts (365 days × 48 slots)
getHHTariffs()                  → HHTariff[]       // sync, returns 4 hardcoded tariffs
```

### HH Tariffs (hardcoded mock, swap via `getHHTariffs()`)
- **Flat Rate** — 24p all day (baseline)
- **Octopus Agile** — variable 30-min rates (mock array)
- **Octopus Go** — 7.5p (00:30–05:30), 24p otherwise
- **E.ON Drive (EV)** — 9p (00:00–07:00), 28p otherwise

### Mock HH data shape
```ts
{ timestamp: string, kwh: number }  // ISO 8601, 48 pts/day × 365 days
```
Generated with seasonal factor (winter +40%) and weekend factor (+15%).

---

## Design Tokens

```
Background:    #0A0F1E
Card:          #141B2D / #1A2235
Border:        rgba(255,255,255,0.08)
Accent (lime): #AAFF00
Accent (cyan): #00F5FF
Text primary:  #FFFFFF
Text secondary:#94A3B8
Text muted:    #64748B
Positive:      #22C55E
Warning:       #F59E0B
Danger:        #EF4444
```

### CSS utilities (globals.css)
- `.hero-animated-bg` — cycling gradient keyframe animation
- `.hero-mesh` — dot grid overlay
- `.glass-card` — backdrop-blur glassmorphism
- `.card-glow` — hover → lime border glow transition
- `.gradient-text` — lime→cyan gradient clip text
- `.gradient-divider` — fading accent line

---

## Key Component Notes

- **`components/Navbar.tsx`** — frosted glass sticky nav, gradient logo, user avatar chip
- **Dashboard tariff cards** — expand/collapse, saving/extra banner, elec+gas breakdown panels
- **Solar EPC chart** — horizontal track bar with glowing active rating badge (not Recharts — pure CSS/SVG)
- **HH analysis charts** — all use `CartesianGrid` at 6% opacity, dark tooltip `contentStyle`, `Cell` per bar for colour variation
- **`xAxisTick`** — custom SVG text component that skips labels every 4 slots (every 2 hours) to avoid clutter

---

## What's Not Yet Done

- Real API integration (all endpoints mocked)
- Business page (`/business`)
- About page (`/about`)
- Authentication / user session (navbar avatar is static)
- Mobile responsive polish on dashboard filters
- Real satellite map (placeholder gradient + SVG overlay)
