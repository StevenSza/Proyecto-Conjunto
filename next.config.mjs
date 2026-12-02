// Sitio estático: "npm run build" deja la página lista en la carpeta out/.
// Si se publica en una subcarpeta (por ejemplo GitHub Pages), poner esa ruta en NEXT_PUBLIC_BASE_PATH.
const nextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
};

export default nextConfig;
