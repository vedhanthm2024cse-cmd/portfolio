import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/Button'
import { aboutData, siteConfig } from '@/data/config'
import { fadeUp, slideInLeft, slideInRight, staggerContainer } from '@/utils/animations'

function useCountUp(target, duration = 1500, startOnView = true) {
  const [count, setCount]       = useState(0)
  const [started, setStarted]   = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!startOnView) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started, startOnView])

  useEffect(() => {
    if (!started) return
    const numeric = parseInt(target)
    if (isNaN(numeric)) { setCount(target); return }
    const step = numeric / (duration / 16)
    let cur = 0
    const timer = setInterval(() => {
      cur = Math.min(cur + step, numeric)
      setCount(Math.round(cur))
      if (cur >= numeric) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

function StatCard({ label, value, index }) {
  const numeric = parseInt(value)
  const suffix  = isNaN(numeric) ? '' : value.replace(String(numeric), '')
  const { count, ref } = useCountUp(isNaN(numeric) ? value : numeric)

  return (
    <motion.div
      ref={ref}
      className="glass-card gradient-border noise relative rounded-2xl p-6 text-center overflow-hidden group"
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(124,109,255,0.12), transparent 70%)' }}
      />
      <p className="text-4xl font-black gradient-text">
        {typeof count === 'number' ? `${count}${suffix}` : count}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-widest text-[var(--color-text-secondary)]">
        {label}
      </p>
    </motion.div>
  )
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        title="About Me"
        subtitle="Second-year CSE student · Placement-ready · Open to internships & full-time roles."
      />

      <div className="flex flex-col gap-14 md:flex-row md:items-center">

        {/* Avatar */}
        <motion.div
          className="mx-auto flex-shrink-0"
          variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          <div className="relative h-60 w-60">
            {/* Spinning gradient ring */}
            <div aria-hidden="true" role="presentation" className="absolute inset-0 rounded-2xl spin-slow"
              style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-3), var(--color-accent-2))', padding: '2px' }}
            >
              <div className="h-full w-full rounded-2xl bg-[var(--color-bg-primary)]" />
            </div>

            {/* Inner content */}
            <div className="absolute inset-[3px] rounded-2xl glass-card overflow-hidden flex items-center justify-center">
              <span className="text-7xl select-none">👨‍💻</span>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-3 -right-3 flex items-center gap-1.5 rounded-full glass border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 shadow-lg"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400">Open to Work</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          className="flex flex-col gap-5"
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          {aboutData.bio.map((para, i) => (
            <motion.p
              key={i}
              className="text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base"
              variants={slideInRight}
              custom={i}
            >
              {para}
            </motion.p>
          ))}


          <motion.div
            className="mt-2 flex flex-wrap gap-3"
            variants={fadeUp} custom={aboutData.bio.length}
          >
            <Button href={siteConfig.resumeUrl}>Download Resume ↗</Button>
            <Button variant="outline" href="#contact">Contact Me</Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
      >
        {aboutData.stats.map(({ label, value }, i) => (
          <StatCard key={label} label={label} value={value} index={i} />
        ))}
      </motion.div>
    </Section>
  )
}
