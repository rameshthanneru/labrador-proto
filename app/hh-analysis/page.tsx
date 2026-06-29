"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, Cell, CartesianGrid,
} from "recharts";
import { getHHProfile, getHHTariffs } from "@/lib/api";
import type { HHDataPoint, HHTariff } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";

const ANNUAL_KWH = 1989;
const PEAK_SLOTS = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 32, 33, 34, 35, 36, 37, 38, 39];

const TARIFF_COLORS: Record<string, string> = {
  "flat-baseline": "#475569",
  "octopus-agile": "#8b5cf6",
  "octopus-go": "#22c55e",
  "eon-drive": "#38bdf8",
};

type Season = "All" | "Winter" | "Spring" | "Summer" | "Autumn";

function slotLabel(i: number) {
  const h = Math.floor(i / 2);
  const m = i % 2 === 0 ? "00" : "30";
  return `${String(h).padStart(2, "0")}:${m}`;
}

function seasonOf(isoDate: string): Season {
  const m = new Date(isoDate).getUTCMonth();
  if (m === 11 || m <= 1) return "Winter";
  if (m >= 2 && m <= 4) return "Spring";
  if (m >= 5 && m <= 7) return "Summer";
  return "Autumn";
}

function monthOf(isoDate: string) { return new Date(isoDate).getUTCMonth(); }

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function computeAverageProfile(data: HHDataPoint[], season: Season, dayType?: "weekday" | "weekend") {
  const slotSums = new Array(48).fill(0);
  const slotCounts = new Array(48).fill(0);
  data.forEach((pt) => {
    const date = new Date(pt.timestamp);
    const slot = Math.floor((date.getUTCHours() * 60 + date.getUTCMinutes()) / 30);
    const ptSeason = seasonOf(pt.timestamp);
    const isWeekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
    if (season !== "All" && ptSeason !== season) return;
    if (dayType === "weekday" && isWeekend) return;
    if (dayType === "weekend" && !isWeekend) return;
    slotSums[slot] += pt.kwh;
    slotCounts[slot]++;
  });
  return slotSums.map((sum, i) => ({
    slot: slotLabel(i),
    kwh: slotCounts[i] > 0 ? parseFloat((sum / slotCounts[i]).toFixed(4)) : 0,
    isPeak: PEAK_SLOTS.includes(i),
  }));
}

function computeMonthlyTotal(data: HHDataPoint[]) {
  const totals = new Array(12).fill(0);
  data.forEach((pt) => { totals[monthOf(pt.timestamp)] += pt.kwh; });
  return totals.map((kwh, i) => ({ month: MONTH_NAMES[i], kwh: parseFloat(kwh.toFixed(1)) }));
}

function computeTariffCosts(data: HHDataPoint[], tariffs: HHTariff[]) {
  return tariffs.map((t) => {
    let total = 0;
    data.forEach((pt) => {
      const slot = Math.floor((new Date(pt.timestamp).getUTCHours() * 60 + new Date(pt.timestamp).getUTCMinutes()) / 30);
      total += pt.kwh * (t.ratesPence[slot] ?? 24);
    });
    return { ...t, annualCost: parseFloat((total / 100).toFixed(2)) };
  });
}

function computeInsights(data: HHDataPoint[], tariffCosts: Array<HHTariff & { annualCost: number }>) {
  const totalKwh = data.reduce((s, p) => s + p.kwh, 0);
  const peakKwh = data.filter((pt) => {
    const slot = Math.floor((new Date(pt.timestamp).getUTCHours() * 60 + new Date(pt.timestamp).getUTCMinutes()) / 30);
    return PEAK_SLOTS.includes(slot);
  }).reduce((s, p) => s + p.kwh, 0);
  const cheapKwh = data.filter((pt) => {
    const slot = Math.floor((new Date(pt.timestamp).getUTCHours() * 60 + new Date(pt.timestamp).getUTCMinutes()) / 30);
    return slot >= 1 && slot <= 11;
  }).reduce((s, p) => s + p.kwh, 0);
  const baseline = tariffCosts.find((t) => t.id === "flat-baseline");
  const bestAlt = tariffCosts.filter((t) => t.id !== "flat-baseline").sort((a, b) => a.annualCost - b.annualCost)[0];
  return {
    peakPct: totalKwh > 0 ? Math.round((peakKwh / totalKwh) * 100) : 0,
    cheapPct: totalKwh > 0 ? Math.round((cheapKwh / totalKwh) * 100) : 0,
    potentialSaving: baseline && bestAlt ? Math.round(baseline.annualCost - bestAlt.annualCost) : 0,
    bestTariff: bestAlt?.name,
  };
}

export default function HHAnalysisPage() {
  const { theme } = useTheme();
  const [hhData, setHhData] = useState<HHDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState<Season>("All");

  const tariffs = useMemo(() => getHHTariffs(), []);

  useEffect(() => {
    getHHProfile("100021234567", ANNUAL_KWH).then((data) => {
      setHhData(data);
      setLoading(false);
    });
  }, []);

  const avgProfile = useMemo(() => computeAverageProfile(hhData, season), [hhData, season]);
  const avgWeekday = useMemo(() => computeAverageProfile(hhData, season, "weekday"), [hhData, season]);
  const avgWeekend = useMemo(() => computeAverageProfile(hhData, season, "weekend"), [hhData, season]);
  const monthlyData = useMemo(() => computeMonthlyTotal(hhData), [hhData]);
  const tariffCosts = useMemo(() => computeTariffCosts(hhData, tariffs), [hhData, tariffs]);
  const insights = useMemo(() => computeInsights(hhData, tariffCosts), [hhData, tariffCosts]);
  const baseline = tariffCosts.find((t) => t.id === "flat-baseline");

  const overlayData = useMemo(() => avgProfile.map((p, i) => ({
    slot: p.slot,
    weekday: avgWeekday[i]?.kwh ?? 0,
    weekend: avgWeekend[i]?.kwh ?? 0,
  })), [avgProfile, avgWeekday, avgWeekend]);

  const tooltipStyle = {
    contentStyle: {
      backgroundColor: theme.TOOLTIP_BG,
      border: `1px solid ${theme.TOOLTIP_BORDER}`,
      borderRadius: 10,
      color: theme.TOOLTIP_TEXT,
      fontSize: 12,
    },
    labelStyle: { color: theme.TEXT2, marginBottom: 4 },
    itemStyle: { color: theme.ACCENT },
  };

  const xAxisTick = ({ x, y, payload }: { x: number; y: number; payload: { value: string; index: number } }) => {
    if (payload.index % 4 !== 0) return <g />;
    return <text x={x} y={y + 10} textAnchor="middle" fill={theme.TEXT3} fontSize={10}>{payload.value}</text>;
  };

  const chartCard = (children: React.ReactNode, title?: React.ReactNode, extra?: React.ReactNode) => (
    <div className="rounded-2xl p-5 mb-4" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
      {(title || extra) && (
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="font-bold text-sm" style={{ color: theme.TEXT }}>{title}</h2>
          {extra}
        </div>
      )}
      {children}
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.BG }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm mb-5 no-underline transition-colors"
          style={{ color: theme.TEXT2 }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="flex items-center justify-between mb-7">
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: theme.TEXT }}>HH Tariff Analysis</h1>
            <p className="text-sm mt-1" style={{ color: theme.TEXT2 }}>Half-hourly usage profile &amp; tariff cost comparison</p>
          </div>
          <button
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
            style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {loading ? (
          <div
            className="rounded-2xl p-16 text-center"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, color: theme.TEXT3 }}
          >
            <div className="text-4xl mb-3 animate-pulse">📊</div>
            Generating usage profile from 17,520 data points…
          </div>
        ) : (
          <>
            {/* Insight callouts */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                {
                  borderColor: theme.WARNING,
                  bg: "rgba(245,158,11,0.05)",
                  label: "Peak usage window",
                  title: "Peak usage 5pm–8pm",
                  detail: `${insights.peakPct}% of daily usage in peak hours — Agile may not help`,
                },
                {
                  borderColor: theme.POSITIVE,
                  bg: "rgba(34,197,94,0.05)",
                  label: "Octopus Go window",
                  title: `${insights.cheapPct}% in cheap-rate window`,
                  detail: "00:30–05:30 cheap slots — good for overnight EV charging",
                },
                {
                  borderColor: theme.ACCENT,
                  bg: theme.ACCENT_BG,
                  label: "Best opportunity",
                  title: `Save £${insights.potentialSaving}/yr with ${insights.bestTariff}`,
                  detail: "vs your current flat-rate baseline",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl p-4"
                  style={{
                    background: card.bg,
                    border: `1px solid ${card.borderColor}30`,
                    borderLeft: `3px solid ${card.borderColor}`,
                  }}
                >
                  <p className="text-xs mb-1.5 uppercase tracking-wider" style={{ color: theme.TEXT3 }}>{card.label}</p>
                  <p className="font-bold text-sm mb-1" style={{ color: theme.TEXT }}>{card.title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: theme.TEXT2 }}>{card.detail}</p>
                </div>
              ))}
            </div>

            {/* Daily HH Profile */}
            {chartCard(
              <>
                <div className="flex gap-3 text-xs mb-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: theme.ACCENT }} />
                    <span style={{ color: theme.TEXT2 }}>Peak hours</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: theme.OFF_PEAK }} />
                    <span style={{ color: theme.TEXT2 }}>Off-peak</span>
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={avgProfile} barCategoryGap="5%">
                    <CartesianGrid vertical={false} stroke={theme.GRID_LINE} />
                    <XAxis dataKey="slot" tick={xAxisTick as never} axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fontSize: 10, fill: theme.TEXT3 }}
                      tickFormatter={(v) => `${Number(v).toFixed(2)}`}
                      width={40}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip {...tooltipStyle}
                      formatter={(v) => [`${Number(v).toFixed(3)} kWh`, "Usage"]}
                      labelFormatter={(l) => `Time: ${l}`}
                    />
                    <Bar dataKey="kwh" radius={[2, 2, 0, 0]}>
                      {avgProfile.map((entry, i) => (
                        <Cell key={i} fill={entry.isPeak ? theme.ACCENT : theme.OFF_PEAK} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </>,
              "Daily Average Usage Profile",
              <div className="flex gap-1.5">
                {(["All", "Winter", "Spring", "Summer", "Autumn"] as Season[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSeason(s)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={
                      season === s
                        ? { background: theme.CTA_BG, color: theme.CTA_TEXT }
                        : { background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Monthly consumption */}
            {chartCard(
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyData}>
                  <CartesianGrid vertical={false} stroke={theme.GRID_LINE} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: theme.TEXT3 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: theme.TEXT3 }} width={45} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} formatter={(v) => [`${Number(v).toFixed(0)} kWh`, "Usage"]} />
                  <Bar dataKey="kwh" radius={[3, 3, 0, 0]}>
                    {monthlyData.map((_, i) => (
                      <Cell key={i} fill={i <= 1 || i === 11 ? "#60a5fa" : i >= 5 && i <= 7 ? "#4ade80" : theme.ACCENT} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>,
              "Monthly Consumption"
            )}

            {/* Weekday vs Weekend */}
            {chartCard(
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={overlayData}>
                  <CartesianGrid stroke={theme.GRID_LINE} />
                  <XAxis dataKey="slot" tick={xAxisTick as never} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: theme.TEXT3 }} width={40} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} formatter={(v) => [`${Number(v).toFixed(3)} kWh`]} />
                  <Legend wrapperStyle={{ color: theme.TEXT2, fontSize: 12, paddingTop: 8 }} />
                  <Line type="monotone" dataKey="weekday" stroke={theme.ACCENT} strokeWidth={2} dot={false} name="Weekday avg" />
                  <Line type="monotone" dataKey="weekend" stroke={theme.CYAN} strokeWidth={2} dot={false} strokeDasharray="4 2" name="Weekend avg" />
                </LineChart>
              </ResponsiveContainer>,
              "Weekday vs Weekend Profile"
            )}

            {/* Tariff cost comparison */}
            {chartCard(
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={tariffCosts} layout="vertical">
                  <CartesianGrid horizontal={false} stroke={theme.GRID_LINE} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 10, fill: theme.TEXT3 }}
                    tickFormatter={(v) => `£${Number(v).toLocaleString()}`}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: theme.TEXT2 }} width={145} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} formatter={(v) => [`£${Number(v).toLocaleString()}`, "Annual cost"]} />
                  <Bar dataKey="annualCost" radius={[0, 4, 4, 0]}>
                    {tariffCosts.map((t) => (
                      <Cell key={t.id} fill={TARIFF_COLORS[t.id] || "#475569"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>,
              "Annual Cost by Tariff"
            )}

            {/* Comparison table */}
            <div className="rounded-2xl overflow-hidden mb-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${theme.BORDER}`, background: theme.CARD2 }}>
                      {["Tariff", "Annual cost", "vs Current", "Best for"].map((h, i) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-xs font-bold uppercase tracking-wider"
                          style={{ color: theme.TEXT3, textAlign: i === 0 || i === 3 ? "left" : "right", letterSpacing: "0.08em" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tariffCosts.map((t) => {
                      const diff = baseline ? t.annualCost - baseline.annualCost : 0;
                      const isBaseline = t.id === "flat-baseline";
                      return (
                        <tr
                          key={t.id}
                          style={{ borderBottom: `1px solid ${theme.BORDER}` }}
                          className="transition-colors"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: TARIFF_COLORS[t.id] || "#475569", boxShadow: `0 0 6px ${TARIFF_COLORS[t.id] || "#475569"}88` }}
                              />
                              <div>
                                <p className="font-semibold text-sm" style={{ color: theme.TEXT }}>{t.name}</p>
                                <p className="text-xs" style={{ color: theme.TEXT3 }}>{t.provider}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right font-black" style={{ color: theme.TEXT }}>
                            £{t.annualCost.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {isBaseline ? (
                              <span className="text-xs px-2 py-1 rounded-full" style={{ background: theme.MUTED_BG, color: theme.TEXT3 }}>baseline</span>
                            ) : diff < 0 ? (
                              <span className="font-bold" style={{ color: theme.POSITIVE }}>Save £{Math.abs(diff).toFixed(0)}</span>
                            ) : (
                              <span className="font-bold" style={{ color: theme.DANGER }}>+£{diff.toFixed(0)} extra</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-xs" style={{ color: theme.TEXT2 }}>{t.bestFor}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tariff detail cards */}
            <div className="grid grid-cols-2 gap-4">
              {tariffs.filter((t) => t.id !== "flat-baseline").map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl p-4"
                  style={{
                    background: theme.CARD,
                    border: `1px solid ${theme.BORDER}`,
                    borderTop: `2px solid ${TARIFF_COLORS[t.id] || "#475569"}`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: TARIFF_COLORS[t.id], boxShadow: `0 0 8px ${TARIFF_COLORS[t.id]}88` }}
                    />
                    <h3 className="font-bold text-sm" style={{ color: theme.TEXT }}>{t.name}</h3>
                  </div>
                  <p className="text-xs leading-relaxed mb-3" style={{ color: theme.TEXT2 }}>{t.description}</p>
                  <div className="rounded-xl overflow-hidden" style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}` }}>
                    <ResponsiveContainer width="100%" height={72}>
                      <BarChart data={t.ratesPence.map((r, i) => ({ slot: slotLabel(i), rate: r }))} barCategoryGap="2%">
                        <XAxis dataKey="slot" hide />
                        <YAxis hide domain={[0, 50]} />
                        <Tooltip
                          contentStyle={{ backgroundColor: theme.TOOLTIP_BG, border: `1px solid ${theme.TOOLTIP_BORDER}`, borderRadius: 8, fontSize: 11, color: theme.TOOLTIP_TEXT }}
                          labelStyle={{ color: theme.TEXT2 }}
                          formatter={(v) => [`${v}p/kWh`, "Rate"]}
                          labelFormatter={(l) => `Time: ${l}`}
                        />
                        <Bar dataKey="rate" radius={[1, 1, 0, 0]}>
                          {t.ratesPence.map((_, i) => (
                            <Cell key={i} fill={TARIFF_COLORS[t.id]} fillOpacity={0.7 + (t.ratesPence[i] / 50) * 0.3} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-xs mt-1.5 text-center" style={{ color: theme.TEXT3 }}>Rate by 30-min slot (p/kWh)</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
