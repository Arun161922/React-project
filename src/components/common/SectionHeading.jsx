import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, center = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className={`${center ? 'text-center mx-auto' : ''} max-w-2xl mb-12 ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-ink dark:text-white">{title}</h2>
    </motion.div>
  )
}
