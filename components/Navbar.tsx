"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Zap, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const links = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/roadmap", label: "5-Year Plan" },
    { href: "/business", label: "Business" },
  ];

  const navBg = theme.isDark ? "rgba(10,15,30,0.92)" : "rgba(255,255,255,0.92)";
  const navBorder = theme.isDark ? "rgba(255,255,255,0.08)" : "#F1F5F9";
  const logoText = theme.TEXT;
  const activeLink = theme.ACCENT;
  const inactiveLink = theme.TEXT2;
  const chipBg = theme.isDark ? "rgba(255,255,255,0.06)" : "#F8FAFC";
  const chipBorder = theme.BORDER;

  return (
    <nav
      className="w-full px-6 py-3 flex items-center justify-between sticky top-0 z-50"
      style={{
        background: navBg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${navBorder}`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        transition: "background 0.25s ease, border-color 0.25s ease",
      }}
    >
      <div className="flex items-center gap-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #16A34A, #0D9488)" }}
          >
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-black text-lg tracking-tight" style={{ color: logoText }}>
            labrador
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm no-underline transition-colors"
              style={{
                color: pathname === l.href ? activeLink : inactiveLink,
                fontWeight: pathname === l.href ? 700 : 500,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="hidden md:block nav-cta-btn">
          Dashboard
        </Link>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
          style={{
            background: chipBg,
            border: `1px solid ${chipBorder}`,
            color: theme.TEXT2,
          }}
          aria-label={theme.isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme.isDark
            ? <Sun className="w-4 h-4" />
            : <Moon className="w-4 h-4" />
          }
        </button>

        {/* User chip */}
        <div
          className="flex items-center gap-2 rounded-full px-3 py-1.5 cursor-pointer"
          style={{
            background: chipBg,
            border: `1px solid ${chipBorder}`,
          }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #16A34A, #0D9488)" }}
          >
            RA
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-semibold leading-tight" style={{ color: theme.TEXT }}>Ramesh</div>
            <div className="text-xs leading-tight" style={{ color: theme.TEXT3 }}>ramesh.t@digital...</div>
          </div>
          <ChevronDown className="w-3 h-3" style={{ color: theme.TEXT3 }} />
        </div>
      </div>
    </nav>
  );
}
