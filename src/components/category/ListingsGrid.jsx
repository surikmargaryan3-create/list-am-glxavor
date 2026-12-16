import ListingCard from './ListingCard.jsx'

export default function ListingsGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-x-1 gap-y-1 lg:grid-cols-3">
      {items.map((item) => <ListingCard key={item.id} item={item} />)}
    </div>
  )
}
