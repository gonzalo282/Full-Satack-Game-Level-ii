import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'

// Componentes de layout
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Páginas
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Register from './pages/Register'

// Tipos
type CartItem = {
  codigo: string
  nombre: string
  precio: number
  cantidad: number
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  // Agregar producto al carrito
  const handleAddToCart = (product: { codigo: string, nombre: string, precio: number }) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.codigo === product.codigo)
      
      if (existingItem) {
        // Si ya existe, incrementar cantidad
        return prevItems.map(item =>
          item.codigo === product.codigo
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      } else {
        // Si no existe, agregarlo
        return [...prevItems, { ...product, cantidad: 1 }]
      }
    })
  }

  // Actualizar cantidad de un producto
  const handleUpdateQuantity = (codigo: string, cantidad: number) => {
    if (cantidad <= 0) {
      handleRemoveItem(codigo)
      return
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.codigo === codigo
          ? { ...item, cantidad }
          : item
      )
    )
  }

  // Remover producto del carrito
  const handleRemoveItem = (codigo: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.codigo !== codigo))
  }

  // Vaciar carrito
  const handleClearCart = () => {
    setCartItems([])
  }

  // Calcular total de items en el carrito
  const cartCount = cartItems.reduce((total, item) => total + item.cantidad, 0)

  return (
    <Router>
      <div className="App">
        <Navbar cartCount={cartCount} />
        
        <Routes>
          <Route 
            path="/" 
            element={<Home onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="/catalogo" 
            element={<Catalog onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="/carrito" 
            element={
              <Cart 
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            } 
          />
          <Route path="/registro" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/perfil" element={<div className="section"><div className="container"><h1 className="section__title">Página de Perfil (En construcción)</h1></div></div>} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  )
}
