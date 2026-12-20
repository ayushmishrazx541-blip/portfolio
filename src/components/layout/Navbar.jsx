import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

export default function Navbar({ activeSection = 'home' }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'pt-3' : 'pt-6'
        }`}
      >
        <div className="section-shell">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
              scrolled
                ? 'border-white/[0.08] bg-ink/85 shadow-subtle backdrop-blur-xl'
                : 'border-transparent bg-transparent'
            }`}
          >
            <a
              href="#home"
              onClick={closeMenu}
              aria-label={`${profile.name} — back to top`}
              className="flex items-center gap-3 rounded-full"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.03] font-display text-xs font-semibold tracking-tight text-mist">
                {profile.initials}
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-mist sm:block">
                {profile.name}
              </span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className="relative rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-mist"
                  >
                    <span className={isActive ? 'text-mist' : ''}>
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 bottom-1 h-px bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                )
              })}

              <a
                href={`mailto:${profile.email}`}
                className="ml-3 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-mist transition-colors duration-300 hover:border-accent/50 hover:text-accent"
              >
                Let's talk
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-mist transition-colors hover:border-accent/50 hover:text-accent md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="mobile-navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="glass fixed left-4 right-4 top-[5.5rem] z-50 overflow-hidden rounded-3xl bg-charcoal/95 p-3 md:hidden"
            >
              <div className="flex flex-col">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id

                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={closeMenu}
                      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduceMotion ? 0 : 0.03 * index }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.05] text-accent'
                          : 'text-mist hover:bg-white/[0.03]'
                      }`}
                    >
                      {item.label}
                      <span className="font-mono text-[10px] text-muted">
                        0{index + 1}
                      </span>
                    </motion.a>
                  )
                })}

                <a
                  href={`mailto:${profile.email}`}
                  onClick={closeMenu}
                  className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3.5 text-sm font-semibold text-ink"
                >
                  Let's talk
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
