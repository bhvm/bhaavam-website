import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { navigation, siteConfig, socialLinks } from "@/content/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-blush-100 bg-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-display text-2xl font-semibold text-ink sm:text-3xl"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-blush-200 bg-white p-0.5 shadow-sm shadow-blush-100/60 sm:h-16 sm:w-16">
                <Image
                  src="/images/brand/icon.jpeg"
                  alt=""
                  fill
                  className="scale-110 object-contain"
                  sizes="(max-width: 640px) 56px, 64px"
                />
              </span>
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted hover:text-blush-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
              Connect
            </h2>
            <ul className="mt-4 space-y-2">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${link.platform} ${link.handle}`}
                    className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-blush-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 rounded"
                  >
                    {link.platform === "Instagram" && (
                      <Instagram className="h-4 w-4" aria-hidden />
                    )}
                    {link.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-blush-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-light">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-light max-w-lg">
            This website provides information and support resources. It is not
            a substitute for professional medical advice or emergency services.
            If you are in immediate danger, please call your local emergency
            number.
          </p>
        </div>
      </div>
    </footer>
  );
}
