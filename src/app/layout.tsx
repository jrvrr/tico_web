import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tico Web",
  description: "Proyecto web creado con Next.js",
  icons: {
    icon: "/assets/png/ticoCabeza.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#3971b8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
