
import { Suspense } from "react";
import prisma from "../lib/prisma";
import { guardarFavorito, quitarFavorito } from "../actions";

export default function DestinosPage() {
    return (
        <main>
            <section className="destinos">
                <div className="destinos-titulo">
                    <p>EXPLORA ANDALUCÍA</p>
                    <h1>Todos nuestros destinos</h1>
                    <span>
                        Descubre lugares únicos de las ocho provincias andaluzas.
                    </span>
                </div>

                <Suspense fallback={<p>Cargando destinos...</p>}>
                    <ListaDestinos />
                </Suspense>
            </section>
        </main>
    );
}

async function ListaDestinos() {
    const destinos = await prisma.destination.findMany({
        include: {
            category: true,
            photos: {
                orderBy: { createdAt: "desc" },
            },
            favorites: true,
        },
        orderBy: { name: "asc" },
    });

    return (
        <div className="destinos-grid">
            {destinos.map((destino) => {
                const esFavorito = destino.favorites.length > 0;

                return (
                    <article className="destino-card" key={destino.id}>
                        {destino.photos[0] && (
                            <img
                                src={destino.photos[0].url}
                                alt={destino.photos[0].alt}
                            />
                        )}

                        <div className="destino-info">
                            <h2>{destino.name}</h2>
                            <p>
                                {destino.province} · {destino.category.name}
                            </p>
                            <p>{destino.description}</p>

                            {esFavorito ? (
                                <form action={quitarFavorito}>
                                    <input
                                        type="hidden"
                                        name="destinationId"
                                        value={destino.id}
                                    />
                                    <button type="submit">
                                        ★ Quitar de favoritos
                                    </button>
                                </form>
                            ) : (
                                <form action={guardarFavorito}>
                                    <input
                                        type="hidden"
                                        name="destinationId"
                                        value={destino.id}
                                    />
                                    <button type="submit">
                                        ☆ Añadir a favoritos
                                    </button>
                                </form>
                            )}
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
