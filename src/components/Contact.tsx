import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './MagneticButton';

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [launched, setLaunched] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setLaunched(true);
    setTimeout(() => setLaunched(false), 3500);
  };

  return (
    <footer id="contact" className="relative bg-[#07080A] pt-24 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Eyebrow */}
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4B483] uppercase">
          08 / Contact
        </p>

        {/* Monumental Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease }}
          className="mt-4 border-b border-[#F4F1EA]/[0.09] pb-14 md:pb-16"
        >
          <h2 className="max-w-4xl text-[clamp(2.6rem,7vw,6.2rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[#F4F1EA]">
            Let’s build something{' '}
            <span className="font-serif font-normal italic text-[#D4B483]">
              remarkable.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#9A9890]">
            Open to software engineering internships, collaborative projects, and conversations around algorithms, full-stack systems, and AI engineering.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#F4F1EA]/[0.09] py-14 lg:grid-cols-12 lg:gap-16 lg:py-16">
          {/* Left: Direct Channels */}
          <div className="space-y-8 lg:col-span-6">
            {/* Click-to-copy Email */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#66645E] uppercase">
                Email Address
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all font-serif text-2xl italic text-[#F4F1EA] transition-colors hover:text-[#D4B483] md:text-4xl"
                >
                  {PROFILE.email}
                </a>
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/18 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#68B684]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#F4F1EA]/[0.08] pt-6 sm:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#66645E] uppercase">
                  <Phone className="h-3 w-3 text-[#D4B483]" />
                  Telephone
                </p>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-2 block text-sm font-light text-[#E6E3DC] transition-colors hover:text-[#D4B483]"
                >
                  {PROFILE.phone}
                </a>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#66645E] uppercase">
                  <MapPin className="h-3 w-3 text-[#D4B483]" />
                  Location
                </p>
                <p className="mt-2 text-sm font-light text-[#E6E3DC]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Social & Resume Actions */}
            <div className="flex flex-wrap gap-3 border-t border-[#F4F1EA]/[0.08] pt-6">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-[#F4F1EA]/15 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-[#F4F1EA]/15 px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                className="inline-flex items-center gap-2 bg-[#D4B483] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#07080A] uppercase transition-colors hover:bg-[#E5CFA8]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right: Direct Mailto Message Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border border-[#F4F1EA]/[0.1] bg-[#0C0E12] p-6 md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#D4B483] uppercase">
                  <Mail className="h-3.5 w-3.5" />
                  Send a Dispatch
                </p>
                <span className="font-mono text-[10px] text-[#66645E]">
                  Opens mail client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full border border-[#F4F1EA]/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#4F4D47] focus:border-[#D4B483] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-[#F4F1EA]/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#4F4D47] focus:border-[#D4B483] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                  className="w-full resize-none border border-[#F4F1EA]/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#4F4D47] focus:border-[#D4B483] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="group inline-flex items-center gap-2.5 bg-[#F4F1EA] px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#07080A] uppercase transition-colors hover:bg-[#D4B483]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Compose Email
                </button>
                {launched && (
                  <span className="font-mono text-[11px] text-[#68B684]">
                    Launching your email client...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 font-mono text-[10px] tracking-[0.16em] text-[#66645E] uppercase">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[#9A9890]">© 2026 {PROFILE.name}</span>
            <span>React · TypeScript · Tailwind · Framer Motion</span>
          </div>

          <a
            href="#hero"
            className="group inline-flex items-center gap-2 text-[#9A9890] transition-colors hover:text-[#D4B483]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
