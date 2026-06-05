import Link from "next/link";
import { Mail, Phone, Smartphone } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import { FUNJET_PHONE, FUNJET_WHATSAPP_LINK, FUNJET_WHATSAPP_NUMBER } from "@/lib/seo";
import { Locale, translate, type TranslationKey } from "@/lib/translations";
import { getContactContentOverrides } from "@/lib/siteContent";

type PublicContactPageProps = {
  locale: Locale;
};

export default async function PublicContactPage({ locale }: PublicContactPageProps) {
  const overrides = await getContactContentOverrides(locale);
  const heroTagline = overrides.hero?.tagline ?? translate(locale, "contact.hero.tagline");
  const heroTitle = overrides.hero?.title ?? translate(locale, "contact.hero.title");
  const heroDescription = overrides.hero?.description ?? translate(locale, "contact.hero.description");
  const phoneLabel = overrides.phone?.label ?? translate(locale, "contact.section.phone.label");
  const phoneDetails = overrides.phone?.details ?? translate(locale, "contact.section.phone.details");
  const phoneNumber = overrides.phone?.number ?? FUNJET_PHONE;
  const whatsappLabel = overrides.whatsapp?.label ?? translate(locale, "contact.whatsapp.label");
  const whatsappCta = overrides.whatsapp?.cta ?? translate(locale, "contact.whatsapp.cta");
  const whatsappNumber = overrides.whatsapp?.number ?? FUNJET_WHATSAPP_NUMBER;
  const whatsappLink = overrides.whatsapp?.link ?? `${FUNJET_WHATSAPP_LINK}?text=Hola%20Mercatrip`;
  const emailSectionTitle = overrides.emails?.sectionTitle ?? translate(locale, "contact.email.sectionTitle");
  const contactEmails: { labelKey: TranslationKey; value: string }[] = [
    { labelKey: "contact.email.general", value: overrides.emails?.general ?? "info@funjet.tours" },
    { labelKey: "contact.email.reservations", value: overrides.emails?.reservations ?? "bookings@funjet.tours" },
    { labelKey: "contact.email.suppliers", value: overrides.emails?.suppliers ?? "operations@funjet.tours" }
  ];
  const longformEyebrow = overrides.longform?.eyebrow ?? translate(locale, "contact.longform.eyebrow");
  const longformTitle = overrides.longform?.title ?? translate(locale, "contact.longform.title");
  const longformBody1 = overrides.longform?.body1 ?? translate(locale, "contact.longform.body1");
  const longformBody2 = overrides.longform?.body2 ?? translate(locale, "contact.longform.body2");
  const longformBody3 = overrides.longform?.body3 ?? translate(locale, "contact.longform.body3");

  return (
    <div className="min-h-screen bg-[#eefafa] text-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 lg:px-0">
        <section
          className="relative overflow-hidden rounded-[32px] bg-brand shadow-[0_28px_90px_rgba(0,61,82,0.2)]"
          style={{
            backgroundImage: "url('/mercatrip/footer-travelers.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,43,58,0.92)_0%,rgba(0,61,82,0.7)_56%,rgba(0,61,82,0.28)_100%)]" />
          <div className="relative grid gap-8 p-7 text-white md:p-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.34em] text-brand-soft">{heroTagline}</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-5xl">{heroTitle}</h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-white/80">{heroDescription}</p>
            </div>
            <div className="rounded-[26px] border border-white/20 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-white/70">Mercatrip</p>
              <p className="mt-3 text-2xl font-black">
                {locale === "es" ? "Soporte local" : locale === "fr" ? "Support local" : "Local support"}
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-white/75">
                {locale === "es"
                  ? "WhatsApp, telefono y correo para resolver tu viaje sin friccion."
                  : locale === "fr"
                    ? "WhatsApp, telephone et email pour organiser votre voyage."
                    : "WhatsApp, phone, and email to resolve your trip without friction."}
              </p>
              <div className="mt-5 h-1 rounded-full bg-[linear-gradient(90deg,#43cdd2,#f4a51c)]" />
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-[28px] border border-[#d8eeee] bg-white p-8 shadow-xl shadow-brand/5">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-brand" />
              <div>
                <p className="text-xs uppercase tracking-[0.5em] text-slate-500">{phoneLabel}</p>
                <p className="text-xl font-semibold">{phoneNumber}</p>
                <p className="text-sm text-slate-500">{phoneDetails}</p>
              </div>
            </div>
            <Link href={whatsappLink} className="flex items-center gap-3">
              <Smartphone className="h-6 w-6 text-brand" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{whatsappLabel}</p>
                <p className="text-lg font-semibold text-slate-900">{whatsappCta}</p>
              </div>
            </Link>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{emailSectionTitle}</p>
              {contactEmails.map((email) => (
                <div key={email.labelKey} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <Mail className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{translate(locale, email.labelKey)}</p>
                    <p className="text-sm font-semibold text-slate-900">{email.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </section>

        <section className="rounded-[28px] border border-[#d8eeee] bg-white p-8 shadow-xl shadow-brand/5">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
            {longformEyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">
            {longformTitle}
          </h2>
          <div className="mt-4 space-y-4 text-sm text-slate-600">
            <p>{longformBody1}</p>
            <p>{longformBody2}</p>
            <p>{longformBody3}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
