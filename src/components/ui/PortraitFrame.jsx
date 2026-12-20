import { useState } from 'react'
import { profile } from '../../data/profile.js'

export default function PortraitFrame({ className = '' }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className={`relative ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-charcoal shadow-subtle">
        {imageFailed ? (
          <div className="grid h-full w-full place-items-center bg-linear-to-br from-charcoal to-ink">
            <span className="font-display text-6xl font-medium tracking-tight text-accent/70">
              {profile.initials}
            </span>
          </div>
        ) : (
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            onError={() => setImageFailed(true)}
            loading="eager"
            className="h-full w-full object-cover object-center grayscale contrast-[1.06] transition duration-700 hover:scale-[1.02] hover:grayscale-0"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/85 via-transparent to-accent/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04]"
        />

        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/70">
            {profile.name}
          </span>
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-ink/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mist/75 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
            {profile.status}
          </span>
        </div>
      </div>
    </div>
  )
}
