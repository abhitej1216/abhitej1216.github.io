import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel group relative overflow-hidden rounded-3xl p-5 transition-colors duration-300 hover:border-white/20 sm:p-7 lg:p-8"
    >
      {/* Subtle accent glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-0 blur-[90px] transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: project.accent }}
      />

      <div className="relative grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Info Column */}
        <div
          className={`flex flex-col justify-between lg:col-span-7 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span
                className="rounded-full border px-2.5 py-0.5 font-semibold"
                style={{
                  borderColor: `${project.accent}45`,
                  backgroundColor: `${project.accent}14`,
                  color: project.accent,
                }}
              >
                {project.number} · {project.category}
              </span>
              <span className="text-zinc-500">
                {project.company} · {project.period}
              </span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">
              {project.subtitle}
            </p>

            {/* Problem & Solution */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Problem
                </span>
                <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <span
                  className="font-mono text-[10px] font-semibold tracking-wider uppercase"
                  style={{ color: project.accent }}
                >
                  Solution
                </span>
                <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-300">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.08] bg-black/30 px-3 py-2.5"
                >
                  <div className="font-mono text-base font-bold text-white sm:text-lg">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors group-hover:border-white/15"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-all hover:bg-sky-100"
            >
              <Layers className="h-3.5 w-3.5" />
              Architecture Deep Dive
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Profile
            </a>
          </div>
        </div>

        {/* Parallax Mockup Column */}
        <motion.div
          style={{ y: mockupY }}
          className={`lg:col-span-5 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={() => onSelect(project)}
            className="cursor-pointer"
          >
            <ProjectVisual projectId={project.id} />
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-28">
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">
              Featured Systems
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Production impact at scale.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Four enterprise platforms engineered across GenAI retrieval, automated
            data archival, Snowflake ELT, and Databricks lakehouse analytics.
          </p>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
