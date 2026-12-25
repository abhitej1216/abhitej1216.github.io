import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { CERTIFICATIONS, TIMELINE } from '../data/portfolio';

export function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:py-28">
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
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">
              Experience &amp; Education
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Built in production.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            From foundational computer science to delivering cloud migrations and
            multi-terabyte data pipelines at IBM and Infosys.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Vertical Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            {/* Static background line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[15px] w-px bg-white/10 sm:left-[19px]"
            />
            {/* Animated scroll progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale, transformOrigin: 'top' }}
              className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-sky-400 via-violet-400 to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.6)] sm:left-[19px]"
            />

            <div className="space-y-8">
              {TIMELINE.map((entry, idx) => {
                const isWork = entry.type === 'work';
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative pl-12 sm:pl-14"
                  >
                    {/* Node icon */}
                    <div
                      className={`absolute top-1 left-0 flex h-8 w-8 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
                        isWork
                          ? 'border-sky-400/40 bg-[#0D1117] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                          : 'border-emerald-400/40 bg-[#0C1411] text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.18)]'
                      }`}
                    >
                      {isWork ? (
                        <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      ) : (
                        <GraduationCap className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                      )}
                    </div>

                    <div className="glass-panel rounded-3xl p-6 transition-colors hover:border-white/20 sm:p-7">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div>
                          <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                            {isWork ? 'Experience' : 'Education'}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                            {entry.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-sky-300">
                            {entry.company}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400 sm:flex-col sm:items-end sm:gap-1">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-zinc-200">
                            <Calendar className="h-3 w-3 text-zinc-400" />
                            {entry.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-zinc-500">
                            <MapPin className="h-3 w-3" />
                            {entry.location}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                        {entry.summary}
                      </p>

                      {entry.meta && (
                        <div className="mt-4 inline-flex items-center rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                          {entry.meta}
                        </div>
                      )}

                      {entry.projects && (
                        <div className="mt-5 space-y-4">
                          {entry.projects.map((proj) => (
                            <div
                              key={proj.name}
                              className="rounded-2xl border border-white/[0.07] bg-black/25 p-4"
                            >
                              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                                <h4 className="text-sm font-semibold text-white">
                                  {proj.name}
                                </h4>
                                <span className="font-mono text-[10px] text-zinc-500">
                                  {proj.tech}
                                </span>
                              </div>
                              <ul className="mt-2.5 space-y-1.5">
                                {proj.bullets.map((b) => (
                                  <li
                                    key={b}
                                    className="flex items-start gap-2 text-[13px] leading-relaxed text-zinc-300"
                                  >
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-amber-300 uppercase">
                <Award className="h-4 w-4" />
                Certifications
              </div>

              {CERTIFICATIONS.map((cert, i) => (
                <motion.a
                  key={cert.title}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-panel group block rounded-3xl p-6 transition-all hover:border-amber-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                      {cert.issuer}
                    </span>
                    <ExternalLink className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-amber-300" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {cert.focus}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-amber-300">
                    View Credential
                    <ExternalLink className="h-3 w-3" />
                  </div>
                </motion.a>
              ))}

              {/* Compact Summary Highlight Card */}
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Snapshot
                </p>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-400">Snowflake Volume</span>
                    <span className="font-semibold text-white">25 TB</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-400">PostgreSQL Archived</span>
                    <span className="font-semibold text-white">7+ TB</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-400">Databricks Lakehouse</span>
                    <span className="font-semibold text-white">5 TB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Dagster Migration</span>
                    <span className="font-semibold text-sky-300">20M+ Rows</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
