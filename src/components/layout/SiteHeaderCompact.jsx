import SiteLogo from './SiteLogo.jsx'

// Header՝ մեկ շարքով (լոգո, մենյու, որոնում, զամբյուղ, Մուտք, Տեղադրել)
export default function SiteHeaderCompact() {
  return (
    <header className="mx-auto w-full max-w-[1140px] px-3 sm:px-4">
      <div className="flex h-[72px] items-center gap-2 pt-2">
        <SiteLogo />

        <span className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#dcebff] text-[#0a6cff]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M5 7h14M5 12h9M5 17h5" />
          </svg>
        </span>

        <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg bg-[#f3f3f3] px-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9a9a9a" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
          </svg>
          <span className="flex-1 text-[15px] text-[#8c8c8c]">Որոնում</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#bdbdbd">
            <path d="M9 4 7.5 6H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.5L15 4H9Zm3 4.5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
          </svg>
        </div>

        <span className="ml-4 hidden p-1 sm:inline">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10h18l-1.6 9a2 2 0 0 1-2 1.6H6.6a2 2 0 0 1-2-1.6L3 10Z" /><path d="m8 10 3-6M16 10l-3-6" />
          </svg>
        </span>
        <span className="rounded-full border border-[#0a6cff] px-5 py-2.5 text-[15px] font-medium text-[#0a6cff]">Մուտք</span>
        <span className="hidden whitespace-nowrap rounded-full bg-[#0a6cff] px-5 py-2.5 text-[15px] font-medium text-white sm:inline">Տեղադրել հայտարարություն</span>
      </div>
    </header>
  )
}
