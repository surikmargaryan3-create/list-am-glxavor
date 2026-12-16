import { useState } from 'react'
import ProductBadge from './ProductBadge.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

// Ստատիկ քարտ՝ սեղմելիս ոչինչ չի լինում
export default function ProductCard({ product, variant = 'default' }) {
  const [broken, setBroken] = useState(false)
  const showImage = product.imageUrl && !broken
  const ratio = variant === 'featured' ? 'aspect-[4/5]' : 'aspect-[4/3]'

  return (
    <article className="min-w-0">
      <div className={`relative w-full overflow-hidden rounded-xl bg-placeholder ${ratio}`}>
        {showImage ? (
          <img src={product.imageUrl} alt={product.title} loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 8" />
            </svg>
          </div>
        )}
        <ProductBadge>{product.badge}</ProductBadge>
        <span className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-base text-muted">♡</span>
      </div>
      <div className="mt-1.5 text-[15px] font-bold text-ink">{formatPrice(product.price)}</div>
      <div className="line-clamp-2 text-[13px] leading-snug text-ink">{product.title}</div>
      <div className="mt-0.5 text-[11px] text-muted">{product.location} · {product.date}</div>
    </article>
  )
}
