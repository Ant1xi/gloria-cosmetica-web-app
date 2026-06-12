import { useState } from 'react'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

import { cambiarEstado, eliminarProducto } from '../../api/admin'
import { useAdminProductos } from '../../hooks/useAdminProductos'
import { useCategorias } from '../../hooks/useCategorias'
import { flattenCategorias } from '../../lib/categorias'
import './AdminProductsPage.css'

const DISP_LABEL = { EN_STOCK: 'En stock', SIN_STOCK: 'Agotado', BAJO_ENCARGO: 'Bajo encargo' }

/** Almacén digital: listado de productos (todos), filtros y acciones. */
export default function AdminProductsPage() {
  const [filters, setFilters] = useState({
    q: '',
    activo: '',
    disponibilidad: '',
    categoria: '',
    page: 0,
    size: 20,
  })
  const { data, loading, error, refetch } = useAdminProductos(filters)
  const { categorias } = useCategorias()
  const cats = flattenCategorias(categorias)
  const productos = data?.content ?? []

  function update(partial) {
    setFilters((f) => ({ ...f, ...partial, page: 'page' in partial ? partial.page : 0 }))
  }

  async function toggle(p) {
    try {
      await cambiarEstado(p.id, !p.activo)
      refetch()
    } catch (err) {
      window.alert(err.message ?? 'No se pudo cambiar el estado.')
    }
  }

  async function remove(p) {
    if (!window.confirm(`¿Borrar "${p.nombre}"? No se puede deshacer.`)) return
    try {
      await eliminarProducto(p.id)
      refetch()
    } catch (err) {
      window.alert(err.message ?? 'No se pudo borrar.')
    }
  }

  return (
    <div className="adminlist">
      <div className="adminlist__head">
        <h1 className="adminlist__title">Productos</h1>
        <Link to="/admin/productos/nuevo" className="adminlist__new">
          <Plus size={16} aria-hidden="true" /> Nuevo
        </Link>
      </div>

      <div className="adminlist__filters">
        <input
          type="search"
          placeholder="Buscar por nombre…"
          aria-label="Buscar"
          value={filters.q}
          onChange={(e) => update({ q: e.target.value })}
        />
        <select aria-label="Estado" value={filters.activo} onChange={(e) => update({ activo: e.target.value })}>
          <option value="">Todos</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>
        <select
          aria-label="Disponibilidad"
          value={filters.disponibilidad}
          onChange={(e) => update({ disponibilidad: e.target.value })}
        >
          <option value="">Disponibilidad</option>
          <option value="EN_STOCK">En stock</option>
          <option value="SIN_STOCK">Agotado</option>
          <option value="BAJO_ENCARGO">Bajo encargo</option>
        </select>
        <select aria-label="Categoría" value={filters.categoria} onChange={(e) => update({ categoria: e.target.value })}>
          <option value="">Todas las categorías</option>
          {cats.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.depth ? '— ' : ''}
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="adminlist__msg">Cargando…</p>}
      {error && (
        <p className="adminlist__msg">
          {error.message}{' '}
          <button type="button" className="adminlist__retry" onClick={refetch}>
            Reintentar
          </button>
        </p>
      )}
      {!loading && !error && productos.length === 0 && (
        <p className="adminlist__msg">No hay productos para estos filtros.</p>
      )}

      {!loading && !error && productos.length > 0 && (
        <div className="adminlist__tablewrap">
          <table className="adminlist__table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Disponibilidad</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id} className={p.activo ? '' : 'is-inactive'}>
                  <td>
                    {p.nombre}
                    {p.liquidacion && <span className="adminlist__tag">Liquidación</span>}
                  </td>
                  <td>{p.categoriaNombre}</td>
                  <td>{p.precio != null ? `${p.precio} €` : '—'}</td>
                  <td>{DISP_LABEL[p.disponibilidad] ?? p.disponibilidad}</td>
                  <td>
                    <span className={`adminlist__estado ${p.activo ? 'is-on' : 'is-off'}`}>
                      {p.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="adminlist__actions">
                    <Link to={`/admin/productos/${p.id}`} title="Editar" aria-label="Editar">
                      <Pencil size={16} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(p)}
                      title={p.activo ? 'Desactivar' : 'Activar'}
                      aria-label={p.activo ? 'Desactivar' : 'Activar'}
                    >
                      {p.activo ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button type="button" onClick={() => remove(p)} title="Borrar" aria-label="Borrar">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className="adminlist__pager">
          <button type="button" disabled={data.first} onClick={() => update({ page: data.page - 1 })}>
            Anterior
          </button>
          <span>
            Página {data.page + 1} de {data.totalPages}
          </span>
          <button type="button" disabled={data.last} onClick={() => update({ page: data.page + 1 })}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  )
}
