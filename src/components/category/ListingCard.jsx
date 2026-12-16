import ImagePlaceholder from '../common/ImagePlaceholder.jsx'

// Սա ստատիկ քարտ է՝ սեղմելիս ոչինչ չի լինում
export default function ListingCard({ item }) {
  return (
    <article className={`min-w-0 rounded-2xl p-1.5 ${item.highlighted ? 'bg-[#fffaee]' : ''}`}>
      <div className="relative aspect-[264/232] w-full overflow-hidden rounded-2xl bg-[#ececec]">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        ) : (
          <ImagePlaceholder />
        )}
        <svg className="absolute right-2.5 top-2.5" width="26" height="26" viewBox="0 0 24 24" fill="rgba(255,255,255,.95)" stroke="rgba(0,0,0,.08)" strokeWidth="1"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
        {item.badge && (
          <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-lg bg-[#ffa800] px-2.5 py-1 text-[13px] font-semibold text-[#2a1a00]">
            <span>🔥</span>{item.badge}
          </span>
        )}
      </div>
      <div className="px-1 pb-1.5 pt-3">
        <div className={`line-clamp-3 text-[15px] leading-5 ${item.visited ? 'text-[#0a6cff]' : 'text-[#111]'}`}>{item.title}</div>
        {item.meta && <div className="mt-1 text-[13px] text-[#8c8c8c]">{item.meta}</div>}
        <div className="mt-1 text-[13px] text-[#8c8c8c]">{item.location}</div>
      </div>
    </article>
  )
}
