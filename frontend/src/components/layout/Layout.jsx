import { Outlet } from 'react-router-dom'

import MarbleBackground from '../../assets/svg/MarbleBackground'
import SvgDefs from '../../assets/svg/SvgDefs'
import Footer from './Footer'
import Header from './Header'

/**
 * Marco público: fondo de mármol + defs SVG (una vez) + cabecera + contenido +
 * pie. El <Outlet/> mantiene cabecera/fondo montados entre rutas.
 */
export default function Layout() {
  return (
    <>
      <MarbleBackground />
      <SvgDefs />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
