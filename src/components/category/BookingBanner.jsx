export default function BookingBanner({ data }) {
  // Եթե imageUrl կա՝ ցուցադրվում է միայն ամբողջ բանները (նկարի մեջ արդեն տեքստն է)
  if (data.imageUrl) {
    return (
      <img
        src={data.imageUrl}
        alt=""
        referrerPolicy="no-referrer"
        className="my-6 block h-auto min-h-[120px] w-full rounded-2xl bg-[#dcebff] object-cover"
      />
    )
  }

  const f = data.form
  return (
    <div className="relative my-6 flex min-h-[208px] items-center overflow-hidden rounded-2xl bg-[#dcebff] px-5 py-6 sm:px-8">
      <div className="relative z-10 text-[#111]">
        <div className="text-[30px] font-bold leading-[1.15] sm:text-[44px]">{data.heading[0]}</div>
        <div className="text-[30px] leading-[1.15] sm:text-[44px]">{data.heading[1]}</div>
        <div className="text-[30px] leading-[1.15] sm:text-[44px]">{data.heading[2]}</div>
      </div>
      <div className="relative z-10 ml-6 hidden w-[186px] shrink-0 rounded-xl bg-white p-3 shadow-sm md:block lg:ml-4">
        <div className="mb-2 text-[13px] font-semibold text-[#222]">{f.title}</div>
        <div className="flex gap-1.5">
          <span className="flex-1 rounded-md bg-[#f1f1f1] px-2 py-2 text-[12px] text-[#555]">{f.checkIn}</span>
          <span className="flex-1 rounded-md bg-[#f1f1f1] px-2 py-2 text-[12px] text-[#555]">{f.checkOut}</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between rounded-md bg-[#f1f1f1] px-2 py-2 text-[12px] text-[#555]">
          <span>{f.guests}</span><span>⌄</span>
        </div>
      </div>
    </div>
  )
}
