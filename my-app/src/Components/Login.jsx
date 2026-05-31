import { useRef, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'
import './Login.css'

export default function Login() {
  const { login, loginLoading, loginError } = useContext(AuthContext)
  const emailRef    = useRef()
  const passwordRef = useRef()
  const navigate    = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = await login(emailRef.current.value, passwordRef.current.value)
      if (data) navigate('/dashboard')
    } catch {
      // loginError is handled by the UI
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar sesión</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              ref={emailRef}
              type="text"
              placeholder="Correo electrónico"
              required
              autoFocus
            />
          </div>
          <div className="input-group">
            <input
              ref={passwordRef}
              type="password"
              placeholder="Contraseña"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loginLoading}
            className="login-button"
          >
            {loginLoading ? 'Cargando...' : 'Entrar'}
          </button>

          {loginError && (
            <p className="error-message">Credenciales incorrectas. Intente de nuevo.</p>
          )}
        </form>
      </div>
    </div>
  )
}