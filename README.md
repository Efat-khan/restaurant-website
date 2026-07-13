# 🍽️ Bites — Restaurant Website

A modern, full-stack restaurant website built with a **Laravel** API backend and a
**Next.js** frontend. The UI is crafted with **Tailwind CSS v4** and made interactive
with **Framer Motion** — scroll reveals, animated menu tabs, a springy reservation
modal, floating hero elements, and a scroll-progress bar.

<p align="center">
  <em>We Serve The Test You Love 😊</em>
</p>

## ✨ Features

- **Pixel-inspired landing page** — Hero, Popular Dishes, "Why Choose Us", an
  animated tabbed Menu, Reservation CTA, Testimonials, Meet Our Chefs, Mobile App
  promo, and a rich Footer with newsletter.
- **Framer Motion everywhere** — staggered scroll reveals, hover lifts on cards,
  animated tab indicator (`layoutId`), rotating hero plate, a spring-animated
  reservation modal, and a scroll progress indicator.
- **Real backend** — Laravel REST API serving dishes, categories, features,
  testimonials, chefs, and accepting validated table reservations.
- **Resilient frontend** — if the API is unreachable, the site renders from bundled
  fallback data, so it always looks complete.
- **Responsive & accessible** — mobile menu, keyboard-dismissable modal, reduced
  motion support, semantic markup.

## 🧱 Tech Stack

| Layer     | Tech                                                      |
| --------- | -------------------------------------------------------- |
| Backend   | Laravel 13 (PHP 8.4), Eloquent, SQLite, REST API         |
| Frontend  | Next.js 16 (App Router), React 19, TypeScript            |
| Styling   | Tailwind CSS v4                                           |
| Animation | Framer Motion 12                                          |

## 📂 Project Structure

```
restaurant-website/
├── backend/          # Laravel API
│   ├── app/Models/                     # Category, Dish, Feature, Testimonial, Chef, Reservation
│   ├── app/Http/Controllers/Api/       # ContentController, ReservationController
│   ├── database/migrations/            # Schema
│   ├── database/seeders/ContentSeeder  # Demo data (matches the design)
│   └── routes/api.php                  # API routes
└── frontend/         # Next.js app
    ├── src/app/                        # layout, page, globals (theme)
    ├── src/components/                 # Navbar, Hero, MenuPack, Chefs, … + ui/
    └── src/lib/                        # api client, types, fallback data, motion variants
```

## 🚀 Getting Started

### Prerequisites

- PHP 8.2+ and Composer
- Node.js 18+ and npm

### 1. Backend (Laravel API)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan serve            # → http://localhost:8000
```

Quick check: `curl http://localhost:8000/api/content`

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
cp .env.local.example .env.local   # points at http://localhost:8000/api
npm run dev                        # → http://localhost:3000
```

Open **http://localhost:3000**. Run the backend first for live data; otherwise the
site falls back to bundled demo content.

## 🔌 API Reference

Base URL: `http://localhost:8000/api`

| Method | Endpoint             | Description                                   |
| ------ | -------------------- | --------------------------------------------- |
| GET    | `/content`           | All landing-page content in one payload       |
| GET    | `/dishes/popular`    | Popular dishes                                |
| GET    | `/menu`              | Categories with their dishes                  |
| GET    | `/testimonials`      | Customer testimonials                         |
| GET    | `/chefs`             | Chef profiles                                 |
| GET    | `/features`          | "Why choose us" features                      |
| POST   | `/reservations`      | Create a table reservation (validated)        |
| GET    | `/health`            | Health check                                  |

### Example: create a reservation

```bash
curl -X POST http://localhost:8000/api/reservations \
  -H "Content-Type: application/json" -H "Accept: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+1 555 000 1234",
    "reservation_date": "2026-08-01",
    "reservation_time": "19:30",
    "guests": 4,
    "message": "Window seat, please"
  }'
```

## ⚙️ Configuration Notes

- **CORS** — `backend/config/cors.php` allows `http://localhost:3000` by default.
  Add your production origin there.
- **API URL** — the frontend reads `NEXT_PUBLIC_API_URL` (see `.env.local.example`).
- **Images** — food & people photos are loaded from Unsplash's CDN; hosts are
  allow-listed in `frontend/next.config.ts`.

## 📝 License

MIT — free to use for learning and your own restaurant projects.
