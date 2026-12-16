import TopBar from '../components/layout/TopBar.jsx'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import SearchSection from '../components/search/SearchSection.jsx'
import Categories from '../components/categories/Categories.jsx'
import BannerSection from '../components/banners/BannerSection.jsx'
import BrandsRow from '../components/banners/BrandsRow.jsx'
import ProductSection from '../components/products/ProductSection.jsx'
import { quickLinks, categories } from '../data/categories.js'
import { sections } from '../data/sections.js'
import { products } from '../data/products.js'

// Ստատիկ տարբերակ՝ առանց ֆիլտրման/մենյուի
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <SearchSection />
      <Categories items={quickLinks} className="pb-1" />
      <BannerSection />
      <Categories items={categories} className="py-1" />
      <BrandsRow />
      <main>
        {sections.map((s) => (
          <ProductSection key={s.id} section={s} products={products.filter((p) => p.section === s.id)} />
        ))}
      </main>
      <Footer />
    </div>
  )
}
