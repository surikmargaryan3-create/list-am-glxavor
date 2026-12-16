const badges = ['Բոլորը', 'Թոփ', 'Շտապ', 'Նոր']

export default function SearchFilters() {
  return (
    <div className="mt-2 flex items-center justify-between gap-2">
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
        {badges.map((b, i) => (
          <span key={b} className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${i === 0 ? 'bg-brand text-white' : 'bg-surface text-ink'}`}>{b}</span>
        ))}
      </div>
      <span className="rounded-lg border border-line bg-white px-2 py-1 text-xs">Լռելյայն</span>
    </div>
  )
}
