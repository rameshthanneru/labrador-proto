"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

function SavingsBar({ label, value, max }: { label: string; value: number; max: number }) {
  const { theme } = useTheme();
  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-xs mb-1.5" style={{ color: theme.TEXT2 }}>
        <span>{label}</span>
        <span className="font-semibold" style={{ color: theme.TEXT }}>£{value.toLocaleString()}</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: theme.BAR_TRACK }}>
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${(value / max) * 100}%`, background: theme.BAR_FILL }}
        />
      </div>
    </div>
  );
}

function EpcTrack({ label, activeRating, activeScore }: {
  label: string;
  activeRating: string;
  activeScore: number;
}) {
  const { theme } = useTheme();
  const ratings = ["A", "B", "C", "D", "E", "F", "G"];
  const colors: Record<string, string> = {
    A: "#22c55e", B: "#4ade80", C: "#a3e635", D: "#facc15", E: "#fb923c", F: "#f87171", G: "#ef4444",
  };
  const scores: Record<string, number> = { A: 92, B: 84, C: 72, D: 58, E: 42, F: 28, G: 12 };
  const activeIdx = ratings.indexOf(activeRating);

  return (
    <div className="flex-1">
      <p className="text-xs font-semibold text-center mb-3" style={{ color: theme.TEXT2 }}>{label}</p>
      <div className="relative h-8 rounded-xl overflow-hidden" style={{ background: theme.MUTED_BG, border: `1px solid ${theme.BORDER}` }}>
        <div
          className="absolute left-0 top-0 h-full rounded-xl transition-all"
          style={{
            width: `${((7 - activeIdx) / 7) * 100}%`,
            background: `linear-gradient(90deg, ${colors[activeRating]}, rgba(255,255,255,0.1))`,
            opacity: 0.35,
          }}
        />
        <div className="absolute inset-0 flex items-center">
          {ratings.map((r) => (
            <div key={r} className="flex-1 flex items-center justify-center">
              <span
                className="text-xs font-bold rounded-md px-1.5 py-0.5"
                style={{
                  color: r === activeRating ? "#0F172A" : theme.TEXT3,
                  background: r === activeRating ? colors[r] : "transparent",
                  fontSize: r === activeRating ? 11 : 10,
                  boxShadow: r === activeRating ? `0 0 12px ${colors[r]}66` : "none",
                }}
              >
                {r}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-2">
        <div
          className="px-3 py-1 rounded-full text-xs font-black"
          style={{
            background: `${colors[activeRating]}18`,
            color: colors[activeRating],
            border: `1px solid ${colors[activeRating]}40`,
          }}
        >
          Score: {scores[activeRating]}
        </div>
      </div>
    </div>
  );
}

export default function SolarPage() {
  const { theme } = useTheme();
  const annualMin = 730;
  const annualMax = 1040;
  const thirtyMin = 38230;
  const thirtyMax = 54620;

  const gradText = {
    background: theme.GRAD,
    WebkitBackgroundClip: "text" as const,
    WebkitTextFillColor: "transparent" as const,
    backgroundClip: "text" as const,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.BG }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm mb-6 no-underline transition-colors"
          style={{ color: theme.TEXT2 }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Savings cards */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {[
            {
              icon: "⚡", label: "Annual Estimated Savings",
              amount: `£${annualMin.toLocaleString()} – £${annualMax.toLocaleString()}`,
              bars: [
                { label: "Import: £310–£450", value: 380, max: 1040 },
                { label: "Export: £420–£590", value: 505, max: 1040 },
              ],
              note: "How we calculate annual estimated saving?",
            },
            {
              icon: "📅", label: "30-Year Estimated Savings",
              amount: `£${thirtyMin.toLocaleString()} – £${thirtyMax.toLocaleString()}`,
              bars: [
                { label: "Import: £20,810–£42,290", value: 31550, max: 54620 },
                { label: "Export: £11,420–£16,320", value: 13870, max: 54620 },
              ],
              note: "How we calculate 30-year estimated savings?",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl p-5"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-base">{card.icon}</span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.TEXT3 }}>{card.label}</span>
              </div>
              <p className="text-2xl font-black mb-3" style={gradText}>{card.amount}</p>
              {card.bars.map((b) => <SavingsBar key={b.label} {...b} />)}
              <button className="text-xs underline mt-2 cursor-pointer" style={{ color: theme.TEXT3 }}>{card.note}</button>
            </div>
          ))}
        </div>

        {/* Expert advice CTA */}
        {[0, 1].map((i) => (
          <div
            key={i}
            className="rounded-2xl p-4 flex items-center justify-between mb-4"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: theme.ACCENT_BG, border: `1px solid ${theme.ACCENT_BORDER}` }}
              >
                🌞
              </div>
              <div>
                <p className="font-bold text-sm tracking-wide" style={{ color: theme.TEXT }}>GET EXPERT SOLAR ADVICE</p>
                <p className="text-xs mt-0.5" style={{ color: theme.TEXT2 }}>
                  Speak with our solar specialists to discuss installation, savings, and grants
                </p>
              </div>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shrink-0 transition-opacity hover:opacity-85"
              style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
            >
              <Calendar className="w-4 h-4" />
              Schedule a Call
            </button>
          </div>
        ))}

        {/* Consumption + Property */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Consumption */}
          <div className="rounded-2xl p-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-sm" style={{ color: theme.TEXT }}>
              <span>⚡</span> Your Consumption Information
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { icon: "⚡", label: "Electricity", cost: "£680", supplier: "British Gas", spend30: "£49,260" },
                { icon: "🔥", label: "Gas", cost: "£1,060", supplier: "British Gas", spend30: "£109,900" },
              ].map((panel) => (
                <div key={panel.label}>
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-sm">{panel.icon}</span>
                    <span className="text-xs font-semibold" style={{ color: theme.TEXT2 }}>{panel.label}</span>
                  </div>
                  <p className="text-xs" style={{ color: theme.TEXT3 }}>Annual Cost:</p>
                  <p className="font-black text-lg" style={{ color: theme.TEXT }}>{panel.cost}</p>
                  <p className="text-xs" style={{ color: theme.TEXT3 }}>Supplier: {panel.supplier}</p>
                  <button className="text-xs underline mt-1 cursor-pointer" style={{ color: theme.TEXT3 }}>
                    How we calculate?
                  </button>
                  <p className="text-xs mt-2" style={{ color: theme.TEXT3 }}>30-Year Spend:</p>
                  <p className="font-bold" style={{ color: theme.TEXT }}>{panel.spend30}</p>
                </div>
              ))}
            </div>
            <div
              className="rounded-xl p-3"
              style={{ background: theme.ACCENT_CARD_BG, border: `1px solid ${theme.ACCENT_CARD_BORDER}` }}
            >
              <p className="text-xs font-bold text-center mb-2 uppercase tracking-wider" style={{ color: theme.TEXT2 }}>
                Total Energy Costs (£)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[["Annual Total", "£1,730"], ["30-Year Total", "£159,160"]].map(([label, val]) => (
                  <div key={label} className="rounded-xl p-3 text-center" style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}` }}>
                    <p className="text-xs" style={{ color: theme.TEXT3 }}>{label}:</p>
                    <p className="font-black text-base" style={{ color: theme.TEXT }}>{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Property info */}
          <div className="rounded-2xl p-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-sm" style={{ color: theme.TEXT }}>
              <span>🏠</span> Your Property Information
            </h3>
            <div
              className="rounded-xl overflow-hidden mb-3 h-36 relative"
              style={{ background: theme.isDark
                ? "linear-gradient(135deg, #2a3a4a 0%, #1a2d3d 50%, #0d1f2e 100%)"
                : "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 50%, #94a3b8 100%)"
              }}
            >
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 144" fill="none">
                <polygon
                  points="80,36 180,27 220,72 190,117 100,126 60,81"
                  stroke={theme.ACCENT}
                  strokeWidth="2"
                  fill={theme.ACCENT_BG}
                  style={{ filter: `drop-shadow(0 0 6px ${theme.ACCENT}66)` }}
                />
              </svg>
              <div
                className="absolute bottom-2 left-2 right-2 text-center py-1 rounded-lg text-xs font-medium"
                style={{ background: theme.isDark ? "rgba(10,15,30,0.7)" : "rgba(255,255,255,0.85)", color: theme.TEXT2 }}
              >
                Satellite view — roof outline highlighted
              </div>
            </div>
            <p className="text-xs font-semibold mb-3" style={{ color: theme.TEXT2 }}>
              2, GUNNER GROVE, SUTTON COLDFIELD, B75 7HE
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Property Type", value: "Detached" },
                { label: "Floor Area", value: "63.2 sqmt" },
                { label: "Bedrooms", value: "3" },
                { label: "Built Year", value: "1996–2002" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-2.5" style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}` }}>
                  <p className="text-xs" style={{ color: theme.TEXT3 }}>{item.label}</p>
                  <p className="text-sm font-semibold" style={{ color: theme.TEXT }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Solar & Storage Plan */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {[
            { icon: "📊", label: "Number of Panels", value: "10", sub: "solar panels" },
            { icon: "🔋", label: "Battery Size", value: "12.40 kW", sub: "storage capacity" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl p-5"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, borderTop: `2px solid ${theme.ACCENT}` }}
            >
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: theme.TEXT3 }}>{item.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-4xl font-black" style={gradText}>{item.value}</span>
              </div>
              <p className="text-xs mt-1" style={{ color: theme.TEXT3 }}>{item.sub}</p>
            </div>
          ))}
        </div>

        {/* EPC Impact */}
        <div className="rounded-2xl p-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
          <h3 className="font-bold mb-1 text-sm" style={{ color: theme.TEXT }}>
            Environmental Performance Certificate (EPC) Impact
          </h3>
          <p className="text-xs mb-5" style={{ color: theme.TEXT3 }}>
            Solar installation could significantly improve your property's energy efficiency rating
          </p>

          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="text-center">
              <p className="text-xs mb-1 uppercase tracking-wider" style={{ color: theme.TEXT3 }}>Current</p>
              <div
                className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-black"
                style={{ background: "rgba(163,230,53,0.12)", border: "2px solid rgba(163,230,53,0.3)" }}
              >
                <span className="text-2xl" style={{ color: "#a3e635" }}>C</span>
                <span className="text-xs" style={{ color: theme.TEXT2 }}>72</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="text-2xl" style={{ color: theme.TEXT3 }}>→</div>
              <div
                className="text-xs font-bold px-2 py-1 rounded-full"
                style={{ background: "rgba(34,197,94,0.12)", color: theme.POSITIVE, border: "1px solid rgba(34,197,94,0.2)" }}
              >
                +12 pts
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs mb-1 uppercase tracking-wider" style={{ color: theme.TEXT3 }}>Projected</p>
              <div
                className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-black"
                style={{ background: "rgba(74,222,128,0.15)", border: "2px solid rgba(74,222,128,0.4)", boxShadow: "0 0 20px rgba(74,222,128,0.15)" }}
              >
                <span className="text-2xl" style={{ color: "#4ade80" }}>B</span>
                <span className="text-xs" style={{ color: theme.TEXT2 }}>84</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-4">
            <EpcTrack label="Without Solar" activeRating="C" activeScore={72} />
            <EpcTrack label="With Solar" activeRating="B" activeScore={84} />
          </div>

          <div
            className="rounded-xl p-3"
            style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.15)" }}
          >
            <p className="text-xs font-semibold" style={{ color: theme.POSITIVE }}>
              Increased Property Value:{" "}
              <a href="#" className="underline">Click here</a>
              {" "}to find how solar installation can boost your property value
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
