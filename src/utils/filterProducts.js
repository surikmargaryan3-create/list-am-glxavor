export function filterProducts(list, { query = '', badge = '' } = {}) {
  const q = query.trim().toLowerCase()
  return list.filter((p) => {
    const matchQuery = !q || `${p.title} ${p.location}`.toLowerCase().includes(q)
    const matchBadge = !badge || p.badge === badge
    return matchQuery && matchBadge
  })
}
