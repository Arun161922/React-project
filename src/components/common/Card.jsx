import { motion } from 'framer-motion'

export default function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className={`rounded-xl3 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-soft dark:bg-surface-dark dark:shadow-none dark:ring-1 dark:ring-white/10 ${className}`}
    >
      {children}
    </motion.div>
  )
}
