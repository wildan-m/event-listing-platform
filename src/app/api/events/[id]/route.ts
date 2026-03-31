import { NextRequest, NextResponse } from "next/server";
import { deleteEvent, getEventById, updateEvent } from "@/lib/db";

interface RouteContext {
  params: { id: string };
}

/**
 * GET /api/events/:id
 *
 * Return a single event by its ID.
 */
export async function GET(_request: NextRequest, { params }: RouteContext) {
  const event = getEventById(params.id);
  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }
  return NextResponse.json(event);
}

/**
 * PUT /api/events/:id
 *
 * Update an existing event. Accepts a partial JSON body.
 */
export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const body = await request.json();
    const updated = updateEvent(params.id, body);
    if (!updated) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

/**
 * DELETE /api/events/:id
 *
 * Delete an event by ID.
 */
export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const success = deleteEvent(params.id);
  if (!success) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
