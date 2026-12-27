import type { Metadata, Viewport } from "next";
import "./globals.css";
import LoadingScreen from "./LoadingScreen";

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
      <body>
        <noscript><style>{".ls-overlay { display: none !important; }"}</style></noscript>
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
