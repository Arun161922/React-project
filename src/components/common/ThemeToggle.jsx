import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-primary hover:text-primary dark:border-white/20 dark:text-white dark:hover:border-primary-light dark:hover:text-primary-light ${className}`}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}
