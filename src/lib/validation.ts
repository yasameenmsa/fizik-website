import { z } from "zod";
import { CONDITION_SLUGS } from "./data";

export const PREFERRED_TIMES = ["morning", "afternoon", "evening", "flexible"] as const;
export const BOOKING_STATUSES = ["new", "contacted", "confirmed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "nameTooShort").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9][0-9\s-]{7,19}$/, "phoneInvalid"),
  problem: z.enum(CONDITION_SLUGS as [string, ...string[]]),
  preferredTime: z.enum(PREFERRED_TIMES),
  consent: z.literal(true, { errorMap: () => ({ message: "consentRequired" }) }),
  idempotencyKey: z.string().trim().min(8).max(80),
  // Honeypot: real users never see or fill this field; bots often do.
  website: z.string().max(0).optional().default(""),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export type BookingValidation =
  | { success: true; data: BookingInput }
  | { success: false; fieldErrors: Record<string, string> };

/** Pure validation helper (unit-tested, reused by the API route). */
export function validateBooking(input: unknown): BookingValidation {
  const parsed = bookingSchema.safeParse(input);
  if (parsed.success) return { success: true, data: parsed.data };
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0]?.toString() ?? "form";
    if (!fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return { success: false, fieldErrors };
}

export const adminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const bookingStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(BOOKING_STATUSES),
});
