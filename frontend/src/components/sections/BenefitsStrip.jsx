import { MessagesSquare, ShieldCheck, Truck } from 'lucide-react'

import Reveal from '../common/Reveal'
import './BenefitsStrip.css'

const ITEMS = [
  {
    Icon: ShieldCheck,
    title: '100% Originales',
    text: 'Fragancias y cosmética auténticas, nada de imitaciones. Calidad garantizada.',
  },
  {
    Icon: MessagesSquare,
    title: 'Asesoramiento',
    text: 'Te ayudo a elegir según tus gustos y ocasión. Trato cercano y personal.',
  },
  {
    Icon: Truck,
    title: 'Entrega cercana',
    text: 'Recogida y entrega en la zona. Pide cómodo por WhatsApp y lo recibes.',
  },
]

/** Tres beneficios destacados bajo el hero. */
export default function BenefitsStrip() {
  return (
    <section className="benef container">
      {ITEMS.map(({ Icon, title, text }) => (
        <Reveal className="benef__it" key={title}>
          <Icon className="benef__ic" strokeWidth={1.4} aria-hidden="true" />
          <h4 className="benef__title">{title}</h4>
          <p className="benef__text">{text}</p>
        </Reveal>
      ))}
    </section>
  )
}
