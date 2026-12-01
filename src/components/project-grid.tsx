import type { Project } from "@/config/portfolio";
import { portfolio } from "@/config/portfolio";
import { ProjectMedia } from "./project-media";

export function ProjectGrid({ projects, headingLevel = 2 }: { projects: Project[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12 lg:gap-6">
      {projects.map((project, index) => {
        const size = project.featured
          ? "md:col-span-3 lg:col-span-6"
          : project.size === "wide"
            ? "md:col-span-6 lg:col-span-8"
            : "md:col-span-3 lg:col-span-4";
        return (
          <li key={project.slug} className={size}>
            <a
              id={headingLevel === 2 ? `project-${project.slug}` : undefined}
              href={`/projects/${project.slug}/`}
              aria-label={`${portfolio.labels.openProject}: ${project.title}`}
              className={`project-card focus-ring group flex h-full scroll-mt-6 scroll-mb-32 flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950 ${project.featured ? "min-h-[500px] border-zinc-500/80" : ""}`}
            >
              <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-zinc-100">
                <ProjectMedia project={project} priority={index === 0} className="h-full w-full" />
              </div>
              <div className={`flex flex-1 flex-col p-5 sm:p-6 ${project.featured ? "sm:p-7" : ""}`}>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-200">{project.featured ? "Flagship case study" : project.discipline}</p>
                <Heading className={`${project.featured ? "mt-3 text-2xl sm:text-3xl" : "mt-3 text-xl"} font-medium leading-tight tracking-tight`}>
                  {project.title}
                </Heading>
                <p className={`${project.featured ? "mt-4 text-base leading-7 text-zinc-300" : "mt-3 line-clamp-3 text-sm leading-6 text-zinc-400"}`}>
                  {project.excerpt}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.tags.slice(0, project.featured ? 5 : 4).map((tag) => (
                    <span key={tag} className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
