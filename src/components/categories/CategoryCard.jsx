export default function CategoryCard({ item }) {
  return (
    <a href={`#${item.id}`} className="flex w-[84px] shrink-0 flex-col items-center gap-1.5 sm:w-auto">
      <span className="flex h-14 w-full items-center justify-center overflow-hidden rounded-xl text-2xl" style={{ background: item.color }}>
        {item.imageUrl ? <img src={item.imageUrl} alt={item.label} className="h-full w-full object-cover" /> : item.icon}
      </span>
      <span className="text-center text-[11px] font-medium leading-tight text-ink">{item.label}</span>
    </a>
  )
}
