import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:pt-32"
    >
      {/* Ambient architectural background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_25%,transparent_80%)]" />
        <div className="absolute top-[-12%] left-[12%] h-[420px] w-[420px] rounded-full bg-sky-500/12 blur-[120px]" />
        <div className="absolute top-[10%] right-[8%] h-[360px] w-[360px] rounded-full bg-violet-500/12 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-6xl"
      >
        {/* Status pill & location */}
        <motion.div variants={item} className="mb-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-zinc-200">
              {PROFILE.currentRole}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-zinc-400">
            <MapPin className="h-3 w-3 text-sky-400" />
            {PROFILE.location}
          </div>
        </motion.div>

        {/* Name & Punchy Headline */}
        <motion.div variants={item} className="space-y-4">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-sky-300/90 uppercase sm:text-sm">
            {PROFILE.name}
          </p>
          <h1 className="max-w-4xl text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            <span className="text-gradient">Engineering production </span>
            <span className="text-gradient-cyan">RAG systems</span>
            <span className="text-gradient"> &amp; scalable data platforms.</span>
          </h1>
        </motion.div>

        {/* Compact specialty bar */}
        <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-2">
          {['RAG & Hybrid Search', 'Snowflake', 'Databricks', 'AWS Bedrock', 'PySpark'].map(
            (tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                <Sparkles className="h-2.5 w-2.5 text-sky-400/80" />
                {tag}
              </span>
            )
          )}
        </motion.div>

        {/* Value Proposition */}
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {PROFILE.valueProp}
        </motion.p>

        {/* Magnetic CTAs + Social Links */}
        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] shadow-[0_0_32px_rgba(255,255,255,0.14)] transition-all hover:bg-sky-100 hover:shadow-[0_0_40px_rgba(56,189,248,0.35)]"
          >
            View Projects
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            href={PROFILE.resumePath}
            download="Abhijeet_Singh_Chauhan_Resume.pdf"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.09]"
          >
            <Download className="h-4 w-4 text-sky-300 transition-transform group-hover:-translate-y-0.5" />
            Download Resume
          </MagneticButton>

          <div className="flex items-center gap-2 pl-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Bento Metrics Strip */}
        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="glass-panel group relative overflow-hidden rounded-2xl p-5"
            >
              <div
                className="pointer-events-none absolute -top-12 -right-12 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'rgba(56, 189, 248, 0.25)'
                      : 'rgba(167, 139, 250, 0.25)',
                }}
              />
              <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-zinc-200 sm:text-sm">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                {metric.detail}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
