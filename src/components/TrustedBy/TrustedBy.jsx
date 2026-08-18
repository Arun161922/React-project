import { motion } from 'framer-motion'

const companies = ['Innovate', 'Fusion', 'Pinnacle', 'Innovate', 'React', 'Pixel']

export default function TrustedBy() {
  return (
    <section className="section-py">
      <div className="container-app text-center">
        <h2 className="mx-auto max-w-2xl text-2xl font-bold text-ink dark:text-white sm:text-3xl">
          Trusted by 100+ Global top company connect with us
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((name, i) => (
            <motion.div
              key={`${name}-${i}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-sm font-semibold text-ink/30 grayscale transition hover:text-ink/60 dark:text-white/25 dark:hover:text-white/50"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
