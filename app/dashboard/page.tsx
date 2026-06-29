"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import { getAddresses, getEnergyDetails, getQuotes } from "@/lib/api";
import type { Address, EnergyDetails, Tariff } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";

function SupplierBadge({ name }: { name: string }) {
  const { theme } = useTheme();
  return (
    <div
      className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
      style={{ background: theme.MUTED_BG, border: `1px solid ${theme.BORDER}` }}
    >
      {name === "SO" ? (
        <div className="text-center leading-tight">
          <div className="text-xs font-black" style={{ color: theme.TEXT }}>SO</div>
          <div className="text-xs" style={{ color: "#22c55e" }}>ENERGY</div>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-xs font-black" style={{ color: theme.TEXT }}>E.ON</div>
          <div className="text-xs" style={{ color: "#60a5fa" }}>Next</div>
        </div>
      )}
    </div>
  );
}

function TariffCard({ tariff, currentCost, expanded, onToggle }: {
  tariff: Tariff;
  currentCost: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { theme } = useTheme();
  const saving = currentCost - tariff.estimatedMonthly;
  const isExtra = saving < 0;

  const varBadge = theme.isDark
    ? { bg: "rgba(124,58,237,0.2)", text: "#a78bfa", border: "rgba(124,58,237,0.3)" }
    : { bg: "rgba(124,58,237,0.10)", text: "#7C3AED", border: "rgba(124,58,237,0.25)" };

  const fixedBadge = theme.isDark
    ? { bg: "rgba(37,99,235,0.2)", text: "#60a5fa", border: "rgba(37,99,235,0.3)" }
    : { bg: "rgba(37,99,235,0.10)", text: "#2563EB", border: "rgba(37,99,235,0.25)" };

  const badge = tariff.contractType === "Variable" ? varBadge : fixedBadge;

  return (
    <div
      className="rounded-2xl overflow-hidden mb-3 transition-all"
      style={{
        background: theme.CARD,
        border: `1px solid ${theme.BORDER}`,
        boxShadow: theme.isDark ? "none" : "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="flex items-center gap-5 px-5 py-4 cursor-pointer"
        style={{ borderBottom: expanded ? `1px solid ${theme.BORDER2}` : "none" }}
        onClick={onToggle}
      >
        <SupplierBadge name={tariff.supplierLogo} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-bold text-sm" style={{ color: theme.TEXT }}>{tariff.tariffName}</span>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: badge.bg, color: badge.text, border: `1px solid ${badge.border}` }}
            >
              {tariff.contractType}
            </span>
            {tariff.durationMonths && (
              <span
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ background: fixedBadge.bg, color: fixedBadge.text, border: `1px solid ${fixedBadge.border}` }}
              >
                {tariff.durationMonths}m
              </span>
            )}
            {tariff.badge && (
              <span
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
              >
                {tariff.badge}
              </span>
            )}
          </div>
          <p className="text-xs mb-1.5" style={{ color: theme.TEXT3 }}>{tariff.supplier}</p>
          <div className="flex gap-4 text-xs" style={{ color: theme.TEXT3 }}>
            <span>⚡ {tariff.electricity.unitRatePence}p/kWh</span>
            <span>🔥 {tariff.gas.unitRatePence}p/kWh</span>
            <span className="font-semibold" style={{ color: isExtra ? theme.DANGER : theme.POSITIVE }}>
              {isExtra ? `+£${Math.abs(saving).toFixed(2)}/mo extra` : `-£${saving.toFixed(2)}/mo saving`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="font-black text-2xl" style={{ color: theme.TEXT }}>£{tariff.estimatedMonthly.toFixed(2)}</p>
            <p className="text-xs" style={{ color: theme.TEXT3 }}>per month</p>
          </div>
          <div className="flex gap-2">
            <button
              className="px-3 py-2 rounded-xl text-xs font-medium transition-colors"
              style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
              onClick={(e) => e.stopPropagation()}
            >
              Details
            </button>
            <button
              className="px-4 py-2 rounded-xl text-xs font-bold transition-opacity hover:opacity-85"
              style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
              onClick={(e) => e.stopPropagation()}
            >
              Switch now
            </button>
          </div>
          {expanded
            ? <ChevronUp className="w-4 h-4 shrink-0" style={{ color: theme.TEXT3 }} />
            : <ChevronDown className="w-4 h-4 shrink-0" style={{ color: theme.TEXT3 }} />}
        </div>
      </div>

      {expanded && (
        <div className="p-5">
          <div
            className="rounded-xl px-4 py-3 mb-4 flex items-center justify-between"
            style={{
              background: isExtra ? "rgba(239,68,68,0.08)" : "rgba(34,197,94,0.08)",
              border: `1px solid ${isExtra ? "rgba(239,68,68,0.2)" : "rgba(34,197,94,0.2)"}`,
            }}
          >
            <div>
              <span className="text-sm font-semibold" style={{ color: isExtra ? theme.DANGER : theme.POSITIVE }}>
                {isExtra ? "↑ You will pay extra" : "↓ You will save"}
              </span>
              <span className="text-xs ml-2" style={{ color: isExtra ? "rgba(239,68,68,0.7)" : "rgba(34,197,94,0.7)" }}>
                {isExtra ? `+£${Math.abs(saving).toFixed(2)}/month` : `-£${saving.toFixed(2)}/month`}
              </span>
            </div>
            <span className="font-black text-xl" style={{ color: isExtra ? theme.DANGER : theme.POSITIVE }}>
              £{Math.abs(saving).toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: "Electricity", icon: "⚡", data: tariff.electricity },
              { label: "Gas", icon: "🔥", data: tariff.gas },
            ].map((panel) => (
              <div key={panel.label} className="rounded-xl p-3" style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}` }}>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-sm">{panel.icon}</span>
                  <span className="text-xs font-semibold" style={{ color: theme.TEXT }}>{panel.label}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {[
                    ["Unit Rate", `${panel.data.unitRatePence}p/kWh`],
                    ["Standing Charge", `${panel.data.standingChargePence}p/day`],
                    ["Exit Fee", `£${panel.data.exitFee}`],
                    ["Payment", panel.data.paymentMethod],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span style={{ color: theme.TEXT3 }}>{k}:</span>
                      <span className="font-medium" style={{ color: theme.TEXT }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: theme.TEXT }}>
                Est. monthly{" "}
                <span className="text-lg font-black">£{tariff.estimatedMonthly.toFixed(2)}</span>
              </p>
              <p className="text-xs" style={{ color: theme.TEXT3 }}>(£{tariff.estimatedAnnual.toFixed(2)} / year)</p>
            </div>
            <div className="flex gap-2">
              {["Compare Tariff", "Switch now", "Tariff Details"].map((btn) => (
                <button
                  key={btn}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={
                    btn === "Switch now"
                      ? { background: theme.CTA_BG, color: theme.CTA_TEXT }
                      : { background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }
                  }
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  const { theme } = useTheme();
  return (
    <button
      onClick={onClick}
      className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0"
      style={
        active
          ? { background: theme.CTA_BG, color: theme.CTA_TEXT }
          : { background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }
      }
    >
      {label}
    </button>
  );
}

function DashboardContent() {
  const { theme } = useTheme();
  const searchParams = useSearchParams();
  const initialPostcode = searchParams.get("postcode") || "OL2 7YB";

  const initialUprn = searchParams.get("uprn") || "";

  const [postcode, setPostcode] = useState(initialPostcode);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedUprn, setSelectedUprn] = useState(initialUprn);
  const [energy, setEnergy] = useState<EnergyDetails | null>(null);
  const [quotes, setQuotes] = useState<Tariff[]>([]);
  const [loadingEnergy, setLoadingEnergy] = useState(false);
  const [expandedTariff, setExpandedTariff] = useState<string | null>("so-green-tracker");
  const [activeTab, setActiveTab] = useState<"switching" | "savings" | "hh">("switching");
  const [filterCanSwitch, setFilterCanSwitch] = useState(true);
  const [filterElecAndGas, setFilterElecAndGas] = useState(true);
  const [filterVariable, setFilterVariable] = useState(true);
  const [filterFixed, setFilterFixed] = useState(true);

  useEffect(() => {
    if (initialPostcode) fetchAddresses(initialPostcode, initialUprn);
  }, []);

  async function fetchAddresses(pc: string, preferUprn = "") {
    try {
      const addrs = await getAddresses(pc);
      setAddresses(addrs);
      if (addrs.length > 0) {
        const match = preferUprn ? addrs.find((a) => a.uprn === preferUprn) : null;
        const uprn = match ? match.uprn : addrs[0].uprn;
        setSelectedUprn(uprn);
        fetchEnergy(uprn);
      }
    } catch {}
  }

  async function fetchEnergy(uprn: string) {
    setLoadingEnergy(true);
    try {
      const [details, tariffs] = await Promise.all([getEnergyDetails(uprn), getQuotes(uprn)]);
      setEnergy(details);
      setQuotes(tariffs);
    } finally {
      setLoadingEnergy(false);
    }
  }

  function handleAddressChange(uprn: string) {
    setSelectedUprn(uprn);
    fetchEnergy(uprn);
  }

  const selectedAddr = addresses.find((a) => a.uprn === selectedUprn);

  const filteredQuotes = quotes.filter((t) => {
    if (filterCanSwitch && !t.canSwitchTo) return false;
    if (!filterElecAndGas) return false;
    if (!filterVariable && t.contractType === "Variable") return false;
    if (!filterFixed && t.contractType === "Fixed") return false;
    return true;
  });

  const monthlySaving = energy
    ? (energy.totalAnnualCost / 12) - (filteredQuotes[0]?.estimatedMonthly || energy.totalAnnualCost / 12)
    : 0;

  const inputStyle = {
    background: theme.INPUT_BG,
    border: `1px solid ${theme.BORDER}`,
    color: theme.INPUT_TEXT,
    borderRadius: 10,
    padding: "8px 12px",
    fontSize: 13,
    outline: "none",
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.BG }}>
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* ── Address bar ── */}
        <div
          className="rounded-2xl p-4 mb-5"
          style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-2 shrink-0">
              <input
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchAddresses(postcode)}
                placeholder="Postcode"
                style={{ ...inputStyle, width: 120 }}
              />
              <button
                onClick={() => fetchAddresses(postcode)}
                className="px-4 py-2 rounded-xl text-sm font-bold transition-opacity hover:opacity-85 shrink-0"
                style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
              >
                Change
              </button>
            </div>

            <div className="w-px h-8 shrink-0" style={{ background: theme.BORDER }} />

            {addresses.length > 0 && (
              <select
                value={selectedUprn}
                onChange={(e) => handleAddressChange(e.target.value)}
                style={{ ...inputStyle, flex: 1, minWidth: 200 }}
              >
                {addresses.map((a) => (
                  <option key={a.uprn} value={a.uprn} style={{ background: theme.CARD }}>
                    {a.label}
                  </option>
                ))}
              </select>
            )}

            <div className="flex gap-2 flex-wrap shrink-0 ml-auto">
              {["🏠 Dwelling", "📅 0 year", "📐 57.8 sqmt"].map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          {selectedAddr && (
            <p className="text-xs mt-2.5 pl-0.5" style={{ color: theme.TEXT3 }}>{selectedAddr.label}</p>
          )}
        </div>

        {/* ── Stat strip ── */}
        {loadingEnergy ? (
          <div
            className="h-36 rounded-2xl flex items-center justify-center text-sm mb-5"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, color: theme.TEXT3 }}
          >
            Loading energy data…
          </div>
        ) : energy ? (
          <div className="grid grid-cols-4 gap-4 mb-5">
            {/* Electricity */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">⚡</span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.TEXT3 }}>Electricity</span>
              </div>
              <p className="text-3xl font-black leading-none" style={{ color: theme.TEXT }}>
                £{energy.electricity.monthlyCost.toFixed(2)}
              </p>
              <p className="text-xs font-semibold" style={{ color: theme.TEXT2 }}>{energy.electricity.supplier}</p>
              <p className="text-xs" style={{ color: theme.TEXT3 }}>{energy.electricity.monthlyKwh.toLocaleString()} kWh/mo</p>
            </div>

            {/* Gas */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🔥</span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.TEXT3 }}>Gas</span>
              </div>
              <p className="text-3xl font-black leading-none" style={{ color: theme.TEXT }}>
                £{energy.gas.monthlyCost.toFixed(2)}
              </p>
              <p className="text-xs font-semibold" style={{ color: theme.TEXT2 }}>{energy.gas.supplier}</p>
              <p className="text-xs" style={{ color: theme.TEXT3 }}>{energy.gas.monthlyKwh.toLocaleString()} kWh/mo</p>
            </div>

            {/* Total cost */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{
                background: theme.ACCENT_CARD_BG,
                border: `1px solid ${theme.ACCENT_CARD_BORDER}`,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">💷</span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.TEXT3 }}>Total Cost</span>
              </div>
              <p className="text-3xl font-black leading-none" style={{ color: theme.TEXT }}>
                £{(energy.totalAnnualCost / 12).toFixed(2)}
              </p>
              <p className="text-xs font-semibold" style={{ color: theme.TEXT2 }}>per month</p>
              <p className="text-xs" style={{ color: theme.TEXT3 }}>£{energy.totalAnnualCost.toFixed(0)}/yr</p>
            </div>

            {/* CO₂ */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🌿</span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.TEXT3 }}>CO₂</span>
              </div>
              <p className="text-3xl font-black leading-none" style={{ color: theme.TEXT }}>
                {energy.co2TonnesPerYear.toFixed(2)}
              </p>
              <p className="text-xs font-semibold" style={{ color: theme.TEXT2 }}>tonnes/year</p>
              <p className="text-xs" style={{ color: theme.TEXT3 }}>{(energy.co2TonnesPerYear / 12).toFixed(2)} t/month</p>
            </div>
          </div>
        ) : (
          <div
            className="h-36 rounded-2xl flex items-center justify-center text-sm mb-5"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, color: theme.TEXT3 }}
          >
            Enter a postcode to see your energy details
          </div>
        )}

        {/* ── Savings banner ── */}
        {monthlySaving > 0 && (
          <div
            className="rounded-2xl px-6 py-5 mb-5 flex items-center justify-between"
            style={{ background: theme.SAVINGS_BG, border: `1px solid ${theme.SAVINGS_BORDER}` }}
          >
            <div>
              <p className="text-xl font-black leading-tight" style={{ color: theme.TEXT }}>
                You could save{" "}
                <span style={{ color: theme.ACCENT }}>£{monthlySaving.toFixed(2)}/month</span>{" "}
                by switching
              </p>
              <p className="text-sm mt-1" style={{ color: theme.TEXT2 }}>
                £{(monthlySaving * 12).toFixed(0)}/year · based on best available tariff
              </p>
            </div>
            <button
              className="px-5 py-2.5 rounded-xl text-sm font-bold transition-opacity hover:opacity-85 shrink-0"
              style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
            >
              See switching options ↓
            </button>
          </div>
        )}

        {/* ── Tab bar ── */}
        <div className="flex gap-1 mb-5 rounded-xl p-1 w-fit" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
          {[
            { key: "switching", label: "Switching options" },
            { key: "savings", label: "Energy saving options" },
            { key: "hh", label: "HH Analysis" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={
                activeTab === tab.key
                  ? { background: theme.CTA_BG, color: theme.CTA_TEXT }
                  : { background: "transparent", color: theme.TEXT2 }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Switching options ── */}
        {activeTab === "switching" && (
          <div>
            <div
              className="rounded-2xl px-5 py-3 mb-4 flex items-center gap-3"
              style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)" }}
            >
              <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: theme.WARNING }} />
              <div className="flex-1">
                <span className="text-xs font-bold" style={{ color: theme.WARNING }}>IMPORTANT </span>
                <span className="text-xs" style={{ color: theme.TEXT2 }}>
                  On the 1st July the energy price cap will increase by 13%. See how much you could save by switching now.
                </span>
              </div>
              <button
                className="px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-85"
                style={{ background: "rgba(245,158,11,0.15)", color: theme.WARNING, border: "1px solid rgba(245,158,11,0.3)" }}
              >
                Learn More
              </button>
            </div>

            <div className="flex gap-2 flex-wrap mb-4 items-center">
              <span className="text-xs font-semibold" style={{ color: theme.TEXT3 }}>Filter:</span>
              <FilterPill label="Can switch to" active={filterCanSwitch} onClick={() => setFilterCanSwitch(!filterCanSwitch)} />
              <FilterPill label="Elec &amp; Gas" active={filterElecAndGas} onClick={() => setFilterElecAndGas(!filterElecAndGas)} />
              <FilterPill label="Variable" active={filterVariable} onClick={() => setFilterVariable(!filterVariable)} />
              <FilterPill label="Fixed" active={filterFixed} onClick={() => setFilterFixed(!filterFixed)} />
              <span className="ml-auto text-xs" style={{ color: theme.TEXT3 }}>
                {filteredQuotes.length} of {quotes.length} tariffs
              </span>
            </div>

            {filteredQuotes.map((t) => (
              <TariffCard
                key={t.id}
                tariff={t}
                currentCost={energy?.totalAnnualCost ? energy.totalAnnualCost / 12 : 121.93}
                expanded={expandedTariff === t.id}
                onToggle={() => setExpandedTariff(expandedTariff === t.id ? null : t.id)}
              />
            ))}
          </div>
        )}

        {/* ── Energy saving options ── */}
        {activeTab === "savings" && (
          <div>
            <div
              className="rounded-2xl p-5 overflow-x-auto"
              style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
            >
              <div className="flex gap-4 pb-2" style={{ minWidth: "fit-content" }}>
                {[
                  { icon: "🔥", title: "Heatpump", saving: 10.75, kwhReduction: 226.67, co2: 48.36, cost: 500, payback: 46.5, href: "/heatpump", extra: null },
                  { icon: "☀️", title: "Solar And Battery", saving: 949.32, kwhReduction: 4778.94, co2: 17316.01, cost: 20356, payback: 16, href: "/solar", extra: { label: "Cost Reduction", value: "95.68%" } },
                  { icon: "⚡", title: "EV Tariff", saving: 320, kwhReduction: 1200, co2: 890, cost: 0, payback: 0, href: "/hh-analysis", extra: null },
                  { icon: "📊", title: "HH Tariff", saving: 180, kwhReduction: 0, co2: 0, cost: 0, payback: 0, href: "/hh-analysis", extra: null },
                ].map((card) => {
                  const rows: Array<[string, string, string]> = [
                    ["Annual Savings", `£${card.saving.toLocaleString()}`, theme.POSITIVE],
                    ["kWh Reduction", `${card.kwhReduction.toLocaleString()}`, theme.TEXT],
                    ["Upfront Cost", `£${card.cost.toLocaleString()}`, theme.TEXT],
                    ["Payback", card.payback > 0 ? `${card.payback} Yrs` : "N/A", theme.WARNING],
                    ["CO₂ Saving", `${card.co2.toLocaleString()} kg/yr`, theme.POSITIVE],
                  ];
                  if (card.extra) rows.splice(4, 0, [card.extra.label, card.extra.value, theme.POSITIVE]);

                  return (
                    <div
                      key={card.title}
                      className="rounded-2xl p-5 shrink-0 flex flex-col gap-3"
                      style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}`, width: 224, minHeight: 360 }}
                    >
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                        style={{ background: theme.MUTED_BG, border: `1px solid ${theme.BORDER}` }}
                      >
                        {card.icon}
                      </div>
                      <h3 className="font-bold text-base" style={{ color: theme.TEXT }}>{card.title}</h3>
                      <div className="space-y-2 text-xs flex-1">
                        {rows.map(([label, val, color]) => (
                          <div key={label} className="flex justify-between">
                            <span style={{ color: theme.TEXT3 }}>{label}</span>
                            <span className="font-semibold" style={{ color }}>{val}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col gap-2 mt-auto pt-2">
                        <Link
                          href={card.href}
                          className="w-full py-2.5 rounded-xl text-xs font-bold text-center transition-opacity hover:opacity-85 no-underline"
                          style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
                        >
                          View details
                        </Link>
                        {card.title === "Solar And Battery" && (
                          <button
                            className="w-full py-2 rounded-xl text-xs font-semibold"
                            style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
                          >
                            Reschedule a call
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 rounded-2xl p-5" style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2" style={{ color: theme.TEXT }}>
                  <span>📊</span> Energy Consumption Analytics
                </h3>
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                  style={{ background: theme.MUTED_BG, color: theme.TEXT2, border: `1px solid ${theme.BORDER}` }}
                >
                  ⬇ Export CSV
                </button>
              </div>
              <div
                className="h-28 rounded-xl flex items-center justify-center text-sm"
                style={{ background: theme.CARD2, border: `1px solid ${theme.BORDER}`, color: theme.TEXT3 }}
              >
                Chart data available after address selection
              </div>
            </div>
          </div>
        )}

        {/* ── HH Analysis tab ── */}
        {activeTab === "hh" && (
          <div
            className="rounded-2xl p-8 text-center"
            style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}` }}
          >
            <div className="text-4xl mb-3">📊</div>
            <p className="font-bold mb-2" style={{ color: theme.TEXT }}>Half-Hourly Tariff Analysis</p>
            <p className="text-sm mb-5" style={{ color: theme.TEXT2 }}>
              Detailed 17,520-point usage analysis across 4 tariff types
            </p>
            <Link
              href="/hh-analysis"
              className="inline-block px-6 py-3 rounded-xl text-sm font-bold no-underline transition-opacity hover:opacity-85"
              style={{ background: theme.CTA_BG, color: theme.CTA_TEXT }}
            >
              Open HH Analysis →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="p-8 text-center" style={{ color: "#64748B" }}>Loading dashboard…</div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
