import type { Producto } from '../../types/producto.types'
import { iconosCategoria } from '../../data/iconosCategoria'

interface TarjetaProductoProps {
  producto: Producto
}

const NUMERO_WHATSAPP = '593998605209'

const TarjetaProducto = ({ producto }: TarjetaProductoProps) => {
  const mensaje = `Hola, me interesa "${producto.nombre}", ¿aún está disponible?`
  const enlaceWhatsapp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`

  return (
    <article className="tarjeta-producto">
      <div className="tarjeta-producto-imagen">
        {producto.destacado && <span className="tarjeta-producto-badge">Destacado</span>}
        {producto.imagen_url ? (
          <img src={producto.imagen_url} alt={producto.nombre} loading="lazy" />
        ) : (
          <span>{iconosCategoria[producto.categoria]}</span>
        )}
      </div>
      <div className="tarjeta-producto-cuerpo">
        <span className="tarjeta-producto-categoria">{producto.categoria}</span>
        <h3 className="tarjeta-producto-nombre">{producto.nombre}</h3>
        <p className="tarjeta-producto-descripcion">{producto.descripcion}</p>
        <span className="tarjeta-producto-stock">
          {producto.stock > 5 ? 'Disponible' : `Quedan ${producto.stock}`}
        </span>
        <div className="tarjeta-producto-pie">
          <span className="tarjeta-producto-precio">${producto.precio.toFixed(2)}</span>
          <a href={enlaceWhatsapp} target="_blank" rel="noopener noreferrer" className="boton boton-secundario">
            Consultar
          </a>
        </div>
      </div>
    </article>
  )
}

export default TarjetaProducto