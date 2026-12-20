import { motion, useReducedMotion } from 'framer-motion'

const variants = {
  primary:
    'bg-accent text-ink border-accent hover:bg-accent-soft hover:border-accent-soft shadow-[0_14px_34px_-24px_rgba(138,168,255,0.9)]',
  ghost:
    'bg-transparent text-mist border-white/15 hover:border-accent/50 hover:text-accent',
  subtle:
    'bg-white/[0.04] text-mist border-white/[0.07] hover:bg-white/[0.07] hover:border-white/15',
}

const sizes = {
  md: 'min-h-12 px-6 text-sm',
  sm: 'min-h-10 px-4 text-[13px]',
}

export default function Button({
  href,
  children,
  icon: Icon,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  onClick,
  ariaLabel,
  type = 'button',
  disabled = false,
}) {
  const reduceMotion = useReducedMotion()
  const Component = href ? motion.a : motion.button

  return (
    <Component
      href={href}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      target={href && external ? '_blank' : undefined}
      rel={href && external ? 'noopener noreferrer' : undefined}
      whileHover={reduceMotion || disabled ? undefined : { y: -2 }}
      whileTap={reduceMotion || disabled ? undefined : { scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full border font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <span>{children}</span>
      {Icon && (
        <Icon
          size={16}
          strokeWidth={2}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </Component>
  )
}
