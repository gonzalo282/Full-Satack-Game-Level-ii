import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

// Base de datos completa de productos exactamente como en el HTML original
const allProducts = [
  // Consola
  {
    codigo: "CO001",
    nombre: "PlayStation 5",
    precio: 549990,
    descripcion: "Nueva generación con SSD ultra-rápido y Ray Tracing.",
    categoria: "Consolas",
    cssClass: "product--ps5",
    hoverDesc: "🚀 Experimenta la velocidad del SSD y gráficos con Ray Tracing en la consola más potente de Sony."
  },

  // Accesorio
  {
    codigo: "AC002",
    nombre: "HyperX Cloud II",
    precio: 79990,
    descripcion: "Audio envolvente y comodidad premium para stream y gaming.",
    categoria: "Accesorios",
    cssClass: "product--hyperx",
    hoverDesc: "HyperX Cloud II\n🎧 Audio envolvente 7.1, micrófono desmontable y cómodo para largas sesiones."
  },

  // Mouse
  {
    codigo: "MS001",
    nombre: "Logitech G502 HERO",
    precio: 49990,
    descripcion: "Sensor 25K HERO y 11 botones programables.",
    categoria: "Mouse",
    cssClass: "product--logitech",
    hoverDesc: "Logitech G502 HERO\n⚡ Sensor HERO de 25.600 DPI, 11 botones programables y pesos ajustables para una precisión total en tus partidas."
  },

  // Mousepad
  {
    codigo: "MP001",
    nombre: "Razer Goliathus Extended Chroma",
    precio: 29990,
    descripcion: "Superficie extendida con iluminación RGB perimetral.",
    categoria: "Mousepad",
    cssClass: "product--razer",
    hoverDesc: "Razer Goliathus Extended Chroma\n🌈 Superficie de tela microtexturizada con iluminación RGB perimetral y espacio XL para teclado y mouse."
  },

  // Juego
  {
    codigo: "JM001",
    nombre: "Catan",
    precio: 29990,
    descripcion: "Coloniza, comercia y expande tu imperio en la isla de Catan.",
    categoria: "Juegos de Mesa",
    cssClass: "product--catan",
    hoverDesc: "Catan\n🏝️ Coloniza, comercia y expande tu imperio en la isla más famosa del gaming de mesa. Ideal para jugar en grupo."
  },

  // PC Gamer
  {
    codigo: "PC001",
    nombre: "PC Gamer",
    precio: 980000,
    descripcion: "Potencia de última generación para tus juegos favoritos.",
    categoria: "Computadores Gamers",
    cssClass: "product--pcgamer",
    hoverDesc: "PC Gamer\n💻 Una bestia con potencia de última generación, pensada para correr tus juegos favoritos en máxima calidad."
  },

  // Silla
  {
    codigo: "SI001",
    nombre: "Silla Gamer Razer",
    precio: 159990,
    descripcion: "Comodidad y estilo ergonómico para largas sesiones de juego.",
    categoria: "Sillas Gamers",
    cssClass: "product--silla",
    hoverDesc: "Silla Gamer Razer\n🪑 Diseño ergonómico y acolchado premium que combina estilo y comodidad para largas horas frente a la pantalla."
  },

  // Polera
  {
    codigo: "PP001",
    nombre: "Polera Gamer Personalizada",
    precio: 14990,
    descripcion: "Diseña tu polera con tu gamer tag o ilustración favorita.",
    categoria: "Poleras Personalizadas",
    cssClass: "product--polera",
    hoverDesc: "Polera Gamer Personalizada\n👕 Lleva tu estilo gamer al siguiente nivel: personaliza tu polera con tu gamer tag o diseño favorito."
  },

  // Polerón
  {
    codigo: "PO001",
    nombre: "Polerón Gamer Personalizado",
    precio: 24990,
    descripcion: "Abrígate con estilo, personaliza tu polerón gamer exclusivo.",
    categoria: "Polerones Gamers Personalizados",
    cssClass: "product--poleron",
    hoverDesc: "🧥 Abrígate con estilo gamer único, con opción de personalización para destacar en cualquier lugar."
  }
];

type CatalogProps = {
  onAddToCart?: (product: { codigo: string, nombre: string, precio: number }) => void
}

export default function Catalog({ onAddToCart }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const location = useLocation()

  // Leer parámetro de categoría de la URL
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const categoryFromUrl = params.get('cat') || ''
    setSelectedCategory(categoryFromUrl)
  }, [location])

  // Filtrar productos cuando cambia la categoría
  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(allProducts.filter(product => 
        product.categoria === selectedCategory
      ))
    } else {
      setFilteredProducts(allProducts)
    }
  }, [selectedCategory])

  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value)
  }

  return (
    <main className="main">
      <section className="section">
        <h1 className="section__title">🎮 Catálogo</h1>

        <div className="filters" style={{ marginBottom: '12px' }}>
          <label htmlFor="sel-cat">Filtrar por categoría:</label>
          <select 
            id="sel-cat" 
            value={selectedCategory} 
            onChange={handleCategoryChange}
          >
            <option value="">Todas</option>
            <option>Consolas</option>
            <option>Accesorios</option>
            <option>Computadores Gamers</option>
            <option>Sillas Gamers</option>
            <option>Mouse</option>
            <option>Mousepad</option>
            <option>Juegos de Mesa</option>
            <option>Poleras Personalizadas</option>
            <option>Polerones Gamers Personalizados</option>
          </select>
        </div>

        {/* Productos */}
        <div id="catalog-grid" className="grid grid--products">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.codigo}
              codigo={product.codigo}
              nombre={product.nombre}
              precio={product.precio}
              descripcion={product.descripcion}
              categoria={product.categoria}
              cssClass={product.cssClass}
              hoverDesc={product.hoverDesc}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>
    </main>
  )
}