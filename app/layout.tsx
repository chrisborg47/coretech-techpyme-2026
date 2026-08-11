import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CORETECH | Infraestructura y soporte tecnológico para PYMEs",
  description:
    "CORETECH ofrece soluciones de redes, infraestructura y soporte tecnológico para pequeñas y medianas empresas.",
  icons: {
    icon: "/logo-coretech.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
