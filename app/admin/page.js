
import { Suspense } from "react";
import prisma from "../lib/prisma";
import { crearDestino } from "../actions";

export default function AdminPage() {
    return (
        <main className="admin-container">
            <Suspense fallback={<p>Cargando formulario...</p>}>
                <FormularioDestino />
            </Suspense>
        </main>
    );
}

async function FormularioDestino() {
    const categorias = await prisma.category.findMany({
        orderBy: {
            name: "asc",
        },
    });

    return (
        <>
            <h1>Administrar destinos</h1>
            <h2>Añadir un nuevo destino</h2>

            <form action={crearDestino} className="admin-form">
                <label>
                    Nombre:
                    <input name="name" required />
                </label>

                <label>
                    Slug (nombre para la URL):
                    <input name="slug" required />
                </label>

                <label>
                    Descripción:
                    <textarea name="description" required />
                </label>

                <label>
                    Provincia:
                    <input name="province" required />
                </label>

                <label>
                    Categoría:
                    <select name="categoryId" required>
                        <option value="">Selecciona una categoría</option>

                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.name}
                            </option>
                        ))}
                    </select>
                </label>

                <button type="submit">Guardar destino</button>
            </form>
        </>
    );
}
