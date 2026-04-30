import { BusTable } from './BusTable'
import type { BusResponse } from '../types'

type DashboardScreenProps = {
  buses: BusResponse[]
  page: number
  size: number
  totalPages: number
  totalElements: number
  loading: boolean
  error: string
  onPrevious: () => void
  onNext: () => void
  onDetail: (id: string) => void
  onLogout: () => void
}

export function DashboardScreen({
  buses,
  page,
  size,
  totalPages,
  totalElements,
  loading,
  error,
  onPrevious,
  onNext,
  onDetail,
  onLogout,
}: DashboardScreenProps) {
  return (
    <>
      <section className="hero-card dashboard-hero">
        <div>
          <p className="eyebrow">Bus Service Frontend</p>
          <h1>Listado de buses en tiempo real</h1>
          <p className="hero-copy">
            Consumo del endpoint <strong>/bus</strong> con React 19, <strong>useState</strong>,{' '}
            <strong>useEffect</strong> y <strong>fetch</strong>.
          </p>
        </div>

        <div className="hero-stats">
          <article>
            <span>Total buses</span>
            <strong>{totalElements}</strong>
          </article>
          <article>
            <span>Página actual</span>
            <strong>{page + 1}</strong>
          </article>
          <article>
            <span>Paginación</span>
            <strong>{size} por página</strong>
          </article>
          <article>
            <span>Autenticación</span>
            <strong>Conectado</strong>
          </article>
        </div>
      </section>

      <section className="table-card session-card">
        <div className="table-header">
          <div>
            <h2>Sesión activa</h2>
            <p>El token JWT ya está cargado en memoria local del navegador.</p>
          </div>

          <button type="button" className="logout-button" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      </section>

      <BusTable
        buses={buses}
        loading={loading}
        error={error}
        page={page}
        totalPages={totalPages}
        totalElements={totalElements}
        onPrevious={onPrevious}
        onNext={onNext}
        onDetail={onDetail}
      />
    </>
  )
}
