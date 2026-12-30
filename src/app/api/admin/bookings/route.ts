import { NextResponse } from "next/server";
import { listBookings, updateBookingStatus } from "@/lib/bookings";
import { getAdminUserId } from "@/lib/session-server";
import { bookingStatusSchema } from "@/lib/validation";

export async function GET() {
  if (!(await getAdminUserId())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const bookings = await listBookings();
  return NextResponse.json({ bookings });
}

export async function PATCH(request: Request) {
  if (!(await getAdminUserId())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalidJson" }, { status: 400 });
  }

  const parsed = bookingStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalidStatus" }, { status: 422 });
  }

  const booking = await updateBookingStatus(parsed.data.id, parsed.data.status);
  return NextResponse.json({ booking });
}
