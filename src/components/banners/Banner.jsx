export default function Banner({ banner }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-5 text-white">
      {banner.imageUrl && <img src={banner.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <div className="relative">
        <div className="text-2xl font-extrabold leading-tight sm:text-3xl">{banner.title}</div>
        <div className="mt-1 text-sm text-white/80">{banner.subtitle}</div>
      </div>
    </div>
  )
}
