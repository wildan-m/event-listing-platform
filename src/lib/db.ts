/**
 * In-memory data store for events.
 *
 * In production this would be backed by PostgreSQL or another database.
 * The store exposes CRUD helpers and a filter/pagination query interface
 * so the API routes stay thin.
 */

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  date: string; // ISO date string
  venue: string;
  organizerEmail: string;
  createdAt: string; // ISO datetime string
}

export interface EventFilters {
  search?: string;
  location?: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  perPage?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// ---------------------------------------------------------------------------
// Seed data – 10 community events across different cities and categories
// ---------------------------------------------------------------------------

const seedEvents: Event[] = [
  {
    id: "1",
    title: "Downtown Jazz Festival",
    description:
      "Three days of world-class jazz performances featuring local and international artists. Food trucks, art installations, and jam sessions throughout the weekend.",
    location: "New York",
    category: "Music",
    date: "2026-05-15",
    venue: "Central Park Bandshell",
    organizerEmail: "jazz@nycevents.org",
    createdAt: "2026-01-10T08:00:00Z",
  },
  {
    id: "2",
    title: "Community Garden Workshop",
    description:
      "Hands-on workshop covering urban gardening techniques, composting, and seasonal planting. All skill levels welcome. Tools and seeds provided.",
    location: "Portland",
    category: "Workshop",
    date: "2026-04-22",
    venue: "Rose City Community Center",
    organizerEmail: "gardens@pdxcommunity.org",
    createdAt: "2026-01-12T10:30:00Z",
  },
  {
    id: "3",
    title: "Tech Startup Pitch Night",
    description:
      "Watch 10 early-stage startups pitch to a panel of investors. Networking reception follows with appetizers and drinks.",
    location: "San Francisco",
    category: "Networking",
    date: "2026-06-03",
    venue: "SoMa Innovation Hub",
    organizerEmail: "events@sfstartups.io",
    createdAt: "2026-02-01T14:00:00Z",
  },
  {
    id: "4",
    title: "Outdoor Yoga & Meditation Retreat",
    description:
      "A full-day retreat combining yoga, guided meditation, and sound healing in a scenic lakeside setting. Vegetarian lunch included.",
    location: "Austin",
    category: "Health",
    date: "2026-04-18",
    venue: "Lady Bird Lake Pavilion",
    organizerEmail: "namaste@atxwellness.com",
    createdAt: "2026-02-05T09:00:00Z",
  },
  {
    id: "5",
    title: "International Food Fair",
    description:
      "Sample cuisines from over 30 countries. Live cooking demos, cultural performances, and a kids' zone make this a perfect family outing.",
    location: "Chicago",
    category: "Food",
    date: "2026-07-12",
    venue: "Millennium Park",
    organizerEmail: "foodfair@chicagoculture.org",
    createdAt: "2026-02-15T11:00:00Z",
  },
  {
    id: "6",
    title: "Watercolor Painting for Beginners",
    description:
      "Learn the basics of watercolor painting in a relaxed studio environment. All materials provided. Take home your finished artwork.",
    location: "Portland",
    category: "Workshop",
    date: "2026-05-08",
    venue: "Alberta Arts Collective",
    organizerEmail: "art@albertaarts.org",
    createdAt: "2026-02-20T13:00:00Z",
  },
  {
    id: "7",
    title: "Indie Film Screening & Director Q&A",
    description:
      "Screening of three award-winning short films followed by a moderated Q&A with the directors. Popcorn and refreshments provided.",
    location: "New York",
    category: "Film",
    date: "2026-06-20",
    venue: "Brooklyn Arts Cinema",
    organizerEmail: "screenings@bkcinema.org",
    createdAt: "2026-03-01T16:00:00Z",
  },
  {
    id: "8",
    title: "5K Charity Fun Run",
    description:
      "Run or walk 5K through scenic trails to raise funds for local shelters. Includes t-shirt, finisher medal, and post-race brunch.",
    location: "Austin",
    category: "Health",
    date: "2026-05-25",
    venue: "Zilker Park",
    organizerEmail: "run@atxcharity.org",
    createdAt: "2026-03-05T07:00:00Z",
  },
  {
    id: "9",
    title: "Small Business Networking Mixer",
    description:
      "Connect with fellow entrepreneurs, exchange ideas, and discover collaboration opportunities. Keynote by a local business leader.",
    location: "Chicago",
    category: "Networking",
    date: "2026-06-10",
    venue: "The Loop Co-working Space",
    organizerEmail: "mixer@chibiz.com",
    createdAt: "2026-03-10T18:00:00Z",
  },
  {
    id: "10",
    title: "Summer Night Open-Air Concert",
    description:
      "Kick off summer with an open-air concert featuring three local bands. Bring your blankets and lawn chairs. Food vendors on-site.",
    location: "San Francisco",
    category: "Music",
    date: "2026-07-04",
    venue: "Golden Gate Park Meadow",
    organizerEmail: "concerts@sfparks.gov",
    createdAt: "2026-03-15T12:00:00Z",
  },
];

// ---------------------------------------------------------------------------
// Mutable store – in production this would be database queries
// ---------------------------------------------------------------------------

let events: Event[] = [...seedEvents];
let nextId = 11;

/** All distinct locations present in the store (for filter dropdowns). */
export function getLocations(): string[] {
  return [...new Set(events.map((e) => e.location))].sort();
}

/** All distinct categories present in the store. */
export function getCategories(): string[] {
  return [...new Set(events.map((e) => e.category))].sort();
}

/** Retrieve a single event by ID, or undefined if not found. */
export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id);
}

/**
 * Query events with optional filters and pagination.
 *
 * Filtering logic:
 *  - `search`   – case-insensitive match against title or description
 *  - `location` – exact match
 *  - `category` – exact match (supports comma-separated list for multiple)
 *  - `dateFrom` / `dateTo` – inclusive range on the event date
 */
export function queryEvents(filters: EventFilters = {}): PaginatedResult<Event> {
  const { search, location, category, dateFrom, dateTo } = filters;
  const page = Math.max(1, filters.page ?? 1);
  const perPage = Math.min(50, Math.max(1, filters.perPage ?? 6));

  let filtered = [...events];

  // Full-text search (title + description)
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
    );
  }

  // Location filter
  if (location) {
    filtered = filtered.filter((e) => e.location === location);
  }

  // Category filter – supports comma-separated values
  if (category) {
    const cats = category.split(",").map((c) => c.trim());
    filtered = filtered.filter((e) => cats.includes(e.category));
  }

  // Date range filter
  if (dateFrom) {
    filtered = filtered.filter((e) => e.date >= dateFrom);
  }
  if (dateTo) {
    filtered = filtered.filter((e) => e.date <= dateTo);
  }

  // Sort by date ascending
  filtered.sort((a, b) => a.date.localeCompare(b.date));

  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const data = filtered.slice(start, start + perPage);

  return { data, total, page, perPage, totalPages };
}

/** Create a new event. Returns the created event with a generated ID. */
export function createEvent(
  input: Omit<Event, "id" | "createdAt">
): Event {
  const event: Event = {
    ...input,
    id: String(nextId++),
    createdAt: new Date().toISOString(),
  };
  events.push(event);
  return event;
}

/** Update an existing event. Returns the updated event or null. */
export function updateEvent(
  id: string,
  input: Partial<Omit<Event, "id" | "createdAt">>
): Event | null {
  const idx = events.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  events[idx] = { ...events[idx], ...input };
  return events[idx];
}

/** Delete an event by ID. Returns true if the event was found and removed. */
export function deleteEvent(id: string): boolean {
  const idx = events.findIndex((e) => e.id === id);
  if (idx === -1) return false;
  events.splice(idx, 1);
  return true;
}
