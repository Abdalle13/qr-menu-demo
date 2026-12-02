# QR Restaurant Menu & Table Ordering System

A mobile-first QR code digital menu, real-time table ordering system, and restaurant admin dashboard built with **Next.js**, **Tailwind CSS**, and **Supabase (PostgreSQL + Realtime + Auth + Storage)**.

**Live Demo:** [https://qr-menudem.netlify.app](https://qr-menudem.netlify.app)

---

## Key Features

### Customer Experience (`/[table]/...`)
- **Table-Specific QR Routing**: Each table has its own dedicated link (e.g. `/Table-22/welcome`, `/Table-22/categories`).
- **Digital Menu & Live Search**: Sticky category tabs, 3-column category overview grid, dish details, and instant search.
- **Dish Modifiers & Order Notes**: Size/side options with real-time price calculation and custom kitchen notes.
- **Live Order Tracking**: Customers submit orders directly from their phone and track status updates (`Order Received` → `Preparing` → `Ready` → `Served`).
- **Customer Evaluation**: Star ratings for hygiene, satisfaction, and revisit intent with comments.

### Admin Dashboard (`/admin`)
- **Live Kitchen & Orders Board (`/admin/orders`)**: Real-time incoming table orders via Supabase Realtime with status controls and payment tracking (`EVC Plus`, `Cash`, `Card`).
- **Menu Manager (`/admin/menu`)**: Add, edit, and delete categories and dishes, upload dish photos to Supabase Storage, and toggle `Available / Sold Out`.
- **Tables & QR Manager (`/admin/tables`)**: Create tables and download printable SVG QR codes.
- **Dashboard Overview & Feedback (`/admin`, `/admin/feedback`)**: Paid revenue summary, order counts, and customer reviews inbox.

---

## Tech Stack
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database, Auth, Storage & Realtime**: Supabase (PostgreSQL)
- **QR Generation**: `qrcode.react`
- **Deployment**: Netlify

---

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/Abdalle13/qr-menu-demo.git
   cd qr-menu-demo
   npm install
   ```

2. Create `.env.local` with your Supabase project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
   SUPABASE_SECRET_KEY=your_secret_key
   ```

3. Run `supabase/schema.sql` in your Supabase SQL Editor, then start the app:
   ```bash
   npm run dev
   ```
