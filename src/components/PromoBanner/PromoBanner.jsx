import { motion } from 'framer-motion'
import Button from '../common/Button'
import { images } from '../../data/images'

export default function PromoBanner() {
  return (
    <section className="section-py">
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-xl3 bg-gradient-to-r from-primary to-primary-light px-8 py-14 text-center sm:px-16 lg:flex-row lg:text-left"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Bring your customer services to the next level of excellence
            </h2>
            <Button as="a" href="#book" variant="white" className="mt-6">
              Book a Doctor
            </Button>
          </div>

          <motion.img
            src={images.promoTeam}
            loading="lazy"
            decoding="async"
            alt="Medical team"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="h-32 w-32 shrink-0 rounded-full border-4 border-white/30 object-cover shadow-soft sm:h-40 sm:w-40"
          />
        </motion.div>
      </div>
    </section>
  )
}
