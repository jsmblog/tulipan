import { useEffect, useState } from 'react'
import { supabase } from '../config/supabaseClient'
import type { CategoriaProducto, Producto } from '../types/producto.types'

const PRODUCTOS_POR_PAGINA = 8

interface EstadoProductos {
  productos: Producto[]
  cargando: boolean
  cargandoMas: boolean
  error: string | null
  hayMas: boolean
}

export const useProductos = (categoria: CategoriaProducto | 'todos') => {
  const [estado, setEstado] = useState<EstadoProductos>({
    productos: [],
    cargando: true,
    cargandoMas: false,
    error: null,
    hayMas: true,
  })
  const [pagina, setPagina] = useState(0)

  useEffect(() => {
    setPagina(0)
    setEstado({ productos: [], cargando: true, cargandoMas: false, error: null, hayMas: true })
  }, [categoria])

  useEffect(() => {
    let activo = true

    const cargarProductos = async () => {
      setEstado((previo) => ({
        ...previo,
        cargando: pagina === 0,
        cargandoMas: pagina > 0,
        error: null,
      }))

      const desde = pagina * PRODUCTOS_POR_PAGINA
      const hasta = desde + PRODUCTOS_POR_PAGINA - 1

      let consulta = supabase
        .from('productos')
        .select('*')
        .gt('stock', 0)
        .order('destacado', { ascending: false })
        .order('creado_en', { ascending: false })
        .range(desde, hasta)

      if (categoria !== 'todos') {
        consulta = consulta.eq('categoria', categoria)
      }

      const { data, error } = await consulta

      if (!activo) return

      if (error) {
        setEstado((previo) => ({ ...previo, cargando: false, cargandoMas: false, error: error.message }))
        return
      }

      const nuevosProductos = (data ?? []) as Producto[]

      setEstado((previo) => ({
        productos: pagina === 0 ? nuevosProductos : [...previo.productos, ...nuevosProductos],
        cargando: false,
        cargandoMas: false,
        error: null,
        hayMas: nuevosProductos.length === PRODUCTOS_POR_PAGINA,
      }))
    }

    cargarProductos()

    return () => {
      activo = false
    }
  }, [pagina, categoria])

  const cargarMas = () => {
    if (!estado.cargando && !estado.cargandoMas && estado.hayMas) {
      setPagina((previo) => previo + 1)
    }
  }

  return { ...estado, cargarMas }
}