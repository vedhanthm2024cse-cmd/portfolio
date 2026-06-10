import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { HiSparkles, HiCheckCircle } from 'react-icons/hi'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { projectsData } from '@/data/config'
import { fadeUp, staggerContainer } from '@/utils/animations'

// ─── Shared tag chip ────────────────────────────────────────────────────────
function TagBadge({ tag, accent }) {
  return (
    <span
      className="rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200"
      style={{
        borderColor: `${accent}40`,
        backgroundColor: `${accent}12`,
        color: accent,
      }}
    >
      {tag}
    </span>
  )
}

// ─── GitHub / Live buttons ───────────────────────────────────────────────────
function ProjectLinks({ github, live, accent, large = false }) {
  const base = large
    ? 'flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200'
    : 'flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-all duration-200'

  return (
    <div className="flex items-center gap-3">
      {github && (
        <a aria-label="View source code on GitHub (opens in new tab)"
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)]`}
        >
          <FiGithub size={large ? 16 : 14} />
          View Code
        </a>
      )}
      {live && (
        <a aria-label="View live demo (opens in new tab)"
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} text-white`}
          style={{ backgroundColor: accent, boxShadow: `0 4px 14px ${accent}40` }}
        >
          <FiExternalLink size={large ? 16 : 14} />
          Live Demo
        </a>
      )}
    </div>
  )
}

// ─── Featured card (full-width) ──────────────────────────────────────────────
function FeaturedCard({ project }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]"
      variants={fadeUp}
      custom={0}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Top accent bar */}
      <div
        aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Glow blob */}
      <div
        className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"
        style={{ backgroundColor: project.accent }}
      />

      <div className="relative p-8 md:p-10">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
              >
                <HiSparkles size={11} />
                Featured Project
              </span>
              <span className="rounded-full bg-[var(--color-bg-secondary)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)]">
                {project.domain}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent)] md:text-3xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body — description + highlights side by side on md+ */}
        <div className="mt-6 grid gap-8 md:grid-cols-5">
          <div className="md:col-span-3 flex flex-col gap-6">
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
              {project.description}
            </p>
            {/* Tech tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} accent={project.accent} />
              ))}
            </div>
            <ProjectLinks github={project.github} live={project.live} accent={project.accent} large />
          </div>

          {/* Highlights panel */}
          {project.highlights?.length > 0 && (
            <div className="md:col-span-2">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  Key Highlights
                </p>
                <ul className="flex flex-col gap-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]">
                      <HiCheckCircle
                        size={16}
                        className="mt-px flex-shrink-0"
                        style={{ color: project.accent }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Regular card ────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-colors duration-300 hover:border-[var(--color-accent)]/30"
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Top accent bar */}
      <div
        className="h-0.5 w-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
      />

      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ backgroundColor: project.accent }}
      />

      <div className="relative flex flex-1 flex-col p-6">
        {/* Domain badge */}
        <span className="mb-3 self-start rounded-full bg-[var(--color-bg-secondary)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-secondary)] border border-[var(--color-border)]">
          {project.domain}
        </span>

        <h3 className="text-lg font-bold text-[var(--color-text-primary)] transition-colors duration-200 group-hover:text-[var(--color-accent)]">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} accent={project.accent} />
          ))}
        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-[var(--color-border)]" />

        <ProjectLinks github={project.github} live={project.live} accent={project.accent} />
      </div>
    </motion.div>
  )
}

// ─── Section ─────────────────────────────────────────────────────────────────
export default function Projects() {
  const featured = projectsData.filter((p) => p.featured)
  const regular  = projectsData.filter((p) => !p.featured)

  return (
    <Section id="projects">
      <SectionHeading
        title="Projects"
        subtitle="Things I've built — from full-stack platforms to ML systems."
      />

      <motion.div
        className="flex flex-col gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {/* Featured projects — full width */}
        {featured.map((project) => (
          <FeaturedCard key={project.title} project={project} />
        ))}

        {/* Regular projects — 2-col grid */}
        {regular.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {regular.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i + featured.length} />
            ))}
          </div>
        )}
      </motion.div>
    </Section>
  )
}
