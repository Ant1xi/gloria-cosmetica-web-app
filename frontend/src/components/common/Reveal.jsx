import { useReveal } from '../../hooks/useReveal'

/**
 * Envoltorio de animación de entrada por scroll. Aplica la clase .reveal y el
 * ref del IntersectionObserver. Respeta prefers-reduced-motion (vía el hook).
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const { ref, isVisible } = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'vis' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  )
}
