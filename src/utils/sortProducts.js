export function sortProducts(list, mode = 'default') {
  const copy = [...list]
  if (mode === 'price-asc') return copy.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
  if (mode === 'price-desc') return copy.sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
  return copy
}
