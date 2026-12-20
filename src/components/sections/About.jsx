import { GraduationCap, Lightbulb, RefreshCw, Code2 } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { profile } from '../../data/profile.js'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Academics',
    copy: `${profile.education.degree}, ${profile.education.semester}.`,
  },
  {
    icon: Code2,
    title: 'Web development',
    copy: 'Interested in how modern interfaces are designed and built.',
  },
  {
    icon: Lightbulb,
    title: 'Problem-solving',
    copy: 'Breaks ideas down into small, testable steps before building.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous learning',
    copy: 'Improves through practice, feedback, and shipping real projects.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="section-shell">
        <SectionHeading
          index="01"
          label="About Me"
          title="A curiosity for software, a habit of building."
          description="A little context on the person behind the code."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div className="space-y-6 text-base leading-8 text-muted sm:text-[17px]">
              <p className="text-xl leading-9 text-mist/90 sm:text-2xl">
                I'm Ayush, a BCA student drawn to software and the web —
                especially the way a clear idea can become something people can
                actually use.
              </p>
              <p>
                I'm currently in the 3rd semester of Bachelor of Computer
                Applications at Shri Shankaracharya Mahavidyalaya, Junwani,
                Bhilai. Alongside coursework, I learn by building practical
                projects and using them as a way to understand the web more
                deeply.
              </p>
              <p>
                I enjoy problem-solving: taking a messy requirement, breaking it
                into smaller decisions, and working toward a simple, usable
                result. I'm especially interested in modern web technologies and
                the way they can make interfaces faster, cleaner, and more
                accessible.
              </p>
              <p>
                I don't claim to know everything — I'm focused on continuous
                learning, steady improvement, and making each project better
                than the last.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-white/[0.07] bg-charcoal/50 p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mono-label text-accent">Education</p>
                  <h3 className="mt-4 text-xl font-medium leading-snug text-mist">
                    {profile.education.degree}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {profile.education.school}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {profile.education.place}
                  </p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] text-accent">
                  <GraduationCap size={19} strokeWidth={1.6} />
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
                <span className="text-sm font-medium text-mist">
                  {profile.education.semester}
                </span>
                <span className="mono-label text-[10px]">Currently pursuing</span>
              </div>

              <div className="mt-8 border-t border-white/[0.07] pt-7">
                <p className="mono-label text-[10px] text-accent">
                  Professional highlights
                </p>
                <ul className="mt-5 space-y-5">
                  {highlights.slice(1).map((highlight) => (
                    <li key={highlight.title} className="flex gap-3">
                      <highlight.icon
                        size={17}
                        strokeWidth={1.6}
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-mist">
                          {highlight.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          {highlight.copy}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/[0.07] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => (
            <Reveal key={highlight.title} delay={index * 0.05}>
              <div>
                <span className="font-mono text-[10px] text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-mist">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {highlight.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
