
import { Suspense } from "react";
import prisma from "../lib/prisma";
import { quitarFavorito } from "../actions";

export default function FavoritosPage() {
    return (
        <main>
            <section className="destinos">
                <div className="destinos-titulo">
                    <p>TUS LUGARES PREFERIDOS</p>
                    <h1>Mis favoritos</h1>
                    <span>
                        Aquí encontrarás los destinos que has guardado.
                    </span>
                </div>

                <Suspense fallback={<p>Cargando favoritos...</p>}>
                    <ListaFavoritos />
                </Suspense>
            </section>
        </main>
    );
}

async function ListaFavoritos() {
    const favoritos = await prisma.favorite.findMany({
        include: {
            destination: {
                include: {
                    category: true,
                    photos: {
                        orderBy: { createdAt: "desc" },
                    },
                },
            },
        },
        orderBy: { createdAt: "desc" },
    });

    if (favoritos.length === 0) {
        return (
            <p className="destinos-titulo">
                Todavía no tienes destinos favoritos. ¡Explora Andalucía!
            </p>
        );
    }

    return (
        <div className="destinos-grid">
            {favoritos.map((favorito) => {
                const destino = favorito.destination;

                return (
                    <article className="destino-card" key={favorito.id}>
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
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
