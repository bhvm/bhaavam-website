import type { Metadata } from "next";
import { ExternalLink, HeartHandshake, Mail, Phone } from "lucide-react";
import { helplinesContent, supportContent } from "@/content/engagement";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Get Support",
  description:
    "Find free, government-run mental health helplines for India and Kerala, and learn how Bhaavam can help connect you with support.",
};

export default function SupportPage() {
  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="rounded-3xl border border-blush-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush-50 text-blush-600">
          <HeartHandshake className="h-7 w-7" aria-hidden />
        </div>
        <h1 className="mt-6 font-display text-4xl font-semibold text-ink sm:text-5xl">
          {supportContent.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          {supportContent.intro}
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {supportContent.body}
        </p>

        <section aria-labelledby="helplines-heading" className="mt-8">
          <p className="rounded-2xl border border-blush-300 bg-blush-50 p-5 text-base font-medium leading-relaxed text-ink">
            {helplinesContent.emergency.before}
            <a
              href={`tel:${helplinesContent.emergency.number.tel}`}
              className="font-semibold text-blush-700 underline underline-offset-4"
            >
              {helplinesContent.emergency.number.label}
            </a>
            {helplinesContent.emergency.after}
          </p>

          <h2
            id="helplines-heading"
            className="mt-8 font-display text-2xl font-semibold text-ink"
          >
            {helplinesContent.title}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            {helplinesContent.intro}
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {helplinesContent.helplines.map((helpline) => (
              <div
                key={helpline.id}
                className="flex flex-col rounded-2xl border border-blush-100 bg-blush-50/50 p-6"
              >
                <h3 className="text-lg font-semibold text-blush-700">
                  {helpline.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {helpline.provider}
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {helpline.description}
                </p>
                <ul className="mb-5 mt-4 space-y-2">
                  {helpline.numbers.map((number) => (
                    <li key={number.tel}>
                      <a
                        href={`tel:${number.tel}`}
                        aria-label={`Call ${helpline.name} on ${number.label}`}
                        className="inline-flex items-center gap-2 text-lg font-semibold text-ink hover:text-blush-700"
                      >
                        <Phone className="h-4 w-4 text-blush-600" aria-hidden />
                        {number.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="secondary" className="mt-auto w-full">
                  <a
                    href={helpline.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {helpline.link.label}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
            ))}
          </div>

          <h3 className="mt-6 text-sm font-medium text-ink">
            {helplinesContent.otherTitle}
          </h3>
          <ul className="mt-2 flex flex-col gap-2 text-sm text-ink-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            {helplinesContent.otherHelplines.map((helpline) => (
              <li key={helpline.tel}>
                {helpline.name}{" "}
                <a
                  href={`tel:${helpline.tel}`}
                  className="font-semibold text-blush-700 underline underline-offset-4"
                >
                  {helpline.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {helplinesContent.note}
          </p>
        </section>

        <div className="mt-8 rounded-2xl border border-blush-100 bg-blush-50/50 p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-blush-700">
            Reach us by email
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Share what kind of support you are looking for, your city or region,
            and whether you want therapist recommendations, crisis resources, or
            community support options.
          </p>
          <Button asChild size="lg" className="mt-5 w-full sm:w-auto">
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                supportContent.emailSubject
              )}`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email Bhaavam
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
