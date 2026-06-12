import Reveal from '../common/Reveal'
import './SectionHead.css'

/** Cabecera de sección: eyebrow árabe + título Cormorant + decoración + texto. */
export default function SectionHead({ arabic, title, subtitle, id, deco = true }) {
  return (
    <Reveal className="sec-head" id={id}>
      {arabic && (
        <div className="sec-head__ar arabic" lang="ar">
          {arabic}
        </div>
      )}
      <h2 className="sec-head__title">{title}</h2>
      {deco && (
        <div className="sec-head__deco" aria-hidden="true">
          <span className="sec-head__deco-l" />
          <svg viewBox="0 0 100 100">
            <use href="#star8" />
          </svg>
          <span className="sec-head__deco-r" />
        </div>
      )}
      {subtitle && <p className="sec-head__sub">{subtitle}</p>}
    </Reveal>
  )
}
