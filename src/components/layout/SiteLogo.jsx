export default function SiteLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#0a6cff" />
        <g fill="none" stroke="#fff" strokeWidth="3.2">
          <circle cx="24" cy="15" r="5.5" /><circle cx="24" cy="33" r="5.5" />
          <circle cx="15" cy="24" r="5.5" /><circle cx="33" cy="24" r="5.5" />
        </g>
      </svg>
      <span className="text-[42px] font-semibold leading-none tracking-tight text-[#111]">list</span>
    </div>
  )
}
