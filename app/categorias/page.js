
import { Suspense } from "react";
import prisma from "../lib/prisma";

export default function CategoriasPage() {
    return (
        <main>
            <section className="destinos">
                <div className="destinos-titulo">
                    <p>DESCUBRE ANDALUCÍA</p>
                    <h1>Explora por categorías</h1>
                    <span>
                        Encuentra tu próximo destino según lo que más te guste.
                    </span>
                </div>

                <Suspense fallback={<p>Cargando categorías...</p>}>
                    <ListaCategorias />
                </Suspense>
            </section>
        </main>
    );
}

async function ListaCategorias() {
    const categorias = await prisma.category.findMany({
        include: {
            destinations: {
                include: {
                    photos: {
                        orderBy: { createdAt: "desc" },
                    },
                },
                orderBy: { name: "asc" },
            },
        },
        orderBy: { name: "asc" },
    });

    return (
        <div className="destinos-grid">
            {categorias.map((categoria) => (
                <article className="destino-card" key={categoria.id}>
                    <div className="destino-info">
                        <h2>{categoria.name}</h2>
                        <p>{categoria.description}</p>

                        <h3>Destinos de esta categoría</h3>

                        {categoria.destinations.length === 0 ? (
                            <p>Próximamente añadiremos destinos.</p>
                        ) : (
                            <ul>
                                {categoria.destinations.map((destino) => (
                                    <li key={destino.id}>
                                        <strong>{destino.name}</strong>
                                        {" · "}
                                        {destino.province}

                                        {destino.photos[0] && (
                                            <div>
                                                <img
                                                    src={destino.photos[0].url}
                                                    alt={destino.photos[0].alt}
                                                    style={{
                                                        width: "100%",
                                                        height: "180px",
                                                        objectFit: "cover",
                                                        borderRadius: "10px",
                                                        marginTop: "10px",
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );
}
