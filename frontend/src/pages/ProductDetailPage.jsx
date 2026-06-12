import { useParams } from 'react-router-dom'

import StubPage from './StubPage'

/**
 * Ficha de producto — RESERVADA para una fase posterior. La ruta y el endpoint
 * (GET /api/productos/{id}) ya existen; aquí queda el hueco.
 */
export default function ProductDetailPage() {
  const { id } = useParams()
  return (
    <StubPage
      title="Ficha de producto"
      message={`La ficha detallada del producto #${id} llegará pronto. Mientras, puedes pedir por WhatsApp desde el catálogo.`}
    />
  )
}
