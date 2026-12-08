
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
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Puente_Nuevo_de_Ronda.jpg"
              alt="Puente Nuevo de Ronda sobre el Tajo"
            />
            <div className="destino-info">
              <h3>Ronda</h3>
              <p>Málaga · Pueblos con encanto</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Alhambra_from_generalife.jpg"
              alt="La Alhambra de Granada"
            />
            <div className="destino-info">
              <h3>Granada</h3>
              <p>Granada · Monumentos</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Duna_de_Bolonia,_Bolonia_(Tarifa).jpg"
              alt="Duna de la playa de Bolonia en Tarifa"
            />
            <div className="destino-info">
              <h3>Playa de Bolonia</h3>
              <p>Cádiz · Playas</p>
            </div>
          </article>

          <article className="destino-card">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Setenil_de_las_Bodegas_(2024).jpg"
              alt="Casas de Setenil de las Bodegas bajo la roca"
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
