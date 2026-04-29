import { SectionWrapper } from "@/components/section-wrapper";
import { RouteTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type FooterProps = {
  theme: RouteTheme;
};

export function Footer({ theme }: FooterProps) {
  return (
    <footer className={cn("border-t py-8", theme.footerBorder)}>
      <SectionWrapper>
        <p className={cn("text-sm", theme.textSecondary)}>Designed with focus on clarity, spacing, and consistency.</p>
      </SectionWrapper>
    </footer>
  );
}
