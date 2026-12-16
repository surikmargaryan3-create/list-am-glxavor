import HelpSection from './HelpSection.jsx'

// Երեք սյունակ (mobile-ում՝ մեկը մյուսի տակ)
export default function HelpColumns({ columns }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-x-[45px] gap-y-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,280px)] lg:pl-[33px]">
      {columns.map((sections, i) => (
        <div key={i} className="min-w-0">
          {sections.map((s, j) => (
            <HelpSection key={s.title} section={s} first={j === 0} />
          ))}
        </div>
      ))}
    </div>
  )
}
