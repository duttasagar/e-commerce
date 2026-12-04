import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('App component', () => {
  it('renders the storefront and featured collection', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /a little more room for beautiful/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /the everyday edit/i })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
  })

  it('filters products by category', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Kitchen' }))

    expect(screen.getByRole('heading', { name: 'Sunday Ceramic Set' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Sculpted Ceramic Vase' })).not.toBeInTheDocument()
  })

  it('updates the bag count when a product is added', () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: /add to bag/i })[0])

    expect(screen.getByRole('button', { name: 'Shopping bag, 1 items' })).toBeInTheDocument()
  })
})
