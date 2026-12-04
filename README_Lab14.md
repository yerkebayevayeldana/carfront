# Лаба 14 — Securing Your Application (JWT на фронтенде)

Продолжение лабы 13. Папка carfront заменяет предыдущую.

## Что изменилось во фронтенде
- NEW  src/components/Login.tsx — форма входа, POST /api/token/, токен в sessionStorage, Snackbar при ошибке, Logout
- EDIT src/App.tsx — рисует <Login /> вместо <Carlist />
- EDIT src/api/carapi.ts — getAxiosConfig(): заголовок Authorization: Bearer <токен> во всех запросах
- EDIT src/components/Carlist.tsx — проп logOut, кнопка Log out, сообщение при 403
- EDIT src/Carlist.test.tsx — перед тестами вход user/user
- NEW  src/Login.test.tsx — 3 теста логина

## Что сделать в Django
1. settings.py: вернуть "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticated"]
   (убрать AllowAny из лаб 10-13)
2. urls.py: должны быть
     path("api/token/", TokenObtainPairView.as_view()),
     path("api/token/refresh/", TokenRefreshView.as_view()),
   (from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView)
3. Должны существовать пользователи (например user/user и admin/admin):
     python manage.py createsuperuser
4. Перезапустить runserver. CORS (localhost:5173) остаётся как в лабе 10.

## Запуск
npm install
npm run dev       -> http://localhost:5173
npm test          -> нужен запущенный Django и пользователь user/user
