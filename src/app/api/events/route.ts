import { NextRequest, NextResponse } from "next/server";
import { createEvent, queryEvents } from "@/lib/db";

/**
 * GET /api/events
 *
 * Returns a paginated, filtered list of events.
 * Supported query params: search, location, category, dateFrom, dateTo, page, perPage
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const result = queryEvents({
    search: searchParams.get("search") ?? undefined,
    location: searchParams.get("location") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
    page: searchParams.has("page") ? Number(searchParams.get("page")) : undefined,
    perPage: searchParams.has("perPage")
      ? Number(searchParams.get("perPage"))
      : undefined,
  });

  return NextResponse.json(result);
}

/**
 * POST /api/events
 *
 * Create a new event. Expects a JSON body with all required event fields.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    const required = ["title", "description", "location", "category", "date", "venue", "organizerEmail"] as const;
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const event = createEvent({
      title: body.title,
      description: body.description,
      location: body.location,
      category: body.category,
      date: body.date,
      venue: body.venue,
      organizerEmail: body.organizerEmail,
    });

    return NextResponse.json(event, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
