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
    </main>
  );
}
