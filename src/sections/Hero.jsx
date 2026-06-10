import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Button from '@/components/Button'
import { siteConfig } from '@/data/config'
import { fadeUp, blurIn } from '@/utils/animations'
import { useTypingEffect } from '@/hooks/useTypingEffect'

const roles = [
  'Full Stack Developer',
  'ML Enthusiast',
  'Data Analyst',
  'Problem Solver',
]

const socials = [
  { icon: FiGithub,   href: siteConfig.github,                    label: 'GitHub' },
  { icon: FiLinkedin, href: siteConfig.linkedin,                  label: 'LinkedIn' },
  { icon: FiMail,     href: `mailto:${siteConfig.email}`,         label: 'Email' },
]

const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 1,
  duration: Math.random() * 6 + 5,
  delay: Math.random() * 4,
}))

// Floating code snippets in background
const floatingSnippets = [
  { text: 'const future = await build()',  x: '8%',  y: '18%', delay: 0    },
  { text: 'git commit -m "shipped 🚀"',    x: '72%', y: '12%', delay: 1.2  },
  { text: 'import { passion } from "me"',  x: '80%', y: '68%', delay: 0.6  },
  { text: 'while(alive) { learn() }',      x: '4%',  y: '75%', delay: 1.8  },
]

export default function Hero() {
  const typed = useTypingEffect(roles, { typeSpeed: 75, deleteSpeed: 40, pauseMs: 2000 })

  // Mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 })
  const orb1X = useTransform(springX, [-0.5, 0.5], [-30, 30])
  const orb1Y = useTransform(springY, [-0.5, 0.5], [-20, 20])
  const orb2X = useTransform(springX, [-0.5, 0.5], [20, -20])
  const orb2Y = useTransform(springY, [-0.5, 0.5], [15, -15])

  const sectionRef = useRef(null)
  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Hero — Introduction"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* ── Parallax orbs ─────────────────────────────────────────────── */}
      <motion.div
        className="pointer-events-none absolute h-[600px] w-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,109,255,0.18) 0%, transparent 70%)',
          top: '5%', left: '10%', x: orb1X, y: orb1Y,
          filter: 'blur(60px)',
        }}
      />
      <motion.div
        className="pointer-events-none absolute h-[400px] w-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)',
          bottom: '10%', right: '8%', x: orb2X, y: orb2Y,
          filter: 'blur(60px)',
        }}
      />
      <div
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 70%)',
          top: '55%', left: '55%',
          filter: 'blur(50px)',
        }}
      />

      {/* ── Floating particles ──────────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true" role="presentation">
        {particles.map(({ id, x, y, size, duration, delay }) => (
          <motion.div
            key={id}
            className="absolute rounded-full bg-[var(--color-accent)]"
            style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, opacity: 0.35 }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* ── Floating code snippets ──────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" role="presentation">
        {floatingSnippets.map(({ text, x, y, delay }) => (
          <motion.div
            key={text}
            className="absolute font-mono text-xs text-[var(--color-accent)]/20"
            style={{ left: x, top: y }}
            animate={{ y: [0, -10, 0], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 7, delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-14 md:flex-row md:items-center md:justify-between">

        {/* Left — text */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left md:max-w-[54%]">

          <motion.div
            className="mb-4 flex items-center gap-2 rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/8 px-4 py-1.5"
            variants={blurIn} initial="hidden" animate="visible" custom={0}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-[var(--color-text-secondary)] tracking-wider">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            variants={blurIn} initial="hidden" animate="visible" custom={1}
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text text-glow">{siteConfig.name}</span>
          </motion.h1>

          {/* Typing animation */}
          <motion.div
            className="mt-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text-secondary)] sm:text-2xl"
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
          >
            <span className="text-[var(--color-accent)]">→</span>
            <span className="min-w-[14ch] text-left">{typed}</span>
            <motion.span
              className="h-6 w-0.5 rounded-full bg-[var(--color-accent)]"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.85, repeat: Infinity }}
            />
          </motion.div>

          <motion.p
            className="mt-5 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base max-w-lg"
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
          >
            {siteConfig.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
          >
            <Button href={siteConfig.resumeUrl}>
              Download Resume ↗
            </Button>
            <Button variant="outline" href="#contact">
              Get In Touch
            </Button>
          </motion.div>

          {/* Socials */}
          <motion.div
            className="mt-8 flex items-center gap-1"
            variants={fadeUp} initial="hidden" animate="visible" custom={5}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)] glass"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.93 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right — Glassmorphism code card */}
        <motion.div
          className="w-full md:max-w-[420px]"
          initial={{ opacity: 0, x: 50, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="glass-card noise relative rounded-2xl p-6 font-mono text-sm shadow-2xl"
            whileHover={{ y: -6, rotateX: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            {/* Top gradient bar */}
            <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[var(--color-accent)]/60 to-transparent" />

            {/* Window controls */}
            <div className="mb-5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="ml-2 flex-1 rounded bg-white/5 px-3 py-0.5 text-center text-[10px] text-[var(--color-text-secondary)]">
                developer.js
              </div>
            </div>

            {/* Line numbers + code */}
            <div className="space-y-1 text-[13px] leading-6">
              {[
                <><span className="text-purple-400">const</span> <span className="text-blue-300">developer</span> <span className="text-white/60">=</span> <span className="text-white/80">{'{'}</span></>,
                <><span className="text-white/40 mr-3">1</span><span className="text-sky-400">  name</span><span className="text-white/60">:</span> <span className="text-emerald-400">&quot;{siteConfig.name}&quot;</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">2</span><span className="text-sky-400">  college</span><span className="text-white/60">:</span> <span className="text-emerald-400">&quot;Sri Eshwar CE&quot;</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">3</span><span className="text-sky-400">  batch</span><span className="text-white/60">:</span> <span className="text-orange-300">2028</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">4</span><span className="text-sky-400">  focus</span><span className="text-white/60">:</span> <span className="text-white/80">[</span></>,
                <><span className="text-white/40 mr-3">5</span><span className="text-emerald-400">    &quot;Full Stack Dev&quot;</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">6</span><span className="text-emerald-400">    &quot;Machine Learning&quot;</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">7</span><span className="text-emerald-400">    &quot;Data Analytics&quot;</span></>,
                <><span className="text-white/40 mr-3">8</span><span className="text-white/80">  ]</span><span className="text-white/60">,</span></>,
                <><span className="text-white/40 mr-3">9</span><span className="text-sky-400">  openToWork</span><span className="text-white/60">:</span> <span className="text-orange-300">true</span></>,
                <><span className="text-white/80">{'}'}</span></>
              ].map((line, i) => (
                <motion.div
                  key={i}
                  className="flex"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.3 }}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            {/* Blinking cursor at end */}
            <motion.div
              className="mt-1 h-4 w-2 rounded-sm bg-[var(--color-accent)]"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
        animate={{ y: [0, 9, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      >
        <span className="text-[10px] font-medium tracking-widest uppercase">Scroll</span>
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-current p-1">
          <motion.div
            className="h-1.5 w-0.5 rounded-full bg-current"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </div>
      </motion.a>
    </section>
  )
}
