import { AnimatedContainer } from "@/components/animated-container";
import { ProjectCard } from "@/components/project-card";
import { SectionWrapper } from "@/components/section-wrapper";
import { RouteTheme } from "@/lib/theme";
import { Project } from "@/types/project";

type ProjectsGridProps = {
  projects: Project[];
  theme: RouteTheme;
};

export function ProjectsGrid({ projects, theme }: ProjectsGridProps) {
  return (
    <SectionWrapper className="pb-16 md:pb-24">
      <AnimatedContainer className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} theme={theme} />
        ))}
      </AnimatedContainer>
    </SectionWrapper>
  );
}
