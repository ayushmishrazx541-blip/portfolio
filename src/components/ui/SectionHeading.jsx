import Reveal from './Reveal.jsx'

export default function SectionHeading({
  index,
  label,
  title,
  description,
  className = '',
}) {
  return (
    <Reveal className={className}>
      <div className="mb-7 flex items-center gap-4">
        <span className="mono-label text-accent">
          {index} / {label}
        </span>
        <span className="h-px w-8 bg-accent/35" aria-hidden="true" />
      </div>

      <h2 className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-[-0.04em] text-mist sm:text-5xl lg:text-[3.25rem]">
        {title}
      </h2>

      {description && (
        <p className="mt-6 max-w-xl text-base leading-7 text-muted">
          {description}
        </p>
      )}
    </Reveal>
  )
}
