import { Phone } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Card from '../common/Card'
import { images } from '../../data/images'

const consultants = [
  { name: 'Miles', role: 'Medical Specialist', photo: images.consultants[0] },
  { name: 'Nguyen', role: 'Chief Consultant', photo: images.consultants[1] },
  { name: 'Flores', role: 'Senior Consultant', photo: images.consultants[2] },
]

export default function Consultants() {
  return (
    <section id="about" className="section-py bg-surface dark:bg-surface-dark">
      <div className="container-app">
        <SectionHeading title="Collaborate with our best consultant by online" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {consultants.map((c, i) => (
            <Card key={c.name} delay={i * 0.1} className="text-center">
              <img
                src={c.photo}
                loading="lazy"
                decoding="async"
                alt={c.name}
                className="mx-auto mb-4 h-20 w-20 rounded-full object-cover"
              />
              <h3 className="text-base font-semibold text-ink dark:text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-muted dark:text-white/60">
                Offer program focused on preventive care, nutrition, and mental health.
              </p>
              <button
                className="mx-auto mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary hover:text-white"
                aria-label={`Call ${c.name}`}
              >
                <Phone size={16} />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
