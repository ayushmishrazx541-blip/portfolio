import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import Button from '../ui/Button.jsx'
import ProjectThumbnail from '../ui/ProjectThumbnail.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { projects } from '../../data/projects.js'
import { profile } from '../../data/profile.js'

const [featuredProject, ...otherProjects] = projects

function ProjectStack({ items }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-white/[0.07] px-3 py-1.5 font-mono text-[10px] tracking-wide text-muted"
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project, compact = false }) {
  return (
    <div className={`flex flex-wrap gap-3 ${compact ? 'pt-7' : 'pt-9'}`}>
      {project.liveUrl && (
        <Button
          href={project.liveUrl}
          external
          size={compact ? 'sm' : 'md'}
          variant={compact ? 'subtle' : 'primary'}
          icon={ArrowUpRight}
        >
          Live Demo
        </Button>
      )}
      {project.sourceUrl && (
        <Button
          href={project.sourceUrl}
          external
          size={compact ? 'sm' : 'md'}
          variant={compact ? 'ghost' : 'ghost'}
          icon={Github}
        >
          GitHub Source
        </Button>
      )}
    </div>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            label="Projects"
            title="Selected work."
            description="Real repositories and a live demo — each project shown with only the details that can be verified."
          />
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-6 text-muted md:pb-2 md:text-right">
              A small, growing collection of things built to be used, not just
              looked at.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <motion.article
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="group grid overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-charcoal/40 transition-colors duration-300 hover:border-accent/20 lg:grid-cols-2"
          >
            <div className="relative border-b border-white/[0.06] p-6 sm:p-10 lg:border-b-0 lg:border-r">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(138,168,255,0.05),transparent_65%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative">
                <ProjectThumbnail variant={featuredProject.thumbnail} />
              </div>
            </div>

            <div className="flex flex-col p-7 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {featuredProject.label}
                </span>
                <span className="h-px flex-1 bg-white/[0.07]" aria-hidden="true" />
              </div>

              <h3 className="mt-8 text-3xl font-medium tracking-tight text-mist sm:text-4xl">
                {featuredProject.name}
              </h3>
              <p className="mt-5 text-base leading-7 text-muted">
                {featuredProject.description}
              </p>

              <div className="mt-8">
                <ProjectStack items={featuredProject.stack} />
              </div>

              <div className="mt-auto">
                <ProjectLinks project={featuredProject} />
              </div>
            </div>
          </motion.article>
        </Reveal>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {otherProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07}>
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors duration-300 hover:border-accent/20 hover:bg-white/[0.035]"
              >
                <div className="border-b border-white/[0.06] p-5 sm:p-6">
                  <ProjectThumbnail variant={project.thumbnail} />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono-label text-[10px] text-accent">
                      {project.label}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      0{index + 2}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-medium tracking-tight text-mist">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-6">
                    <ProjectStack items={project.stack} />
                  </div>

                  <div className="mt-auto">
                    <ProjectLinks project={project} compact />
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-5">
          <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] text-accent">
                <Github size={18} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-mist">
                  More work on GitHub
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Follow along as I keep learning, building, and shipping.
                </p>
              </div>
            </div>

            <Button
              href={profile.github}
              external
              variant="subtle"
              size="sm"
              icon={ArrowUpRight}
            >
              Visit profile
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
