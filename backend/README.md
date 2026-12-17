# TechZone Backend

Express + MongoDB API for the existing Vite/React frontend.

## Setup
1. Open a terminal in `TechZone/backend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
4. Start MongoDB locally, or use a MongoDB Atlas connection string.
5. Run `npm run seed` from the backend folder. This imports the existing frontend `src/data/products.js` catalog into MongoDB.
6. Run `npm run dev`.
7. Test `http://localhost:5000/api/health`.

## API
- `POST /api/auth/register` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me` (Bearer token)
- `GET /api/products` (optional `?search=` and `?category=`)
- `GET /api/products/:id` (uses the original numeric product id)
- `POST /api/orders` (Bearer token; `{ items: [{ productId, quantity }], shipping, paymentMethod }`)
- `GET /api/orders/my-orders` (Bearer token)

Order placement stores an order record; it does not charge a card or process a real payment. Integrate a payment gateway separately before accepting real payments.
