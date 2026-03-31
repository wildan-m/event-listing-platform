"use client";

import { useCallback, useEffect, useState } from "react";
import type { Event } from "@/lib/db";

/**
 * Admin dashboard – lists all events with edit and delete actions.
 *
 * Uses client-side fetching against the REST API so that mutations
 * (delete) can update the UI without a full page reload.
 */
export default function AdminDashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  /** Fetch all events from the API. */
  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events?perPage=50");
      const json = await res.json();
      setEvents(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  /** Delete an event after confirmation. */
  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    // Optimistically remove from the list
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <a
          href="/admin/events/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Event
        </a>
      </div>

      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading events...</div>
      ) : events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="text-gray-500">No events yet. Create your first one!</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Responsive table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Title</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 hidden sm:table-cell">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 hidden md:table-cell">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 hidden lg:table-cell">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {event.title}
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                      {event.location}
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                      {event.category}
                    </td>
                    <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`/admin/events/${event.id}/edit`}
                          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                        >
                          Edit
                        </a>
                        <button
                          onClick={() => handleDelete(event.id, event.title)}
                          className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
