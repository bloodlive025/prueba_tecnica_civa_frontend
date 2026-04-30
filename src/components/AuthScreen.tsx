import type { FormEvent } from 'react'

type AuthScreenProps = {
  username: string
  password: string
  authLoading: boolean
  authError: string
  onLogin: (event: FormEvent<HTMLFormElement>) => void
  onUsernameChange: (value: string) => void
  onPasswordChange: (value: string) => void
}

export function AuthScreen({
  username,
  password,
  authLoading,
  authError,
  onLogin,
  onUsernameChange,
  onPasswordChange,
}: AuthScreenProps) {
  return (
    <section className="auth-layout">
      <section className="auth-panel intro-panel">
        <p className="eyebrow">Bus Service Frontend</p>
        <h1>Inicia sesión para consultar la flota</h1>
        <p className="hero-copy">
          El backend protege los endpoints con JWT Bearer, así que primero debes autenticarte para listar los buses.
        </p>

        <div className="hero-stats auth-stats">
          <article>
            <span>Endpoint</span>
            <strong>/auth/login</strong>
          </article>
          <article>
            <span>Vista protegida</span>
            <strong>/bus</strong>
          </article>
          <article>
            <span>Detalle</span>
            <strong>/bus/{'{'}id{'}'}</strong>
          </article>
        </div>
      </section>

      <section className="auth-panel login-panel">
        <div className="table-header compact-header">
          <div>
            <h2>Inicio de sesión</h2>
            <p>Usa tus credenciales para obtener el token JWT.</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={onLogin}>
          <label>
            Usuario
            <input value={username} onChange={(event) => onUsernameChange(event.target.value)} placeholder="admin" />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              placeholder="admin123"
            />
          </label>

          <button type="submit" disabled={authLoading} className="login-button">
            {authLoading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        {authError ? <div className="state-box error auth-error">{authError}</div> : null}
      </section>
    </section>
  )
}
