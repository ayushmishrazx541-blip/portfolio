import { Github, Mail } from 'lucide-react'
import { profile } from '../../data/profile.js'

export default function SideRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex"
    >
      <span
        className="h-14 w-px bg-linear-to-b from-transparent via-accent/60 to-transparent"
        aria-hidden="true"
      />

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="text-muted transition-colors hover:text-accent"
      >
        <Github size={18} strokeWidth={1.7} />
      </a>

      <a
        href={`mailto:${profile.email}`}
        aria-label="Email Ayush"
        className="text-muted transition-colors hover:text-accent"
      >
        <Mail size={18} strokeWidth={1.7} />
      </a>

      <span className="writing-vertical rotate-180 font-mono text-[10px] uppercase tracking-[0.32em] text-muted/70">
        Ayush Mishra — Portfolio
      </span>

      <span
        className="h-14 w-px bg-linear-to-b from-transparent via-accent/60 to-transparent"
        aria-hidden="true"
      />
    </aside>
  )
}
