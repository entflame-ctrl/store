import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import FeaturedProducts from './components/FeaturedProducts'
import Categories from './components/Categories'
import WhyChooseUs from './components/WhyChooseUs'
import Footer from './components/Footer'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <FeaturedProducts />
        <Categories />
        <WhyChooseUs />
      </main>
      <Footer />
    </>
  )
}
