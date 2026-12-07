import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Ex-003 Dashboard', () => {
  it('renders the main header title', () => {
    render(<App />)
    expect(screen.getByText(/Ex-003 Development Suite/i)).toBeInTheDocument()
  })

  it('renders overview tab and stats', () => {
    render(<App />)
    expect(screen.getByText(/Healthy & Verified/i)).toBeInTheDocument()
  })
})
