# Event Listing Platform

A full-featured event listing platform built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Demonstrates a responsive listing site with search filters, pagination, and an admin CRUD panel.

## Features

- **Homepage** with search bar and featured events grid
- **Event listing** with filters: location dropdown, category checkboxes, date range picker
- **Event detail** pages with full descriptions and organizer info
- **Admin dashboard** to list, create, edit, and delete events
- **REST API** with full CRUD support and query-string filtering
- **Pagination** that preserves filter state
- **Responsive design** using Tailwind CSS — works on mobile, tablet, and desktop

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- In-memory data store (easily replaceable with PostgreSQL/Prisma)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/
    page.tsx                    # Homepage
    events/
      page.tsx                  # Listing with filters
      [id]/page.tsx             # Event detail
    admin/
      page.tsx                  # Admin dashboard
      events/new/page.tsx       # Create event
      events/[id]/edit/page.tsx # Edit event
    api/events/
      route.ts                  # GET (list + filters), POST
      [id]/route.ts             # GET, PUT, DELETE
  components/
    EventCard.tsx               # Reusable event card
    SearchFilters.tsx           # Filter sidebar
    Pagination.tsx              # Pagination controls
  lib/
    db.ts                       # In-memory store with seed data
```
