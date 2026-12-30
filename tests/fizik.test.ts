import { randomUUID } from "node:crypto";
import { beforeEach, describe, expect, it } from "vitest";
import { createSessionToken, hashPassword, verifyPassword, verifySessionToken } from "@/lib/auth";
import { createBooking, type BookingRecord, type BookingStore } from "@/lib/bookings";
import { rateLimited, resetRateLimit } from "@/lib/rate-limit";
import { validateBooking, type BookingInput } from "@/lib/validation";

const validInput: BookingInput = {
  name: "Test Patient",
  phone: "0512568866",
  problem: "spine",
  preferredTime: "morning",
  consent: true,
  idempotencyKey: randomUUID(),
  website: "",
};

describe("booking validation", () => {
  it("accepts a valid request", () => {
    expect(validateBooking(validInput).success).toBe(true);
  });

  it("rejects a short name, bad phone and missing consent per-field", () => {
    const result = validateBooking({ ...validInput, name: "A", phone: "abc", consent: false });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.fieldErrors.name).toBe("nameTooShort");
      expect(result.fieldErrors.phone).toBe("phoneInvalid");
      expect(result.fieldErrors.consent).toBe("consentRequired");
    }
  });

  it("rejects unknown problems and times", () => {
    expect(validateBooking({ ...validInput, problem: "everything" }).success).toBe(false);
    expect(validateBooking({ ...validInput, preferredTime: "midnight" }).success).toBe(false);
  });
});

class FakeStore implements BookingStore {
  items: BookingRecord[] = [];
  async findByIdempotencyKey(key: string) {
    return this.items.find((b) => b.idempotencyKey === key) ?? null;
  }
  async create(data: BookingInput) {
    const record: BookingRecord = {
      id: `fake-${this.items.length + 1}`,
      name: data.name,
      phone: data.phone,
      problem: data.problem,
      preferredTime: data.preferredTime,
      consent: data.consent,
      status: "new",
      idempotencyKey: data.idempotencyKey,
      createdAt: new Date(),
    };
    this.items.push(record);
    return record;
  }
}

describe("booking creation", () => {
  it("creates exactly one booking on double submit", async () => {
    const store = new FakeStore();
    const first = await createBooking(validInput, store);
    const second = await createBooking(validInput, store);
    expect(first.ok && second.ok).toBe(true);
    if (first.ok && second.ok) {
      expect(second.booking.id).toBe(first.booking.id);
      expect(second.deduplicated).toBe(true);
    }
    expect(store.items).toHaveLength(1);
  });

  it("silently drops honeypot (spam) submissions", async () => {
    const store = new FakeStore();
    const result = await createBooking({ ...validInput, website: "http://spam.example" }, store);
    expect(result.ok).toBe(false);
    expect(store.items).toHaveLength(0);
  });
});

describe("admin auth", () => {
  it("hashes and verifies passwords", () => {
    const hash = hashPassword("correct horse battery staple");
    expect(hash).not.toContain("correct horse");
    expect(verifyPassword("correct horse battery staple", hash)).toBe(true);
    expect(verifyPassword("wrong password", hash)).toBe(false);
  });

  it("round-trips session tokens and rejects tampered ones", () => {
    const token = createSessionToken("user-1");
    expect(verifySessionToken(token)).toBe("user-1");
    expect(verifySessionToken(`${token}x`)).toBeNull();
    expect(verifySessionToken(undefined)).toBeNull();
    expect(verifySessionToken("not-a-token")).toBeNull();
  });
});

describe("rate limiting", () => {
  beforeEach(() => resetRateLimit());

  it("allows up to the limit, then blocks within the window", () => {
    const t = 1_000_000;
    expect(rateLimited("ip", 2, 60_000, t)).toBe(false);
    expect(rateLimited("ip", 2, 60_000, t + 1)).toBe(false);
    expect(rateLimited("ip", 2, 60_000, t + 2)).toBe(true);
    expect(rateLimited("ip", 2, 60_000, t + 61_000)).toBe(false);
  });
});
