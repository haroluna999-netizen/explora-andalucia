
"use server";

import prisma from "./lib/prisma";
import cloudinary from "./lib/cloudinary";
import { revalidatePath } from "next/cache";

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


export async function subirFotografia(formData) {
    const file = formData.get("foto");
    const alt = formData.get("alt");
    const destinationId = formData.get("destinationId");

    if (!file || file.size === 0 || !destinationId || !alt) {
        throw new Error("Debes completar todos los campos.");
    }

    if (!file.type.startsWith("image/")) {
        throw new Error("El archivo debe ser una imagen.");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("La imagen no puede superar los 5 MB.");
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const resultado = await cloudinary.uploader.upload(
        `data:${file.type};base64,${buffer.toString("base64")}`,
        {
            folder: "explora-andalucia",
        }
    );

    await prisma.photo.create({
        data: {
            url: resultado.secure_url,
            alt,
            cloudinaryId: resultado.public_id,
            destinationId,
        },
    });

    revalidatePath("/");
    revalidatePath("/editar");
}


export async function guardarFavorito(formData) {
    const destinationId = formData.get("destinationId");

    if (!destinationId) {
        throw new Error("No se ha indicado el destino.");
    }

    await prisma.favorite.upsert({
        where: { destinationId },
        update: {},
        create: { destinationId },
    });

    revalidatePath("/");
    revalidatePath("/destinos");
    revalidatePath("/favoritos");
}

export async function quitarFavorito(formData) {
    const destinationId = formData.get("destinationId");

    if (!destinationId) {
        throw new Error("No se ha indicado el destino.");
    }

    await prisma.favorite.deleteMany({
        where: { destinationId },
    });

    revalidatePath("/");
    revalidatePath("/destinos");
    revalidatePath("/favoritos");
}
