import { motion } from 'framer-motion';
import { Award, Cloud, Cpu, Database, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolio';

const FOCUS_PILLARS = [
  {
    icon: Cpu,
    title: 'Production RAG Systems',
    detail: 'Hybrid search (BM25 + vector), LangChain re-ranking & AWS Bedrock APIs.',
    accent: 'text-sky-300 border-sky-400/25 bg-sky-400/10',
  },
  {
    icon: Database,
    title: 'Snowflake & Databricks',
    detail: 'Medallion architectures, SCD Type 1/2, PySpark & Delta Lake at multi-TB scale.',
    accent: 'text-violet-300 border-violet-400/25 bg-violet-400/10',
  },
  {
    icon: Cloud,
    title: 'AWS & Azure Platforms',
    detail: 'Serverless Lambda, ECS, S3, ADF & automated orchestration with CI/CD.',
    accent: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
  },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 lg:py-24">
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Bridging GenAI retrieval &amp; enterprise data engineering.
          </h2>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-sky-500/12 blur-[90px]"
            />

            <div className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Summary
              </div>

              <p className="text-xl leading-relaxed font-medium tracking-tight text-white sm:text-2xl">
                {PROFILE.aboutSummary}
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
              <span className="text-zinc-700">·</span>
              <span>Infosys (Current) &amp; IBM (Prev)</span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {CERTIFICATIONS.length}x Databricks Certified
              </span>
            </div>
          </motion.div>

          {/* Right Bento Stack */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="space-y-4">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel flex items-center justify-between gap-4 rounded-3xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Education
                  </div>
                  <div className="text-sm font-semibold text-white">
                    B.Tech in Information Technology
                  </div>
                  <div className="text-xs text-zinc-400">
                    KIET Group of Institutions, AKTU · 2019–2023
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
