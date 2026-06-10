import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { siteConfig, navLinks } from '@/data/config'

const socials = [
  { icon: FiGithub,   href: siteConfig.github,                  label: 'GitHub' },
  { icon: FiLinkedin, href: siteConfig.linkedin,                 label: 'LinkedIn' },
  { icon: FiMail,     href: `mailto:${siteConfig.email}`,        label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative mt-0">
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent" />

      <div className="glass border-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">

          <motion.a
            href="#hero"
            className="text-xl font-extrabold gradient-text tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            &lt;{siteConfig.name.split(' ')[0]} /&gt;
          </motion.a>

          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-xs text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl glass text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--color-glass-border)] py-4 text-center text-xs text-[var(--color-text-secondary)]/60">
          © {new Date().getFullYear()} {siteConfig.name} · Crafted with React, Tailwind & Framer Motion
        </div>
      </div>
    </footer>
  )
}
