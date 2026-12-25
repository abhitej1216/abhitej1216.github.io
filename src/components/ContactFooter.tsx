import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <footer id="contact" className="relative overflow-hidden px-4 pt-24 pb-12 sm:px-6 lg:pt-28">
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/8 blur-[130px]" />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">
                Get In Touch
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Let&apos;s build something{' '}
                <span className="text-gradient-cyan">reliable at scale.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Open to conversations around Data Engineering, cloud migrations,
                Snowflake &amp; Databricks platforms, dbt/Dagster orchestration,
                and AWS/Azure data systems.
              </p>

              {/* Direct Copy Email Card */}
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="glass-panel group flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-left transition-all hover:border-sky-400/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        Email (click to copy)
                      </div>
                      <div className="truncate font-mono text-xs font-medium text-white sm:text-sm">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                      copied
                        ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                        : 'border-white/10 bg-white/[0.04] text-zinc-300 group-hover:border-white/25 group-hover:text-white'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={`tel:${PROFILE.phone}`}
                  className="glass-panel group flex items-center justify-between gap-3 rounded-2xl p-4 transition-all hover:border-white/20"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        Phone
                      </div>
                      <div className="font-mono text-xs font-medium text-white sm:text-sm">
                        {PROFILE.phone}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-white" />
                </a>
              </div>

              {/* Social Links & Resume */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-all hover:border-sky-400/35 hover:bg-sky-400/10 hover:text-sky-200"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <MagneticButton
                  href={PROFILE.resumePath}
                  download="Abhijeet_Singh_Chauhan_Resume.pdf"
                  strength={0.2}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5 text-sky-300" />
                  Resume PDF
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-white">Send a message</h3>
              <p className="mt-1 text-xs text-zinc-400">
                Opens your default email client pre-addressed to {PROFILE.email}.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-zinc-400 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-zinc-400 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-zinc-400 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or data challenge..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-all hover:bg-sky-100 hover:shadow-[0_0_28px_rgba(56,189,248,0.3)]"
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      Email Draft Opened
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-8 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a href="#top" className="text-zinc-400 transition-colors hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
