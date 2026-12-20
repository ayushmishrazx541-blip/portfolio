import { motion, useReducedMotion } from 'framer-motion'

export default function SkillCard({ category, index = 0 }) {
  const CategoryIcon = category.icon
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-accent/25 hover:bg-white/[0.035]"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-accent/[0.05] text-accent">
          <CategoryIcon size={18} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="mono-label text-[10px]">0{index + 1}</span>
      </div>

      <h3 className="mt-7 text-lg font-semibold tracking-tight text-mist">
        {category.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">
        {category.description}
      </p>

      <ul className="mt-7 grid grid-cols-2 gap-2" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm text-mist/85 transition-colors duration-300 group-hover:border-white/[0.1]"
          >
            <skill.icon
              size={14}
              strokeWidth={1.7}
              className="shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="truncate">{skill.name}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
