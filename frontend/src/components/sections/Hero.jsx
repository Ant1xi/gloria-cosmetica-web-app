import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import { CATALOGO_ANCHOR } from '../../lib/constants'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import './Hero.css'

/** Hero: copy a la izquierda, figura del producto (placeholder) a la derecha. */
export default function Hero() {
  const whatsappUrl = useWhatsAppUrl()
  return (
    <section className="hero container" id="inicio">
      <div className="hero__grid">
        <Reveal>
          <div className="hero__ar arabic" lang="ar">
            عطور الشرق الأصيلة
          </div>
          <span className="eyebrow">Perfumería &amp; Cosmética Árabe</span>
          <h1 className="hero__title">
            El arte del
            <span className="hero__gold">perfume árabe</span>
          </h1>
          <p className="hero__desc">
            Oud, almizcle, ámbar y rosa. Fragancias originales de las mejores casas
            y cosmética natural, seleccionadas a mano por Gloria.
          </p>
          <div className="hero__actions">
            <Button href={`#${CATALOGO_ANCHOR}`} variant="gold">
              Ver la colección
            </Button>
            <Button
              href={whatsappUrl ?? '#'}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hacer un pedido
            </Button>
          </div>
        </Reveal>

        <Reveal className="hero__fig">
          <div className="hero__halo" aria-hidden="true" />
          <div className="hero__ring" aria-hidden="true" />
          <div className="hero__prod">
            <svg className="hero__prod-svg" viewBox="0 0 120 200" fill="none" strokeWidth="2" aria-hidden="true">
              <rect x="44" y="6" width="32" height="22" rx="3" />
              <path d="M40 28h40l8 22v132a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10V50z" />
              <line x1="32" y1="92" x2="88" y2="92" />
              <text x="60" y="130" fontFamily="serif" fontSize="10" textAnchor="middle">
                TU PNG
              </text>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
