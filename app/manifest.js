
export default function manifest() {
    return {
        name: "Explora Andalucía",
        short_name: "Explora Andalucía",
        description:
            "Descubre los pueblos, playas, ciudades y paisajes de Andalucía.",
        start_url: "/",
        display: "standalone",
        background_color: "#faf8f2",
        theme_color: "#245c45",
        lang: "es",
        icons: [
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
