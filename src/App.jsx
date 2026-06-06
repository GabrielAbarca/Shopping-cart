import { products as initialProducts } from './mocks/products.json'
import { Products } from './components/Products.jsx'
import { useState } from 'react'
import { Header } from './components/Header.jsx'
import { useFilters } from './hooks/useFilters.jsx'
import { Cart } from './components/Cart.jsx'
import { CartProvider } from './context/cart.jsx'

function App() {

  const [thisProducts] = useState(initialProducts)
  const { filterProducts } = useFilters()
  const filteredProducts = filterProducts(thisProducts)

  return (
    <CartProvider>
      <Header />
      <Cart />
      <Products productsProp={ filteredProducts } />
    </CartProvider>
  )
}

export default App
