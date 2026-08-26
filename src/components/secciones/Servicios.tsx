import { servicios } from '../../data/productos.data'

const Servicios = () => {
  return (
    <section id="servicios">
      <div className="contenedor">
        <div className="seccion-encabezado">
          <span className="ojo-de-texto">Lo que tejemos</span>
          <h2>Nuestros servicios</h2>
          <p>Cinco categorías de piezas tejidas a mano, todas hechas bajo pedido con lana seleccionada.</p>
        </div>
        <div className="servicios-grid">
          {servicios.map((servicio) => (
            <a key={servicio.id} href="#catalogo" className="servicio-tarjeta">
              <div className="servicio-emoji">{servicio.emoji}</div>
              <h3>{servicio.nombre}</h3>
              <p>{servicio.descripcion}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servicios
