
import { Suspense } from "react";
import prisma from "./lib/prisma";

export default function Home() {
  return (
    <main>
      <header>
        <h1>Explora Andalucía</h1>

        <nav>
          <a href="/">Inicio</a>
          <a href="/destinos">Destinos</a>
          <a href="/categorias">Categorías</a>
          <a href="/fotografias">Fotografías</a>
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

      <Suspense fallback={<p>Cargando destinos...</p>}>
        <Destinos />
      </Suspense>
    </main>
  );
}

async function Destinos() {
  const destinos = await prisma.destination.findMany({
    include: {
      category: true,
      photos: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return (
    <section className="destinos">
      <div className="destinos-titulo">
        <p>DESCUBRE NUESTRA TIERRA</p>
        <h2>Destinos destacados</h2>
        <span>Lugares únicos que merecen una visita.</span>
      </div>

      <div className="destinos-grid">
        {destinos.map((destino) => (
          <article className="destino-card" key={destino.id}>
            {destino.photos[0] && (
              <img
                src={destino.photos[0].url}
                alt={destino.photos[0].alt}
              />
            )}

            <div className="destino-info">
              <h3>{destino.name}</h3>
              <p>
                {destino.province} · {destino.category.name}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

