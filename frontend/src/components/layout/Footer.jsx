import { Link } from 'react-router-dom'

import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import './Footer.css'

/** Pie con marca, enlaces de tienda y contacto. */
export default function Footer() {
  const whatsappUrl = useWhatsAppUrl()
  return (
    <footer className="footer" id="contacto">
      <div className="container footer__cols">
        <div>
          <div className="footer__brand">
            <span className="footer__nombre">GLORIA</span>
            <span className="arabic" lang="ar">
              عطور ومستحضرات
            </span>
          </div>
          <p>
            Perfumería y cosmética árabe seleccionada a mano. Pedidos y consultas
            por WhatsApp, con entrega y recogida en la zona.
          </p>
        </div>

        <div>
          <h4>Tienda</h4>
          <ul>
            <li>
              <Link to="/?categoria=perfumes">Perfumes árabes</Link>
            </li>
            <li>
              <Link to="/?categoria=cosmetica">Cosmética</Link>
            </li>
            <li>
              <Link to="/?categoria=cremas-faciales">Cremas faciales</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contacto</h4>
          <ul>
            <li>
              <a href={whatsappUrl ?? '#'} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href="#contacto">Instagram</a>
            </li>
            <li>Lun–Sáb · 10:00–21:00</li>
          </ul>
        </div>
      </div>

      <div className="container">
        <p className="footer__copy">
          © 2026 Gloria · Perfumería &amp; Cosmética Árabe
        </p>
      </div>
    </footer>
  )
}
