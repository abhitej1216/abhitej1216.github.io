import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0F0F12]/95 p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#17171C] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-zinc-300">
                {project.number} · {project.category}
              </span>
              <span className="text-zinc-500">
                {project.company} · {project.period}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="pr-10 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>

            {/* Key Metrics */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div
                    className="font-mono text-2xl font-bold"
                    style={{ color: project.accent }}
                  >
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-white">
                    {m.label}
                  </div>
                  {m.subtext && (
                    <div className="mt-0.5 font-mono text-[10px] text-zinc-500">
                      {m.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-rose-300 uppercase">
                  Challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                  Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Flow */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Architecture Flow
              </h4>
              <div className="space-y-2">
                {project.architectureSteps.map((step, idx) => (
                  <div
                    key={step.stage}
                    className="flex flex-col gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{ color: project.accent }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {step.stage}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <ArrowRight className="hidden h-3 w-3 text-zinc-600 sm:inline" />
                      <span>{step.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation Details */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Key Deliverables
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent }}
                    />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer note & actions */}
            <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-zinc-500">
                <Info className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                {project.repoNote}
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-sky-100"
              >
                <Github className="h-3.5 w-3.5" />
                Visit GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
