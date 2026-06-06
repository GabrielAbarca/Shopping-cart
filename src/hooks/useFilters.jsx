import { useContext } from 'react'
import { FiltersContext } from '../context/filters.jsx'

export function useFilters() {
    const {filters, setFilters} = useContext(FiltersContext)
  
    const filterProducts = (productsToFilter) => {
      return productsToFilter.filter(productToFilter => {
        return (
          productToFilter.price >= filters.minPrice &&
          (
            filters.category === 'all' ||
            productToFilter.category === filters.category
          )
        )
      })
    }
    return { filters, filterProducts, setFilters }
  }