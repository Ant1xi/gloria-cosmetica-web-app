import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import FilterBar from '../components/catalog/FilterBar'
import Pagination from '../components/catalog/Pagination'
import ProductGrid from '../components/catalog/ProductGrid'
import BenefitsStrip from '../components/sections/BenefitsStrip'
import CtaBand from '../components/sections/CtaBand'
import FeaturedCoverflow from '../components/sections/FeaturedCoverflow'
import GoldDivider from '../components/sections/GoldDivider'
import Hero from '../components/sections/Hero'
import SectionHead from '../components/sections/SectionHead'
import ServicesBand from '../components/sections/ServicesBand'
import { useCategorias } from '../hooks/useCategorias'
import { useDestacados } from '../hooks/useDestacados'
import { useProductos } from '../hooks/useProductos'
import { CATALOGO_ANCHOR, PERFUMES_SLUG } from '../lib/constants'
import './CatalogPage.css'

const EXTRA_INICIAL = {
  q: '',
  genero: '',
  feromonas: false,
  disponibilidad: '',
  orden: 'novedades',
  page: 0,
  size: 12,
}

/**
 * Página de catálogo (Pattern A): carrusel de destacados + UNA rejilla
 * filtrable. La categoría vive en la URL (?categoria=) para que los enlaces del
 * menú la preseleccionen; el resto de filtros, en estado local.
 */
export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoria = searchParams.get('categoria') ?? ''
  const [extra, setExtra] = useState(EXTRA_INICIAL)

  // Al cambiar de categoría: vuelve a la primera página y, si la categoría no es
  // Perfumes, limpia género/feromonas (solo aplican a perfumes).
  useEffect(() => {
    setExtra((e) => {
      const fueraDePerfumes = categoria !== PERFUMES_SLUG && (e.genero || e.feromonas)
      if (e.page === 0 && !fueraDePerfumes) return e
      return { ...e, page: 0, ...(fueraDePerfumes ? { genero: '', feromonas: false } : {}) }
    })
  }, [categoria])

  const filters = useMemo(() => ({ ...extra, categoria }), [extra, categoria])

  function handleFilterChange(partial) {
    if ('categoria' in partial) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (partial.categoria) next.set('categoria', partial.categoria)
          else next.delete('categoria')
          return next
        },
        { replace: false },
      )
      return
    }
    setExtra((e) => ({
      ...e,
      ...partial,
      page: 'page' in partial ? partial.page : 0,
    }))
  }

  const { categorias } = useCategorias()
  const destacados = useDestacados()
  const productos = useProductos(filters)

  return (
    <>
      <Hero />
      <GoldDivider />
      <BenefitsStrip />

      <section className="sec container">
        <SectionHead
          arabic="المجموعة المميزة"
          title="Nuestra colección"
          subtitle="Una selección de los productos más deseados del momento."
        />
        <FeaturedCoverflow
          products={destacados.products}
          loading={destacados.loading}
          error={destacados.error}
          onRetry={destacados.refetch}
        />
      </section>

      <section className="sec container" id={CATALOGO_ANCHOR}>
        <SectionHead
          arabic="العطور"
          title="Nuestros productos"
          subtitle="Perfumes y cosmética. Filtra por categoría, género y más."
        />
        <FilterBar categorias={categorias} value={filters} onChange={handleFilterChange} />
        <ProductGrid
          products={productos.products}
          loading={productos.loading}
          error={productos.error}
          isEmpty={productos.isEmpty}
          onRetry={productos.refetch}
        />
        <Pagination
          page={productos.page}
          totalPages={productos.totalPages}
          first={productos.first}
          last={productos.last}
          onPage={(n) => handleFilterChange({ page: n })}
        />
      </section>

      <ServicesBand />
      <CtaBand />
    </>
  )
}
