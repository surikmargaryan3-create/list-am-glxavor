import { footerColumns } from '../../data/navigation.js'
import Container from './Container.jsx'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-surface py-8 text-sm">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <div className="mb-2 font-bold">{col.title}</div>
              <ul className="space-y-1.5 text-muted">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="hover:text-brand">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 text-xs text-muted">© List.am — ուսումնական կրկնօրինակ</div>
      </Container>
    </footer>
  )
}
