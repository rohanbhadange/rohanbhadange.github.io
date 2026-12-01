"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { getOrderedProjects, portfolio } from "@/config/portfolio";

export function Hero() {
  const reduce = useReducedMotion();
  const featured = getOrderedProjects().filter((project) => project.featured).slice(0, 2);
  const initial = reduce ? false : { opacity: 0, y: 18 };

  return (
    <section className="relative min-h-[760px] overflow-hidden border-b border-zinc-700">
      <div className="page-grid absolute inset-0 opacity-55" />
      <div className="container-shell relative flex min-h-[760px] flex-col py-24 sm:py-28">
        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[.85fr_1.15fr] lg:py-12">
          <div className="relative z-10">
            <motion.p initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">{portfolio.hero.eyebrow}</motion.p>
            <motion.h1 initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }} className="display-title text-zinc-50">{portfolio.hero.headline}</motion.h1>
            <motion.p initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }} className="mt-7 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">{portfolio.hero.subheading}</motion.p>
            <motion.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="mt-9 flex flex-wrap gap-3">
              <a href="#projects-preview" className="focus-ring inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200">{portfolio.hero.primaryCta}<ArrowRight size={16} /></a>
              <Link href="/about" className="focus-ring inline-flex items-center gap-2 rounded-xl border border-zinc-600 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-800">{portfolio.hero.secondaryCta}<ArrowDownRight size={16} /></Link>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 + index * 0.12 }}
                className={index === 0 ? "sm:translate-y-8" : ""}
              >
              <a href={`/projects/${project.slug}/`} className="focus-ring group block overflow-hidden rounded-[24px] border border-zinc-500/70 bg-zinc-100 shadow-2xl shadow-zinc-950/50">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.mediaAlt}
                      fill
                      priority
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 36vw"
                      className={`${project.mediaFit === "contain" ? "object-contain p-3 sm:p-5" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.025]`}
                    />
                  </div>
                  <div className="border-t border-zinc-700 bg-zinc-950 px-4 py-4 sm:px-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-cyan-200">{index === 0 ? "01 · Flagship" : "02 · Flagship"}</p>
                    <h2 className="mt-2 text-lg font-medium leading-snug text-zinc-50 sm:text-xl">{project.title}</h2>
                  </div>
              </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
