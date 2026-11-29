import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SweetInspiration from './components/SweetInspiration'
import CakeGallery from './components/CakeGallery'
import SelectionCards from './components/SelectionCards'
import OccasionSection from './components/OccasionSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import FloatingContactButton from './components/FloatingContactButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><SweetInspiration /><CakeGallery /><SelectionCards /><OccasionSection /><AboutSection /><ContactSection />
      </main>
      <Footer />
      <FloatingContactButton />
    </>
  )
}
