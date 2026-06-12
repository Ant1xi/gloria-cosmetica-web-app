// Enlaces del menú: las dos raíces del árbol de categorías.
export const NAV_LINKS = [
  { label: 'Perfumes', slug: 'perfumes' },
  { label: 'Cosmética', slug: 'cosmetica' },
]

// Opciones de ordenación públicas (sin precio).
export const ORDEN_OPTIONS = [
  { value: 'novedades', label: 'Novedades' },
  { value: 'mas_vendidos', label: 'Más vendidos' },
]

// Opciones de género (solo aplican a perfumes).
export const GENERO_OPTIONS = [
  { value: 'HOMBRE', label: 'Hombre' },
  { value: 'MUJER', label: 'Mujer' },
  { value: 'UNISEX', label: 'Unisex' },
]

// Slug de la categoría raíz "Perfumes" (los filtros de género/feromonas solo se
// muestran cuando está seleccionada).
export const PERFUMES_SLUG = 'perfumes'

// Icono placeholder por defecto según la categoría, cuando el producto no trae
// `icono`. (El valor `icono` del DTO tiene prioridad.)
export const ICON_BY_SLUG = {
  perfumes: 'frasco',
  cosmetica: 'tarro',
  'cremas-faciales': 'tarro',
  'anti-acne': 'gota',
  'protector-solar': 'tarro',
  'champu-anticanas': 'frasco',
}

export const CATALOGO_ANCHOR = 'catalogo'
