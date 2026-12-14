import { render, screen } from '@testing-library/react'
import LoginPage from '@/app/login/page'

jest.mock('next-auth/react', () => ({
  signIn: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}))

describe('LoginPage', () => {
  it('renders username and password fields', () => {
    render(<LoginPage />)
    expect(screen.getByLabelText('ユーザー名')).toBeInTheDocument()
    expect(screen.getByLabelText('パスワード')).toBeInTheDocument()
  })

  it('renders the submit button', () => {
    render(<LoginPage />)
    expect(screen.getByRole('button', { name: 'ログイン' })).toBeInTheDocument()
  })
})