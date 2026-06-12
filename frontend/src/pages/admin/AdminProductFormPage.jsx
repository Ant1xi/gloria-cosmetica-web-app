import { useEffect, useState } from 'react'
import { ArrowLeft, Upload } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import {
  actualizarProducto,
  crearProducto,
  getAdminProducto,
  subirImagen,
} from '../../api/admin'
import { useCategorias } from '../../hooks/useCategorias'
import { flattenCategorias } from '../../lib/categorias'
import './AdminProductFormPage.css'

const ICONO_OPTIONS = [
  { value: 'frasco', label: 'Frasco' },
  { value: 'tarro', label: 'Tarro' },
  { value: 'gota', label: 'Gota' },
  { value: 'pintalabios', label: 'Pintalabios' },
]

const VACIO = {
  nombre: '',
  nombreArabe: '',
  descripcion: '',
  precio: '',
  categoriaId: '',
  genero: '',
  feromonas: false,
  disponibilidad: 'EN_STOCK',
  liquidacion: false,
  destacado: false,
  ventas: 0,
  med: '',
  icono: '',
  imagenUrl: '',
  propiedadesText: '',
}

/** Alta/edición de producto (con subida de imagen). */
export default function AdminProductFormPage() {
  const { id } = useParams()
  const esEdicion = Boolean(id)
  const navigate = useNavigate()
  const { categorias } = useCategorias()
  const cats = flattenCategorias(categorias)

  const [form, setForm] = useState(VACIO)
  const [cargando, setCargando] = useState(esEdicion)
  const [subiendo, setSubiendo] = useState(false)
  const [error, setError] = useState(null)
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (!esEdicion) return
    const controller = new AbortController()
    getAdminProducto(id, controller.signal)
      .then((p) => {
        setForm({
          nombre: p.nombre ?? '',
          nombreArabe: p.nombreArabe ?? '',
          descripcion: p.descripcion ?? '',
          precio: p.precio ?? '',
          categoriaId: String(p.categoriaId ?? ''),
          genero: p.genero ?? '',
          feromonas: Boolean(p.feromonas),
          disponibilidad: p.disponibilidad ?? 'EN_STOCK',
          liquidacion: Boolean(p.liquidacion),
          destacado: Boolean(p.destacado),
          ventas: p.ventas ?? 0,
          med: p.med ?? '',
          icono: p.icono ?? '',
          imagenUrl: p.imagenUrl ?? '',
          propiedadesText: (p.propiedades ?? []).join('\n'),
        })
        setCargando(false)
      })
      .catch((err) => {
        if (!err.canceled) {
          setError(err.message ?? 'No se pudo cargar el producto.')
          setCargando(false)
        }
      })
    return () => controller.abort()
  }, [id, esEdicion])

  const catSeleccionada = cats.find((c) => String(c.id) === form.categoriaId)
  const esPerfume = Boolean(catSeleccionada?.esPerfume)

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function onCategoria(value) {
    const cat = cats.find((c) => String(c.id) === value)
    setForm((f) => ({
      ...f,
      categoriaId: value,
      // género/feromonas solo aplican a perfumes
      genero: cat?.esPerfume ? f.genero : '',
      feromonas: cat?.esPerfume ? f.feromonas : false,
    }))
  }

  async function onArchivo(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setSubiendo(true)
    setError(null)
    try {
      const { url } = await subirImagen(file)
      set('imagenUrl', url)
    } catch (err) {
      setError(err.message ?? 'No se pudo subir la imagen.')
    } finally {
      setSubiendo(false)
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    setGuardando(true)
    setError(null)
    const body = {
      nombre: form.nombre.trim(),
      nombreArabe: form.nombreArabe.trim() || null,
      descripcion: form.descripcion.trim(),
      precio: form.precio === '' ? null : Number(form.precio),
      categoriaId: Number(form.categoriaId),
      imagenUrl: form.imagenUrl || null,
      destacado: form.destacado,
      ventas: form.ventas === '' ? 0 : Number(form.ventas),
      med: form.med.trim() || null,
      icono: form.icono || null,
      genero: esPerfume ? form.genero || null : null,
      feromonas: esPerfume ? form.feromonas : false,
      disponibilidad: form.disponibilidad,
      liquidacion: form.liquidacion,
      propiedades: form.propiedadesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    }
    try {
      if (esEdicion) {
        await actualizarProducto(id, body)
      } else {
        await crearProducto(body)
      }
      navigate('/admin')
    } catch (err) {
      setError(err.message ?? 'No se pudo guardar.')
      setGuardando(false)
    }
  }

  if (cargando) {
    return <p className="adminform__msg">Cargando…</p>
  }

  return (
    <div className="adminform">
      <Link to="/admin" className="adminform__back">
        <ArrowLeft size={16} aria-hidden="true" /> Volver
      </Link>
      <h1 className="adminform__title">{esEdicion ? 'Editar producto' : 'Nuevo producto'}</h1>

      <form className="adminform__form" onSubmit={onSubmit}>
        <div className="adminform__grid">
          <label className="adminform__field adminform__field--wide">
            <span>Nombre *</span>
            <input value={form.nombre} onChange={(e) => set('nombre', e.target.value)} required maxLength={160} />
          </label>

          <label className="adminform__field">
            <span>Nombre árabe</span>
            <input value={form.nombreArabe} onChange={(e) => set('nombreArabe', e.target.value)} maxLength={160} dir="rtl" />
          </label>

          <label className="adminform__field adminform__field--wide">
            <span>Descripción *</span>
            <textarea
              value={form.descripcion}
              onChange={(e) => set('descripcion', e.target.value)}
              required
              maxLength={1000}
              rows={3}
            />
          </label>

          <label className="adminform__field">
            <span>Categoría *</span>
            <select value={form.categoriaId} onChange={(e) => onCategoria(e.target.value)} required>
              <option value="" disabled>
                Elige…
              </option>
              {cats.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.depth ? '— ' : ''}
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>

          <label className="adminform__field">
            <span>Precio (€) · interno</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.precio}
              onChange={(e) => set('precio', e.target.value)}
            />
          </label>

          {esPerfume && (
            <>
              <label className="adminform__field">
                <span>Género</span>
                <select value={form.genero} onChange={(e) => set('genero', e.target.value)}>
                  <option value="">Sin especificar</option>
                  <option value="HOMBRE">Hombre</option>
                  <option value="MUJER">Mujer</option>
                  <option value="UNISEX">Unisex</option>
                </select>
              </label>
              <label className="adminform__check">
                <input type="checkbox" checked={form.feromonas} onChange={(e) => set('feromonas', e.target.checked)} />
                Con feromonas
              </label>
            </>
          )}

          <label className="adminform__field">
            <span>Disponibilidad</span>
            <select value={form.disponibilidad} onChange={(e) => set('disponibilidad', e.target.value)}>
              <option value="EN_STOCK">En stock</option>
              <option value="SIN_STOCK">Agotado</option>
              <option value="BAJO_ENCARGO">Bajo encargo</option>
            </select>
          </label>

          <label className="adminform__field">
            <span>Medida</span>
            <input value={form.med} onChange={(e) => set('med', e.target.value)} placeholder="100 ml" maxLength={40} />
          </label>

          <label className="adminform__field">
            <span>Icono placeholder</span>
            <select value={form.icono} onChange={(e) => set('icono', e.target.value)}>
              <option value="">Por categoría</option>
              {ICONO_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="adminform__field">
            <span>Ventas</span>
            <input type="number" min="0" value={form.ventas} onChange={(e) => set('ventas', e.target.value)} />
          </label>

          <div className="adminform__checks">
            <label className="adminform__check">
              <input type="checkbox" checked={form.destacado} onChange={(e) => set('destacado', e.target.checked)} />
              Destacado (carrusel)
            </label>
            <label className="adminform__check">
              <input type="checkbox" checked={form.liquidacion} onChange={(e) => set('liquidacion', e.target.checked)} />
              En liquidación
            </label>
          </div>

          <label className="adminform__field adminform__field--wide">
            <span>Propiedades (una por línea)</span>
            <textarea
              value={form.propiedadesText}
              onChange={(e) => set('propiedadesText', e.target.value)}
              rows={3}
              placeholder={'Floral\nLarga duración'}
            />
          </label>

          <div className="adminform__field adminform__field--wide">
            <span>Imagen</span>
            <div className="adminform__upload">
              {form.imagenUrl ? (
                <img className="adminform__preview" src={form.imagenUrl} alt="Vista previa" />
              ) : (
                <div className="adminform__preview adminform__preview--empty">Sin imagen</div>
              )}
              <div className="adminform__upload-actions">
                <label className="adminform__filebtn">
                  <Upload size={16} aria-hidden="true" />
                  {subiendo ? 'Subiendo…' : 'Subir imagen'}
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onArchivo} hidden />
                </label>
                {form.imagenUrl && (
                  <button type="button" className="adminform__clearimg" onClick={() => set('imagenUrl', '')}>
                    Quitar
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p className="adminform__error" role="alert">
            {error}
          </p>
        )}

        <div className="adminform__footer">
          <Link to="/admin" className="adminform__cancel">
            Cancelar
          </Link>
          <button type="submit" className="adminform__save" disabled={guardando || subiendo}>
            {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear producto'}
          </button>
        </div>
      </form>
    </div>
  )
}
