import { Send, Sparkles, Terminal } from 'lucide-react'
import ProjectPreview from './ProjectPreview.jsx'

function WindowBar({ label }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/50" />
      </div>
      <span className="font-mono text-[10px] tracking-wide text-muted">
        {label}
      </span>
      <span className="w-[42px]" aria-hidden="true" />
    </div>
  )
}

function AiThumbnail() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-charcoal shadow-subtle">
      <WindowBar label="aura-ai" />
      <div className="space-y-3 p-5">
        <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-xs leading-5 text-mist/80">
          Help me plan a study session.
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-accent/15 bg-accent/[0.04] px-4 py-3 text-xs leading-5 text-mist/80">
          <span className="mb-2 flex items-center gap-2 text-accent">
            <Sparkles size={13} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-widest">
              Aura
            </span>
          </span>
          Break it into focused blocks, then review the hardest topic last.
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
          <span className="flex-1 text-xs text-muted">Ask anything...</span>
          <Send size={14} className="text-accent" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function CliThumbnail() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0c0f] shadow-subtle">
      <WindowBar label="refund.py" />
      <div className="space-y-2 p-5 font-mono text-[11px] leading-5 text-muted">
        <p className="text-accent">$</p>
        <p>python refund.py</p>
        <p>How many days since purchase? 3</p>
        <p>Does the customer have the bill? yes</p>
        <p>Is the item opened? no</p>
        <p>Refund amount and method: 450 upi</p>
        <p className="pt-2 text-mist/85">Decision: Approve</p>
        <p className="text-violet">Refund method: upi</p>
        <p className="flex items-center gap-2 text-accent">
          <Terminal size={12} aria-hidden="true" />
          <span className="inline-block h-3 w-1.5 bg-accent animate-pulse-soft" />
        </p>
      </div>
    </div>
  )
}

export default function ProjectThumbnail({ variant }) {
  if (variant === 'ai') return <AiThumbnail />
  if (variant === 'cli') return <CliThumbnail />
  return <ProjectPreview />
}
