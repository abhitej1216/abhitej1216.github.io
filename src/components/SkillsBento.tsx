import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Server,
  Wrench,
} from 'lucide-react';
import { ECOSYSTEM_TOOLS, SKILL_GROUPS, type SkillGroup } from '../data/portfolio';

const ACCENT_MAP: Record<
  SkillGroup['accent'],
  { text: string; border: string; bg: string; glow: string; icon: typeof Cpu }
> = {
  cyan: {
    text: 'text-sky-300',
    border: 'border-sky-400/30',
    bg: 'bg-sky-400/10',
    glow: 'rgba(56, 189, 248, 0.22)',
    icon: Cpu,
  },
  emerald: {
    text: 'text-emerald-300',
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-400/10',
    glow: 'rgba(52, 211, 153, 0.2)',
    icon: Code2,
  },
  violet: {
    text: 'text-violet-300',
    border: 'border-violet-400/30',
    bg: 'bg-violet-400/10',
    glow: 'rgba(167, 139, 250, 0.22)',
    icon: Database,
  },
  sky: {
    text: 'text-cyan-300',
    border: 'border-cyan-400/30',
    bg: 'bg-cyan-400/10',
    glow: 'rgba(34, 211, 238, 0.2)',
    icon: Cloud,
  },
  amber: {
    text: 'text-amber-300',
    border: 'border-amber-400/30',
    bg: 'bg-amber-400/10',
    glow: 'rgba(245, 158, 11, 0.2)',
    icon: Server,
  },
};

function BentoSkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const theme = ACCENT_MAP[group.accent];
  const Icon = theme.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`glass-panel group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-white/20 ${group.span}`}
    >
      {/* Interactive hover radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${theme.glow}, transparent 68%)`,
        }}
      />

      <div className="relative flex h-full flex-col justify-between gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.border} ${theme.bg} ${theme.text}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{group.title}</h3>
              <p className="text-xs text-zinc-400">{group.tagline}</p>
            </div>
          </div>

          <div className="hidden text-right sm:block">
            <div className={`font-mono text-xs font-bold ${theme.text}`}>
              {group.statValue}
            </div>
            <div className="font-mono text-[10px] text-zinc-500">
              {group.statLabel}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <motion.span
              key={skill}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="cursor-default rounded-xl border border-white/10 bg-black/35 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsBento() {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:py-28">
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
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-emerald-300 uppercase">
              Tech Stack &amp; Skills
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Engineered end-to-end.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Spanning retrieval-augmented GenAI systems, lakehouse modeling,
            serverless AWS infrastructure, and production API delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, i) => (
            <BentoSkillCard key={group.id} group={group} index={i} />
          ))}
        </div>

        {/* Orchestration & Tooling Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-400 uppercase">
            <Wrench className="h-3.5 w-3.5 text-zinc-500" />
            Ecosystem &amp; Orchestration
          </div>
          <div className="flex flex-wrap gap-2">
            {ECOSYSTEM_TOOLS.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-white/[0.07] bg-black/30 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
