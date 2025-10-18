import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de autenticación
    alert('Función de login en construcción')
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">🎮 Ingresa a tu Cuenta</h1>

          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="card" style={{ padding: '32px' }}>
                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="email"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="tu@email.com"
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label 
                    htmlFor="password"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="••••••••"
                  />
                </div>

                <button 
                  type="submit"
                  className="btn btn--primary"
                  style={{ width: '100%', marginBottom: '16px' }}
                >
                  
                  <Link to="/Perfil" className="btn btn--primary">
               Ingresar
              </Link>
                </button>

                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#cccccc' }}>
                    ¿No tienes cuenta? <Link to="/registro" style={{ color: 'var(--accent-primary)' }}>Regístrate aquí</Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}