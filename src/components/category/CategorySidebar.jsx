export default function CategorySidebar({ data }) {
  return (
    <aside className="hidden w-[280px] shrink-0 lg:block">
      <div className="text-[15px] font-semibold text-[#111]">{data.title}</div>
      <ul className="mt-1 pl-3">
        {data.items.map((t) => <li key={t} className="py-[3px] text-[15px] leading-6 text-[#222]">{t}</li>)}
      </ul>
      <div className="mt-8 text-[15px] font-semibold text-[#111]">{data.regionLabel}</div>
      <div className="mt-3 flex h-14 items-center justify-between rounded-xl bg-[#f3f3f3] px-4 text-[15px] text-[#8c8c8c]">
        <span>{data.regionPlaceholder}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.4" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <div className="mt-5 flex items-start gap-3">
        <span className="mt-1 flex h-[18px] w-[34px] shrink-0 items-center rounded-full bg-[#e2e2e2] px-[2px]"><i className="block h-[14px] w-[14px] rounded-full bg-white shadow" /></span>
        <span className="text-[15px] leading-6 text-[#222]">{data.unseenLabel}</span>
      </div>
    </aside>
  )
}
