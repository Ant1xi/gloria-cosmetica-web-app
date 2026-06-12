import { buildWhatsAppUrl } from '../lib/whatsapp'
import { useConfig } from './useConfig'

/** Enlace wa.me ya construido con el número de /api/config. null hasta que carga. */
export function useWhatsAppUrl(product) {
  const { whatsappNumber } = useConfig()
  return buildWhatsAppUrl(whatsappNumber, product)
}
