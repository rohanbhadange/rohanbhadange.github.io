import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { getOrderedProjects, portfolio } from "@/config/portfolio";
export const metadata: Metadata = { title: `${portfolio.projects.eyebrow} - ${portfolio.site.name}`, description: portfolio.projects.intro };
export default function ProjectsPage() { return <main id="main-content"><header className="container-shell pb-6 pt-16 sm:pt-20"><h1 className="text-4xl font-medium tracking-tight sm:text-5xl">All projects</h1><p className="body-copy mt-4 max-w-2xl">{portfolio.projects.intro}</p></header><section className="container-shell pb-24" data-testid="project-catalog"><ProjectGrid projects={getOrderedProjects()} /></section></main>; }
