"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectModal } from "@/components/project-modal";
import { Badge } from "@/components/ui/badge";
import { resolveProjectImageSrc } from "@/lib/resolve-project-image-src";
import { RouteTheme } from "@/lib/theme";
import { Project } from "@/types/project";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  theme: RouteTheme;
};

export function ProjectCard({ project, theme }: ProjectCardProps) {
  const [imageSrc, setImageSrc] = useState(resolveProjectImageSrc(project.image));

  return (
    <ProjectModal
      project={project}
      theme={theme}
      trigger={
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={cn(
            "w-full overflow-hidden rounded-2xl border text-left shadow-sm transition-shadow duration-300",
            "hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
            theme.cardBg,
            theme.cardBorder,
            theme.accentBorder
          )}
          aria-label={`Open details for ${project.title}`}
        >
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={imageSrc}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              onError={() => setImageSrc("/data/images/fallback-project.svg")}
            />
          </div>
          <div className="space-y-4 p-6">
            <h3 className={cn("text-xl font-semibold", theme.textPrimary)}>{project.title}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className={cn(
                    "rounded-xl border px-2 py-1 text-[11px] font-medium tracking-wide uppercase",
                    theme.cardBorder,
                    theme.textSecondary
                  )}
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <p className={cn("text-sm leading-relaxed", theme.textSecondary)}>{project.description}</p>
          </div>
        </motion.button>
      }
    />
  );
}
