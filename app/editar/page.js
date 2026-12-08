
import { Suspense } from "react";
import prisma from "../lib/prisma";
import { actualizarDestino, eliminarDestino } from "../actions";

export default function EditarPage({ searchParams }) {
    return (
        <main className="admin-container">
            <Suspense fallback={<p>Cargando destinos...</p>}>
                <Contenido searchParams={searchParams} />
            </Suspense>
        </main>
    );
}

async function Contenido({ searchParams }) {
    const params = await searchParams;
    const id = params?.id;

    const destinos = await prisma.destination.findMany({
        orderBy: { name: "asc" },
    });

    if (!id) {
        return (
            <>
                <h1>Administrar destinos</h1>
                <h2>Selecciona un destino para editar</h2>

                <ul>
                    {destinos.map((destino) => (
                        <li key={destino.id}>
                            <a href={`/editar?id=${destino.id}`}>
                                {destino.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </>
        );
    }

    const destino = destinos.find((d) => d.id === id);

    if (!destino) {
        return (
            <>
                <h1>Destino no encontrado</h1>
                <a href="/editar">Volver a los destinos</a>
            </>
        );
    }

    const categorias = await prisma.category.findMany({
        orderBy: { name: "asc" },
    });

    return (
        <>
            <h1>Editar destino</h1>
            <h2>{destino.name}</h2>

            <form action={actualizarDestino} className="admin-form">
                <input type="hidden" name="id" value={destino.id} />

                <label>
                    Nombre:
                    <input name="name" defaultValue={destino.name} required />
                </label>

                <label>
                    Slug:
                    <input name="slug" defaultValue={destino.slug} required />
                </label>

                <label>
                    Descripción:
                    <textarea
                        name="description"
                        defaultValue={destino.description}
                        required
                    />
                </label>

                <label>
                    Provincia:
                    <input
                        name="province"
                        defaultValue={destino.province}
                        required
                    />
                </label>

                <label>
                    Categoría:
                    <select
                        name="categoryId"
                        defaultValue={destino.categoryId}
                        required
                    >
                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.name}
                            </option>
                        ))}
                    </select>
                </label>

                <button type="submit">Guardar cambios</button>
            </form>

            <form action={eliminarDestino} className="admin-form">
                <input type="hidden" name="id" value={destino.id} />
                <button
                    type="submit"
                    style={{ background: "#a33b32" }}
                >
                    Eliminar destino
                </button>
            </form>

            <p>
                <a href="/editar">Volver a la lista de destinos</a>
            </p>
        </>
    );
}

