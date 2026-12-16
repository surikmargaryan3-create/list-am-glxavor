const colors = {
  'Թոփ': 'bg-amber-400 text-ink',
  'Շտապ': 'bg-red-500 text-white',
  'Նոր': 'bg-emerald-500 text-white',
}

export default function ProductBadge({ children }) {
  if (!children) return null
  return (
    <span className={`absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${colors[children] || 'bg-brand text-white'}`}>
      {children}
    </span>
  )
}
