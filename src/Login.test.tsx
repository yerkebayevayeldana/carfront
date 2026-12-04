import { describe, test, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './components/Login';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

// Тесты используют настоящий Django (user/user создан в базе)
describe("Login tests", () => {
  test("login form is shown first", () => {
    render(<Login />, { wrapper });
    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument();
  });

  test("wrong password shows error message", async () => {
    render(<Login />, { wrapper });
    await userEvent.type(screen.getByLabelText(/Username/i), 'user');
    await userEvent.type(screen.getByLabelText(/Password/i), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: /Login/i }));
    await waitFor(() => screen.getByText(/Login failed/i));
  });

  test("correct login shows car list", async () => {
    render(<Login />, { wrapper });
    await userEvent.type(screen.getByLabelText(/Username/i), 'user');
    await userEvent.type(screen.getByLabelText(/Password/i), 'user');
    await userEvent.click(screen.getByRole('button', { name: /Login/i }));
    await waitFor(() => screen.getByText(/Log out/i));
    expect(sessionStorage.getItem('jwt')).toBeTruthy();
  });
});
