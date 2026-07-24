import { useReveal } from './hooks/useReveal.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Products from './components/Products.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Stats from './components/Stats.jsx'
import Network from './components/Network.jsx'
import News from './components/News.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingCta from './components/FloatingCta.jsx'

export default function App() {
  // Wire up scroll-reveal for every `.reveal` element across the page.
  useReveal()

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Features />
        <Products />
        <HowItWorks />
        <Stats />
        <Network />
        <News />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
    </>
  )
}
