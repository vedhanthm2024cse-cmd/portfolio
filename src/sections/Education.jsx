import { motion } from 'framer-motion'
import { HiAcademicCap, HiLocationMarker, HiCalendar, HiBadgeCheck, HiBookOpen } from 'react-icons/hi'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { educationData } from '@/data/config'
import { fadeUp, staggerContainer } from '@/utils/animations'

// ─── Primary (college) card ─────────────────────────────────────────────────
function PrimaryCard({ edu }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]"
      variants={fadeUp}
      custom={0}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Top gradient bar */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent" />

      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[var(--color-accent)]/8 blur-3xl group-hover:bg-[var(--color-accent)]/14 transition-all duration-500" />

      <div className="relative p-8 md:p-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">

          {/* Left — icon + meta */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10">
              <HiAcademicCap size={32} className="text-[var(--color-accent)]" />
            </div>

            {/* Status pill */}
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {edu.status}
            </span>
          </div>

          {/* Right — content */}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] md:text-2xl">
              {edu.degree}
            </h3>
            <p className="mt-1 text-base font-semibold text-[var(--color-accent)]">
              {edu.institution}
            </p>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
              <span className="flex items-center gap-1.5">
                <HiLocationMarker size={14} className="text-[var(--color-accent)]/70" />
                {edu.location}
              </span>
              <span className="flex items-center gap-1.5">
                <HiCalendar size={14} className="text-[var(--color-accent)]/70" />
                {edu.duration}
              </span>
            </div>

            {/* Divider */}
            <div aria-hidden="true" className="my-6 h-px bg-[var(--color-border)]" />

            {/* Coursework */}
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                <HiBookOpen size={13} className="text-[var(--color-accent)]" />
                Core Coursework
              </p>
              <motion.div
                className="flex flex-wrap gap-2"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {edu.courses.map((course, i) => (
                  <motion.span
                    key={course}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)]"
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.25 }}
                  >
                    {course}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Secondary (12th) card ──────────────────────────────────────────────────
function SecondaryCard({ edu }) {
  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 transition-colors duration-300 hover:border-[var(--color-accent)]/30 sm:flex-row sm:items-center sm:gap-8"
      variants={fadeUp}
      custom={1}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Icon */}
      <div className="mb-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] sm:mb-0">
        <HiBadgeCheck size={22} className="text-[var(--color-accent)]/70" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-[var(--color-text-primary)]">{edu.degree}</h3>
          <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{edu.institution}</p>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1">
              <HiLocationMarker size={11} /> {edu.location}
            </span>
            <span className="flex items-center gap-1">
              <HiCalendar size={11} /> {edu.duration}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {edu.courses.map((c) => (
            <span
              key={c}
              className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-1 text-[10px] font-medium text-[var(--color-text-secondary)] border border-[var(--color-border)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Section ─────────────────────────────────────────────────────────────────
export default function Education() {
  const [primary, ...rest] = educationData

  return (
    <Section id="education" className="bg-[var(--color-bg-secondary)] !max-w-full">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation that drives my engineering practice."
        />

        <motion.div
          className="flex flex-col gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <PrimaryCard edu={primary} />
          {rest.map((edu) => (
            <SecondaryCard key={edu.degree} edu={edu} />
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
