export function formatPrice(value) {
  if (value === null || value === undefined || value === '') return 'Պայմանագրային'
  return `${Math.round(Number(value)).toLocaleString('en-US')} ֏`
}
