import { Link } from 'react-router-dom'

import './Button.css'

/**
 * Botón polimórfico con estética Cinzel. Renderiza <button>, <a> o <Link> según
 * las props. variant: 'gold' (relleno) | 'outline' (contorno).
 */
export default function Button({
  as,
  to,
  href,
  variant = 'gold',
  className = '',
  children,
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  const Tag = as ?? 'button'
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  )
}
