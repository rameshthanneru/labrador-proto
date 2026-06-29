export type AppTheme = {
  isDark: boolean;
  BG: string;
  CARD: string;
  CARD2: string;
  BORDER: string;
  BORDER2: string;
  TEXT: string;
  TEXT2: string;
  TEXT3: string;
  ACCENT: string;
  CYAN: string;
  POSITIVE: string;
  WARNING: string;
  DANGER: string;
  GRID_LINE: string;
  OFF_PEAK: string;
  CTA_BG: string;
  CTA_TEXT: string;
  GRAD: string;
  MUTED_BG: string;
  ACCENT_BG: string;
  ACCENT_BORDER: string;
  ACCENT_CARD_BG: string;
  ACCENT_CARD_BORDER: string;
  SAVINGS_BG: string;
  SAVINGS_BORDER: string;
  BAR_TRACK: string;
  BAR_FILL: string;
  INPUT_BG: string;
  INPUT_TEXT: string;
  TOOLTIP_BG: string;
  TOOLTIP_BORDER: string;
  TOOLTIP_TEXT: string;
};

export const darkTheme: AppTheme = {
  isDark: true,
  BG: "#0A0F1E",
  CARD: "#141B2D",
  CARD2: "#1A2235",
  BORDER: "rgba(255,255,255,0.08)",
  BORDER2: "rgba(255,255,255,0.05)",
  TEXT: "#FFFFFF",
  TEXT2: "#94A3B8",
  TEXT3: "#64748B",
  ACCENT: "#AAFF00",
  CYAN: "#00F5FF",
  POSITIVE: "#22C55E",
  WARNING: "#F59E0B",
  DANGER: "#EF4444",
  GRID_LINE: "rgba(255,255,255,0.06)",
  OFF_PEAK: "#2A3550",
  CTA_BG: "linear-gradient(135deg, #AAFF00, #7FE800)",
  CTA_TEXT: "#0A0F1E",
  GRAD: "linear-gradient(135deg, #AAFF00, #00F5FF)",
  MUTED_BG: "rgba(255,255,255,0.05)",
  ACCENT_BG: "rgba(170,255,0,0.10)",
  ACCENT_BORDER: "rgba(170,255,0,0.15)",
  ACCENT_CARD_BG: "linear-gradient(135deg, rgba(170,255,0,0.07), rgba(0,245,255,0.04))",
  ACCENT_CARD_BORDER: "rgba(170,255,0,0.15)",
  SAVINGS_BG: "linear-gradient(135deg, rgba(170,255,0,0.16), rgba(0,245,255,0.08))",
  SAVINGS_BORDER: "rgba(170,255,0,0.28)",
  BAR_TRACK: "rgba(255,255,255,0.08)",
  BAR_FILL: "linear-gradient(90deg, #AAFF00, #00F5FF)",
  INPUT_BG: "rgba(255,255,255,0.05)",
  INPUT_TEXT: "#FFFFFF",
  TOOLTIP_BG: "#1A2235",
  TOOLTIP_BORDER: "rgba(255,255,255,0.10)",
  TOOLTIP_TEXT: "#FFFFFF",
};

export const lightTheme: AppTheme = {
  isDark: false,
  BG: "#F8FAFC",
  CARD: "#FFFFFF",
  CARD2: "#F1F5F9",
  BORDER: "#E2E8F0",
  BORDER2: "#F1F5F9",
  TEXT: "#0F172A",
  TEXT2: "#64748B",
  TEXT3: "#94A3B8",
  ACCENT: "#16A34A",
  CYAN: "#0D9488",
  POSITIVE: "#16A34A",
  WARNING: "#D97706",
  DANGER: "#DC2626",
  GRID_LINE: "#F1F5F9",
  OFF_PEAK: "#CBD5E1",
  CTA_BG: "linear-gradient(135deg, #16A34A, #0D9488)",
  CTA_TEXT: "#FFFFFF",
  GRAD: "linear-gradient(135deg, #16A34A, #0D9488)",
  MUTED_BG: "rgba(0,0,0,0.03)",
  ACCENT_BG: "rgba(22,163,74,0.07)",
  ACCENT_BORDER: "rgba(22,163,74,0.20)",
  ACCENT_CARD_BG: "linear-gradient(135deg, rgba(22,163,74,0.05), rgba(13,148,136,0.03))",
  ACCENT_CARD_BORDER: "rgba(22,163,74,0.20)",
  SAVINGS_BG: "linear-gradient(135deg, rgba(22,163,74,0.08), rgba(13,148,136,0.05))",
  SAVINGS_BORDER: "rgba(22,163,74,0.25)",
  BAR_TRACK: "#E2E8F0",
  BAR_FILL: "linear-gradient(90deg, #16A34A, #0D9488)",
  INPUT_BG: "#FFFFFF",
  INPUT_TEXT: "#0F172A",
  TOOLTIP_BG: "#FFFFFF",
  TOOLTIP_BORDER: "#E2E8F0",
  TOOLTIP_TEXT: "#0F172A",
};
