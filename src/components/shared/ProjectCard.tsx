import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const STATUS: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-development": "In development",
};

const CARD_WIDTH = "w-[80vw] max-w-[440px] shrink-0 sm:w-[420px] lg:w-[min(28vw,440px)]";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-card className={cn("flex flex-col border border-line bg-panel/60", CARD_WIDTH)}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg">
        {project.screenshot ? (
          <Image src={project.screenshot} alt={project.screenshotAlt} fill sizes="(min-width:1024px) 440px, 80vw" className="object-cover object-top" />
        ) : (
          <Image src="/images/projects/in-development.svg" alt={project.screenshotAlt} fill unoptimized sizes="440px" className="object-cover" />
        )}
        <span className="absolute left-3 top-3 -rotate-2 border border-accent bg-bg/80 px-2 py-0.5 text-xs font-semibold text-accent">
          {STATUS[project.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-wide">
          {project.title}
        </h3>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          {project.summary}
        </p>
        {project.stack.length ? <p className="text-sm text-muted">{project.stack.join(", ")}</p> : null}
        {project.liveUrl || project.sourceUrl ? (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-3">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">
                Live site<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {project.sourceUrl ? (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">
                Source code<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function FutureCard({ title, text }: { title: string; text: string }) {
  return (
    <article data-card className={cn("flex flex-col justify-end gap-3 border border-dashed border-line p-6", CARD_WIDTH)}>
      <span className="w-fit -rotate-2 border border-line px-2 py-0.5 text-xs font-semibold text-muted">Future</span>
      <h3 className="font-display text-4xl font-bold uppercase leading-none tracking-wide text-muted">{title}</h3>
      <p className="text-[0.95rem] leading-relaxed text-muted">{text}</p>
    </article>
  );
}
