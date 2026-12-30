import { redirect } from "next/navigation";
import { AdminBookings } from "@/components/admin/AdminBookings";
import { listBookings } from "@/lib/bookings";
import { getAdminUserId } from "@/lib/session-server";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  if (!(await getAdminUserId())) {
    redirect("/admin?required=1");
  }
  const bookings = await listBookings();
  return (
    <AdminBookings
      initial={bookings.map((b) => ({ ...b, createdAt: b.createdAt.toISOString() }))}
    />
  );
}
