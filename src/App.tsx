import { useEffect, useState, type FormEvent } from 'react'
import './App.css'
import { AuthScreen } from './components/AuthScreen'
import { DashboardScreen } from './components/DashboardScreen'
import type { AuthResponse, BusResponse, PageResponse } from './types'

const API_URL = import.meta.env.VITE_API_URL ?? ''
const TOKEN_STORAGE_KEY = 'busservice-token'

function App() {
  const [buses, setBuses] = useState<BusResponse[]>([])
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) ?? '')
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  function buildAuthHeaders(): HeadersInit | undefined {
    return token ? { Authorization: `Bearer ${token}` } : undefined
  }

  useEffect(() => {
    if (!token) {
      setLoading(false)
      setBuses([])
      setTotalPages(0)
      setTotalElements(0)
      setError('Necesitas iniciar sesión para consultar la lista de buses.')
      return
    }

    const controller = new AbortController()

    async function loadBuses() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/bus?page=${page}&size=${size}`, {
          headers: buildAuthHeaders(),
          signal: controller.signal,
        })

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error('Token inválido o expirado. Vuelve a iniciar sesión.')
          }

          throw new Error(`Error al consultar buses: ${response.status}`)
        }

        const payload: PageResponse<BusResponse> = await response.json()
        setBuses(payload.data ?? [])
        setTotalPages(payload.totalPages ?? 0)
        setTotalElements(payload.totalElements ?? 0)
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
          return
        }

        setError(fetchError instanceof Error ? fetchError.message : 'No se pudo cargar la información')
      } finally {
        setLoading(false)
      }
    }

    loadBuses()

    return () => controller.abort()
  }, [page, size, token])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setAuthLoading(true)
      setAuthError('')

      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        throw new Error('No se pudo iniciar sesión. Revisa tus credenciales.')
      }

      const auth: AuthResponse = await response.json()
      localStorage.setItem(TOKEN_STORAGE_KEY, auth.accessToken)
      setToken(auth.accessToken)
      setPage(0)
    } catch (loginError) {
      setAuthError(loginError instanceof Error ? loginError.message : 'Error de autenticación')
    } finally {
      setAuthLoading(false)
    }
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    setToken('')
    setBuses([])
    setTotalPages(0)
    setTotalElements(0)
    setPage(0)
    setError('Necesitas iniciar sesión para consultar la lista de buses.')
  }

  async function handleShowDetail(id: string) {
    try {
      const response = await fetch(`${API_URL}/bus/${id}`, {
        headers: buildAuthHeaders(),
      })

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Tu token expiró. Inicia sesión de nuevo.')
        }

        throw new Error(`Error al consultar el bus ${id}`)
      }

      const bus: BusResponse = await response.json()
      window.alert(
        [
          `Bus: ${bus.numeroBus}`,
          `Placa: ${bus.placa}`,
          `Estado: ${bus.activo ? 'Activo' : 'Inactivo'}`,
          `Marca: ${bus.brand?.nombre ?? 'Sin marca'}`,
        ].join('\n'),
      )
    } catch (detailError) {
      window.alert(detailError instanceof Error ? detailError.message : 'No se pudo obtener el detalle')
    }
  }

  return (
    <main className="app-shell">
      {!token ? (
        <AuthScreen
          username={username}
          password={password}
          authLoading={authLoading}
          authError={authError}
          onLogin={handleLogin}
          onUsernameChange={setUsername}
          onPasswordChange={setPassword}
        />
      ) : (
        <DashboardScreen
          buses={buses}
          page={page}
          size={size}
          totalPages={totalPages}
          totalElements={totalElements}
          loading={loading}
          error={error}
          onPrevious={() => setPage((current) => Math.max(current - 1, 0))}
          onNext={() => setPage((current) => (current + 1 < totalPages ? current + 1 : current))}
          onDetail={handleShowDetail}
          onLogout={handleLogout}
        />
      )}
    </main>
  )
}

export default App
