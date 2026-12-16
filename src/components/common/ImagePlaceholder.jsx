// List.am-ի «նկար չկա» նշանը (սքրինշոթի պես՝ սար, արև, ծառեր)
export default function ImagePlaceholder({ className = '' }) {
  return (
    <div className={`flex h-full w-full items-center justify-center bg-[#ececec] ${className}`}>
      <svg viewBox="0 0 120 90" className="h-1/2 w-1/2 max-w-[150px]" fill="none" stroke="#d3d3d3" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="30" cy="22" r="10" />
        <path d="M6 76 L42 28 L64 58 L78 40 L114 76 Z" />
        <path d="M42 28 L50 40 L44 42 L40 38 L34 44" />
        <ellipse cx="84" cy="58" rx="5" ry="9" /><path d="M84 67v9" />
        <ellipse cx="96" cy="62" rx="4" ry="8" /><path d="M96 70v6" />
      </svg>
    </div>
  )
}
