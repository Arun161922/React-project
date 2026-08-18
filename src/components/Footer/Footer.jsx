import { Facebook, Twitter, Instagram, Linkedin, Stethoscope } from 'lucide-react'
import Button from '../common/Button'

const columns = [
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Blog'],
  },
  {
    title: 'Features',
    links: ['Health Apps', 'Messaging', 'Dashboard', 'Prescriptions'],
  },
  {
    title: 'Solutions',
    links: ['For Clinics', 'For Patients', 'For Accountants', 'Pricing'],
  },
]

const socials = [Facebook, Twitter, Instagram, Linkedin]

export default function Footer() {
  return (
    <footer id="contact" className="bg-footer text-white/80">
      <div className="container-app section-py">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s Connect with us
          </h2>
          <div className="flex gap-3">
            <Button as="a" href="#book" variant="primary">
              Get Started
            </Button>
            <Button as="a" href="#contact" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-ink">
              Contact Us
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                <Stethoscope size={18} />
              </span>
              Medicare
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Subscribe our newsletter for upcoming updates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex max-w-xs overflow-hidden rounded-full bg-white/10"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-primary-dark"
              >
                Subscribe
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#home" className="text-sm text-white/60 transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Medicare. All rights reserved.</p>
          <div className="flex gap-4">
            {socials.map((Icon, i) => (
              <a
                key={i}
                href="#home"
                aria-label="social link"
                className="text-white/60 transition hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
