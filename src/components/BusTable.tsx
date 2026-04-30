import type { BusResponse } from '../types'

type BusTableProps = {
  buses: BusResponse[]
  loading: boolean
  error: string
  page: number
  totalPages: number
  totalElements: number
  onPrevious: () => void
  onNext: () => void
  onDetail: (id: string) => void
}

export function BusTable({
  buses,
  loading,
  error,
  page,
  totalPages,
  totalElements,
  onPrevious,
  onNext,
  onDetail,
}: BusTableProps) {
  return (
    <section className="table-card buses-card">
      <div className="table-header buses-header">
        <div>
          <h2>Tabla de buses</h2>
          <p>
            Página <strong>{page + 1}</strong> de <strong>{totalPages || 1}</strong>
          </p>
        </div>

        <div className="pagination-controls">
          <button type="button" onClick={onPrevious} disabled={page === 0 || loading}>
            Anterior
          </button>
          <button type="button" onClick={onNext} disabled={loading || page + 1 >= totalPages}>
            Siguiente
          </button>
        </div>
      </div>

      <div className="table-summary">
        <div>
          <span>Registros cargados</span>
          <strong>{buses.length}</strong>
        </div>
        <div>
          <span>Total registrado</span>
          <strong>{totalElements}</strong>
        </div>
        <div>
          <span>Estado</span>
          <strong>{loading ? 'Cargando' : 'Listo'}</strong>
        </div>
      </div>

      {loading ? (
        <div className="state-box">Cargando buses...</div>
      ) : error ? (
        <div className="state-box error">{error}</div>
      ) : buses.length === 0 ? (
        <div className="state-box">No hay buses para mostrar.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Placa</th>
                <th>Marca</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td>
                    <div className="bus-identity">
                      <strong>{bus.numeroBus}</strong>
                      <span>{bus.id.slice(0, 8)}</span>
                    </div>
                  </td>
                  <td>{bus.placa}</td>
                  <td>
                    <span className="brand-pill">{bus.brand?.nombre ?? 'Sin marca'}</span>
                  </td>
                  <td>
                    <span className={`status ${bus.activo ? 'active' : 'inactive'}`}>
                      {bus.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <button type="button" className="detail-button" onClick={() => onDetail(bus.id)}>
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
