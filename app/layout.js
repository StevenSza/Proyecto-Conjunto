import "./globals.css";

export const metadata = {
  title: "El expediente de la espada",
  description: "Las cartas de cada museo del proyecto, unidas por la espada de Bolívar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600&family=Inter:wght@400;500&family=Lora:ital,wght@1,400;1,500&family=Oswald:wght@600;700&family=Special+Elite&family=Caveat:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
