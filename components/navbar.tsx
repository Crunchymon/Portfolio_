import Link from "next/link";
import { RouteTheme } from "@/lib/theme";
import { SectionWrapper } from "@/components/section-wrapper";
import { cn } from "@/lib/utils";

type NavbarProps = {
  pathname: "/" | "/genai" | "/data-viz";
  theme: RouteTheme;
};

const links = [
  { href: "/", label: "All" },
  { href: "/genai", label: "GenAI" },
  { href: "/data-viz", label: "Data Viz" },
] as const;

export function Navbar({ pathname, theme }: NavbarProps) {
  return (
    <header className={cn("sticky top-0 z-20 border-b backdrop-blur-sm", theme.navbarBg, theme.footerBorder)}>
      <SectionWrapper className="flex h-16 items-center justify-between">
        <p className={cn("text-sm font-semibold tracking-[0.18em] uppercase", theme.textPrimary)}>Portfolio</p>
        <nav className="flex items-center gap-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm transition-all duration-200",
                  isActive
                    ? cn("shadow-sm border", theme.accentSoftBg, theme.accentText, theme.accentBorder)
                    : cn(theme.textSecondary, "hover:text-white")
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </SectionWrapper>
    </header>
  );
}
