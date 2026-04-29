export type RouteTheme = {
  pageBg: string;
  navbarBg: string;
  heroGradient: string;
  heroGlow?: string;
  textPrimary: string;
  textSecondary: string;
  cardBg: string;
  cardBorder: string;
  footerBorder: string;
  accentSoftBg: string;
  accentText: string;
  accentBorder: string;
  accentButton: string;
};

export const themes: Record<"default" | "genai" | "data-viz", RouteTheme> = {
  default: {
    pageBg: "bg-zinc-950",
    navbarBg: "bg-zinc-950/80",
    heroGradient: "from-zinc-800/40 via-zinc-900/40 to-zinc-950",
    textPrimary: "text-zinc-100",
    textSecondary: "text-zinc-300",
    cardBg: "bg-zinc-900/70",
    cardBorder: "border-zinc-800",
    footerBorder: "border-zinc-800",
    accentSoftBg: "bg-zinc-100/10",
    accentText: "text-zinc-100",
    accentBorder: "border-zinc-600/60",
    accentButton: "bg-zinc-200 text-zinc-900 hover:bg-zinc-100",
  },
  genai: {
    pageBg: "bg-zinc-950",
    navbarBg: "bg-zinc-950/80",
    heroGradient: "from-fuchsia-600/30 via-blue-500/25 to-zinc-950",
    heroGlow: "shadow-[0_0_80px_rgba(139,92,246,0.2)]",
    textPrimary: "text-zinc-100",
    textSecondary: "text-zinc-300",
    cardBg: "bg-zinc-900/70",
    cardBorder: "border-zinc-800",
    footerBorder: "border-zinc-800",
    accentSoftBg: "bg-violet-500/15",
    accentText: "text-violet-200",
    accentBorder: "border-violet-400/40",
    accentButton: "bg-violet-400 text-zinc-950 hover:bg-violet-300",
  },
  "data-viz": {
    pageBg: "bg-zinc-950",
    navbarBg: "bg-zinc-950/80",
    heroGradient: "from-cyan-500/20 via-sky-500/10 to-zinc-950",
    heroGlow: "shadow-[0_0_70px_rgba(34,211,238,0.18)]",
    textPrimary: "text-zinc-100",
    textSecondary: "text-zinc-300",
    cardBg: "bg-zinc-900/70",
    cardBorder: "border-zinc-800",
    footerBorder: "border-zinc-800",
    accentSoftBg: "bg-cyan-500/12",
    accentText: "text-cyan-200",
    accentBorder: "border-cyan-400/40",
    accentButton: "bg-cyan-300 text-zinc-950 hover:bg-cyan-200",
  },
};
