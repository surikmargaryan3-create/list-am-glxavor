import Container from './Container.jsx'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <Container className="flex h-12 items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="p-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </span>
          <span className="text-2xl font-extrabold leading-none tracking-tight text-brand">
            list<span className="text-ink">.am</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="p-1 text-xl text-muted">♡</span>
          <span className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white">Մուտք</span>
        </div>
      </Container>
    </header>
  )
}
