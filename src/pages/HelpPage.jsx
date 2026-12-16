import SiteTopBar from '../components/layout/SiteTopBar.jsx'
import SiteHeaderCompact from '../components/layout/SiteHeaderCompact.jsx'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import Breadcrumbs from '../components/category/Breadcrumbs.jsx'
import HelpColumns from '../components/help/HelpColumns.jsx'
import { helpPage } from '../data/helpPage.js'

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white text-[#111]">
      <SiteTopBar />
      <SiteHeaderCompact />
      <div className="mx-auto w-full max-w-[1140px] px-3 pb-10 sm:px-4">
        <div className="mt-6">
          <Breadcrumbs items={helpPage.breadcrumbs} />
        </div>
        <HelpColumns columns={helpPage.columns} />
      </div>
      <SiteFooter />
    </div>
  )
}
