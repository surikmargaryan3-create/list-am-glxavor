// Մեկ բաժին՝ վերնագիր + հղումների ցուցակ (ստատիկ, սեղմելիս ոչինչ չի լինում)
export default function HelpSection({ section, first = false }) {
  return (
    <section className={first ? '' : 'mt-3'}>
      <h2 className="text-[19px] font-semibold leading-[26px] text-[#111]">{section.title}</h2>
      <ul className="mt-1">
        {section.links.map((text) => (
          <li key={text} className="whitespace-pre-line py-[6px] text-[15px] leading-[23px] text-[#222]">
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
