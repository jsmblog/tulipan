import { useState } from 'react'
import type { FormEvent } from 'react'
import { mensajesService } from '../../services/mensajes.service'

const NUMERO_WHATSAPP = '593999999999'

const Contacto = () => {
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState(false)

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    const nombre = String(datos.get('nombre') || '')
    const correo = String(datos.get('correo') || '')
    const telefono = String(datos.get('telefono') || '')
    const producto = String(datos.get('producto') || '')
    const mensajeTexto = String(datos.get('mensaje') || '')

    setEnviando(true)
    setError(false)
    try {
      await mensajesService.enviar({
        nombre,
        correo,
        telefono,
        mensaje: `Interés: ${producto}. ${mensajeTexto}`
      })
      const textoWhatsapp = `Hola, soy ${nombre}. Me interesa: ${producto}. ${mensajeTexto}`
      window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(textoWhatsapp)}`, '_blank')
      setEnviado(true)
      formulario.reset()
    } catch (err) {
      setError(true)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section id="contacto">
      <div className="contenedor contacto">
        <div className="contacto-info">
          <span className="ojo-de-texto">Hablemos</span>
          <h2>Pide tu pieza a medida</h2>
          <p>
            Cuéntanos qué necesitas: color, tamaño, cantidad o fecha de entrega. Respondemos por WhatsApp o correo
            en menos de 24 horas.
          </p>
          <div className="contacto-dato">📱 +593 99 999 9999</div>
          <div className="contacto-dato">✉️ hola@tulipan.shop</div>
          <div className="contacto-dato">📍 Ecuador, envíos a todo el país</div>
        </div>
        <form className="formulario" onSubmit={manejarEnvio}>
          <div className="campo">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" type="text" required placeholder="Tu nombre" />
          </div>
          <div className="campo">
            <label htmlFor="correo">Correo</label>
            <input id="correo" name="correo" type="email" placeholder="tucorreo@ejemplo.com" />
          </div>
          <div className="campo">
            <label htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="tel" placeholder="09XXXXXXXX" />
          </div>
          <div className="campo">
            <label htmlFor="producto">Producto de interés</label>
            <select id="producto" name="producto" required defaultValue="">
              <option value="" disabled>
                Selecciona una categoría
              </option>
              <option value="Amigurumi">Amigurumi</option>
              <option value="Cartera">Cartera</option>
              <option value="Bolso">Bolso</option>
              <option value="Accesorio">Accesorio</option>
              <option value="Prenda">Prenda</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows={4} placeholder="Cuéntanos los detalles de tu pedido" />
          </div>
          <button type="submit" className="boton boton-primario" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {enviado && <p className="formulario-confirmacion">Recibimos tu mensaje, abrimos WhatsApp para continuar la conversación.</p>}
          {error && <p className="formulario-error">No pudimos enviar tu mensaje, intenta de nuevo.</p>}
        </form>
      </div>
    </section>
  )
}

export default Contacto
