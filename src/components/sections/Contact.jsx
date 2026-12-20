import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Mail, Phone, Send } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { profile } from '../../data/profile.js'

const initialValues = { name: '', email: '', subject: '', message: '' }

const contactCards = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: profile.phone,
    href: profile.phoneHref,
    icon: Phone,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: profile.githubHandle,
    href: profile.github,
    icon: Github,
    external: true,
  },
]

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (!values.message.trim()) errors.message = 'Please write a short message.'

  return errors
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  textarea = false,
}) {
  const fieldClass = `w-full rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-mist placeholder:text-muted/60 transition-colors duration-300 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 ${
    error ? 'border-red-400/60' : 'border-white/[0.08]'
  }`

  return (
    <div>
      <label htmlFor={id} className="mono-label mb-2 block text-[10px]">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={fieldClass}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium text-mist transition-colors duration-300 hover:border-accent/50 hover:text-accent"
      aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
    >
      {copied ? (
        <Check size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      {copied ? 'Copied' : 'Copy email'}
    </button>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setStatus(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      })
      return
    }

    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')

    const draftUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`

    setStatus({
      type: 'success',
      message:
        'Your email app should open with a prepared draft. Review it there and press send — this website does not send messages.',
      draftUrl,
    })
    window.location.href = draftUrl
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-ink-soft/60 py-28 sm:py-36"
    >
      <div className="section-shell relative">
        <SectionHeading
          index="04"
          label="Contact"
          title="Let's build something useful."
          description="Have a project, an idea, or just want to say hello? My inbox is always open."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="mono-label text-accent">{profile.name}</p>
              <h3 className="mt-5 text-3xl font-medium leading-[1.15] tracking-[-0.045em] text-mist sm:text-4xl">
                Open to conversations,
                <br />
                <span className="text-accent">collaborations & ideas.</span>
              </h3>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted">
                Whether it's a small idea or a bigger build, I'd love to hear
                about it. The quickest way to reach me is email — I'll get back
                to you as soon as I can.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`mailto:${profile.email}`} icon={ArrowUpRight}>
                  Say hello
                </Button>
                <CopyEmailButton />
              </div>

              <div className="mt-10 space-y-3">
                {contactCards.map((card) => (
                  <a
                    key={card.id}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-300 hover:border-accent/25 hover:bg-white/[0.035] sm:gap-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-accent/[0.05] text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                      <card.icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="mono-label block text-[10px]">
                        {card.label}
                      </span>
                      <span className="mt-1 block truncate text-sm font-medium text-mist/90">
                        {card.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/[0.07] bg-charcoal/50 p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mono-label text-accent">Contact form</p>
                  <h4 className="mt-3 text-xl font-medium text-mist">
                    Write a quick note
                  </h4>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] text-accent">
                  <Send size={17} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field
                  id="contact-name"
                  label="Name"
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
                <Field
                  id="contact-email"
                  label="Email"
                  type="email"
                  value={values.email}
                  error={errors.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="mt-5">
                <Field
                  id="contact-subject"
                  label="Subject"
                  value={values.subject}
                  error={errors.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
              </div>

              <div className="mt-5">
                <Field
                  id="contact-message"
                  label="Message"
                  value={values.message}
                  error={errors.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your idea..."
                  textarea
                />
              </div>

              {status && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  className={`mt-6 rounded-xl border px-4 py-3 text-sm leading-6 ${
                    status.type === 'error'
                      ? 'border-red-400/30 bg-red-400/[0.05] text-red-200'
                      : 'border-accent/25 bg-accent/[0.05] text-mist/85'
                  }`}
                >
                  <p>{status.message}</p>
                  {status.draftUrl && (
                    <a
                      href={status.draftUrl}
                      className="mt-2 inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                    >
                      Open email draft manually
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button type="submit" icon={Send}>
                  Prepare email
                </Button>
                <p className="max-w-[15rem] text-xs leading-5 text-muted">
                  This form opens your email app. No message is sent from this
                  website.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
