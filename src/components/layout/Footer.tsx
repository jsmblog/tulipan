const anioActual = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="footer">
      <div className="contenedor">
        <div className="footer-columnas">
          <div>
            <p className="footer-marca">Tulipán</p>
            <p className="footer-descripcion">
              Tejidos hechos a mano con hilo, tiempo y cariño. Amigurumis, carteras, bolsos, accesorios y prendas
              únicas.
            </p>
          </div>
          <div>
            <p className="footer-titulo-columna">Explorar</p>
            <ul className="footer-lista">
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#catalogo">Catálogo</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-titulo-columna">Contacto</p>
            <ul className="footer-lista">
              <li>WhatsApp: +593 99 999 9999</li>
              <li>hola@tulipan.shop</li>
              <li>Ecuador</li>
            </ul>
          </div>
        </div>
        <div className="footer-final">
          <span>© {anioActual} Tulipán. Todos los derechos reservados.</span>
          <span>Hecho a mano, hilo por hilo.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
