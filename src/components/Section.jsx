// Converts a kebab-case id to a human-readable aria-label
// e.g. "coding-profiles" → "Coding Profiles"
function toLabel(id = '') {
  return id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function Section({ id, className = '', children, ariaLabel }) {
  return (
    <section
      id={id}
      aria-label={ariaLabel ?? toLabel(id)}
      className={`w-full px-6 py-20 mx-auto max-w-6xl ${className}`}
    >
      {children}
    </section>
  )
}
