import { CartContext } from '../context/cart.jsx'
import { useContext } from 'react'

export function useCart () {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error('useCart must be used inside the CartProvider')
    }

    return context
}