const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-soft',
  dark: 'bg-ink text-white hover:bg-black',
  outline: 'border border-ink/20 text-ink hover:bg-ink hover:text-white',
  white: 'bg-white text-primary hover:bg-white/90',
}

export default function Button({
  children,
  variant = 'primary',
  as = 'button',
  className = '',
  ...props
}) {
  const Comp = as
  return (
    <Comp
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )
}
