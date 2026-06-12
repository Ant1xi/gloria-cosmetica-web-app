import { ChevronLeft, ChevronRight } from 'lucide-react'

import './Pagination.css'

/** Controles de paginación de la rejilla principal. */
export default function Pagination({ page, totalPages, first, last, onPage }) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Paginación">
      <button
        type="button"
        className="pagination__btn"
        disabled={first}
        onClick={() => onPage(page - 1)}
        aria-label="Página anterior"
      >
        <ChevronLeft size={18} />
      </button>
      <span className="pagination__info">
        Página {page + 1} de {totalPages}
      </span>
      <button
        type="button"
        className="pagination__btn"
        disabled={last}
        onClick={() => onPage(page + 1)}
        aria-label="Página siguiente"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  )
}
