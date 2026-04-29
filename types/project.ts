export type ProjectTag = "genai" | "data-viz";

export type Project = {
  title: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  url: string;
};
