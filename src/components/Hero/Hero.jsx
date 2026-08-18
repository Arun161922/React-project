import { motion } from 'framer-motion'
import { Phone, PhoneOff, Star } from 'lucide-react'
import Button from '../common/Button'
import Badge from '../common/Badge'
import { images } from '../../data/images'

export default function Hero() {
  return (
    <section id="home" className="section-py overflow-hidden">
      <div className="container-app grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-xl3 bg-blush p-8 dark:bg-primary/10 sm:p-12"
        >
          <Badge>Best Medical Service in Cebu</Badge>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink dark:text-white sm:text-5xl">
            Get Premium medical care for your best health
          </h1>

          <p className="mt-5 max-w-md text-base text-muted dark:text-white/60">
            Consultation are open to every people around the world discuss what
            you feel to specialized doctor whenever needed.
          </p>

          <div className="mt-8 flex items-center gap-5">
            <Button as="a" href="#book" variant="primary">
              Book a Doctor
            </Button>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {images.avatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Happy customer ${i + 1}`}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="text-xs">
                <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="font-medium text-muted dark:text-white/60">Happy customer</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex items-center justify-center rounded-xl3 bg-lavender p-8 dark:bg-primary/20 sm:p-12"
        >
          <img
            src={images.heroDoctor}
            alt="Doctor providing medical consultation"
            className="h-72 w-56 rounded-xl2 object-cover object-top shadow-soft sm:h-96 sm:w-72"
          />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft dark:bg-surface-dark sm:left-6"
          >
            <img
              src={images.drThomas}
              alt="Dr. Thomas"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="text-xs">
              <p className="font-semibold text-ink dark:text-white">Dr. Thomas</p>
              <p className="text-muted dark:text-white/50">Calling...</p>
            </div>
            <div className="ml-2 flex gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <Phone size={14} />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white">
                <PhoneOff size={14} />
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
