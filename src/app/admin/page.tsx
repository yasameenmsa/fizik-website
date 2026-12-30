"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showRequired, setShowRequired] = useState(false);

  useEffect(() => {
    setShowRequired(new URLSearchParams(window.location.search).has("required"));
  }, []);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        setError(t("admin.invalidCredentials"));
        return;
      }
      router.push("/admin/bookings");
      router.refresh();
    } catch {
      setError(t("admin.invalidCredentials"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-md px-4 py-16 sm:px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-3xl">{t("admin.loginTitle")}</CardTitle>
          {showRequired && (
            <p className="font-semibold text-clinic-strong">{t("admin.loginRequired")}</p>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid gap-4">
            <div>
              <Label htmlFor="admin-email">{t("admin.email")}</Label>
              <Input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="admin-password">{t("admin.password")}</Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && (
              <p role="alert" className="rounded-2xl bg-clinic/15 px-4 py-3 font-semibold text-clinic-strong">
                {error}
              </p>
            )}
            <Button type="submit" disabled={busy} size="lg">
              {busy ? t("admin.signingIn") : t("admin.signIn")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
