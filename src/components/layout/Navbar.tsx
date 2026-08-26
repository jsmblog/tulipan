import { useState } from 'react'

const enlaces = [
  { etiqueta: 'Servicios', destino: '#servicios' },
  { etiqueta: 'Catálogo', destino: '#catalogo' },
  { etiqueta: 'Nosotros', destino: '#nosotros' },
  { etiqueta: 'Testimonios', destino: '#testimonios' },
  { etiqueta: 'Contacto', destino: '#contacto' }
]

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="navbar">
      <div className="contenedor navbar-contenido">
        <a href="#inicio" className="navbar-logo">
          Tulipán
        </a>
        <nav className="navbar-enlaces">
          {enlaces.map((enlace) => (
            <a key={enlace.destino} href={enlace.destino}>
              {enlace.etiqueta}
            </a>
          ))}
        </nav>
        <button
          className="navbar-boton-menu"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú de navegación"
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
      </div>
      {menuAbierto && (
        <nav className="navbar-menu-movil">
          {enlaces.map((enlace) => (
            <a key={enlace.destino} href={enlace.destino} onClick={cerrarMenu}>
              {enlace.etiqueta}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
