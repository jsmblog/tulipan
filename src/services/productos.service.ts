import { supabase } from '../config/supabaseClient'
import type { Producto } from '../types/producto.types'

export const productosService = {
  async listar(): Promise<Producto[]> {
    const { data, error } = await supabase
      .from('productos')
      .select('*')
      .gt('stock', 0)
      .order('creado_en', { ascending: false })
    if (error) throw error
    return data ?? []
  }
}
