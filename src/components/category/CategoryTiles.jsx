// Կատեգորիաների ժապավեն՝ անունը քառակուսու ներսում (վերևի ձախում), նկարը՝ ներքևի աջում։
// Եթե imageUrl-ը դատարկ է՝ քառակուսին ամբողջովին սպիտակ է (միայն անունով)։
export default function CategoryTiles({ tiles }) {
  return (
    <div className="relative">
      <div className="no-scrollbar flex gap-[10px] overflow-x-auto">
        {tiles.map((t) => (
          <div
            key={t.id}
            className={`relative h-[120px] w-[190px] shrink-0 overflow-hidden rounded-2xl ${t.imageUrl ? 'bg-[#f4f4f4]' : 'bg-white'}`}
          >
            <div className="absolute left-3 top-3 z-10 max-w-[112px] text-[13px] font-medium leading-[18px] text-[#111]">
              {t.label}
            </div>
            {t.imageUrl && (
              <img
                src={t.imageUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute bottom-0 right-0 h-[88%] w-[72%] object-contain object-bottom-right mix-blend-multiply"
              />
            )}
          </div>
        ))}
      </div>
      <span className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md lg:flex">→</span>
    </div>
  )
}
