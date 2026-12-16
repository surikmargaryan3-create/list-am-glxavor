export default function Breadcrumbs({ items }) {
  return (
    <div className="flex items-center gap-2 text-[13px] text-[#8c8c8c]">
      {items.map((t, i) => (
        <span key={t} className="flex items-center gap-2">
          {i > 0 && <span>›</span>}
          <span>{t}</span>
        </span>
      ))}
    </div>
  )
}
