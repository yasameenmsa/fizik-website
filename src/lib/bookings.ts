import { prisma } from "./prisma";
import type { BookingInput, BookingStatus } from "./validation";

export interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  problem: string;
  preferredTime: string;
  consent: boolean;
  status: string;
  idempotencyKey: string;
  createdAt: Date;
}

export interface BookingStore {
  findByIdempotencyKey(key: string): Promise<BookingRecord | null>;
  create(data: BookingInput): Promise<BookingRecord>;
}

const prismaStore: BookingStore = {
  async findByIdempotencyKey(key) {
    return prisma.booking.findUnique({ where: { idempotencyKey: key } });
  },
  async create(data) {
    return prisma.booking.create({
      data: {
        name: data.name,
        phone: data.phone,
        problem: data.problem,
        preferredTime: data.preferredTime,
        consent: data.consent,
        idempotencyKey: data.idempotencyKey,
      },
    });
  },
};

export type CreateBookingResult =
  | { ok: true; booking: BookingRecord; deduplicated: boolean }
  | { ok: false; reason: "spam" };

/**
 * Creates a booking exactly once per idempotency key: a double-submit
 * (double click, retry, refresh) returns the original record instead of
 * creating a second booking.
 */
export async function createBooking(
  input: BookingInput,
  store: BookingStore = prismaStore,
): Promise<CreateBookingResult> {
  if (input.website) return { ok: false, reason: "spam" };

  const existing = await store.findByIdempotencyKey(input.idempotencyKey);
  if (existing) return { ok: true, booking: existing, deduplicated: true };

  try {
    const booking = await store.create(input);
    return { ok: true, booking, deduplicated: false };
  } catch {
    // Unique-constraint race: another request with the same key won.
    const existingAfterRace = await store.findByIdempotencyKey(input.idempotencyKey);
    if (existingAfterRace) return { ok: true, booking: existingAfterRace, deduplicated: true };
    throw new Error("Failed to save booking");
  }
}

export function listBookings() {
  return prisma.booking.findMany({ orderBy: { createdAt: "desc" } });
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  return prisma.booking.update({ where: { id }, data: { status } });
}
