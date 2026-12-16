import { topBar } from '../../data/navigation.js'
import Container from './Container.jsx'

export default function TopBar() {
  return (
    <div className="bg-ink text-white">
      <Container className="flex h-8 items-center justify-between text-xs">
        <span>{topBar.text}</span>
        <a href="#" className="rounded bg-brand px-2 py-0.5 font-semibold">{topBar.action}</a>
      </Container>
    </div>
  )
}
