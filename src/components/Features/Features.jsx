import { ArrowUpRight, ClipboardList, Globe } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Card from '../common/Card'
import { images } from '../../data/images'

export default function Features() {
  return (
    <section id="features" className="section-py bg-surface dark:bg-surface-dark">
      <div className="container-app">
        <SectionHeading eyebrow="Features" title="Discover Our Benefits & Features" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <div className="mb-5 h-40 overflow-hidden rounded-xl2">
              <img
                src={images.features.mobile}
                alt="Mobile health app on smartphone"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-ink">Mobile Health Apps</h3>
            <p className="mt-2 text-sm text-muted">
              Tools for patients to track symptoms, medications and appointments right from their phone.
            </p>
          </Card>

          <Card delay={0.1} className="lg:col-span-1">
            <div className="mb-5 h-40 overflow-hidden rounded-xl2">
              <img
                src={images.features.messaging}
                alt="Doctor consulting with patient"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-ink">Secure Messaging Systems</h3>
            <p className="mt-2 text-sm text-muted">
              HIPAA-compliant platforms that allow patients to communicate securely with providers.
            </p>
          </Card>

          <Card delay={0.2} className="md:col-span-2 lg:col-span-1">
            <div className="mb-5 h-40 overflow-hidden rounded-xl2">
              <img
                src={images.features.dashboard}
                alt="Healthcare professional using tablet"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-ink">
              Personal Health Dashboard & Appointment Booking
            </h3>
            <p className="mt-2 text-sm text-muted">
              Track vital signs, medications, and appointments in one simple dashboard.
            </p>
          </Card>

          <Card delay={0.1} className="flex flex-col justify-center">
            <ClipboardList className="mb-4 text-primary" size={30} />
            <h3 className="text-base font-semibold text-ink">Online Prescription Services</h3>
            <p className="mt-1 text-sm text-muted">Facilitate easy ordering</p>
          </Card>

          <Card delay={0.2} className="flex flex-col justify-center">
            <Globe className="mb-4 text-primary" size={30} />
            <h3 className="text-base font-semibold text-ink">Online Global Service</h3>
            <p className="mt-1 text-sm text-muted">We provide service from any country</p>
          </Card>

          <Card
            delay={0.3}
            className="flex flex-col justify-between bg-primary text-white shadow-soft"
          >
            <p className="text-lg font-semibold">Explore our more amazing services</p>
            <button className="mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary transition-transform hover:scale-110">
              <ArrowUpRight size={20} />
            </button>
          </Card>
        </div>
      </div>
    </section>
  )
}
