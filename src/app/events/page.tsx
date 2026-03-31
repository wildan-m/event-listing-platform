import EventCard from "@/components/EventCard";
import Pagination from "@/components/Pagination";
import SearchFilters from "@/components/SearchFilters";
import {
  getCategories,
  getLocations,
  queryEvents,
} from "@/lib/db";

interface Props {
  searchParams: {
    search?: string;
    location?: string;
    category?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: string;
  };
}

/**
 * Event listing page with a filter sidebar and paginated results.
 *
 * All filter state lives in the URL query string so that links are
 * shareable and the page works without client-side JavaScript on
 * first load (progressive enhancement).
 */
export default function EventsPage({ searchParams }: Props) {
  const locations = getLocations();
  const categories = getCategories();

  const result = queryEvents({
    search: searchParams.search,
    location: searchParams.location,
    category: searchParams.category,
    dateFrom: searchParams.dateFrom,
    dateTo: searchParams.dateTo,
    page: searchParams.page ? Number(searchParams.page) : 1,
    perPage: 6,
  });

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Sidebar filters */}
      <div className="w-full shrink-0 lg:w-72">
        <SearchFilters locations={locations} categories={categories} />
      </div>

      {/* Results */}
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">All Events</h1>
          <span className="text-sm text-gray-500">
            {result.total} event{result.total !== 1 ? "s" : ""} found
          </span>
        </div>

        {result.data.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="text-gray-500">
              No events match your filters. Try broadening your search.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              {result.data.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            <Pagination page={result.page} totalPages={result.totalPages} />
          </>
        )}
      </div>
    </div>
  );
}
