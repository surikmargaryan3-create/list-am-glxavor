import Container from '../layout/Container.jsx'
import SearchBar from './SearchBar.jsx'
import SearchFilters from './SearchFilters.jsx'

export default function SearchSection() {
  return (
    <Container className="py-3">
      <SearchBar />
      <SearchFilters />
    </Container>
  )
}
