import HeroCarousel from './components/HeroCarousel'
import ProductCatalog from './components/ProductCatalog'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'

export default function Home() {
  return (
    // O Header e Footer já estão no layout.tsx
    <>
      <HeroCarousel />
      <ProductCatalog />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  )
}