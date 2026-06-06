import { useId, useState } from 'react'
import { useFilters } from '../hooks/useFilters'
import './filters.css'
export function Filters () {
    const { filters, setFilters } = useFilters()
    const minPriceId = useId()
    const categoryId = useId()

    const handleChangeMinPrice = (event) => {
        setFilters(prevState => ({
            ... prevState,
            minPrice: event.target.value
        }))
    }

    const handleCategoryChange = (event) => {
        setFilters(prevState => ({
            ...prevState,
            category: event.target.value
        }))
    }

    return (
        <section className="filters">
            <div>
                <label htmlFor="price">Min price</label>
                <input type="range" 
                id={minPriceId}
                min='0'
                max='1000'
                onChange={handleChangeMinPrice}
                value={filters.minPrice}
                />
                <span>${filters.minPrice}</span>
                
            </div>

            <div>
                <label htmlFor="category"></label>
                <select 
                id={categoryId}
                onChange={handleCategoryChange}>
                    <option value="all">All</option>
                    <option value="laptops">Laptops</option>
                    <option value="smartphones">Smartphones</option>
                </select>
            </div>
        </section>
    )
}