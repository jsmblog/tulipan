import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/secciones/Hero'
import Servicios from './components/secciones/Servicios'
import Catalogo from './components/secciones/Catalogo'
import SobreNosotros from './components/secciones/SobreNosotros'
import Testimonios from './components/secciones/Testimonios'
import Contacto from './components/secciones/Contacto'
import BotonWhatsapp from './components/ui/BotonWhatsapp'
import HiloDivisor from './components/ui/HiloDivisor'
import './styles/tokens.css'
import './styles/layout.css'
import './styles/secciones.css'
import './styles/componentes.css'

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HiloDivisor color="var(--color-salvia)" />
        <Servicios />
        <HiloDivisor color="var(--color-mostaza)" invertido />
        <Catalogo />
        <HiloDivisor color="var(--color-tulipan)" />
        <SobreNosotros />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
      <BotonWhatsapp />
    </>
  )
}

export default App
