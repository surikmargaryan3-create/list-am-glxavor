import Container from '../layout/Container.jsx'
import SectionTitle from '../common/SectionTitle.jsx'
import Button from '../common/Button.jsx'
import ProductGrid from './ProductGrid.jsx'

export default function ProductSection({ section, products }) {
  if (products.length === 0) return null
  const visible = products.slice(0, section.initialCount)
  return (
    <section id={section.id} className="py-4">
      <Container>
        <SectionTitle className="mb-3">{section.title}</SectionTitle>
        <ProductGrid products={visible} variant={section.layout === 'featured' ? 'featured' : 'default'} />
        {products.length > section.initialCount && (
          <Button variant="light" className="mt-4 w-full">{section.showAll}</Button>
        )}
      </Container>
    </section>
  )
}
