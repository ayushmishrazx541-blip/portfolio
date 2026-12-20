import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SkillCard from '../ui/SkillCard.jsx'
import { skillCategories } from '../../data/skills.js'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-white/[0.06] bg-ink-soft/60 py-28 sm:py-36"
    >
      <div className="section-shell">
        <SectionHeading
          index="02"
          label="Skills"
          title="A working toolkit."
          description="An editable snapshot of the technologies I'm learning and using to build with. No proficiency claims — just the stack I'm growing with."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 3) * 0.06}>
              <SkillCard category={category} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-sm leading-7 text-muted">
            I treat this list as a living record: as I learn more, the projects
            and tools here will change with it.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
