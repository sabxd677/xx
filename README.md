# UrbanCart - Modern eCommerce Shop (Clothes + Electronics)

Full-stack eCommerce starter built with:

- **Frontend:** React + Vite (JavaScript)
- **Backend:** PHP 8 REST API
- **Database:** MySQL

The UI is modern and professional with a clean solid background (no gradient backgrounds).

## Project structure

- `frontend/` - React storefront
- `backend/public/` - PHP entrypoint (`index.php`)
- `backend/src/` - PHP classes
- `backend/database/schema.sql` - MySQL schema + sample products

## Features

- Product catalog with category filters (`clothes`, `electronics`)
- Real-time cart with quantity controls and totals
- Checkout form (name, email, address)
- Order creation endpoint with stock validation and stock updates
- Clean, professional UI (cards, sidebar cart, modal checkout)

## 1) MySQL setup

Create the database and seed data:

1. Ensure MySQL is running.
2. Import schema:

```bash
mysql -u root -p < backend/database/schema.sql
```

If needed, customize DB credentials in `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

## 2) Run backend (PHP API)

```bash
cp backend/.env.example backend/.env
php -S localhost:8000 -t backend/public
```

API routes:

- `GET /api/health`
- `GET /api/products`
- `GET /api/products?category=clothes`
- `GET /api/categories`
- `POST /api/orders`

## 3) Run frontend (React)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`

## Example order payload

```json
{
  "customerName": "Jane Doe",
  "email": "jane@example.com",
  "address": "500 Market St, San Francisco, CA",
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 4, "quantity": 1 }
  ]
}
```