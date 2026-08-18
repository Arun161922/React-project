import { motion } from 'framer-motion'
import Button from '../common/Button'

export default function ConsultCTA() {
  return (
    <section id="book" className="section-py" aria-labelledby="book-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="container-app text-center"
      >
        <p id="book-heading" className="mx-auto max-w-2xl text-lg font-medium text-ink dark:text-white sm:text-xl">
          Patients can consult with healthcare providers from the comfort of
          their homes,{' '}
          <span className="text-muted dark:text-white/60">
            eliminating travel time and costs. Reduced waiting times.
          </span>
        </p>
        <Button as="a" href="#contact" variant="primary" className="mt-8">
          Book a Doctor
        </Button>
      </motion.div>
    </section>
  )
}
