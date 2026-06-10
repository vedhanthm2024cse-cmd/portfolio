import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { navLinks, siteConfig } from '@/data/config'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrollY } from '@/hooks/useScrollY'

const sectionIds = ['about', 'skills', 'projects', 'education', 'coding-profiles', 'contact']

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const active  = useActiveSection(sectionIds)
  const scrollY = useScrollY()
  const scrolled = scrollY > 30

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-[var(--color-glass-border)] shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Gradient logo */}
        <motion.a
          href="#hero"
          className="text-xl font-extrabold gradient-text tracking-tight"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          &lt;{siteConfig.name.split(' ')[0]} /&gt;
        </motion.a>

        {/* Desktop links */}
        <ul className="hidden gap-1 md:flex">
          {navLinks.map(({ label, href }) => {
            const id = href.replace('#', '')
            const isActive = active === id
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 block ${
                    isActive
                      ? 'text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile toggle */}
        <motion.button
          className="text-[var(--color-text-primary)] md:hidden p-2 rounded-lg glass"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </motion.button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="flex flex-col gap-1 border-t border-[var(--color-glass-border)] glass px-5 py-4 md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {navLinks.map(({ label, href }, i) => {
              const id = href.replace('#', '')
              return (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={href}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      active === id
                        ? 'text-[var(--color-accent)] bg-[var(--color-accent)]/10'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-white/5'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {label}
                  </a>
                </motion.li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  )
}
