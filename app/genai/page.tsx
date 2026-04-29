import { PortfolioView } from "@/components/portfolio-view";
import { getProjectsByTag } from "@/lib/projects";

export default function GenAIPage() {
  return (
    <PortfolioView
      route="/genai"
      variant="genai"
      projects={getProjectsByTag("genai")}
      title="Generative AI Work"
      tagline="Applied LLM systems designed for reliability, speed, and production-ready workflows."
    />
  );
}
