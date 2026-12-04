import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    // Адрес "страницы" в тестах. Django разрешает CORS только для localhost:5173,
    // а по умолчанию jsdom использует localhost:3000, и запросы блокировались бы.
    environmentOptions: {
      jsdom: { url: 'http://localhost:5173' },
    },
  },
})
