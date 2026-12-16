export default function ListingsToolbar({ data }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <div className="flex rounded-lg bg-[#f3f3f3] p-[3px]">
          <span className="flex h-[34px] w-[36px] items-center justify-center rounded-md bg-white shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="#111"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" /><rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>
          </span>
          <span className="flex h-[34px] w-[36px] items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="#999"><rect x="1" y="2" width="14" height="5" rx="1" /><rect x="1" y="9" width="14" height="5" rx="1" /></svg>
          </span>
        </div>
        <div className="flex h-[40px] items-center gap-2 rounded-lg bg-[#f3f3f3] px-3 text-[15px] text-[#111]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round"><path d="M8 4v16M8 4 4 8M8 4l4 4M16 20V4M16 20l-4-4M16 20l4-4" /></svg>
          <span>{data.sort}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.6" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
        </div>
      </div>
      <div className="flex h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#f3f3f3] px-3 text-[15px] text-[#111]">
        <span className="hidden sm:inline">{data.save}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
      </div>
    </div>
  )
}
