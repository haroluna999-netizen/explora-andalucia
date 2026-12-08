"use client";

import { useEffect } from "react";

export default function RegistroSW() {
    useEffect(() => {
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker
                .register("/sw.js")
                .then(() => console.log("PWA: service worker registrado"))
                .catch((error) =>
                    console.error("Error al registrar el service worker:", error)
                );
        }
    }, []);

    return null;
}