"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { SectionHeader } from "./section-header";
import { countWord, projects, type Project } from "@/lib/portfolio-data";

function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="font-mono text-[10px] uppercase tracking-wider border border-border px-2 py-1 group-hover:border-swiss-red group-hover:text-swiss-red transition-colors"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/**
 * Featured project — wide card with a crossfading screenshot gallery,
 * a phone mockup overlapping the corner and a link to the live site.
 */
function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const images = project.images?.length
    ? project.images
    : project.image
      ? [{ src: project.image, alt: `${project.name} — ${project.subtitle}` }]
      : [];
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || images.length < 2) return;
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % images.length),
      3500
    );
    return () => clearInterval(id);
  }, [reduce, paused, images.length]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="col-span-12 group relative border border-border bg-background grid grid-cols-12"
    >
      {/* Media */}
      <div className="col-span-12 lg:col-span-7 relative p-4 md:p-6 lg:pr-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-foreground">
          <AnimatePresence initial={false}>
            {images[current] && (
              <motion.div
                key={images[current].src}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.8 }}
              >
                <Image
                  src={images[current].src}
                  alt={images[current].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority={false}
                  className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute top-3 left-3 z-10 font-mono text-xs text-swiss-red bg-black/60 px-2 py-1 backdrop-blur-sm">
            P{String(index + 1).padStart(2, "0")} · À la une
          </div>
          <div className="absolute top-3 right-3 z-10 font-mono text-[10px] uppercase tracking-wider text-white bg-black/60 px-2 py-1 backdrop-blur-sm">
            {project.year}
          </div>

          {/* Gallery controls */}
          {images.length > 1 && (
            <div
              className="absolute bottom-3 left-3 z-10 flex gap-1.5"
              role="group"
              aria-label="Captures du projet"
            >
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Afficher : ${img.alt}`}
                  aria-pressed={i === current}
                  className={`h-1.5 transition-all duration-300 ${
                    i === current ? "w-8 bg-swiss-red" : "w-4 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Phone mockup overlapping the corner */}
        {project.mobileImage && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden sm:block absolute bottom-2 right-2 md:right-0 lg:-right-10 z-20 w-[22%] max-w-[150px] min-w-[96px]"
          >
            <div className="relative aspect-[9/19.5] rounded-[1.4rem] border-[5px] border-foreground bg-foreground shadow-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-2deg] motion-reduce:transition-none">
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1/3 h-2 rounded-full bg-foreground z-10" />
              <Image
                src={project.mobileImage.src}
                alt={project.mobileImage.alt}
                fill
                sizes="150px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="col-span-12 lg:col-span-5 p-8 md:p-10 lg:pl-16 flex flex-col">
        <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {project.category}
        </div>
        <h3 className="mt-4 font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tightest leading-[0.9] uppercase">
          {project.name}
        </h3>
        <div className="mt-3 font-display text-lg font-medium text-swiss-red">
          {project.subtitle}
        </div>
        {project.context && (
          <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {project.context}
          </div>
        )}
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <div className="mt-6">
          <Tags tags={project.tags} />
        </div>
        {project.link && (
          <div className="mt-8 lg:mt-auto lg:pt-8">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-3 font-mono text-xs uppercase tracking-wider hover:bg-swiss-red transition-colors"
            >
              Voir le site
              <ArrowUpRight />
              <span className="sr-only">(ouvre un nouvel onglet)</span>
            </a>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-swiss-red transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 py-24 md:py-32">
        <SectionHeader
          index="05"
          label="Travaux"
          title="Projets"
          description={`${countWord(projects.length)} études de cas — stratégie digitale, branding, événementiel et SEO. Chacune avec une approche et un livrable propre.`}
        />

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {featured.map((project, i) => (
            <FeaturedProject key={project.name} project={project} index={i} />
          ))}

          {others.map((project, j) => {
            const i = featured.length + j;
            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: j * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`col-span-12 md:col-span-6 lg:col-span-4 group relative border border-border bg-background overflow-hidden transition-all duration-500 ${
                  hovered !== null && hovered !== i ? "opacity-40" : "opacity-100"
                }`}
              >
                {project.image && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-foreground">
                    <Image
                      src={project.image}
                      alt={`${project.name} — ${project.subtitle}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/0 transition-colors duration-500" />
                    <div className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider text-white bg-black/50 px-2 py-1 backdrop-blur-sm">
                      {project.year}
                    </div>
                    <div className="absolute top-3 left-3 font-mono text-xs text-swiss-red bg-black/50 px-2 py-1 backdrop-blur-sm">
                      P{String(i + 1).padStart(2, "0")}
                    </div>
                  </div>
                )}

                <div className="p-8 md:p-10">
                  {!project.image && (
                    <div className="flex items-start justify-between mb-12 md:mb-16">
                      <span className="font-mono text-xs text-swiss-red">
                        P{String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {project.year}
                      </span>
                    </div>
                  )}

                  <h3
                    className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tightest leading-[0.9] uppercase ${
                      project.image ? "mt-6" : ""
                    }`}
                  >
                    {project.name}
                  </h3>
                  <div className="mt-3 font-display text-base font-medium text-swiss-red">
                    {project.subtitle}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {project.category}
                  </div>
                  <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-8">
                    <Tags tags={project.tags} />
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider link-underline hover:text-swiss-red transition-colors"
                    >
                      Voir le projet
                      <ArrowUpRight />
                      <span className="sr-only">(ouvre un nouvel onglet)</span>
                    </a>
                  )}
                </div>

                <motion.div
                  animate={{
                    x: hovered === i ? 0 : -8,
                    opacity: hovered === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-8 right-8 text-swiss-red z-10"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={20} />
                </motion.div>

                <motion.div
                  className="absolute bottom-0 left-0 h-[3px] bg-swiss-red"
                  initial={{ width: 0 }}
                  animate={{ width: hovered === i ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
