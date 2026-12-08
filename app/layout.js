
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Tema from "./tema";
import RegistroSW from "./RegistroSW";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Explora Andalucía",
  description:
    "Descubre los pueblos, playas, ciudades y paisajes más bonitos de Andalucía.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <RegistroSW />
        <Tema />
        {children}
      </body>
    </html>
  );
}
