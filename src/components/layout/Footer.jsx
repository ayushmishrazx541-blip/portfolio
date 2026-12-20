import { ArrowUp, Github } from 'lucide-react'
import { profile } from '../../data/profile.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.07] py-10">
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.03] font-display text-xs font-semibold text-mist">
              {profile.initials}
            </span>
            <div>
              <p className="text-sm font-semibold text-mist">{profile.name}</p>
              <p className="mono-label mt-0.5 text-[9px]">
                Built with React, Tailwind & Framer Motion
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              <Github size={15} aria-hidden="true" />
              GitHub
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>

          <p className="mono-label text-[10px] sm:order-first sm:w-auto">
            © {year} Ayush Mishra
          </p>
        </div>
      </div>
    </footer>
  )
}
