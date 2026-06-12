import {
  BadgeCheck,
  CalendarDays,
  Gift,
  Heart,
  Leaf,
  MessageCircle,
  Sparkles,
  Truck,
} from 'lucide-react'

import Reveal from '../common/Reveal'
import SectionHead from './SectionHead'
import './ServicesBand.css'

const ITEMS = [
  { Icon: BadgeCheck, label: 'Originales', text: 'Productos auténticos de marca.' },
  { Icon: Sparkles, label: 'Selección', text: 'Solo lo mejor de cada casa.' },
  { Icon: Heart, label: 'Trato cercano', text: 'Atención personal y honesta.' },
  { Icon: Leaf, label: 'Cosmética natural', text: 'Argán, colágeno, caracol y más.' },
  { Icon: Truck, label: 'Entrega zona', text: 'Recogida y reparto local.' },
  { Icon: MessageCircle, label: 'Pide por WhatsApp', text: 'Rápido y sin complicaciones.' },
  { Icon: CalendarDays, label: 'Novedades', text: 'Nuevos productos cada semana.' },
  { Icon: Gift, label: 'Regalo perfecto', text: 'Ideales para detalles y eventos.' },
]

/** Banda "Por qué comprar con Gloria": 8 motivos. */
export default function ServicesBand() {
  return (
    <section className="serv">
      <div className="container">
        <SectionHead arabic="لماذا غلوريا" title="Por qué comprar con Gloria" deco={false} />
        <div className="serv__grid">
          {ITEMS.map(({ Icon, label, text }) => (
            <Reveal className="serv__it" key={label}>
              <Icon className="serv__ic" strokeWidth={1.4} aria-hidden="true" />
              <h5 className="serv__label">{label}</h5>
              <p className="serv__text">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
