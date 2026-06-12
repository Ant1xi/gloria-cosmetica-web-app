/**
 * Construye el enlace wa.me con un mensaje prerrellenado. El número viene de
 * GET /api/config (no se hardcodea). Devuelve null si aún no hay número.
 */
export function buildWhatsAppUrl(whatsappNumber, product) {
  if (!whatsappNumber) {
    return null
  }
  const mensaje = product
    ? `Hola Gloria, me interesa "${product.nombre}". ¿Está disponible?`
    : 'Hola Gloria, me gustaría hacer un pedido.'
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`
}
