import { motion } from 'framer-motion'
import { CheckCircle2, MapPin } from 'lucide-react'
import Button from '../common/Button'
import { images } from '../../data/images'

const features = [
  'Personalized Health Assessments',
  'Patient Education',
  'Integration with Pharmacy Services',
  '48-hour Health Assistant',
  'Emergency Consultant Feature',
  'Health Tracking',
]

export default function MapFeatures() {
  return (
    <section className="section-py bg-surface dark:bg-surface-dark" aria-labelledby="map-features-heading">
      <div className="container-app grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative h-80 overflow-hidden rounded-xl3 sm:h-96"
        >
          <img
            src={images.clinicMap}
            loading="lazy"
            decoding="async"
            alt="Modern hospital building"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/10" />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft dark:bg-surface-dark">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
              <MapPin size={16} />
            </span>
            <div className="text-xs">
              <p className="font-semibold text-ink">Nearby Clinic</p>
              <Button as="button" variant="primary" className="mt-1 px-3 py-1.5 text-[11px]">
                Book Appointment
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 id="map-features-heading" className="text-3xl font-bold text-ink dark:text-white sm:text-4xl">
            Additional Medical Features
          </h2>
          <p className="mt-3 text-sm text-muted dark:text-white/60">
            Offer programs focused on preventive care, nutrition, and mental
            health, integrated wellness programs.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink/80 dark:text-white/70">
                <CheckCircle2 size={16} className="shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>

          <Button as="a" href="#book" variant="primary" className="mt-8">
            Book Now
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
