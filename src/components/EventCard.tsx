"use client";

import type { Event } from "@/lib/db";

/**
 * Reusable card component that renders a single event summary.
 * Used on the homepage (featured events) and the listing page.
 */
export default function EventCard({ event }: { event: Event }) {
  /** Format an ISO date string into a human-readable label. */
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Pick a subtle color per category for the badge
  const categoryColors: Record<string, string> = {
    Music: "bg-purple-100 text-purple-800",
    Workshop: "bg-amber-100 text-amber-800",
    Networking: "bg-blue-100 text-blue-800",
    Health: "bg-green-100 text-green-800",
    Food: "bg-red-100 text-red-800",
    Film: "bg-pink-100 text-pink-800",
  };

  const badgeClass =
    categoryColors[event.category] ?? "bg-gray-100 text-gray-800";

  return (
    <a
      href={`/events/${event.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* Colored accent bar */}
      <div className="h-2 bg-primary-500 group-hover:bg-primary-600 transition-colors" />

      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Category badge */}
        <span
          className={`self-start rounded-full px-3 py-0.5 text-xs font-semibold ${badgeClass}`}
        >
          {event.category}
        </span>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors line-clamp-2">
          {event.title}
        </h3>

        {/* Description excerpt */}
        <p className="text-sm text-gray-600 line-clamp-3">
          {event.description}
        </p>

        {/* Meta info */}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formattedDate}
          </span>

          <span className="flex items-center gap-1">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {event.location}
          </span>

          <span className="flex items-center gap-1">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {event.venue}
          </span>
        </div>
      </div>
    </a>
  );
}
