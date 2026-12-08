
import { Suspense } from "react";
import prisma from "../lib/prisma";
import { subirFotografia } from "../actions";

export default function FotografiasPage() {
    return (
        <main className="admin-container">
            <Suspense fallback={<p>Cargando formulario...</p>}>
                <FormularioFotografia />
            </Suspense>
        </main>
    );
}

async function FormularioFotografia() {
    const destinos = await prisma.destination.findMany({
        orderBy: { name: "asc" },
    });

    return (
        <>
            <h1>Gestionar fotografías</h1>
            <h2>Subir una nueva fotografía</h2>

            <form
                action={subirFotografia}
                className="admin-form"
            >
                <label>
                    Selecciona un destino:
                    <select name="destinationId" required>
                        <option value="">Elige un destino</option>
                        {destinos.map((destino) => (
                            <option key={destino.id} value={destino.id}>
                                {destino.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Fotografía:
                    <input
                        type="file"
                        name="foto"
                        accept="image/*"
                        required
                    />
                </label>

                <label>
                    Texto alternativo:
                    <input
                        type="text"
                        name="alt"
                        placeholder="Describe brevemente la fotografía"
                        required
                    />
                </label>

                <button type="submit">Subir fotografía</button>
            </form>
        </>
    );
}
