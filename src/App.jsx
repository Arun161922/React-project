import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import TrustedBy from './components/TrustedBy/TrustedBy'
import Consultants from './components/Consultants/Consultants'
import ConsultCTA from './components/ConsultCTA/ConsultCTA'
import MapFeatures from './components/MapFeatures/MapFeatures'
import Blog from './components/Blog/Blog'
import PromoBanner from './components/PromoBanner/PromoBanner'
import Footer from './components/Footer/Footer'
import SkipLink from './components/common/SkipLink'

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <SkipLink />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Features />
        <TrustedBy />
        <Consultants />
        <ConsultCTA />
        <MapFeatures />
        <Blog />
        <PromoBanner />
      </main>
      <Footer />
    </div>
  )
}
