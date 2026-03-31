import { getEventById } from "@/lib/db";
import { notFound } from "next/navigation";

interface Props {
  params: { id: string };
}

/**
 * Single event detail page.
 *
 * Shows the full description, venue details, and a link back to listings.
 */
export default function EventDetailPage({ params }: Props) {
  const event = getEventById(params.id);
  if (!event) notFound();

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="mx-auto max-w-3xl">
      {/* Back link */}
      <a
        href="/events"
        className="mb-6 inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 transition-colors"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to events
      </a>

      {/* Header */}
      <header className="mb-8">
        <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800">
          {event.category}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {event.title}
        </h1>
      </header>

      {/* Meta grid */}
      <div className="mb-8 grid gap-4 rounded-xl border border-gray-200 bg-white p-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">
            Date
          </dt>
          <dd className="mt-1 text-sm font-semibold text-gray-900">
            {formattedDate}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">
            Location
          </dt>
          <dd className="mt-1 text-sm font-semibold text-gray-900">
            {event.location}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">
            Venue
          </dt>
          <dd className="mt-1 text-sm font-semibold text-gray-900">
            {event.venue}
          </dd>
        </div>
      </div>

      {/* Description */}
      <section className="prose prose-gray max-w-none">
        <h2 className="text-xl font-bold text-gray-900">About This Event</h2>
        <p className="mt-3 leading-relaxed text-gray-700">{event.description}</p>
      </section>

      {/* Organizer */}
      <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
        <h3 className="text-sm font-medium uppercase tracking-wider text-gray-500">
          Organizer Contact
        </h3>
        <a
          href={`mailto:${event.organizerEmail}`}
          className="mt-1 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
        >
          {event.organizerEmail}
        </a>
      </section>
    </article>
  );
}
