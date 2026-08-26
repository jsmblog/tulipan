import { useEffect, useRef, useState } from 'react'
import { servicios } from '../../data/productos.data'
import { useProductos } from '../../hooks/useProductos'
import type { CategoriaProducto } from '../../types/producto.types'
import TarjetaProducto from '../ui/TarjetaProducto'

type Filtro = CategoriaProducto | 'todos'

const Catalogo = () => {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const { productos, cargando, cargandoMas, error, hayMas, cargarMas } = useProductos(filtro)
  const centinelaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const centinela = centinelaRef.current
    if (!centinela) return

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          cargarMas()
        }
      },
      { rootMargin: '200px' },
    )

    observador.observe(centinela)

    return () => {
      observador.disconnect()
    }
  }, [cargarMas])

  return (
    <section id="catalogo">
      <div className="contenedor">
        <div className="seccion-encabezado">
          <span className="ojo-de-texto">Catálogo</span>
          <h2>Piezas disponibles</h2>
          <p>Filtra por categoría para encontrar la pieza tejida que buscas.</p>
        </div>
        <div className="catalogo-filtros">
          <button
            className={`filtro-boton ${filtro === 'todos' ? 'filtro-boton-activo' : ''}`}
            onClick={() => setFiltro('todos')}
          >
            Todos
          </button>
          {servicios.map((servicio) => (
            <button
              key={servicio.id}
              className={`filtro-boton ${filtro === servicio.id ? 'filtro-boton-activo' : ''}`}
              onClick={() => setFiltro(servicio.id)}
            >
              {servicio.nombre}
            </button>
          ))}
        </div>
        {cargando && <p className="catalogo-estado">Cargando catálogo...</p>}
        {error && <p className="catalogo-estado">No pudimos cargar el catálogo en este momento.</p>}
        {!cargando && !error && productos.length === 0 && (
          <p className="catalogo-estado">No hay productos disponibles en esta categoría por ahora.</p>
        )}
        {!cargando && !error && productos.length > 0 && (
          <>
            <div className="catalogo-grid">
              {productos.map((producto) => (
                <TarjetaProducto key={producto.id} producto={producto} />
              ))}
            </div>
            {cargandoMas && <p className="catalogo-estado">Cargando más productos...</p>}
            {hayMas && <div ref={centinelaRef} className="catalogo-centinela" />}
          </>
        )}
      </div>
    </section>
  )
}

export default Catalogo