"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Info } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: string }) {
  const { theme } = useTheme();
  const gradText = {
    background: theme.GRAD,
    WebkitBackgroundClip: "text" as const,
    WebkitTextFillColor: "transparent" as const,
    backgroundClip: "text" as const,
  };

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: theme.CARD,
        border: `1px solid ${theme.BORDER}`,
        borderTop: `2px solid ${accent || theme.ACCENT}`,
      }}
    >
      <p className="text-xs uppercase tracking-wider mb-2" style={{ color: theme.TEXT3 }}>{label}</p>
      <p className="text-2xl font-black" style={accent ? { color: accent } : gradText}>{value}</p>
      {sub && <p className="text-xs mt-1" style={{ color: theme.TEXT3 }}>{sub}</p>}
    </div>
  );
}

export default function HeatPumpPage() {
  const { theme } = useTheme();

  const gradText = {
    background: theme.GRAD,
    WebkitBackgroundClip: "text" as const,
    WebkitTextFillColor: "transparent" as const,
    backgroundClip: "text" as const,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.BG }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm mb-4 no-underline transition-colors"
          style={{ color: theme.TEXT2 }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        <div className="mb-6">
          <h1 className="text-4xl font-black tracking-tight" style={{ color: theme.TEXT }}>Heat Pump</h1>
          <p className="mt-2 text-sm" style={{ color: theme.TEXT2 }}>
            Save{" "}
            <span className="font-bold" style={{ color: theme.ACCENT }}>£10.75</span>{" "}
            p.a. at an upfront cost of{" "}
            <span className="font-bold" style={{ color: theme.TEXT }}>£500</span>. ROI{" "}
            <Info className="w-3 h-3 inline" style={{ color: theme.TEXT3 }} />{" "}
            <span className="font-bold" style={{ color: theme.TEXT }}>0%</span>.
          </p>
        </div>

        {/* 4 stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          <StatCard label="Annual savings" value="£10.75" accent={theme.POSITIVE} />
          <StatCard label="Cost reduced by" value="0%" />
          <StatCard label="Overall ROI" value="0%" sub="Return on investment" />
          <StatCard label="Asset life" value="15 years" accent="#60a5fa" />
        </div>

        {/* Cost + Payback */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Cost breakdown */}
          <div className="rounded-2xl p-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
            <div className="flex items-center gap-1.5 mb-4">
              <p className="text-sm font-semibold" style={{ color: theme.TEXT }}>Total cost</p>
              <Info className="w-3 h-3" style={{ color: theme.TEXT3 }} />
            </div>
            <div className="space-y-3 text-sm">
              <div
                className="flex justify-between items-center py-2 px-3 rounded-xl"
                style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}` }}
              >
                <span style={{ color: theme.TEXT2 }}>Total cost</span>
                <span className="font-semibold" style={{ color: theme.TEXT }}>£8,000</span>
              </div>
              <div
                className="flex justify-between items-center py-2 px-3 rounded-xl"
                style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.15)" }}
              >
                <span style={{ color: theme.TEXT2 }}>Government grant</span>
                <span className="font-bold" style={{ color: theme.POSITIVE }}>−£7,500</span>
              </div>
              <div className="border-t" style={{ borderColor: theme.BORDER }} />
              <div
                className="flex justify-between items-center py-2 px-3 rounded-xl"
                style={{ background: theme.ACCENT_BG, border: `1px solid ${theme.ACCENT_BORDER}` }}
              >
                <span className="font-bold" style={{ color: theme.TEXT }}>Actual cost</span>
                <span className="font-black text-xl" style={gradText}>£500</span>
              </div>
            </div>
          </div>

          {/* Payback */}
          <div
            className="rounded-2xl p-5 flex flex-col justify-center"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, borderTop: `2px solid ${theme.WARNING}` }}
          >
            <p className="text-xs uppercase tracking-wider mb-3" style={{ color: theme.TEXT3 }}>Cover the cost in</p>
            <p className="text-5xl font-black" style={{ color: theme.WARNING }}>46.5</p>
            <p className="text-xl font-bold mt-1" style={{ color: theme.TEXT2 }}>Years</p>
          </div>
        </div>

        {/* Carbon savings */}
        <div className="rounded-2xl p-5 mb-4" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: "♻️", title: "Carbon savings", value: <>48.36 kgCO<sub>2</sub>e</>, sub: null },
              { icon: "🌳", title: "Equivalent to", value: "2 Trees", sub: "over 10 years" },
            ].map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
                    style={{ background: theme.ACCENT_BG, border: `1px solid ${theme.ACCENT_BORDER}` }}
                  >
                    {item.icon}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: theme.TEXT }}>{item.title}</span>
                </div>
                <p className="text-3xl font-black" style={gradText}>{item.value}</p>
                {item.sub && <p className="text-sm mt-1" style={{ color: theme.TEXT2 }}>{item.sub}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Upgrades table */}
        <div className="rounded-2xl p-5 mb-6" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
          <h2 className="font-bold mb-2" style={{ color: theme.TEXT }}>Your upgrades</h2>
          <p className="text-xs leading-relaxed mb-4" style={{ color: theme.TEXT2 }}>
            Our model accurately calculates the total energy required for heating your building, taking into account the
            primary fuel and building type. We then use this information to determine the appropriate size of the heat
            pump required for your property, while also considering the operational costs involved.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: `1px solid ${theme.BORDER}` }}>
                  {["Upgrade item", "Quantity", "Area", "Upgrade cost"].map((h, i) => (
                    <th
                      key={h}
                      className="pb-3 text-xs font-bold uppercase tracking-wider"
                      style={{ color: theme.TEXT3, textAlign: i === 3 ? "right" : "left", letterSpacing: "0.08em" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: `1px solid ${theme.BORDER}` }}>
                  <td className="py-3 flex items-center gap-1.5" style={{ color: theme.TEXT }}>
                    Heat Pump <Info className="w-3 h-3" style={{ color: theme.TEXT3 }} />
                  </td>
                  <td className="py-3" style={{ color: theme.TEXT2 }}>5 kW</td>
                  <td className="py-3" style={{ color: theme.TEXT2 }}>N/A</td>
                  <td className="py-3 text-right font-semibold" style={{ color: theme.TEXT }}>£500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Schedule CTA */}
        <div className="flex justify-center mb-8">
          <button
            className="flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold transition-opacity hover:opacity-85"
            style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
          >
            <Calendar className="w-4 h-4" />
            Schedule a call
          </button>
        </div>

        {/* Footer */}
        <div className="border-t mb-4" style={{ borderColor: theme.BORDER }} />
        <div className="text-center text-xs flex items-center justify-center gap-4" style={{ color: theme.TEXT3 }}>
          <a href="#" className="underline transition-colors" style={{ color: theme.TEXT3 }}>Terms and conditions</a>
          <span>|</span>
          <a href="#" className="underline transition-colors" style={{ color: theme.TEXT3 }}>Privacy policy</a>
        </div>
        <p className="text-center text-xs mt-2" style={{ color: theme.TEXT3 }}>
          Share your feedback:{" "}
          <a href="mailto:business@perse.energy" className="underline" style={{ color: theme.TEXT2 }}>
            business@perse.energy
          </a>
        </p>
      </div>
    </div>
  );
}
