/**
 * Where each home service row lives. Detail pages exist in Spanish only, so
 * other languages land on the row itself in the home page, which opens it.
 * Kept apart from lib/servicios.ts so client components do not bundle every
 * page's copy.
 */
export const SERVICE_PATHS = {
  apps: "/servicios/apps-moviles",
  ia: "/servicios/ia-y-automatizaciones",
  ecommerce: "/servicios/tiendas-online",
  mercadolibre: "/servicios/mercado-libre",
  marketing: "/servicios/marketing-digital",
  redes: "/servicios/community-manager",
  sitios: "/servicios/paginas-web",
  sistemas: "/servicios/sistemas-a-medida",
  automatizaciones: "/servicios/ia-y-automatizaciones",
  ciberseguridad: "/servicios/ciberseguridad",
  infraestructura: "/servicios/infraestructura-cloud",
  consultoria: "/servicios/consultoria",
} as const

export type ServiceKey = keyof typeof SERVICE_PATHS

/** Anchor of a service row in the home page. */
export const serviceRowId = (key: ServiceKey) => `servicio-${key}`
