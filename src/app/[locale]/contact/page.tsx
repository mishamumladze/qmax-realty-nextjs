import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Buttons";
import { CONTACT_INFO } from "@/config/contact";
import ContactForm from "@/components/ContactForm";
import OfficeMap from "@/components/OfficeMap";
import { Hero } from "@/components/ui/Hero";
import { Section } from "@/components/ui/Section";
import { TrackedWhatsAppAnchor, TrackedWhatsAppButton } from "@/components/TrackedWhatsApp";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Pages.Contact.Metadata");

  return {
    title: t("title"),
    description: t("description"),
  };
}

interface ContactPageProps {
  searchParams: Promise<{
    subject?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const subject = params.subject || "";
  const t = await getTranslations("Pages.Contact");
  const tFooter = await getTranslations("Components.Footer");

  return (
    <>
      {/* Hero — unified with About */}
      <Hero
        headingId="contact-hero-heading"
        title={t("Hero.title")}
        subtitle={t("Hero.subtitle")}
      />

      {/* Main — info sidebar + form */}
      <Section aria-labelledby="contact-info-heading" tone="1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="contact-info-heading" className="sr-only">
            {t("Hero.title")}
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Contact Info sidebar */}
            <div className="lg:sticky lg:top-24 lg:col-span-1 lg:self-start">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {/* Email */}
                <div
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm
                    dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="bg-brand-50 dark:bg-brand-900/40 flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl"
                    >
                      <Mail
                        className="text-brand-700 dark:text-brand-300 h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {t("Channels.email")}
                      </h3>
                      <a
                        href={CONTACT_INFO.email.href}
                        aria-label={`${t("Channels.email")}: ${CONTACT_INFO.email.display}`}
                        className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px]
                          items-center hover:underline"
                      >
                        {CONTACT_INFO.email.display}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm
                    dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="bg-brand-50 dark:bg-brand-900/40 flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl"
                    >
                      <Phone
                        className="text-brand-700 dark:text-brand-300 h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {t("Channels.phone")}
                      </h3>
                      <a
                        href={CONTACT_INFO.phone.href}
                        aria-label={`${t("Channels.phone")}: ${CONTACT_INFO.phone.display}`}
                        className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px]
                          items-center hover:underline"
                      >
                        {CONTACT_INFO.phone.display}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm
                    dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="bg-brand-50 dark:bg-brand-900/40 flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl"
                    >
                      <MessageCircle
                        className="text-brand-700 dark:text-brand-300 h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {t("Channels.whatsapp")}
                      </h3>
                      <TrackedWhatsAppAnchor
                        href={CONTACT_INFO.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t("Channels.whatsapp")}: ${CONTACT_INFO.phone.display}`}
                        className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px]
                          items-center hover:underline"
                      >
                        {CONTACT_INFO.phone.display}
                      </TrackedWhatsAppAnchor>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {t("Channels.availability")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Telegram */}
                <div
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm
                    dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="bg-brand-50 dark:bg-brand-900/40 flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl"
                    >
                      <Send
                        className="text-brand-700 dark:text-brand-300 h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {CONTACT_INFO.telegram.display}
                      </h3>
                      <a
                        href={CONTACT_INFO.telegram.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${CONTACT_INFO.telegram.display}: ${CONTACT_INFO.telegram.href}`}
                        className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px]
                          items-center hover:underline"
                      >
                        t.me/qmaxrealty
                      </a>
                    </div>
                  </div>
                </div>

                {/* Office */}
                <div
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:col-span-2
                    lg:col-span-1 dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="bg-brand-50 dark:bg-brand-900/40 flex h-12 w-12 shrink-0
                        items-center justify-center rounded-xl"
                    >
                      <MapPin
                        className="text-brand-700 dark:text-brand-300 h-6 w-6"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {t("Channels.office")}
                      </h3>
                      <a
                        href={CONTACT_INFO.address.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t("Channels.office")}: ${CONTACT_INFO.address.display}`}
                        className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px]
                          items-center hover:underline"
                      >
                        {CONTACT_INFO.address.display}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA card */}
              <div
                className="border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-900/40
                  mt-4 rounded-2xl border p-6"
              >
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  {t("WhatsappCard.title")}
                </h3>
                <p className="mt-1 mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {t("WhatsappCard.description")}
                </p>
                <TrackedWhatsAppButton
                  variant="primary"
                  label={t("WhatsappCard.btn")}
                  href={CONTACT_INFO.whatsapp.href}
                  size="lg"
                  className="min-h-[44px] w-full sm:w-auto"
                  icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm initialSubject={subject} />
            </div>
          </div>
        </div>
      </Section>

      {/* Map — gray band */}
      <Section aria-labelledby="contact-map-heading" tone="2">
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-20">
          <div className="mb-6 max-w-2xl md:mb-8">
            <h2
              id="contact-map-heading"
              className="text-h2 font-bold text-balance text-gray-900 dark:text-white"
            >
              {t("Channels.office")}
            </h2>
            <p
              className="mt-2 text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-300"
            >
              {CONTACT_INFO.address.display}
            </p>
          </div>
          <OfficeMap title={CONTACT_INFO.address.display} />
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {CONTACT_INFO.address.display}
            </p>
            <a
              href={CONTACT_INFO.address.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-700 dark:text-brand-300 inline-flex min-h-[44px] items-center
                gap-1 text-sm font-semibold hover:underline"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {tFooter("map_directions")}
            </a>
          </div>
        </div>
      </Section>

      {/* CTA — brand-800 card like About */}
      <Section aria-labelledby="contact-cta-heading" tone="1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="border-brand-700 bg-brand-800 relative overflow-hidden rounded-3xl border
              px-6 py-10 shadow-xl sm:px-10 md:p-14"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div
                className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              />
            </div>
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
              <div>
                <h2
                  id="contact-cta-heading"
                  className="text-h2 mt-4 font-bold text-balance text-white"
                >
                  {t("ReadyCta.title")}
                </h2>
                <p className="text-brand-50/85 mt-3 max-w-xl text-base leading-relaxed md:text-lg">
                  {t("ReadyCta.subtitle")}
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
                <PrimaryButton
                  label={t("Buttons.browse")}
                  href="/listings"
                  size="lg"
                  className="min-h-[44px] w-full sm:w-auto lg:w-full"
                />
                <TrackedWhatsAppButton
                  variant="secondary"
                  label={t("Buttons.whatsapp")}
                  href={CONTACT_INFO.whatsapp.href}
                  size="lg"
                  className="min-h-[44px] w-full border-white sm:w-auto lg:w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
