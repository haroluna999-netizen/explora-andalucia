export default function Home() {
  return (
    <main>
      <header>
        <h1>Explora Andalucía</h1>

        <nav>
          <a href="/">Inicio</a>
          <a href="/destinos">Destinos</a>
          <a href="/categorias">Categorías</a>
          <a href="/favoritos">Favoritos</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p>DESCUBRE EL SUR DE ESPAÑA</p>

          <h2>
            Andalucía te espera.
            <br />
            ¿La descubrimos?
          </h2>

          <p>
            Explora pueblos con encanto, playas increíbles,
            monumentos históricos y rincones únicos.
          </p>

          <a href="/destinos" className="boton">
            Descubrir destinos
          </a>
        </div>

      </section>

      <section className="destinos">
        <div className="destinos-titulo">
          <p>DESCUBRE NUESTRA TIERRA</p>
          <h2>Destinos destacados</h2>
          <span>
            Lugares únicos que merecen una visita.
          </span>
        </div>

        <div className="destinos-grid">

          <article className="destino-card">
            <img
              src="https://images.unsplash.com/photo-1509840841025-9088ba78a826"
              alt="Paisaje de Andalucía"
            />
            <div className="destino-info">
              <h3>Ronda</h3>
              <p>Málaga · Pueblos con encanto</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4"
              alt="Arquitectura histórica"
            />
            <div className="destino-info">
              <h3>Granada</h3>
              <p>Granada · Monumentos</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
              alt="Playa y mar"
            />
            <div className="destino-info">
              <h3>Playa de Bolonia</h3>
              <p>Cádiz · Playas</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
              alt="Pueblo pintoresco"
            />
            <div className="destino-info">
              <h3>Setenil de las Bodegas</h3>
              <p>Cádiz · Pueblos con encanto</p>
            </div>
          </article>

        </div>
      </section>
    </main>



  );
}
