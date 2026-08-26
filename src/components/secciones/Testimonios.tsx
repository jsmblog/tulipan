import { testimonios } from '../../data/productos.data'

const Testimonios = () => {
  return (
    <section id="testimonios">
      <div className="contenedor">
        <div className="seccion-encabezado">
          <span className="ojo-de-texto">Clientas felices</span>
          <h2>Lo que dicen de nosotros</h2>
        </div>
        <div className="testimonios-grid">
          {testimonios.map((testimonio) => (
            <div key={testimonio.id} className="testimonio-tarjeta">
              <p className="testimonio-comentario">"{testimonio.comentario}"</p>
              <p className="testimonio-autor">{testimonio.nombre}</p>
              <p className="testimonio-producto">Compró: {testimonio.producto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonios
