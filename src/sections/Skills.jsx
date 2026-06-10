import { motion } from 'framer-motion'
import {
  SiPython, SiCplusplus, SiC, SiJavascript,
  SiReact, SiFlask, SiTailwindcss,
  SiMysql, SiSqlite, SiMongodb,
  SiGit, SiGithub,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { HiCode, HiViewGrid, HiDatabase } from 'react-icons/hi'
import { HiWrenchScrewdriver } from 'react-icons/hi2'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { skillsData } from '@/data/config'
import { fadeUp, staggerContainer } from '@/utils/animations'

const categoryIcons = {
  code:     HiCode,
  layers:   HiViewGrid,
  database: HiDatabase,
  tools:    HiWrenchScrewdriver,
}

const iconMap = {
  SiPython, SiCplusplus, SiC, SiJavascript,
  SiReact, SiFlask, SiTailwindcss,
  SiMysql, SiSqlite, SiMongodb,
  SiGit, SiGithub, VscVscode,
}

function getSkillIcon(iconName) {
  return iconMap[iconName] ?? null
}

const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

const chipVariants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: (i) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.3, delay: i * 0.06, ease: 'easeOut' },
  }),
}

function SkillChip({ skill, index }) {
  const Icon = getSkillIcon(skill.icon)

  return (
    <motion.div
      className="group relative flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2.5 cursor-default select-none transition-all duration-300 hover:border-transparent hover:shadow-lg"
      style={{ '--skill-color': skill.color }}
      variants={chipVariants}
      custom={index}
      whileHover={{ y: -3, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {/* Hover glow border */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `0 0 0 1px ${skill.color}60, 0 4px 20px ${skill.color}20` }}
      />

      {/* Icon */}
      {Icon && (
        <Icon
          size={18}
          className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ color: skill.color }}
        />
      )}

      {/* Label */}
      <span className="text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 group-hover:text-[var(--color-text-primary)]">
        {skill.name}
      </span>

      {/* Bottom shimmer line on hover */}
      <div
        className="absolute bottom-0 left-4 right-4 h-px rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-300"
        style={{ backgroundColor: skill.color }}
      />
    </motion.div>
  )
}

function CategoryCard({ category, icon, items, index }) {
  const CatIcon = categoryIcons[icon]

  return (
    <motion.div
      className="group relative flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 transition-colors duration-300 hover:border-[var(--color-accent)]/30"
      variants={cardVariants}
      custom={index}
    >
      {/* Subtle top glow on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Category header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20">
          {CatIcon && <CatIcon size={18} className="text-[var(--color-accent)]" />}
        </div>
        <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          {category}
        </h3>
      </div>

      {/* Skill chips */}
      <motion.div
        className="flex flex-wrap gap-2.5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {items.map((skill, i) => (
          <SkillChip key={skill.name} skill={skill} index={i} />
        ))}
      </motion.div>

      {/* Item count badge */}
      <div className="mt-5 flex items-center justify-end">
        <span className="rounded-full bg-[var(--color-bg-secondary)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-text-secondary)] border border-[var(--color-border)]">
          {items.length} {items.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const totalSkills = skillsData.reduce((sum, cat) => sum + cat.items.length, 0)

  return (
    <Section id="skills" className="bg-[var(--color-bg-secondary)] !max-w-full">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Skills & Technologies"
          subtitle={`${totalSkills} technologies across ${skillsData.length} categories — and always learning more.`}
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {skillsData.map(({ category, icon, items }, i) => (
            <CategoryCard
              key={category}
              category={category}
              icon={icon}
              items={items}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
