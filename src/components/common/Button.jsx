export default function Button({ variant = 'primary', className = '', children, ...props }) {
  const styles = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    light: 'bg-surface text-ink hover:bg-line',
    outline: 'border border-line text-ink hover:bg-surface',
  }
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
