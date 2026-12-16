export default function Pagination({ data }) {
  return (
    <nav className="mt-6 flex items-center justify-center gap-1 py-4 text-[15px]">
      {data.pages.map((p) => (
        <span key={p} className={`flex h-10 min-w-[40px] items-center justify-center rounded-lg px-2 ${p === data.current ? 'bg-[#f0f0f0] font-semibold' : 'text-[#222]'}`}>{p}</span>
      ))}
      <span className="px-3 text-[#222]">{data.next}</span>
    </nav>
  )
}
