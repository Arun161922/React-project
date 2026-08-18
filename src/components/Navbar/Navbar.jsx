import { useEffect, useState } from 'react'
import { Menu, X, Stethoscope } from 'lucide-react'
import Button from '../common/Button'
import ThemeToggle from '../common/ThemeToggle'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#features' },
  { label: 'Blog', href: '#blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-card backdrop-blur dark:bg-ink/90'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-app flex items-center justify-between py-5" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-2 text-lg font-bold text-ink dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
            <Stethoscope size={18} aria-hidden="true" />
          </span>
          Medicare
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-primary dark:text-white/70 dark:hover:text-primary-light"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button as="a" href="#contact" variant="outline" className="px-5 py-2.5 dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-ink">
            Contact Us
          </Button>
          <Button as="a" href="#book" variant="dark" className="px-5 py-2.5">
            Get Started
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="text-ink dark:text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-white px-5 pb-6 pt-4 dark:border-white/10 dark:bg-surface-dark md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm font-medium text-ink/80 hover:text-primary dark:text-white/70 dark:hover:text-primary-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <Button as="a" href="#contact" variant="outline" className="dark:border-white/20 dark:text-white">
              Contact Us
            </Button>
            <Button as="a" href="#book" variant="dark">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
