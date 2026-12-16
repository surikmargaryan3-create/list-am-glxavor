import Container from '../layout/Container.jsx'
import SectionTitle from '../common/SectionTitle.jsx'
import { brands } from '../../data/categories.js'

export default function BrandsRow() {
  return (
    <Container className="py-3">
      <SectionTitle className="mb-2">Հայտնի բրենդներ</SectionTitle>
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {brands.map((b) => (
          <div key={b.id} className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white text-[10px] text-muted">
            {b.imageUrl ? <img src={b.imageUrl} alt={b.name} className="h-full w-full object-contain p-2" /> : b.name}
          </div>
        ))}
      </div>
    </Container>
  )
}
