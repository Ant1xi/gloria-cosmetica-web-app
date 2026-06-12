// Formato de precio fiel al diseño: "39€" (sin decimales, símbolo pegado).
export function formatPrecio(precio) {
  return `${Math.round(Number(precio))}€`
}

// "39€ · 100 ml" (medida por defecto "ud." si no viene).
export function formatPrecioMed(precio, med) {
  return `${formatPrecio(precio)} · ${med ?? 'ud.'}`
}
