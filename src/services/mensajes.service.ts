import { supabase } from '../config/supabaseClient'
import type { MensajeFormulario } from '../types/producto.types'

export const mensajesService = {
  async enviar(mensaje: MensajeFormulario): Promise<void> {
    const { error } = await supabase.from('mensajes').insert(mensaje)
    if (error) throw error
  }
}
