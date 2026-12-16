export default function SearchBar() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8a94a3" strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
      </svg>
      <span className="w-full text-sm text-muted">Որոնել ամբողջ կայքում</span>
    </div>
  )
}
