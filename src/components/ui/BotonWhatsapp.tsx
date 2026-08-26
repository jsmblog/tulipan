const NUMERO_WHATSAPP = '593999999999'
const MENSAJE_PREDETERMINADO = 'Hola Tulipán, quisiera más información sobre sus productos tejidos.'

const BotonWhatsapp = () => {
  const enlace = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_PREDETERMINADO)}`

  return (
    <a
      href={enlace}
      target="_blank"
      rel="noopener noreferrer"
      className="boton-whatsapp-flotante"
      aria-label="Escribir por WhatsApp"
    >
      🧶
    </a>
  )
}

export default BotonWhatsapp
