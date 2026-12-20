import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import Button from '../ui/Button.jsx'
import PortraitFrame from '../ui/PortraitFrame.jsx'
import { profile } from '../../data/profile.js'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const roles = profile.roles?.length ? profile.roles : [profile.title]
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return undefined
    const timer = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      4200,
    )
    return () => window.clearInterval(timer)
  }, [reduceMotion, roles.length])

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden py-32 sm:py-36"
    >
      <div className="section-shell grid w-full items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
        >
          <motion.div variants={item} className="mb-9 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
            <span className="mono-label text-[10px]">
              {profile.status} · {profile.locationShort}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-[clamp(3.1rem,8.4vw,6.6rem)] font-medium leading-[0.94] tracking-[-0.055em]"
          >
            <span className="block text-muted">Hi, I'm</span>
            <span className="block text-mist">
              Ayush Mishra<span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-7 flex h-9 items-center gap-4 sm:mt-8"
            aria-live="polite"
          >
            <span className="h-px w-8 shrink-0 bg-accent/50" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={roles[roleIndex]}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-xl font-medium tracking-tight text-accent sm:text-2xl"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" icon={ArrowUpRight}>
              View Projects
            </Button>

            {profile.resumeUrl && (
              <Button
                href={profile.resumeUrl}
                external={/^https?:\/\//.test(profile.resumeUrl)}
                variant="ghost"
                icon={Download}
              >
                Download Resume
              </Button>
            )}

            <Button
              href={profile.github}
              external
              variant="subtle"
              icon={Github}
            >
              GitHub
            </Button>

            {profile.linkedinUrl && (
              <Button
                href={profile.linkedinUrl}
                external
                variant="subtle"
                icon={Linkedin}
              >
                LinkedIn
              </Button>
            )}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 grid max-w-2xl gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-3"
          >
            {profile.quickFacts.map((fact) => (
              <div key={fact.label}>
                <p className="mono-label text-[10px]">{fact.label}</p>
                <p className="mt-2 text-sm font-medium text-mist/90">
                  {fact.value}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full">
            <PortraitFrame className="h-full w-full" />

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -bottom-7 -left-2 w-64 rounded-2xl p-5 shadow-subtle sm:-left-7 sm:w-72"
            >
              <p className="mono-label text-[10px] text-accent">
                Current focus
              </p>
              <p className="mt-3 text-sm leading-6 text-mist/85">
                Learning modern web technologies and turning them into practical
                projects.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {profile.status}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent lg:flex"
      >
        Scroll to explore
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
