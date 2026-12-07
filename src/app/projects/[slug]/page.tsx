import { ProjectDemo } from "@/components/project-demo";
import type { Metadata } from "next";
/* eslint-disable @next/next/no-html-link-for-pages -- Force stable full-document navigation for static GitHub Pages routes. */
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ProjectCollection, ProjectMetricStrip, ProjectStorySections } from "@/components/project-case-study-details";
import { ExpandableImage } from "@/components/expandable-image";
import { ProjectFigureGallery } from "@/components/project-figure-gallery";
import { ProjectMedia } from "@/components/project-media";
import { ScoutExplodedAssembly } from "@/components/scout-exploded-assembly";
import { TechnicalSchematic } from "@/components/technical-schematic";
import { getProject, portfolio, type ProjectMediaAsset } from "@/config/portfolio";

export function generateStaticParams() {
  return portfolio.projects.items.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: `${project.title} — ${portfolio.site.name}`, description: project.excerpt };
}

function ProjectIntroSection({ heading, paragraphs, media }: { heading: string; paragraphs: string[]; media?: ProjectMediaAsset }) {
  const mediaOnLeft = media?.side === "left";
  if (!media) {
    return (
      <section className="py-12 border-b border-zinc-800 sm:py-16">
        <div className="container-shell grid gap-10 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:gap-20">
          <h2 className="max-w-xl text-3xl font-medium tracking-[-.04em] text-zinc-50 sm:text-4xl">{heading}</h2>
          <div className="max-w-3xl space-y-6">
            {paragraphs.map((paragraph) => <p key={paragraph} className="body-copy">{paragraph}</p>)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space border-b border-zinc-800">
      <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-16">
        <figure className={`overflow-hidden rounded-[24px] border border-zinc-700 bg-zinc-900 ${mediaOnLeft ? "lg:order-1" : "lg:order-2"}`}>
          <div className="relative aspect-[4/3]">
            {media.kind === "video" ? (
              <video className="h-full w-full object-contain" autoPlay muted loop playsInline controls preload="metadata" aria-label={media.alt}>
                <source src={media.src} type="video/mp4" />
              </video>
            ) : (
              <ExpandableImage src={media.src} alt={media.alt} caption={media.caption} sizes="(max-width: 1024px) 100vw, 48vw" imageClassName="object-contain p-5" />
            )}
          </div>
          <figcaption className="border-t border-zinc-700 bg-zinc-950 px-4 py-3 text-xs leading-5 text-zinc-500">{media.caption}</figcaption>
        </figure>
        <div className={mediaOnLeft ? "lg:order-2" : "lg:order-1"}>
          <h2 className="max-w-3xl text-3xl font-medium tracking-[-.04em] text-zinc-50 sm:text-4xl">{heading}</h2>
          <div className="mt-7 space-y-6">
            {paragraphs.map((paragraph) => <p key={paragraph} className="body-copy">{paragraph}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectSectionNav({ project }: { project: ReturnType<typeof getProject> }) {
  if (!project || !["rtx-drone-integration", "isame-camera-integration"].includes(project.slug) || !project.storySections?.length) return null;
  const links = [
    { href: "#project-overview", label: "Overview" },
    ...project.storySections.filter((section) => section.id).map((section) => ({ href: `#${section.id}`, label: section.eyebrow })),
  ];
  return (
    <nav aria-label="Project sections" className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/95 shadow-lg shadow-black/20 backdrop-blur-xl">
      <div className="container-shell flex gap-2 overflow-x-auto py-3">
        <a href="/projects/" className="focus-ring shrink-0 rounded-full border border-cyan-900/80 bg-cyan-950/35 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-300/60 hover:text-white">All projects</a>
        {links.map((link) => (
          <a key={link.href} href={link.href} className="focus-ring shrink-0 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/60 hover:text-white">
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const combinedIntroHeading = project.combinedIntroHeading ?? project.overviewHeading;
  const combinedIntroParagraphs = [
    ...project.overview,
    ...project.analysis,
    ...(project.combinedIntroWhy ? [project.combinedIntroWhy] : []),
  ];

  return (
    <main id="main-content">
      <header id="project-overview" className="scroll-mt-24 border-b border-zinc-800 pt-24">
        <div className="container-shell">
          <a href={`/projects/#project-${project.slug}`} className="focus-ring inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-50">
            <ArrowLeft size={16} />
            {portfolio.labels.backToProjects}
          </a>
          <div className={`grid gap-10 py-16 ${project.headerImage ? "lg:grid-cols-[.92fr_.72fr] lg:items-center" : "lg:grid-cols-[1fr_.46fr] lg:items-end"}`}>
            <div>
              <p className="eyebrow">{project.discipline}</p>
              <h1 className={project.storyLayout ? "mt-4 text-4xl font-medium leading-tight tracking-[-.045em] sm:text-5xl" : "display-title"}>{project.title}</h1>
              <p className="body-copy mt-7 max-w-3xl">{project.excerpt}</p>
              {project.statusSummary ? (
                <p className="mt-6 inline-flex max-w-3xl rounded-xl border border-cyan-900/70 bg-cyan-950/30 px-4 py-3 text-sm leading-6 text-cyan-50">
                  {project.statusSummary}
                </p>
              ) : null}
              {project.headerImage ? (
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-zinc-800 bg-zinc-950/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
            {project.headerImage ? (
              <figure className="overflow-hidden rounded-[24px] border border-zinc-700 bg-zinc-900">
                <div className="relative aspect-[4/3]">
                  <ExpandableImage src={project.headerImage.src} fullSrc={project.headerImage.fullSrc} alt={project.headerImage.alt} caption={project.headerImage.caption} priority sizes="(max-width: 1024px) 100vw, 44vw" imageClassName="object-contain p-4" />
                </div>
                <figcaption className="flex flex-wrap items-center gap-x-2 border-t border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-zinc-300">
                  <span>{project.headerImage.caption}</span>
                  {project.headerImage.creditUrl ? <a href={project.headerImage.creditUrl} className="text-zinc-400 underline decoration-zinc-700 underline-offset-4">Source</a> : null}
                  {project.headerImage.licenseUrl ? <a href={project.headerImage.licenseUrl} className="text-zinc-400 underline decoration-zinc-700 underline-offset-4">License</a> : null}
                </figcaption>
              </figure>
            ) : (
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-zinc-800 bg-zinc-950/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <ProjectSectionNav project={project} />

      {!project.explodedView && !project.headerImage ? (
        <div data-testid="standard-project-media" className="container-shell pt-8">
          <div className="overflow-hidden rounded-[28px] border border-zinc-700 bg-zinc-900 shadow-2xl shadow-zinc-950/40">
            <ProjectMedia project={project} priority expandable className="aspect-[16/9]" />
          </div>
        </div>
      ) : null}

      {project.slug === "nudge-desktop-companion" ? <ProjectDemo kind="nudge" /> : project.slug === "arxiv-expert" ? <ProjectDemo kind="arxiv" /> : null}

      {project.explodedView ? <ScoutExplodedAssembly config={project.explodedView} /> : null}
      {project.metrics?.length ? <ProjectMetricStrip metrics={project.metrics} /> : null}

      {!project.hideIntroSections ? (
        project.combineIntroSections ? (
          <ProjectIntroSection
            heading={combinedIntroHeading}
            paragraphs={combinedIntroParagraphs}
            media={project.overviewMedia}
          />
        ) : (
          <>
            <ProjectIntroSection heading={project.overviewHeading} paragraphs={project.overview} media={project.overviewMedia} />
            <ProjectIntroSection heading={project.analysisHeading} paragraphs={project.analysis} media={project.analysisMedia} />
          </>
        )
      ) : null}

      {project.storySections?.length ? <ProjectStorySections sections={project.storySections} editorial={project.storyLayout === "editorial"} /> : null}
      {project.collectionItems?.length ? <ProjectCollection items={project.collectionItems} /> : null}
      {project.schematic ? <TechnicalSchematic config={project.schematic} /> : null}

      {project.figures.length ? (
        <section className="section-space">
          <div className="container-shell">
            <p className="eyebrow">{portfolio.labels.figures}</p>
            <ProjectFigureGallery figures={project.figures} />
          </div>
        </section>
      ) : null}
    </main>
  );
}
