import { describe, test, expect, beforeAll } from 'vitest';
import axios from 'axios';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import Carlist from './components/Carlist';

// retry: false, иначе React Query повторяет неудачный запрос 3 раза и тест может зависнуть
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

// Обёртка: Carlist использует React Query, ему нужен QueryClientProvider
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("Carlist tests", () => {
  // Django теперь требует токен: перед тестами входим как user/user
  // и кладём токен в sessionStorage, откуда его берёт carapi.ts
  beforeAll(async () => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/token/`, {
      username: 'user',
      password: 'user',
    });
    sessionStorage.setItem('jwt', res.data.access);
  });

  test("component renders", () => {
    render(<Carlist />, { wrapper });
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  // Этот тест использует настоящий Django: он должен быть запущен
  test("Cars are fetched", async () => {
    render(<Carlist />, { wrapper });
    await waitFor(() => screen.getByText(/New Car/i));
    expect(screen.getByText(/Ford/i)).toBeInTheDocument();
  });

  test("Open new car modal", async () => {
    render(<Carlist />, { wrapper });
    await waitFor(() => screen.getByText(/New Car/i));
    await userEvent.click(screen.getByText(/New Car/i));
    expect(screen.getByText(/Save/i)).toBeInTheDocument();
  });
});
