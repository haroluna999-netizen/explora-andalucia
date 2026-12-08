
"use server";

import prisma from "./lib/prisma";

export async function crearDestino(formData) {
    const name = formData.get("name");
    const slug = formData.get("slug");
    const description = formData.get("description");
    const province = formData.get("province");
    const categoryId = formData.get("categoryId");

    if (!name || !slug || !description || !province || !categoryId) {
        throw new Error("Todos los campos son obligatorios.");
    }

    await prisma.destination.create({
        data: {
            name,
            slug,
            description,
            province,
            categoryId,
        },
    });
}

export async function actualizarDestino(formData) {
    const id = formData.get("id");
    const name = formData.get("name");
    const slug = formData.get("slug");
    const description = formData.get("description");
    const province = formData.get("province");
    const categoryId = formData.get("categoryId");

    if (!id || !name || !slug || !description || !province || !categoryId) {
        throw new Error("Todos los campos son obligatorios.");
    }

    await prisma.destination.update({
        where: { id },
        data: {
            name,
            slug,
            description,
            province,
            categoryId,
        },
    });
}


export async function eliminarDestino(formData) {
    const id = formData.get("id");

    if (!id) {
        throw new Error("No se ha indicado el destino.");
    }

    await prisma.destination.delete({
        where: { id },
    });
}
