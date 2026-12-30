"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONDITIONS } from "@/lib/data";
import { BOOKING_STATUSES, type BookingStatus } from "@/lib/validation";

export interface AdminBooking {
  id: string;
  name: string;
  phone: string;
  problem: string;
  preferredTime: string;
  status: string;
  createdAt: string;
}

export function AdminBookings({ initial }: { initial: AdminBooking[] }) {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const router = useRouter();
  const [bookings, setBookings] = useState(initial);

  const problemLabel = (slug: string) =>
    CONDITIONS.find((c) => c.slug === slug)?.title[lang] ?? slug;
  const timeLabel = (key: string) => {
    const label = t(`booking.times.${key}`);
    return label === `booking.times.${key}` ? key : label;
  };
  const dateLabel = (iso: string) =>
    new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));

  async function changeStatus(id: string, status: BookingStatus) {
    const previous = bookings;
    setBookings((list) => list.map((b) => (b.id === id ? { ...b, status } : b)));
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error("update failed");
    } catch {
      setBookings(previous);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="fizik-display text-4xl">{t("admin.bookingsTitle")}</h1>
        <Button variant="outline" onClick={logout}>{t("admin.logout")}</Button>
      </div>

      {bookings.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="p-8 text-center text-ink/70">{t("admin.empty")}</CardContent>
        </Card>
      ) : (
        <Card className="mt-8 overflow-hidden">
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[42rem] text-start text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-ink/[0.04] text-ink/70">
                  {[t("admin.colName"), t("admin.colPhone"), t("admin.colProblem"), t("admin.colTime"), t("admin.colCreated"), t("admin.colStatus")].map(
                    (h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-ink/5 align-top">
                    <td className="px-4 py-3">
                      <span className="font-bold">{b.name}</span>{" "}
                      {b.status === "new" && (
                        <Badge variant="clinic" className="ms-1 animate-pulse">{t("admin.newBadge")}</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3" dir="ltr">{b.phone}</td>
                    <td className="px-4 py-3">{problemLabel(b.problem)}</td>
                    <td className="px-4 py-3">{timeLabel(b.preferredTime)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-ink/75">{dateLabel(b.createdAt)}</td>
                    <td className="px-4 py-3">
                      <label className="sr-only" htmlFor={`status-${b.id}`}>{t("admin.colStatus")}</label>
                      <select
                        id={`status-${b.id}`}
                        value={b.status}
                        onChange={(e) => changeStatus(b.id, e.target.value as BookingStatus)}
                        className="min-h-11 rounded-full border border-ink/15 bg-white px-3 py-2 font-semibold focus-visible:border-clinic focus-visible:outline-none"
                      >
                        {BOOKING_STATUSES.map((s) => (
                          <option key={s} value={s}>{t(`admin.statuses.${s}`)}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
