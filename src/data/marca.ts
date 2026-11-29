// El mismo contenido se publica con dos marcas: RCG Softrix (/, /softrix/…) y
// RC Group (/rc-group, /rc-group/…). La página la decide por su ruta.
export type Marca = "softrix" | "rcgroup";

export const RAIZ_RCGROUP = "/rc-group";

// Al compilar (build.format: "file") la ruta llega como «/rc-group.html».
export function marcaDe(url: URL): Marca {
  const ruta = url.pathname.replace(/\.html$/, "");
  return ruta === RAIZ_RCGROUP || ruta.startsWith(`${RAIZ_RCGROUP}/`) ? "rcgroup" : "softrix";
}

/** Lleva un enlace interno de RCG Softrix a su equivalente en la marca de la página. */
export function enMarca(url: URL, href: string): string {
  if (marcaDe(url) !== "rcgroup") return href;
  if (href.startsWith("/softrix/")) return href.replace("/softrix", RAIZ_RCGROUP);
  if (href === "/" || href.startsWith("/#") || href.startsWith("/?"))
    return RAIZ_RCGROUP + href.slice(1);
  if (href === "/iniciar-sesion") return `${RAIZ_RCGROUP}/iniciar-sesion`;
  return href;
}
