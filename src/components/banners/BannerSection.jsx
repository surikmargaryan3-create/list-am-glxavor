import Container from '../layout/Container.jsx'
import Banner from './Banner.jsx'
import { installmentBanner } from '../../data/banners.js'

export default function BannerSection() {
  return (
    <Container className="py-3">
      <Banner banner={installmentBanner} />
    </Container>
  )
}
