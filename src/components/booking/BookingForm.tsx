"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { SealProgress } from "@/components/booking/SealProgress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CONDITIONS, CONDITION_SLUGS } from "@/lib/data";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  phone: string;
  problem: string;
  preferredTime: string;
  consent: boolean;
  website: string;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  problem: "",
  preferredTime: "",
  consent: false,
  website: "",
};

export function BookingForm() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const idempotencyKey = useRef<string>("");

  useEffect(() => {
    if (!idempotencyKey.current) idempotencyKey.current = crypto.randomUUID();
    const problem = new URLSearchParams(window.location.search).get("problem");
    if (problem && CONDITION_SLUGS.includes(problem)) {
      setForm((f) => (f.problem ? f : { ...f, problem }));
    }
  }, []);

  const set = (patch: Partial<FormState>) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors((e) => {
      const next = { ...e };
      for (const k of Object.keys(patch)) delete next[k];
      delete next.form;
      return next;
    });
  };

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, idempotencyKey: idempotencyKey.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setSuccess(true);
        return;
      }
      if (data.fieldErrors) {
        const mapped: Record<string, string> = {};
        for (const [field, message] of Object.entries<string>(data.fieldErrors)) {
          const key = `booking.errors.${message}`;
          mapped[field] = message === "nameTooShort" || message === "phoneInvalid" || message === "consentRequired"
            ? t(key)
            : t("booking.errors.required");
        }
        setErrors(mapped);
      } else {
        setErrors({ form: t("booking.errors.generic") });
      }
    } catch {
      setErrors({ form: t("booking.errors.generic") });
    } finally {
      setSubmitting(false);
    }
  }

  // One seal arc inks in per completed group of the form.
  const detailsOk =
    form.name.trim().length >= 2 && /^[+0-9][0-9\s-]{7,19}$/.test(form.phone.trim());
  const concernOk = form.problem !== "" && form.preferredTime !== "";
  const progress = (Number(detailsOk) + Number(concernOk) + Number(form.consent)) as 0 | 1 | 2 | 3;

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
        <SealProgress progress={3} size={112} />
        <h2 className="fizik-display text-3xl">{t("booking.successTitle")}</h2>
        <p className="max-w-md leading-relaxed text-ink/75">{t("booking.successText")}</p>
        <Button
          variant="outline"
          onClick={() => {
            setForm(EMPTY);
            setErrors({});
            setSuccess(false);
            idempotencyKey.current = crypto.randomUUID();
          }}
        >
          {t("booking.newRequest")}
        </Button>
      </div>
    );
  }

  const selectClass =
    "flex min-h-11 w-full rounded-2xl border border-ink/15 bg-white px-4 py-2 text-base text-ink focus-visible:border-clinic focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic/40";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-almond/40 px-4 py-2.5">
        <p className="text-sm font-semibold text-ink/75">{t("booking.progressLabel")}</p>
        <SealProgress progress={progress} />
      </div>

      <div>
        <Label htmlFor="bk-name">{t("booking.name")}</Label>
        <Input
          id="bk-name"
          autoComplete="name"
          value={form.name}
          onChange={(e) => set({ name: e.target.value })}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "bk-name-error" : undefined}
        />
        {errors.name && <p id="bk-name-error" className="mt-1.5 text-sm font-semibold text-clinic-strong">{errors.name}</p>}
      </div>

      <div>
        <Label htmlFor="bk-phone">{t("booking.phone")}</Label>
        <Input
          id="bk-phone"
          type="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="05x-xxx-xxxx"
          value={form.phone}
          onChange={(e) => set({ phone: e.target.value })}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "bk-phone-error" : undefined}
          className="text-start"
        />
        {errors.phone && <p id="bk-phone-error" className="mt-1.5 text-sm font-semibold text-clinic-strong">{errors.phone}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="bk-problem">{t("booking.problem")}</Label>
          <select
            id="bk-problem"
            value={form.problem}
            onChange={(e) => set({ problem: e.target.value })}
            aria-invalid={!!errors.problem}
            className={cn(selectClass, !form.problem && "text-ink/70")}
          >
            <option value="" disabled>{t("booking.selectProblem")}</option>
            {CONDITIONS.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title[lang]}</option>
            ))}
          </select>
          {errors.problem && <p className="mt-1.5 text-sm font-semibold text-clinic-strong">{errors.problem}</p>}
        </div>
        <div>
          <Label htmlFor="bk-time">{t("booking.preferredTime")}</Label>
          <select
            id="bk-time"
            value={form.preferredTime}
            onChange={(e) => set({ preferredTime: e.target.value })}
            aria-invalid={!!errors.preferredTime}
            className={cn(selectClass, !form.preferredTime && "text-ink/70")}
          >
            <option value="" disabled>{t("booking.selectTime")}</option>
            {(["morning", "afternoon", "evening", "flexible"] as const).map((time) => (
              <option key={time} value={time}>{t(`booking.times.${time}`)}</option>
            ))}
          </select>
          {errors.preferredTime && <p className="mt-1.5 text-sm font-semibold text-clinic-strong">{errors.preferredTime}</p>}
        </div>
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="sr-only">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set({ website: e.target.value })}
          />
        </label>
      </div>

      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border border-ink/10 bg-white/70 p-3.5">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set({ consent: e.target.checked })}
            aria-invalid={!!errors.consent}
            className="mt-0.5 size-5 shrink-0 accent-clinic-strong"
          />
          <span className="leading-relaxed text-ink/85">{t("booking.consent")}</span>
        </label>
        {errors.consent && <p className="mt-1.5 text-sm font-semibold text-clinic-strong">{errors.consent}</p>}
      </div>

      {errors.form && (
        <p role="alert" className="rounded-2xl bg-clinic/15 px-4 py-3 font-semibold text-clinic-strong">
          {errors.form}
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? t("booking.submitting") : t("booking.submit")}
      </Button>
    </form>
  );
}
