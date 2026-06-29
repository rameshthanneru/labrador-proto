"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, Car, Home, Building2, PoundSterling, Leaf, Star, Zap, MapPin } from "lucide-react";
import { getAddresses, getProfiles } from "@/lib/api";
import type { Address, Profile } from "@/lib/api";

type Answers = { ev: string; tenure: string; goal: string };

const QUESTIONS = [
  {
    key: "ev" as const,
    headline: "Do you have or plan to get an electric vehicle?",
    subtext:
      "This helps us surface EV-optimised tariffs that can save you £600+ per year on home charging.",
    options: [
      { value: "yes",      label: "Yes, I have an EV",       icon: <Car className="w-6 h-6" />,  desc: "I already own an electric vehicle" },
      { value: "planning", label: "Planning to get one",      icon: <Zap className="w-6 h-6" />,  desc: "Considering an EV in the next 12 months" },
      { value: "no",       label: "No EV plans",              icon: <Home className="w-6 h-6" />, desc: "Not currently considering an EV" },
    ],
  },
  {
    key: "tenure" as const,
    headline: "Do you own or rent your home?",
    subtext:
      "Owners can access solar, heat pump and insulation upgrades. Renters still benefit from tariff switching and EV tariffs.",
    options: [
      { value: "own",  label: "I own my home",         icon: <Home className="w-6 h-6" />,      desc: "Freehold or mortgaged" },
      { value: "rent", label: "I rent privately",       icon: <Building2 className="w-6 h-6" />, desc: "Private rented sector" },
      { value: "ha",   label: "Housing association",    icon: <Building2 className="w-6 h-6" />, desc: "Council or housing association" },
    ],
  },
  {
    key: "goal" as const,
    headline: "What matters most to you?",
    subtext:
      "Your answer reorders your recommendations — lowest cost first, lowest carbon first, or the best of both.",
    options: [
      { value: "money",  label: "Save money",          icon: <PoundSterling className="w-6 h-6" />, desc: "Show me the biggest financial savings first" },
      { value: "carbon", label: "Cut carbon",           icon: <Leaf className="w-6 h-6" />,          desc: "Optimise for my lowest carbon footprint" },
      { value: "both",   label: "Both matter equally",  icon: <Star className="w-6 h-6" />,          desc: "Balance savings with environmental impact" },
    ],
  },
];

const TOTAL_STEPS = 2 + QUESTIONS.length; // address + profile + 3 questions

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

function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-10">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
            style={{
              background: i < current ? "#16A34A" : i === current ? "#16A34A" : "#E2E8F0",
              color: i <= current ? "#FFFFFF" : "#94A3B8",
            }}
          >
            {i < current ? "✓" : i + 1}
          </div>
          {i < total - 1 && (
            <div
              className="h-0.5 w-8 transition-all duration-300"
              style={{ backgroundColor: i < current ? "#16A34A" : "#E2E8F0" }}
            />
          )}
        </div>
      ))}
      <span className="text-sm ml-1" style={{ color: "#94A3B8" }}>
        {current + 1} of {total}
      </span>
    </div>
  );
}

// ── Profile card ──────────────────────────────────────────────────────────────

function ProfileCard({
  profile,
  selected,
  onSelect,
}: {
  profile: Profile;
  selected: boolean;
  onSelect: () => void;
}) {
  // Split description into household type and detail
  const [householdType, detail] = profile.description.split(" — ");

  return (
    <button
      onClick={onSelect}
      className="w-full text-left rounded-2xl border-2 p-4 transition-all"
      style={{
        background: selected ? "#F0FDF4" : "#FFFFFF",
        borderColor: selected ? "#16A34A" : "#E2E8F0",
        boxShadow: selected
          ? "0 0 0 3px rgba(22,163,74,0.10)"
          : "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ background: selected ? "#DCFCE7" : "#F8FAFC" }}
        >
          {profile.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm leading-snug" style={{ color: "#0F172A" }}>
            {householdType}
          </p>
          {detail && (
            <p className="text-xs mt-0.5 line-clamp-2" style={{ color: "#64748B" }}>
              {detail}
            </p>
          )}
        </div>
        {selected && (
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "#16A34A" }}
          >
            <span className="text-white text-xs font-bold">✓</span>
          </div>
        )}
      </div>

      {/* kWh stats */}
      <div className="flex items-center gap-3 flex-wrap">
        <span
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
          style={{ background: "#EFF6FF", color: "#2563EB" }}
        >
          ⚡ {profile.typicalAnnualKwh.toLocaleString()} kWh
        </span>
        {profile.typicalAnnualGasKwh > 0 ? (
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ background: "#FFF7ED", color: "#EA580C" }}
          >
            🔥 {profile.typicalAnnualGasKwh.toLocaleString()} kWh
          </span>
        ) : (
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ background: "#F1F5F9", color: "#64748B" }}
          >
            No gas
          </span>
        )}
        <span
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ml-auto"
          style={{ background: selected ? "#DCFCE7" : "#F1F5F9", color: selected ? "#15803D" : "#94A3B8" }}
        >
          {profile.populationPercent}% of GB
        </span>
      </div>
    </button>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

function OnboardingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const postcode = searchParams.get("postcode") ?? "";

  // Address step
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedUprn, setSelectedUprn] = useState("");
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [addressChosen, setAddressChosen] = useState(false);

  // Profile step
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState("");
  const [loadingProfiles, setLoadingProfiles] = useState(true);
  const [profileChosen, setProfileChosen] = useState(false);

  // Question steps
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ ev: "", tenure: "", goal: "" });

  useEffect(() => {
    // Fetch addresses and profiles in parallel
    if (postcode) {
      getAddresses(postcode)
        .then((addrs) => {
          setAddresses(addrs);
          if (addrs.length > 0) setSelectedUprn(addrs[0].uprn);
        })
        .catch(() => {})
        .finally(() => setLoadingAddresses(false));
    } else {
      setLoadingAddresses(false);
    }

    getProfiles()
      .then((profs) => {
        setProfiles(profs);
        if (profs.length > 0) setSelectedProfileId(profs[0].id);
      })
      .catch(() => {})
      .finally(() => setLoadingProfiles(false));
  }, [postcode]);

  // ── Step 1: Address selection ─────────────────────────────────────────────
  if (!addressChosen) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="h-1 w-full" style={{ backgroundColor: "#E2E8F0" }}>
          <div className="h-full" style={{ width: "0%", backgroundColor: "#16A34A" }} />
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg">
            <StepDots current={0} total={TOTAL_STEPS} />

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-black mb-3 tracking-tight" style={{ color: "#0F172A" }}>
                Which is your property?
              </h1>
              <p className="text-base" style={{ color: "#64748B", lineHeight: 1.65 }}>
                We found properties for{" "}
                <span className="font-bold" style={{ color: "#0F172A" }}>{postcode}</span>.
                Select yours to get accurate quotes.
              </p>
            </div>

            {loadingAddresses ? (
              <div className="flex flex-col gap-3 mb-8">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-4/5" />
              </div>
            ) : addresses.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-12 text-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#F1F5F9" }}>
                  <MapPin className="w-6 h-6" style={{ color: "#94A3B8" }} />
                </div>
                <p className="text-sm font-medium" style={{ color: "#64748B" }}>No addresses found for this postcode</p>
              </div>
            ) : (
              <div className="mb-8">
                <div className="relative" style={{ borderRadius: 12, border: "2px solid #E2E8F0", background: "#FFFFFF" }}>
                  <select
                    value={selectedUprn}
                    onChange={(e) => setSelectedUprn(e.target.value)}
                    className="w-full appearance-none"
                    style={{
                      background: "transparent",
                      color: "#0F172A",
                      borderRadius: 12,
                      padding: "14px 44px 14px 16px",
                      fontSize: 15,
                      fontWeight: 500,
                      outline: "none",
                      cursor: "pointer",
                      border: "none",
                    }}
                  >
                    {addresses.map((a) => (
                      <option key={a.uprn} value={a.uprn}>{a.label}</option>
                    ))}
                  </select>
                  <MapPin
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4"
                    style={{ color: "#94A3B8" }}
                  />
                </div>
                <p className="text-xs mt-2 pl-1" style={{ color: "#94A3B8" }}>
                  {addresses.length} {addresses.length === 1 ? "property" : "properties"} found
                </p>
              </div>
            )}

            {!loadingAddresses && (
              <button
                onClick={() => setAddressChosen(true)}
                className="w-full py-4 rounded-2xl font-bold text-base cursor-pointer transition-all"
                style={{ background: "#16A34A", color: "#FFFFFF" }}
              >
                Continue
              </button>
            )}

            <p className="text-xs text-center mt-5" style={{ color: "#94A3B8" }}>
              Postcode: <span className="font-bold" style={{ color: "#64748B" }}>{postcode}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Step 2: Usage profile selection ──────────────────────────────────────
  if (!profileChosen) {
    const progressPct = (1 / TOTAL_STEPS) * 100;

    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="h-1 w-full" style={{ backgroundColor: "#E2E8F0" }}>
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%`, backgroundColor: "#16A34A" }}
          />
        </div>

        <div className="w-full max-w-2xl mx-auto px-4 py-12">
          <StepDots current={1} total={TOTAL_STEPS} />

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-black mb-3 tracking-tight" style={{ color: "#0F172A" }}>
              Which usage profile fits your household?
            </h1>
            <p className="text-base" style={{ color: "#64748B", lineHeight: 1.65 }}>
              This shapes your energy estimates and tariff recommendations. Pick the one that best matches how your home uses energy.
            </p>
          </div>

          {loadingProfiles ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full" />
              ))}
            </div>
          ) : profiles.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center mb-8">
              <p className="text-sm font-medium" style={{ color: "#64748B" }}>Could not load profiles. You can skip this step.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {profiles.map((p) => (
                <ProfileCard
                  key={p.id}
                  profile={p}
                  selected={selectedProfileId === p.id}
                  onSelect={() => setSelectedProfileId(p.id)}
                />
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAddressChosen(false)}
              className="flex items-center gap-1.5 text-sm font-medium cursor-pointer transition-colors"
              style={{ color: "#64748B" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={() => setProfileChosen(true)}
              className="flex-1 py-4 rounded-2xl font-bold text-base cursor-pointer transition-all"
              style={{ background: "#16A34A", color: "#FFFFFF" }}
            >
              Continue
            </button>
          </div>

          <p className="text-xs text-center mt-5" style={{ color: "#94A3B8" }}>
            Postcode: <span className="font-bold" style={{ color: "#64748B" }}>{postcode}</span>
          </p>
        </div>
      </div>
    );
  }

  // ── Steps 3–5: Preference questions ──────────────────────────────────────
  const current = QUESTIONS[step];
  const progressPct = ((step + 2) / TOTAL_STEPS) * 100;

  function handleSelect(value: string) {
    const updated: Answers = { ...answers, [current.key]: value };
    setAnswers(updated);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const params = new URLSearchParams({
        postcode,
        ev: updated.ev,
        tenure: updated.tenure,
        goal: updated.goal,
      });
      if (selectedUprn) params.set("uprn", selectedUprn);
      if (selectedProfileId) params.set("profileId", selectedProfileId);
      router.push(`/dashboard?${params.toString()}`);
    }
  }

  function handleBack() {
    if (step > 0) {
      setStep(step - 1);
    } else {
      setProfileChosen(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8FAFC" }}>
      <div className="h-1 w-full" style={{ backgroundColor: "#E2E8F0" }}>
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%`, backgroundColor: "#16A34A" }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">
          <StepDots current={step + 2} total={TOTAL_STEPS} />

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-black mb-3 tracking-tight" style={{ color: "#0F172A" }}>
              {current.headline}
            </h1>
            <p className="text-base" style={{ color: "#64748B", lineHeight: 1.65 }}>
              {current.subtext}
            </p>
          </div>

          <div className="flex flex-col gap-3 mb-8">
            {current.options.map((opt) => {
              const selected = answers[current.key] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  className="w-full text-left flex items-center gap-4 p-5 rounded-2xl border-2 transition-all"
                  style={{
                    background: selected ? "#F0FDF4" : "#FFFFFF",
                    borderColor: selected ? "#16A34A" : "#E2E8F0",
                    boxShadow: selected
                      ? "0 0 0 3px rgba(22,163,74,0.10)"
                      : "0 1px 3px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all"
                    style={{ background: selected ? "#DCFCE7" : "#F8FAFC", color: selected ? "#16A34A" : "#64748B" }}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-base" style={{ color: "#0F172A" }}>{opt.label}</p>
                    <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>{opt.desc}</p>
                  </div>
                  {selected && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: "#16A34A" }}>
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 text-sm font-medium cursor-pointer transition-colors"
              style={{ color: "#64748B" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <p className="text-xs" style={{ color: "#94A3B8" }}>
              Postcode: <span className="font-bold" style={{ color: "#64748B" }}>{postcode}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F8FAFC" }}>
          <div className="text-center">
            <div
              className="w-8 h-8 rounded-full animate-spin mx-auto mb-3"
              style={{ border: "2px solid #DCFCE7", borderTopColor: "#16A34A" }}
            />
            <p className="text-sm" style={{ color: "#64748B" }}>Loading...</p>
          </div>
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
