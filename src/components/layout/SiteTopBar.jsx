import { topLinks } from '../../data/categoryPage.js'

export default function SiteTopBar() {
  return (
    <div className="bg-[#121212] text-[13px] text-white">
      <div className="mx-auto flex h-10 w-full max-w-[1140px] items-center justify-between px-3 sm:px-4">
        <div className="flex items-center gap-5">
          <span className="whitespace-nowrap rounded-full bg-[#3a3a3a] px-3 py-1 font-medium">{topLinks.shopButton}</span>
          <span className="hidden whitespace-nowrap md:inline">{topLinks.left[0]}</span>
          <span className="hidden whitespace-nowrap md:inline">{topLinks.left[1]}</span>
          <span className="hidden items-center gap-1.5 whitespace-nowrap md:flex">
            {topLinks.ad.label}
            <span className="rounded-full bg-[#ff2d6f] px-1.5 py-px text-[9px] font-bold">{topLinks.ad.badge}</span>
          </span>
        </div>
        <div className="flex items-center gap-5">
          {topLinks.right.map((t) => <span key={t} className="hidden whitespace-nowrap sm:inline">{t}</span>)}
          <span className="flex h-3 w-[18px] flex-col overflow-hidden rounded-[2px]" aria-label="Հայերեն">
            <i className="block flex-1 bg-[#d90012]" /><i className="block flex-1 bg-[#0033a0]" /><i className="block flex-1 bg-[#f2a800]" />
          </span>
        </div>
      </div>
    </div>
  )
}
