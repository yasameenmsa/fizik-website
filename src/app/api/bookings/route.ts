import { NextResponse } from "next/server";
import { createBooking } from "@/lib/bookings";
import { rateLimited } from "@/lib/rate-limit";
import { validateBooking } from "@/lib/validation";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(`booking:${ip}`)) {
    return NextResponse.json({ error: "rateLimited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalidJson" }, { status: 400 });
  }

  const validation = validateBooking(body);
  if (!validation.success) {
    return NextResponse.json(
      { fieldErrors: validation.fieldErrors },
      { status: 422 },
    );
  }

  const result = await createBooking(validation.data);
  if (!result.ok) {
    // Honeypot tripped: silently pretend success so bots learn nothing.
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  return NextResponse.json(
    {
      ok: true,
      deduplicated: result.deduplicated,
      booking: { id: result.booking.id, status: result.booking.status },
    },
    { status: result.deduplicated ? 200 : 201 },
  );
}
