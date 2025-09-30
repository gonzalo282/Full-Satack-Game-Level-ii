import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

type CartItem = {
  codigo: string
  nombre: string
  precio: number
  cantidad: number
}

type CartProps = {
  cartItems: CartItem[]
  onUpdateQuantity: (codigo: string, cantidad: number) => void
  onRemoveItem: (codigo: string) => void
  onClearCart: () => void
}

export default function Cart({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart 
}: CartProps) {
  const [userEmail, setUserEmail] = useState('')
  const [discount, setDiscount] = useState(0)

  const subtotal = cartItems.reduce((total, item) => total + (item.precio * item.cantidad), 0)
  const total = subtotal - discount

  useEffect(() => {
    // Verificar si hay descuento por email de Duoc
    if (userEmail.toLowerCase().includes('duocuc.cl')) {
      setDiscount(subtotal * 0.20)
    } else {
      setDiscount(0)
    }
  }, [userEmail, subtotal])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleFinalizePurchase = () => {
    if (cartItems.length === 0) {
      alert('Tu carrito está vacío')
      return
    }
    alert('¡Compra finalizada! Gracias por tu compra en Level-Up Gamer 🎮')
    onClearCart()
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">Tu carrito</h1>

          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px' }}>
              <p className="muted" style={{ fontSize: '1.2rem', marginBottom: '24px' }}>
                Tu carrito está vacío
              </p>
              <Link to="/catalogo" className="btn btn--primary">
                Ir a comprar
              </Link>
            </div>
          ) : (
            <>
              {/* Lista de items */}
              <div style={{ marginBottom: '32px' }}>
                {cartItems.map((item) => (
                  <div 
                    key={item.codigo}
                    className="card"
                    style={{ 
                      padding: '20px', 
                      marginBottom: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '20px'
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 8px 0' }}>{item.nombre}</h3>
                      <p className="muted">Código: {item.codigo}</p>
                      <p style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                        {formatPrice(item.precio)}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        className="btn btn--secondary"
                        onClick={() => onUpdateQuantity(item.codigo, Math.max(1, item.cantidad - 1))}
                        style={{ padding: '8px 12px' }}
                      >
                        -
                      </button>
                      
                      <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: 'bold' }}>
                        {item.cantidad}
                      </span>
                      
                      <button
                        className="btn btn--secondary"
                        onClick={() => onUpdateQuantity(item.codigo, item.cantidad + 1)}
                        style={{ padding: '8px 12px' }}
                      >
                        +
                      </button>
                      
                      <button
                        onClick={() => onRemoveItem(item.codigo)}
                        style={{
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '8px 12px',
                          cursor: 'pointer',
                          marginLeft: '12px'
                        }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Resumen */}
              <div className="card" style={{ padding: '24px', maxWidth: '400px', marginLeft: 'auto' }}>
                <h3 style={{ marginBottom: '16px' }}>Resumen del pedido</h3>
                
                <div style={{ marginBottom: '16px' }}>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '8px' }}>
                    Email (para descuentos):
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="tu@email.com"
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Subtotal:</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Descuento:</span>
                  <strong style={{ color: discount > 0 ? 'var(--text-accent)' : 'inherit' }}>
                    -{formatPrice(discount)}
                  </strong>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '20px',
                  padding: '12px 0',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}>
                  <span>Total:</span>
                  <strong style={{ color: 'var(--accent-primary)' }}>{formatPrice(total)}</strong>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    className="btn btn--primary"
                    onClick={handleFinalizePurchase}
                    style={{ flex: 1 }}
                  >
                    Finalizar compra
                  </button>
                  <button 
                    className="btn btn--secondary"
                    onClick={onClearCart}
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>

              <p className="muted" style={{ marginTop: '16px', textAlign: 'center' }}>
                * Si te registras con correo de Duoc, obtienes <strong>20% de descuento</strong> automáticamente.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  )
}