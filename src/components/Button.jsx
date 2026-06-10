import { motion } from 'framer-motion'

export default function Button({ children, variant = 'primary', className = '', href, ...props }) {
  const base = 'relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer overflow-hidden select-none'

  const variants = {
    primary: `
      text-white
      bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-3)] to-[var(--color-accent-2)]
      bg-[length:200%_auto] shimmer-btn
      hover:shadow-[0_0_24px_rgba(124,109,255,0.5)]
      active:scale-95
    `,
    outline: `
      glass border border-[var(--color-accent)]/40
      text-[var(--color-accent)]
      hover:border-[var(--color-accent)]
      hover:bg-[var(--color-accent)]/10
      hover:shadow-[0_0_16px_rgba(124,109,255,0.25)]
      active:scale-95
    `,
    ghost: `
      text-[var(--color-text-secondary)]
      hover:text-[var(--color-text-primary)]
      hover:bg-white/5
      active:scale-95
    `,
  }

  const Comp = motion.button

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <Comp
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </Comp>
  )
}
