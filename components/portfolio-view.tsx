import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProjectsGrid } from "@/components/projects-grid";
import { themes } from "@/lib/theme";
import { Project } from "@/types/project";

type PortfolioViewProps = {
  route: "/" | "/genai" | "/data-viz";
  variant: "default" | "genai" | "data-viz";
  projects: Project[];
  title: string;
  tagline: string;
};

export function PortfolioView({ route, variant, projects, title, tagline }: PortfolioViewProps) {
  const theme = themes[variant];

  return (
    <main className={`min-h-screen ${theme.pageBg}`}>
      <Navbar pathname={route} theme={theme} />
      <Hero theme={theme} title={title} tagline={tagline} />
      <ProjectsGrid projects={projects} theme={theme} />
      <Footer theme={theme} />
    </main>
  );
}
