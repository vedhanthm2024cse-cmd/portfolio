import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      className="mb-14 text-center"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>

      {subtitle && (
        <motion.p
          className="mt-4 text-sm text-[var(--color-text-secondary)] md:text-base max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Animated expanding line */}
      <div className="mt-5 flex items-center justify-center gap-2">
        <motion.div
          className="h-px rounded-full bg-gradient-to-r from-transparent to-[var(--color-accent)]"
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        <motion.div
          className="h-2 w-2 rounded-full bg-[var(--color-accent)] glow-accent-sm"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35, type: 'spring' }}
        />
        <motion.div
          className="h-px rounded-full bg-gradient-to-l from-transparent to-[var(--color-accent)]"
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </div>
    </motion.div>
  )
}
