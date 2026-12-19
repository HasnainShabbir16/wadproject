# Penhaligon's WAD Project

A static HTML, CSS, JavaScript and Express/MongoDB fragrance project.

## Pages

- Home
- Product details
- Shopping bag
- Feedback
- Contact
- Admin dashboard

The project uses the existing HTML pages. There are no login, registration or user-account pages.

## Setup

1. Install Node.js and packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure your MongoDB Atlas URI and session secret.
3. Seed realistic demo data:
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000`.

## Data design
- **Product**: name, category and image (text); price and stock (numbers, required and non-negative); size and description (text); timestamps.
- **Feedback**: name and message (required text), email and subject (text), rating (number, 1 to 5), timestamps.

## API routes

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET/POST /api/feedback`
