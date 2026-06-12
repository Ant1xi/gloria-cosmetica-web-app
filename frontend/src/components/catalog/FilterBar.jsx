import { Search } from 'lucide-react'

import { GENERO_OPTIONS, ORDEN_OPTIONS, PERFUMES_SLUG } from '../../lib/constants'
import './FilterBar.css'

/**
 * Barra de filtros controlada (API pública, sin precio). Categoría como árbol
 * (Cosmética con subcategorías); género y feromonas solo se muestran en Perfumes.
 * El debounce de la búsqueda lo hace el hook.
 */
export default function FilterBar({ categorias, value, onChange }) {
  const esPerfumes = value.categoria === PERFUMES_SLUG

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
        <select value={value.categoria} onChange={(e) => onChange({ categoria: e.target.value })}>
          <option value="">Todas</option>
          {categorias.map((root) =>
            root.children?.length ? (
              <optgroup key={root.slug} label={root.nombre}>
                <option value={root.slug}>Todo {root.nombre}</option>
                {root.children.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.nombre}
                  </option>
                ))}
              </optgroup>
            ) : (
              <option key={root.slug} value={root.slug}>
                {root.nombre}
              </option>
            ),
          )}
        </select>
      </label>

      {esPerfumes && (
        <>
          <label className="filterbar__field">
            <span className="filterbar__label">Género</span>
            <select value={value.genero} onChange={(e) => onChange({ genero: e.target.value })}>
              <option value="">Todos</option>
              {GENERO_OPTIONS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>

          <label className="filterbar__field filterbar__check">
            <span className="filterbar__label">Feromonas</span>
            <span className="filterbar__check-row">
              <input
                type="checkbox"
                checked={value.feromonas}
                onChange={(e) => onChange({ feromonas: e.target.checked })}
              />
              Solo con feromonas
            </span>
          </label>
        </>
      )}

      <label className="filterbar__field">
        <span className="filterbar__label">Orden</span>
        <select value={value.orden} onChange={(e) => onChange({ orden: e.target.value })}>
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
