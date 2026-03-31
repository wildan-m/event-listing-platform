import EventCard from "@/components/EventCard";
import { queryEvents, getCategories } from "@/lib/db";

/**
 * Homepage – hero section with a search bar and a grid of featured events.
 */
export default function HomePage() {
  // Show the 6 soonest upcoming events as "featured"
  const { data: featured } = queryEvents({ perPage: 6 });
  const categories = getCategories();

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Discover Community Events
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Find workshops, concerts, networking mixers, and more happening near
          you. Filter by location, category, or date to find the perfect event.
        </p>

        {/* Search bar – navigates to /events with a search query */}
        <form action="/events" method="get" className="mx-auto mt-8 flex max-w-xl gap-3">
          <input
            name="search"
            type="text"
            placeholder="Search events by name or keyword..."
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Search
          </button>
        </form>

        {/* Quick category links */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`/events?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm text-gray-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700"
            >
              {cat}
            </a>
          ))}
        </div>
      </section>

      {/* ---- Featured Events ---- */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
          <a
            href="/events"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
          >
            View all &rarr;
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </>
  );
}
