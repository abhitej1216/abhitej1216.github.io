import { motion } from 'framer-motion';
import {
  Activity,
  Clock,
  Cpu,
  Database,
  FileSearch,
  GitBranch,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'enterprise-rag-platform') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.16),transparent_55%)]" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-sky-300 uppercase">
            <FileSearch className="h-3.5 w-3.5" />
            hybrid_retrieval_pipeline.py
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            2–4s SLA
          </span>
        </div>

        {/* Visual Funnel */}
        <div className="relative my-5 space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="font-mono text-[11px] text-zinc-300">100,000 Docs (~50 GB)</span>
            <span className="font-mono text-[10px] text-zinc-500">PDF · DOCX · TXT</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-sky-400/25 bg-sky-400/[0.06] px-3 py-2">
              <div className="font-mono text-[10px] text-sky-300">BM25 Lexical</div>
              <div className="text-[11px] font-medium text-white">OpenSearch</div>
            </div>
            <div className="rounded-lg border border-violet-400/25 bg-violet-400/[0.06] px-3 py-2">
              <div className="font-mono text-[10px] text-violet-300">Dense Vectors</div>
              <div className="text-[11px] font-medium text-white">FAISS Index</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                initial={{ width: '15%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
              />
            </div>
            <span className="font-mono text-[10px] text-zinc-400">Top-50 → Top-5</span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-2">
            <div className="flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5 text-emerald-300" />
              <span className="text-[11px] font-semibold text-white">AWS Bedrock + FastAPI</span>
            </div>
            <span className="font-mono text-[10px] font-semibold text-emerald-300">
              +40% P@5
            </span>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] text-zinc-500">
          <span>~5,000 queries / day</span>
          <span>20–30 concurrent users</span>
        </div>
      </div>
    );
  }

  if (projectId === 'data-archival-platform') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(167,139,250,0.16),transparent_55%)]" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-violet-300 uppercase">
            <Database className="h-3.5 w-3.5" />
            metadata_archival_engine
          </div>
          <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 font-mono text-[10px] text-violet-300">
            Rollback Safe
          </span>
        </div>

        <div className="relative my-5 space-y-3">
          {/* Batch Runtime Comparison */}
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-zinc-400">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> Batch Window Reduction
              </span>
              <span className="font-semibold text-violet-300">-65%</span>
            </div>
            <div className="space-y-2">
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-500">
                  <span>Before</span>
                  <span>45 hrs</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.06]">
                  <div className="h-full w-full rounded-full bg-zinc-600" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-300">
                  <span>Multi-threaded ECS</span>
                  <span className="text-violet-300">15 hrs</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: '90%' }}
                    whileInView={{ width: '33%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono">
            {[
              { k: '7+ TB', v: 'Purged' },
              { k: '110+', v: 'Objects' },
              { k: 'S3', v: 'Archive' },
            ].map((cell) => (
              <div
                key={cell.v}
                className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-2 text-center"
              >
                <div className="text-xs font-bold text-white">{cell.k}</div>
                <div className="text-[10px] text-zinc-500">{cell.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] text-zinc-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-emerald-400" /> Zero-code config
          </span>
          <span>CAWA · AutoSys · SNS</span>
        </div>
      </div>
    );
  }

  if (projectId === 'enterprise-data-platform') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(52,211,153,0.16),transparent_55%)]" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
            <Layers className="h-3.5 w-3.5" />
            snowflake_medallion.sql
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            200+ ELT
          </span>
        </div>

        <div className="relative my-5 space-y-2.5">
          {/* Sources */}
          <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
            {['Amazon S3', 'Oracle', 'Fivetran'].map((src) => (
              <div
                key={src}
                className="flex-1 rounded-md border border-white/10 bg-white/[0.03] py-1.5 text-center text-zinc-300"
              >
                {src}
              </div>
            ))}
          </div>

          <div className="text-center font-mono text-[10px] text-emerald-300/80">
            ↓ Snowpipe Automated Ingestion (25 TB) ↓
          </div>

          {/* Medallion Layers */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: 'Bronze', desc: 'Raw Ingest', border: 'border-amber-500/30 bg-amber-500/[0.07]', text: 'text-amber-300' },
              { name: 'Silver', desc: 'SCD Type 1/2', border: 'border-zinc-300/30 bg-white/[0.06]', text: 'text-zinc-200' },
              { name: 'Gold', desc: 'BI Ready', border: 'border-emerald-400/35 bg-emerald-400/[0.08]', text: 'text-emerald-300' },
            ].map((layer) => (
              <div key={layer.name} className={`rounded-lg border p-2.5 ${layer.border}`}>
                <div className={`font-mono text-[10px] font-semibold ${layer.text}`}>
                  {layer.name}
                </div>
                <div className="mt-0.5 text-[10px] text-zinc-400">{layer.desc}</div>
              </div>
            ))}
          </div>

          {/* Schedules */}
          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 font-mono text-[10px]">
            <span className="text-zinc-400">CAWA Daily</span>
            <div className="flex gap-1.5">
              {['12 AM', '6 AM', '4 PM'].map((t) => (
                <span
                  key={t}
                  className="rounded border border-emerald-400/20 bg-emerald-400/10 px-1.5 py-0.5 text-emerald-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] text-zinc-500">
          <span>25 TB ingested</span>
          <span className="text-emerald-300/90">6+ hrs/day saved</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] p-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(245,158,11,0.16),transparent_55%)]" />
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-amber-300 uppercase">
          <GitBranch className="h-3.5 w-3.5" />
          databricks_lakehouse.py
        </div>
        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
          IBM · Azure
        </span>
      </div>

      <div className="relative my-5 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="font-mono text-[10px] text-zinc-500">Historical Load</div>
            <div className="mt-0.5 font-mono text-lg font-bold text-white">5 TB</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="font-mono text-[10px] text-zinc-500">Daily Incremental</div>
            <div className="mt-0.5 font-mono text-lg font-bold text-amber-300">~7 GB</div>
          </div>
        </div>

        <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-amber-200">
              <Zap className="h-3 w-3" /> SQL &amp; Partition-Join Tuning
            </span>
            <span className="font-semibold text-amber-300">+40% faster</span>
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {[42, 55, 48, 68, 72, 85, 92, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 6 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="flex-1 rounded-sm bg-gradient-to-t from-amber-500/40 to-amber-300/90"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] text-zinc-500">
        <span className="flex items-center gap-1">
          <Activity className="h-3 w-3 text-amber-400" /> ADF + PySpark
        </span>
        <span>Governance &amp; QA</span>
      </div>
    </div>
  );
}
