"use client";

import Image from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/data";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <div className="glass rounded-3xl overflow-hidden card-hover h-full flex flex-col">
        <div className="relative aspect-video bg-white/5 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            placeholder="empty"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          {project.features?.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {project.features.slice(0, 3).map((f) => (
                <li key={f} className="text-xs text-muted flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6 flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full glass py-2.5 text-sm hover:border-accent/50 transition-colors"
              >
                <FiGithub size={14} /> Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <FiExternalLink size={14} /> Live
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
