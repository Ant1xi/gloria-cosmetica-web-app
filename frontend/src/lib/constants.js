// Número de WhatsApp — PLACEHOLDER hasta tener el real (sin "+", formato wa.me).
export const WHATSAPP_NUMBER = '34600000000'

// Enlaces del menú: cada uno preselecciona una categoría y hace scroll al catálogo.
export const NAV_LINKS = [
  { label: 'Perfumes', slug: 'perfumes' },
  { label: 'Piel', slug: 'cuidado' },
  { label: 'Cabello', slug: 'cabello' },
]

// Opciones de ordenación (coinciden con el parámetro `orden` del backend).
export const ORDEN_OPTIONS = [
  { value: 'novedades', label: 'Novedades' },
  { value: 'mas_vendidos', label: 'Más vendidos' },
  { value: 'precio_asc', label: 'Precio: de menor a mayor' },
  { value: 'precio_desc', label: 'Precio: de mayor a menor' },
]

// Icono placeholder por defecto según la categoría, cuando el producto no trae
// `icono`. El ancla de catálogo es el id de esta sección.
export const ICON_BY_SLUG = {
  perfumes: 'frasco',
  cuidado: 'tarro',
  cabello: 'gota',
}

export const CATALOGO_ANCHOR = 'catalogo'
