import Container from '../layout/Container.jsx'
import CategoryCard from './CategoryCard.jsx'

export default function Categories({ items, className = '' }) {
  return (
    <Container className={className}>
      <div className="no-scrollbar flex gap-2 overflow-x-auto sm:grid sm:grid-cols-5 lg:grid-cols-6 sm:overflow-visible">
        {items.map((item) => <CategoryCard key={item.id} item={item} />)}
      </div>
    </Container>
  )
}
