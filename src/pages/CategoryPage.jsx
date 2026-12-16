import SiteTopBar from '../components/layout/SiteTopBar.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import Breadcrumbs from '../components/category/Breadcrumbs.jsx'
import CategoryTiles from '../components/category/CategoryTiles.jsx'
import CategorySidebar from '../components/category/CategorySidebar.jsx'
import ListingsToolbar from '../components/category/ListingsToolbar.jsx'
import ListingsGrid from '../components/category/ListingsGrid.jsx'
import BookingBanner from '../components/category/BookingBanner.jsx'
import Pagination from '../components/category/Pagination.jsx'
import {
  pageInfo, categoryTiles, sidebar, toolbar, bookingBanner,
  topListings, regularListings, pagination,
} from '../data/categoryPage.js'

export default function CategoryPage() {
  return (
    <div className="min-h-screen bg-white text-[#111]">
      <SiteTopBar />
      <SiteHeader />

      <div className="mx-auto w-full max-w-[1140px] px-3 sm:px-4">
        <div className="mt-6"><Breadcrumbs items={pageInfo.breadcrumbs} /></div>
        <h1 className="mb-5 mt-3 text-[28px] font-semibold leading-tight">{pageInfo.title}</h1>
        <CategoryTiles tiles={categoryTiles} />
        <hr className="mt-6 border-[#eee]" />

        <div className="mt-8 flex gap-6">
          <CategorySidebar data={sidebar} />
          <main className="min-w-0 flex-1">
            <ListingsToolbar data={toolbar} />
            <h2 className="mb-3 mt-6 flex items-center gap-2 px-1.5 text-[17px] font-semibold">
              Թոփ հայտարարություններ
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#aaa] text-[10px] font-normal text-[#777]">i</span>
            </h2>
            <ListingsGrid items={topListings} />
            <BookingBanner data={bookingBanner} />
            <h2 className="mb-3 px-1.5 text-[17px] font-semibold">Սովորական հայտարարություններ</h2>
            <ListingsGrid items={regularListings} />
            <Pagination data={pagination} />
          </main>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
