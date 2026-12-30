"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { BRANCHES, CONTACT } from "@/lib/data";
import { WaveDivider } from "@/components/decor/WaveDivider";

export function Footer() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  return (
    <footer className="mt-4">
      <WaveDivider className="text-ink" />
      <div className="bg-ink text-almond">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/branding/icon.png"
                alt=""
                width={80}
                height={80}
                className="size-12 rounded-full bg-white object-contain p-0.5"
              />
              <span className="fizik-display text-2xl tracking-[0.18em]">FIZIK</span>
            </div>
            <p className="mt-2 text-sm text-almond/70">Because You Are Body Mind &amp; Soul - Inseparable</p>
            <p className="mt-3 text-xs leading-relaxed text-almond/70">{t("footer.note")}</p>
          </div>

          <nav aria-label={t("footer.quickLinks")}>
            <h3 className="fizik-display mb-3 text-lg">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2 text-sm text-almond/80">
              <li><Link className="hover:text-buff" href="/">{t("nav.home")}</Link></li>
              <li><Link className="hover:text-buff" href="/clinic">{t("nav.clinic")}</Link></li>
              <li><Link className="hover:text-buff" href="/about">{t("nav.about")}</Link></li>
              <li><Link className="hover:text-buff" href="/contact">{t("nav.contact")}</Link></li>
              <li><Link className="hover:text-buff" href="/book">{t("nav.bookCta")}</Link></li>
            </ul>
          </nav>

          <nav aria-label={t("footer.branchesTitle")}>
            <h3 className="fizik-display mb-3 text-lg">{t("footer.branchesTitle")}</h3>
            <ul className="space-y-2 text-sm text-almond/80">
              {BRANCHES.map((b) => (
                <li key={b.key} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="size-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        b.key === "clinic" ? "#C66231" : b.key === "academy" ? "#85A2A6" : "#88917C",
                    }}
                  />
                  <Link className="hover:text-buff" href={b.href}>{b.name[lang]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="fizik-display mb-3 text-lg">{t("footer.contactTitle")}</h3>
            <ul className="space-y-2.5 text-sm text-almond/80">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-buff" aria-hidden />
                <a href={CONTACT.phoneHref} dir="ltr" className="hover:text-buff">{CONTACT.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-buff" aria-hidden />
                <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-buff">{CONTACT.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="size-4 shrink-0 text-buff" aria-hidden />
                <a href={CONTACT.instagramHref} target="_blank" rel="noreferrer" className="hover:text-buff">
                  {CONTACT.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-buff" aria-hidden />
                <span>{CONTACT.address[lang]}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-almond/15">
          <p className="mx-auto w-full max-w-6xl px-4 py-4 text-center text-xs text-almond/70 sm:px-6">
            {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
