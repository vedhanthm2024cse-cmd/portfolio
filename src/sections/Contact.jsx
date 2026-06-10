import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/Button'
import { siteConfig } from '@/data/config'
import { fadeUp, scaleIn } from '@/utils/animations'

const socials = [
  { icon: FiGithub,   href: siteConfig.github,   label: 'GitHub',   color: '#a78bfa' },
  { icon: FiLinkedin, href: siteConfig.linkedin,  label: 'LinkedIn', color: '#0A66C2' },
]

export default function Contact() {
  return (
    <Section id="contact" className="bg-transparent !max-w-full">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Get In Touch"
          subtitle="Open to internships, full-time roles, and interesting collaborations."
        />

        <motion.div
          className="mx-auto max-w-2xl"
          variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          <div className="glass-card gradient-border noise relative overflow-hidden rounded-3xl p-10 text-center">
            {/* Background glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,109,255,0.10), transparent 70%)' }}
            />

            {/* Animated mail icon */}
            <motion.div
              className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              {/* Pulsing rings */}
              {[1, 2].map((r) => (
                <motion.div
                  key={r}
                  aria-hidden="true" className="absolute inset-0 rounded-full border border-[var(--color-accent)]/20"
                  animate={{ scale: [1, 1.4 + r * 0.3], opacity: [0.5, 0] }}
                  transition={{ duration: 2, delay: r * 0.5, repeat: Infinity, ease: 'easeOut' }}
                />
              ))}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 glow-accent-sm">
                <FiMail size={26} className="text-[var(--color-accent)]" />
              </div>
            </motion.div>

            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">
              Let&apos;s Build Something Together
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] max-w-md mx-auto">
              I&apos;m actively seeking internship and placement opportunities. Whether you have a project
              in mind, a role to fill, or just want to connect — my inbox is always open.
            </p>

            <motion.div
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            >
              <Button href={`mailto:${siteConfig.email}`}>
                <FiMail size={15} />
                Send Email
              </Button>
              <Button variant="outline" href={siteConfig.linkedin}>
                Connect on LinkedIn
                <FiArrowRight size={14} />
              </Button>
            </motion.div>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div aria-hidden="true" className="h-px flex-1 bg-[var(--color-glass-border)]" />
              <span className="text-xs text-[var(--color-text-secondary)]">or find me on</span>
              <div aria-hidden="true" className="h-px flex-1 bg-[var(--color-glass-border)]" />
            </div>

            {/* Social chips */}
            <div className="flex justify-center gap-4">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--color-glass-border)] bg-white/3 px-5 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition-all duration-200 hover:text-[var(--color-text-primary)]"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{ '--hov': color }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${color}50`; e.currentTarget.style.backgroundColor = `${color}10` }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.backgroundColor = '' }}
                >
                  <Icon size={17} style={{ color }} />
                  {label}
                </motion.a>
              ))}
            </div>

            {/* Email display */}
            <motion.p
              className="mt-6 font-mono text-xs text-[var(--color-text-secondary)]/60"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {siteConfig.email.toLowerCase()}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
