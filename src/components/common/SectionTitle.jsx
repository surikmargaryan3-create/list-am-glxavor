export default function SectionTitle({ children, className = '' }) {
  return <h2 className={`text-[17px] font-bold text-ink sm:text-xl ${className}`}>{children}</h2>
}
