<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Fluent UI — Agent Design Rules

This project is a domestic energy switching demo. Every screen must feel polished, responsive, and alive. Follow these rules before writing any UI code.

---

## Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | Next.js App Router | `"use client"` only when you need hooks/events |
| Styles | Tailwind v4 | `@import "tailwindcss"` — **no** `tailwind.config.js` |
| Icons | `lucide-react` | Already installed, use consistently |
| Charts | `recharts` | Already installed, see chart conventions below |
| Tokens | `globals.css` `@theme inline` block | Never hardcode raw hex — use CSS vars |

---

## Design Tokens

Always reference these — never hardcode raw hex values.

```css
/* Backgrounds */
--color-bg:            #F8FAFC   /* page background */
--color-card:          #FFFFFF   /* card surface */
--color-border:        #E2E8F0   /* default border */
--color-border-light:  #F1F5F9   /* subtle dividers */

/* Text */
--color-text:          #0F172A   /* headings, primary */
--color-text-2:        #374151   /* body copy */
--color-text-muted:    #64748B   /* labels, secondary */
--color-text-faint:    #94A3B8   /* placeholders, hints */

/* Brand accents */
--color-green:         #16A34A   /* primary CTA, active states */
--color-green-dark:    #15803D   /* hover on green */
--color-blue:          #2563EB   /* info, links */
--color-amber:         #FACC15   /* warnings */
--color-teal:          #0D9488   /* gradient pair with green */

/* Semantic */
--color-positive:      #16A34A
--color-negative:      #DC2626
```

The brand gradient is `linear-gradient(135deg, #16A34A, #0D9488)` — use it on logo marks, avatar chips, and hero accents only.

---

## Layout System

- **Max content width:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Card grid:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- **Section spacing:** `py-12 md:py-16` between major sections
- **Card inner padding:** `p-6` standard, `p-4` compact
- **Breakpoints:** target mobile-first — `sm` (640px), `md` (768px), `lg` (1024px)

---

## Component Patterns

### Cards

Use the `.card-white` class from globals.css. It includes hover lift built in.

```tsx
<div className="card-white p-6">
  {/* content */}
</div>
```

For stat/metric cards:
```tsx
<div className="card-white p-6 flex flex-col gap-1">
  <span className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Label</span>
  <span className="text-3xl font-black" style={{ color: "var(--color-text)" }}>£420</span>
  <span className="text-xs" style={{ color: "var(--color-text-faint)" }}>per year</span>
</div>
```

### Buttons

Use global CSS classes — do not re-implement these inline:

| Class | When to use |
|---|---|
| `.btn-primary` | Main CTA — green filled |
| `.btn-outline` | Secondary action — green outline |
| `.nav-cta-btn` | Navbar only |

### Badges

| Class | Meaning |
|---|---|
| `.badge-saving` | Green — positive saving / good news |
| `.badge-extra` | Red — extra cost / warning |
| `.badge-info` | Blue — neutral info |
| `.badge-amber` | Amber — caution |

### Navbar

Import and render `<Navbar />` from `components/Navbar.tsx` in `app/layout.tsx`. Do not create a second navbar. Add new nav links to the `links` array in that file.

---

## Motion & Animation

Fluent UI = deliberate, subtle motion. Rules:

1. **Hover lift on cards** — already in `.card-white` (`transform: translateY(-1px)`, `0.2s ease`). Do not override.
2. **Button press** — `transform: translateY(-1px)` on hover, already in `.btn-primary`. Match this on any custom button.
3. **Transition duration scale:**
   - Micro (color, opacity): `0.15s ease`
   - Standard (position, shadow): `0.2s ease`
   - Page/panel entry: `0.3s ease-out`
4. **Keyframe animations** — defined in globals.css: `heroGradientShift`, `particleFloat1–4`. Reuse these; don't add new `@keyframes` unless genuinely novel.
5. **No layout-shift animations** — never animate `width`, `height`, or `padding` as they cause reflow. Animate `transform` and `opacity` only.
6. **Reduced motion** — wrap any `@keyframes` usage with:
   ```css
   @media (prefers-reduced-motion: reduce) {
     animation: none;
     transition: none;
   }
   ```

---

## Chart Conventions (Recharts)

All charts must follow this palette and structure:

```tsx
// Color palette — in order
const CHART_COLORS = {
  green:  "#16A34A",
  teal:   "#0D9488",
  blue:   "#2563EB",
  amber:  "#FACC15",
  red:    "#DC2626",
  muted:  "#94A3B8",
};

// Standard ResponsiveContainer
<ResponsiveContainer width="100%" height={260}>
  <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
    <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
    <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={40} />
    <Tooltip
      contentStyle={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 }}
      cursor={{ stroke: "#E2E8F0" }}
    />
  </AreaChart>
</ResponsiveContainer>
```

- Always use `<ResponsiveContainer>` — never fixed pixel width
- `CartesianGrid` stroke: `#F1F5F9` (border-light token)
- Axes: no axis line, no tick line, `fontSize: 11`, fill `#94A3B8`
- Tooltip border-radius: `10px`

---

## Loading & Empty States

Every data section must handle three states:

```tsx
// Loading skeleton — use inline style, not a library
function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        background: "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: 8,
      }}
    />
  );
}
// Add @keyframes shimmer to globals.css if not present:
// @keyframes shimmer { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } }

// Empty state — always provide an icon + message
<div className="flex flex-col items-center gap-3 py-16 text-center">
  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#F1F5F9" }}>
    <Icon className="w-6 h-6" style={{ color: "#94A3B8" }} />
  </div>
  <p className="text-sm font-medium" style={{ color: "#64748B" }}>No data yet</p>
</div>
```

---

## Accessibility Checklist

Before finishing any component:

- [ ] All interactive elements have `cursor-pointer` and visible focus ring (`outline: 2px solid #16A34A; outline-offset: 2px`)
- [ ] Color is never the only signal (pair badge colors with text or icons)
- [ ] Images have `alt` text; decorative images use `alt=""`
- [ ] `<button>` for actions, `<a>` for navigation — never the reverse
- [ ] Reduced-motion guard on any `@keyframes` animation

---

## New Page Checklist

When scaffolding a new page or section, verify all of the following:

- [ ] Uses `max-w-7xl mx-auto` layout wrapper
- [ ] Tokens from `globals.css` — no raw hex
- [ ] `.card-white` for surfaces — no bespoke card styling
- [ ] Global button/badge classes used — not re-implemented inline
- [ ] Recharts charts follow the conventions above
- [ ] Loading + empty states handled
- [ ] Mobile-first responsive (test at 375px, 768px, 1280px mentally)
- [ ] Reduced-motion guard on animations
- [ ] `<Navbar />` rendered via `app/layout.tsx` — not added per-page
