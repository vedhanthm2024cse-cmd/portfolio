import { motion } from 'framer-motion'
import { SiLeetcode, SiGithub } from 'react-icons/si'
import { FiExternalLink, FiArrowRight } from 'react-icons/fi'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { codingProfilesData } from '@/data/config'
import { fadeUp, staggerContainer } from '@/utils/animations'

const platformIcons = { SiLeetcode, SiGithub }

export default function CodingProfiles() {
  return (
    <Section id="coding-profiles">
      <SectionHeading
        title="Coding Profiles"
        subtitle="Where I build in public and sharpen my problem-solving skills."
      />

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {codingProfilesData.map(({ platform, icon, handle, url, description, tags, color, cta }, i) => {
          const Icon = platformIcons[icon]

          return (
            <motion.div
              key={platform}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]"
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              {/* Top accent bar */}
              <div
                aria-hidden="true" className="h-0.5 w-full"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}40, transparent)` }}
              />

              {/* Background glow */}
              <div
                aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                style={{ backgroundColor: color }}
              />

              <div className="relative flex flex-1 flex-col p-7">

                {/* Header */}
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors duration-300"
                    style={{
                      backgroundColor: `${color}15`,
                      borderColor: `${color}35`,
                    }}
                  >
                    {Icon && <Icon size={26} style={{ color }} />}
                  </div>

                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${platform}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] opacity-0 transition-all duration-200 group-hover:opacity-100 hover:border-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  >
                    <FiExternalLink size={14} />
                  </a>
                </div>

                {/* Platform + handle */}
                <div className="mt-5">
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                    {platform}
                  </h3>
                  <p className="mt-0.5 font-mono text-sm" style={{ color }}>
                    @{handle}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {description}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-xs font-medium"
                      style={{
                        borderColor: `${color}35`,
                        backgroundColor: `${color}10`,
                        color,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div aria-hidden="true" className="my-6 h-px bg-[var(--color-border)]" />

                {/* CTA */}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta flex items-center justify-between rounded-xl border border-[var(--color-border)] px-4 py-3 transition-all duration-200 hover:border-transparent"
                  style={{ '--cta-color': color }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${color}12`
                    e.currentTarget.style.borderColor = `${color}40`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = ''
                    e.currentTarget.style.borderColor = ''
                  }}
                >
                  <span className="text-sm font-medium text-[var(--color-text-secondary)] group-hover/cta:text-[var(--color-text-primary)] transition-colors">
                    {cta}
                  </span>
                  <FiArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover/cta:translate-x-1"
                    style={{ color }}
                  />
                </a>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </Section>
  )
}
