export default function SearchRow() {
  return (
    <div className="mt-2 flex gap-3">
      <div className="flex h-14 shrink-0 items-center gap-3 rounded-xl bg-[#dcebff] px-6 text-[16px] font-medium text-[#0a6cff]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h10M4 17h6" /></svg>
        <span className="hidden sm:inline">Բաժիններ</span>
      </div>
      <div className="flex h-14 flex-1 items-center gap-3 rounded-xl border border-[#e6e6e6] bg-[#f3f3f3] px-4">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9a9a9a" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <span className="flex-1 text-[16px] text-[#8c8c8c]">Որոնում</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#0a6cff"><path d="M9 4 7.5 6H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.5L15 4H9Zm3 4.5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" /></svg>
      </div>
    </div>
  )
}
