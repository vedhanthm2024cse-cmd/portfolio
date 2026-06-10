import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Hero is eager — it's above the fold and must paint immediately
import Hero from '@/sections/Hero'

// Everything below the fold is lazy-loaded
const About         = lazy(() => import('@/sections/About'))
const Skills        = lazy(() => import('@/sections/Skills'))
const Projects      = lazy(() => import('@/sections/Projects'))
const Education     = lazy(() => import('@/sections/Education'))
const CodingProfiles = lazy(() => import('@/sections/CodingProfiles'))
const Contact       = lazy(() => import('@/sections/Contact'))

// Minimal section skeleton — shown during lazy chunk download
function SectionFallback() {
  return (
    <div
      className="w-full px-6 py-20"
      aria-hidden="true"
      role="presentation"
    >
      <div className="mx-auto max-w-6xl space-y-4 animate-pulse">
        <div className="mx-auto h-8 w-48 rounded-xl bg-white/5" />
        <div className="mx-auto h-4 w-72 rounded-lg bg-white/3" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-white/3" />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Loader ─────────────────────────────────────────────────────────────────
function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start    = performance.now()
    const duration = 1400

    const tick = (now) => {
      const p = Math.min(((now - start) / duration) * 100, 100)
      setProgress(p)
      if (p < 100) requestAnimationFrame(tick)
      else setTimeout(onDone, 180)
    }
    requestAnimationFrame(tick)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8"
      style={{ background: 'var(--color-bg-primary)' }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      role="status"
      aria-label="Loading portfolio"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-extrabold gradient-text tracking-tight"
        aria-hidden="true"
      >
        &lt;Vedhanth /&gt;
      </motion.div>

      <div
        className="w-48 h-0.5 rounded-full overflow-hidden bg-white/5"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Loading ${Math.round(progress)}%`}
      >
        <motion.div
          className="h-full loader-bar rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <motion.p
        className="text-xs font-mono tracking-widest text-[var(--color-text-secondary)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        aria-hidden="true"
      >
        {Math.round(progress)}%
      </motion.p>
    </motion.div>
  )
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true)

  // Respect prefers-reduced-motion — skip loader entirely
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) setLoading(false)
  }, [])

  return (
    <>
      {/* Fixed decorative mesh — hidden from AT */}
      <div className="mesh-bg" aria-hidden="true" role="presentation" />

      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          className="min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <Navbar />

          <main id="main-content" tabIndex={-1}>
            {/* Hero — eagerly loaded, no Suspense needed */}
            <Hero />

            {/* Below-fold sections — lazy loaded with skeleton fallback */}
            <Suspense fallback={<SectionFallback />}>
              <About />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Skills />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Projects />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Education />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <CodingProfiles />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  )
}
