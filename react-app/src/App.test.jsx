import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('increments the counter', () => {
    render(<App />)

    const counter = screen.getByRole('button', { name: 'Count is 0' })
    fireEvent.click(counter)

    expect(
      screen.getByRole('button', { name: 'Count is 1' }),
    ).toBeInTheDocument()
  })
})
