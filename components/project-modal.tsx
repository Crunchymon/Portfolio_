"use client";

import Image from "next/image";
import { ReactNode, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { resolveProjectImageSrc } from "@/lib/resolve-project-image-src";
import { RouteTheme } from "@/lib/theme";
import { Project } from "@/types/project";
import { cn } from "@/lib/utils";

type ProjectModalProps = {
  project: Project;
  theme: RouteTheme;
  trigger: ReactNode;
};

export function ProjectModal({ project, theme, trigger }: ProjectModalProps) {
  const [imageSrc, setImageSrc] = useState(resolveProjectImageSrc(project.image));

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className={cn(theme.cardBorder)}>
        <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-800">
          <Image
            src={imageSrc}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 60vw"
            onError={() => setImageSrc("/data/images/fallback-project.svg")}
          />
        </div>
        <DialogHeader>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription className={cn(theme.textSecondary)}>{project.description}</DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className={cn("rounded-xl border px-2 py-1 text-[11px] font-medium tracking-wide uppercase", theme.accentBorder, theme.accentText)}
            >
              {tag}
            </Badge>
          ))}
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "mt-6 inline-flex rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200",
            theme.accentButton
          )}
        >
          Open Project
        </a>
      </DialogContent>
    </Dialog>
  );
}
