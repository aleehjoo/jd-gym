import Nav from './components/sections/Nav'
import Hero from './components/sections/Hero'
import WhyTrain from './components/sections/WhyTrain'
import Coaching from './components/sections/Coaching'
import Pricing from './components/sections/Pricing'
import SmoothieShowcase from './components/sections/SmoothieShowcase'
import Testimonials from './components/sections/Testimonials'
import Visit from './components/sections/Visit'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/sections/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhyTrain />
        <Coaching />
        <Pricing />
        <SmoothieShowcase />
        <Testimonials />
        <Visit />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
