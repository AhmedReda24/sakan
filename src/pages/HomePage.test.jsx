import { render, screen } from '@testing-library/react'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('renders the app placeholder', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { name: 'Sakn' })).toBeInTheDocument()
  })
})
