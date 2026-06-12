import { WHATSAPP_NUMBER } from './constants'

/**
 * Construye el enlace wa.me con un mensaje prerrellenado. Si se pasa un producto,
 * el mensaje lo menciona. PLACEHOLDER: el número real se configura en constants.js.
 */
export function buildWhatsAppUrl(product) {
  const base = product
    ? `Hola Gloria, me interesa "${product.nombre}". ¿Está disponible?`
    : 'Hola Gloria, me gustaría hacer un pedido.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(base)}`
}
