import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    telefono: '',
    direccion: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden')
      return
    }

    // Aquí iría la lógica de registro
    alert('Registro en construcción. ¡Bienvenido a Level-Up Gamer!')
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">Crea tu cuenta</h1>

          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="card" style={{ padding: '32px' }}>
                
                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="nombre"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Nombre completo
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                    placeholder="Juan Pérez"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="email"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                    placeholder="juan@duocuc.cl"
                  />
                  <p className="muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                    * Usa tu email de Duoc para obtener 20% de descuento
                  </p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="telefono"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                    placeholder="+56 9 1234 5678"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="direccion"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Dirección
                  </label>
                  <input
                    id="direccion"
                    name="direccion"
                    type="text"
                    value={formData.direccion}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                    placeholder="Av. Providencia 1234, Santiago"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="password"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                    placeholder="••••••••"
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label 
                    htmlFor="confirmPassword"
                    style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}
                  >
                    Confirmar contraseña
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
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
                  Crear cuenta
                </button>

                <div style={{ textAlign: 'center' }}>
                  <p className="muted">
                    ¿Ya tienes cuenta? <Link to="/login" style={{ color: 'var(--accent-primary)' }}>Ingresa aquí</Link>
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