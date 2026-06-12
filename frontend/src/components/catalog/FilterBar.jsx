import { Search } from 'lucide-react'

import { ORDEN_OPTIONS } from '../../lib/constants'
import './FilterBar.css'

/**
 * Barra de filtros controlada. Cada control emite onChange({ campo: valor }).
 * El debounce de la búsqueda lo hace el hook, no este componente.
 */
export default function FilterBar({ categorias, value, onChange }) {
  return (
    <form
      className="filterbar"
      role="search"
      aria-label="Filtros de catálogo"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="filterbar__field filterbar__search">
        <Search className="filterbar__search-ic" size={18} aria-hidden="true" />
        <input
          type="search"
          placeholder="Buscar por nombre…"
          aria-label="Buscar productos"
          value={value.q}
          onChange={(e) => onChange({ q: e.target.value })}
        />
      </div>

      <label className="filterbar__field">
        <span className="filterbar__label">Categoría</span>
        <select
          value={value.categoria}
          onChange={(e) => onChange({ categoria: e.target.value })}
        >
          <option value="">Todas</option>
          {categorias.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.nombre}
            </option>
          ))}
        </select>
      </label>

      <div className="filterbar__field filterbar__price">
        <span className="filterbar__label">Precio (€)</span>
        <div className="filterbar__price-inputs">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Mín"
            aria-label="Precio mínimo"
            value={value.precioMin}
            onChange={(e) => onChange({ precioMin: e.target.value })}
          />
          <span aria-hidden="true">–</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Máx"
            aria-label="Precio máximo"
            value={value.precioMax}
            onChange={(e) => onChange({ precioMax: e.target.value })}
          />
        </div>
      </div>

      <label className="filterbar__field">
        <span className="filterbar__label">Orden</span>
        <select
          value={value.orden}
          onChange={(e) => onChange({ orden: e.target.value })}
        >
          {ORDEN_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    </form>
  )
}
