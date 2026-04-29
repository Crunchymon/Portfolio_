import { AnimatedContainer } from "@/components/animated-container";
import { SectionWrapper } from "@/components/section-wrapper";
import { RouteTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type HeroProps = {
  theme: RouteTheme;
  title: string;
  tagline: string;
};

export function Hero({ theme, title, tagline }: HeroProps) {
  return (
    <SectionWrapper className="pt-16 pb-12 md:pt-24 md:pb-16">
      <AnimatedContainer
        className={cn(
          "rounded-2xl border p-8 md:p-12",
          "bg-gradient-to-br",
          theme.heroGradient,
          theme.cardBorder,
          theme.heroGlow
        )}
      >
        <h1 className={cn("text-4xl leading-tight font-semibold md:text-6xl", theme.textPrimary)}>{title}</h1>
        <p className={cn("mt-4 max-w-2xl text-base md:text-lg", theme.textSecondary)}>{tagline}</p>
      </AnimatedContainer>
    </SectionWrapper>
  );
}
