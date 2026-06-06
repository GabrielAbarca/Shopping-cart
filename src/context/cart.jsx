import { createContext, useReducer } from 'react'
import { cartReducer, cartInitialState } from '../reducers/cart.js'
const newSrc = 'https://images.wikidexcdn.net/mwuploads/esssbwiki/thumb/2/28/latest/20160506012116/Link_TLoZ_BotW.png/270px-Link_TLoZ_BotW.png'
export const CartContext = createContext()

function useCartReducer () {
    const [state, dispatch] = useReducer(cartReducer, cartInitialState)

    const addToCart = product => dispatch({
        type: 'ADD_TO_CART',
        payload: product
    })

    const removeFromCart = product => dispatch({
        type: 'REMOVE_FROM_CART',
        payload: product
    })
    const clearCart = () => dispatch({ type: 'CLEAR_CART' })

    return {state, addToCart, removeFromCart, clearCart}
}

export function CartProvider ({children}) {
    const {state, addToCart, removeFromCart, clearCart} = useCartReducer()
    return (
        <CartContext.Provider value={{
            cart: state,
            addToCart,
            removeFromCart,
            clearCart,
            newSrc
        }}>
            {children}
        </CartContext.Provider>
    )

}