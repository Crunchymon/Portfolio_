import { PortfolioView } from "@/components/portfolio-view";
import { getProjectsByTag } from "@/lib/projects";

export default function DataVizPage() {
  return (
    <PortfolioView
      route="/data-viz"
      variant="data-viz"
      projects={getProjectsByTag("data-viz")}
      title="Data Visualization Work"
      tagline="Analytical interfaces that transform complex metrics into clear product decisions."
    />
  );
}
