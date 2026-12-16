import { footerInfo } from '../../data/categoryPage.js'

export default function SiteFooter() {
  return (
    <footer className="mt-8 bg-[#f7f7f7]">
      <div className="mx-auto flex h-16 w-full max-w-[1140px] items-center justify-between px-3 text-sm text-[#555] sm:px-4">
        <span>{footerInfo.copyright}</span>
        <div className="flex gap-6">{footerInfo.links.map((l) => <span key={l}>{l}</span>)}</div>
      </div>
    </footer>
  )
}
