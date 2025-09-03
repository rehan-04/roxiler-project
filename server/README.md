# Roxiler Assignment — Server (MySQL)

## Setup
1. Install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Copy `.env.example` to `.env` and set `DATABASE_URL` (MySQL), `JWT_SECRET`, and `PORT`.
3. Initialize database via Prisma:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
5. Health check: `GET http://localhost:5000/api/health`

## Notes
- `.env.example` contains a MySQL example URL. Ensure MySQL is running and a database `roxiler` exists (Prisma can create it during migrate).
