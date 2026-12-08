
"use client";

import { useEffect, useState } from "react";

export default function Tema() {
    const [oscuro, setOscuro] = useState(false);

    useEffect(() => {
        const guardado = localStorage.getItem("tema");
        const esOscuro = guardado === "oscuro";

        setOscuro(esOscuro);
        document.documentElement.dataset.theme = esOscuro
            ? "oscuro"
            : "claro";
    }, []);

    function cambiarTema() {
        const nuevoTema = !oscuro;

        setOscuro(nuevoTema);

        document.documentElement.dataset.theme = nuevoTema
            ? "oscuro"
            : "claro";

        localStorage.setItem(
            "tema",
            nuevoTema ? "oscuro" : "claro"
        );
    }

    return (
        <button
            type="button"
            className="boton-tema"
            onClick={cambiarTema}
            aria-label="Cambiar tema de la página"
        >
            {oscuro ? "☀️ Modo claro" : "🌙 Modo oscuro"}
        </button>
    );
}
