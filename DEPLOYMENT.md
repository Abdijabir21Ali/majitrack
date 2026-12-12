# Deployment Steps & Issues Resolved

## 1. Database (Neon.tech)
- Created a PostgreSQL database on Neon (Europe West 2 region).
- Retrieved the connection string and added `?sslmode=require` to the end.
- Pushed the Prisma schema using `npx prisma db push` and seeded the data using `npx prisma db seed`.

## 2. Backend (Render)
- Created a Web Service on Render pointing to the `/api` directory.
- Build command: `npm install && npx prisma generate && npm run build`.
- Start command: `npm run start:prod`.
- Added Environment Variables: `DATABASE_URL` (Neon), `JWT_SECRET`, and `CLIENT_URL` (Vercel).

## 3. Frontend (Vercel)
- Imported the repository and set Root Directory to `/client`.
- Framework Preset: Vite.
- Added Environment Variable `VITE_API_URL` pointing to the live Render backend.

## Issues Resolved
- **CORS Policy Block:** Encountered a CORS error during initial login on the live site. Fixed by ensuring the Render `CLIENT_URL` environment variable included the `https://` protocol.
- **SSL Warnings:** Noticed Node-Postgres SSL warnings in Render logs. Fixed by appending `&uselibpqcompat=true` to the Neon connection string.
- **Free Tier Sleep:** Noted that Render's free tier sleeps after inactivity, requiring a warm-up request before first login.
