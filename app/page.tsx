"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, TrendingDown, Zap, Leaf, Shield, Clock, Users } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

const SUPPLIERS = ["Octopus Energy", "E.ON Next", "So Energy", "British Gas", "EDF Energy", "OVO Energy"];

const PARTICLES = [
  { size: 4, x: "8%",  y: "75%", anim: "particleFloat1", dur: "7s",   delay: "0s" },
  { size: 2, x: "18%", y: "85%", anim: "particleFloat2", dur: "9s",   delay: "1.2s" },
  { size: 5, x: "30%", y: "70%", anim: "particleFloat1", dur: "8s",   delay: "2.5s" },
  { size: 3, x: "45%", y: "88%", anim: "particleFloat3", dur: "10s",  delay: "0.7s" },
  { size: 4, x: "57%", y: "72%", anim: "particleFloat2", dur: "7.5s", delay: "3s" },
  { size: 2, x: "68%", y: "82%", anim: "particleFloat4", dur: "8.5s", delay: "1.8s" },
  { size: 6, x: "78%", y: "65%", anim: "particleFloat1", dur: "9.5s", delay: "0.3s" },
  { size: 3, x: "88%", y: "80%", anim: "particleFloat3", dur: "7s",   delay: "4s" },
  { size: 2, x: "94%", y: "55%", anim: "particleFloat2", dur: "6.5s", delay: "2s" },
  { size: 4, x: "22%", y: "45%", anim: "particleFloat4", dur: "8s",   delay: "1s" },
  { size: 3, x: "72%", y: "38%", anim: "particleFloat1", dur: "9s",   delay: "3.5s" },
  { size: 2, x: "50%", y: "28%", anim: "particleFloat3", dur: "7.5s", delay: "0.5s" },
];

export default function HomePage() {
  const [postcode, setPostcode] = useState("");
  const router = useRouter();
  const { theme } = useTheme();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const pc = postcode.trim();
    if (pc) router.push(`/onboarding?postcode=${encodeURIComponent(pc)}`);
  }

  return (
    <div style={{ backgroundColor: theme.BG }}>

      {/* ── Hero ── */}
      <section className="hero-bg relative min-h-screen flex items-center overflow-hidden">

        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              left: p.x,
              top: p.y,
              backgroundColor: "rgba(255,255,255,0.55)",
              animation: `${p.anim} ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(255,255,255,0.07) 0%, transparent 70%)" }}
        />

        <div className="relative w-full max-w-3xl mx-auto px-6 py-28 flex flex-col items-center text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-8"
            style={{ background: "rgba(255,255,255,0.15)", color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.28)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#A7F3D0" }} />
            500,000+ customers optimised
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 text-white" style={{ lineHeight: 1.05 }}>
            Cut your energy bills.
            <br />
            Reduce your carbon.
            <br />
            <span style={{ color: "#A7F3D0" }}>Start in 60 seconds.</span>
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-xl" style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.65 }}>
            Not just a comparison site. A personal energy advisor that maps every saving lever — tariff switching, solar, heat pumps, smart tariffs — and shows you the full 5-year picture.
          </p>

          <form onSubmit={handleSearch} className="w-full max-w-md flex flex-col gap-3">
            <div
              className="flex gap-1.5 p-1.5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.30)" }}
            >
              <input
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                placeholder="Enter your postcode"
                className="flex-1 bg-transparent px-4 py-3 text-base font-semibold focus:outline-none"
                style={{ color: "#FFFFFF" }}
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all"
                style={{ background: "#FFFFFF", color: "#16A34A" }}
              >
                Get started
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.50)" }}>
              Free · No paperwork · 60 seconds
            </p>
          </form>
        </div>

        {/* Wave into next section */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 72 }}>
            <path d="M0 72L1440 72L1440 24C1200 64 960 10 720 36C480 62 240 6 0 48L0 72Z" fill={theme.BG} />
          </svg>
        </div>
      </section>

      {/* ── Outcome stats ── */}
      <section className="py-20" style={{ backgroundColor: theme.BG }}>
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs font-bold tracking-widest uppercase mb-12" style={{ color: "#16A34A" }}>
            Real results for UK households
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <TrendingDown className="w-6 h-6" />,
                iconBg: "#DCFCE7",
                iconColor: "#16A34A",
                number: "£340",
                unit: " / year",
                label: "Average tariff switch saving",
                desc: "vs. customers stuck on default variable tariffs",
                numColor: "#16A34A",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                iconBg: "#DBEAFE",
                iconColor: "#2563EB",
                number: "£600",
                unit: " / year",
                label: "EV overnight tariff saving",
                desc: "Switch to smart EV tariff for cheap overnight charging",
                numColor: "#2563EB",
              },
              {
                icon: <Leaf className="w-6 h-6" />,
                iconBg: "#CCFBF1",
                iconColor: "#0D9488",
                number: "8 yrs",
                unit: " payback",
                label: "Solar panel payback period",
                desc: "Then free electricity for the next 17+ years",
                numColor: "#0D9488",
              },
            ].map((stat) => (
              <div key={stat.label} className="card-white p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: stat.iconBg, color: stat.iconColor }}>
                  {stat.icon}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black" style={{ color: stat.numColor }}>{stat.number}</span>
                  <span className="text-lg font-semibold" style={{ color: "#94A3B8" }}>{stat.unit}</span>
                </div>
                <div>
                  <p className="font-bold text-base mb-1" style={{ color: theme.TEXT }}>{stat.label}</p>
                  <p className="text-sm" style={{ color: theme.TEXT2, lineHeight: 1.55 }}>{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Supplier strip ── */}
      <div className="py-10" style={{ borderTop: `1px solid ${theme.BORDER}`, borderBottom: `1px solid ${theme.BORDER}`, backgroundColor: theme.BG }}>
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs font-bold tracking-widest uppercase mb-6" style={{ color: theme.TEXT3 }}>
            Comparing tariffs from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {SUPPLIERS.map((s) => (
              <div
                key={s}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: theme.CARD, border: `1px solid ${theme.BORDER}`, color: theme.TEXT2 }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── How it works ── */}
      <section className="py-24" style={{ backgroundColor: theme.CARD }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "#16A34A" }}>Process</p>
            <h2 className="text-4xl font-black tracking-tight mb-4" style={{ color: theme.TEXT }}>How it works</h2>
            <p className="text-lg max-w-lg mx-auto" style={{ color: theme.TEXT2 }}>
              From postcode to personalised 5-year energy roadmap in under 60 seconds.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "📍", step: "01", label: "Enter postcode", desc: "We look up your address and pull your property details automatically." },
              { icon: "⚡", step: "02", label: "3 quick questions", desc: "EV, tenure, priorities — personalises every recommendation to your situation." },
              { icon: "📊", step: "03", label: "Your energy picture", desc: "See your Energy Health Score, every saving lever, ranked by annual impact." },
              { icon: "🔄", step: "04", label: "Take action", desc: "Switch tariff, book solar survey, explore smart tariffs — all from one place." },
            ].map((step) => (
              <div key={step.label} className="card-white p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: "#F0FDF4" }}>
                    {step.icon}
                  </div>
                  <span className="text-3xl font-black" style={{ color: theme.BORDER }}>{step.step}</span>
                </div>
                <div>
                  <p className="font-bold text-base mb-1.5" style={{ color: theme.TEXT }}>{step.label}</p>
                  <p className="text-sm leading-relaxed" style={{ color: theme.TEXT2 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why labrador ── */}
      <section className="py-24" style={{ backgroundColor: theme.BG }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "#16A34A" }}>Why labrador</p>
            <h2 className="text-4xl font-black tracking-tight mb-4" style={{ color: theme.TEXT }}>
              Not just a comparison site.
              <br />
              A personal energy advisor.
            </h2>
            <p className="text-lg max-w-lg mx-auto" style={{ color: theme.TEXT2 }}>
              No UK PCW shows you the full picture. Labrador does.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: <TrendingDown className="w-5 h-5" />, iconColor: "#16A34A", iconBg: "#DCFCE7", title: "5-year saving roadmap", desc: "See every saving lever — tariff, solar, battery, heat pump, EV tariff — sequenced by ROI over 5 years." },
              { icon: <Zap className="w-5 h-5" />, iconColor: "#2563EB", iconBg: "#DBEAFE", title: "Smart tariff fit score", desc: "Your actual half-hourly usage profile determines which smart tariff suits you. Octopus Agile isn't for everyone." },
              { icon: <Leaf className="w-5 h-5" />, iconColor: "#0D9488", iconBg: "#CCFBF1", title: "Carbon vs cost toggle", desc: "Some want to optimise for planet, not wallet. Switch view in one click and reorder recommendations." },
              { icon: <Shield className="w-5 h-5" />, iconColor: "#7C3AED", iconBg: "#EDE9FE", title: "Whole-home view", desc: "Tariff switching is just one lever. We show all of them together with combined ROI and stack effects." },
              { icon: <Clock className="w-5 h-5" />, iconColor: "#D97706", iconBg: "#FEF3C7", title: "Takes 60 seconds", desc: "No lengthy forms. 3 questions and you have your personalised full energy picture." },
              { icon: <Users className="w-5 h-5" />, iconColor: "#16A34A", iconBg: "#DCFCE7", title: "Always free", desc: "Completely free for customers. We earn from suppliers only when you choose to switch." },
            ].map((f) => (
              <div key={f.title} className="card-white p-6 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: f.iconBg, color: f.iconColor }}>
                  {f.icon}
                </div>
                <p className="font-bold text-base" style={{ color: theme.TEXT }}>{f.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: theme.TEXT2 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA banner ── */}
      <section className="hero-bg py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
            Ready to see your full energy picture?
          </h2>
          <p className="text-lg mb-8" style={{ color: "rgba(255,255,255,0.72)" }}>
            Join 500,000+ UK households who found better deals and greener homes with Labrador.
          </p>
          <form onSubmit={handleSearch} className="flex gap-2 justify-center max-w-sm mx-auto">
            <input
              type="text"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value.toUpperCase())}
              placeholder="Your postcode"
              className="flex-1 px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none"
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.30)", color: "#FFFFFF" }}
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl text-sm font-bold"
              style={{ background: "#FFFFFF", color: "#16A34A" }}
            >
              Start free
            </button>
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10" style={{ backgroundColor: theme.CARD, borderTop: `1px solid ${theme.BORDER}` }}>
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #16A34A, #0D9488)" }}>
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-black text-base" style={{ color: theme.TEXT }}>labrador</span>
          </div>
          <p className="text-sm" style={{ color: theme.TEXT3 }}>
            © 2026 Labrador Energy Ltd. Authorised and regulated by Ofgem.
          </p>
          <div className="flex gap-6 text-sm" style={{ color: theme.TEXT2 }}>
            <a href="#" className="no-underline transition-colors" style={{ color: theme.TEXT2 }}>Privacy</a>
            <a href="#" className="no-underline transition-colors" style={{ color: theme.TEXT2 }}>Terms</a>
            <a href="#" className="no-underline transition-colors" style={{ color: theme.TEXT2 }}>Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
