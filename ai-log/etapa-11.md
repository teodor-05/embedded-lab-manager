# Jurnal AI - Etapa 11: Autentificare (JWT)

## Ce am cerut și ce am implementat
- Configurare `bcryptjs` și `jsonwebtoken` în `backend/`, validare `JWT_SECRET` (minim 32 de caractere) la pornirea serverului și actualizare `backend/.env.example`.
- Actualizare `database/schema.sql` cu doi utilizatori demo (`ana@embeddedlab.local`, `bogdan@embeddedlab.local`), parole stocate exclusiv ca hash bcrypt (`$2b$10$`) și componente separate pe utilizator (`user_id = 1` vs `user_id = 2`).
- Implementare `backend/src/routes/auth.js` (`/auth/register`, `/auth/login`, `/auth/me`) și middleware `backend/src/middleware/auth.js` (`requireAuth`) aplicat pe `/components` în `backend/src/app.js`.
- Eliminare `DEMO_USER_ID` din `backend/src/routes/components.js` și filtrare exclusiv după `req.user.id` cu interogări SQL statice, parametrizate.
- Implementare autentificare în React: `api.js` (trimitere automată `Authorization: Bearer`, logout la `401`), `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `AuthForm.module.css`, actualizare `main.jsx`, `App.jsx` și `Layout.jsx`.

## Probleme întâlnite și cum le-am verificat
- Baza de date păstra schema veche din Etapa 10 până la resetarea volumului cu `docker compose down -v` și `docker compose up -d`; de asemenea, a fost corectată o valoare de tip care nu era în `ENUM`-ul coloanei `type`.
- Testat backend-ul cu `curl.exe` și `Invoke-RestMethod`: `401` fără token și cu token invalid, `200` doar cu componentele utilizatorului autentificat, `404` pe `GET`/`PATCH`/`DELETE` pentru componenta altui utilizator, același mesaj `401` pentru parolă greșită și email inexistent, `201` la `/auth/register` cu hash `$2b$10$` în MariaDB.
- Testat frontend-ul în browser: redirecționare către `/login` și revenire la ruta cerută, persistența sesiunii la refresh (`/auth/me`), prezența antetului `Authorization: Bearer` în DevTools -> Network, separarea listelor între Ana și Bogdan, și ieșire din cont.