import { PortfolioView } from "@/components/portfolio-view";
import { getAllProjects } from "@/lib/projects";

export default function HomePage() {
  return (
    <PortfolioView
      route="/"
      variant="default"
      projects={getAllProjects()}
      title="Suryansh Chattree"
      tagline="Building polished products at the intersection of AI, data, and user experience."
    />
  );
}
