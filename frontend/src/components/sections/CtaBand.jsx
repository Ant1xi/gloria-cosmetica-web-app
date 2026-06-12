import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import './CtaBand.css'

/** Banda final de llamada a la acción hacia WhatsApp. */
export default function CtaBand() {
  const whatsappUrl = useWhatsAppUrl()
  return (
    <section className="cta-banda container">
      <Reveal as="div" className="cta-banda__ar arabic" lang="ar">
        أهلاً وسهلاً
      </Reveal>
      <Reveal as="h2" className="cta-banda__title">
        ¿Buscas tu próxima fragancia?
      </Reveal>
      <Reveal as="p" className="cta-banda__text">
        Cuéntame qué te gusta y te recomiendo. Hacer un pedido es tan fácil como
        mandar un mensaje.
      </Reveal>
      <Reveal>
        <Button
          href={whatsappUrl ?? '#'}
          variant="gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escríbeme por WhatsApp
        </Button>
      </Reveal>
    </section>
  )
}
