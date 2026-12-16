import SiteLogo from './SiteLogo.jsx'
import SearchRow from '../search/SearchRow.jsx'

function Basket() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10h18l-1.6 9a2 2 0 0 1-2 1.6H6.6a2 2 0 0 1-2-1.6L3 10Z" /><path d="m8 10 3-6M16 10l-3-6" />
    </svg>
  )
}

export default function SiteHeader() {
  return (
    <header className="mx-auto w-full max-w-[1140px] px-3 sm:px-4">
      <div className="flex h-[72px] items-center justify-between pt-2">
        <SiteLogo />
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="p-1"><Basket /></span>
          <span className="rounded-full border border-[#0a6cff] px-5 py-2.5 text-[15px] font-medium text-[#0a6cff]">Մուտք</span>
          <span className="hidden whitespace-nowrap rounded-full bg-[#0a6cff] px-5 py-2.5 text-[15px] font-medium text-white sm:inline">Տեղադրել հայտարարություն</span>
        </div>
      </div>
      <SearchRow />
    </header>
  )
}
