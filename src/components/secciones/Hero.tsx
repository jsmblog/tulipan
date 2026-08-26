const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="contenedor hero-contenido">
        <div>
          <span className="ojo-de-texto">Tejido a mano, puntada a puntada</span>
          <h1 className="hero-titulo">
            Piezas de lana con <em>alma artesanal</em>
          </h1>
          <p className="hero-texto">
            En Tulipán tejemos amigurumis, carteras, bolsos, accesorios y prendas a pedido. Cada pieza nace de un
            ovillo de lana y horas de trabajo manual, pensada para durar y para contar una historia.
          </p>
          <div className="hero-acciones">
            <a href="#catalogo" className="boton boton-primario">
              Ver catálogo
            </a>
            <a href="#contacto" className="boton boton-secundario">
              Pedir a medida
            </a>
          </div>
        </div>
        <div className="hero-vitrina">
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
