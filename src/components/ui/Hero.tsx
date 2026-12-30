// components/Hero.tsx
import type { ReactNode } from "react";

type HeroProps = {
  /** Visible H1 text */
  title: string;
  /** Supporting paragraph below the title */
  subtitle?: string;
  /** Optional eyebrow/kicker rendered above the title */
  eyebrow?: string;
  /** Optional CTA row rendered below the subtitle */
  children?: ReactNode;
  /** ID used for aria-labelledby; defaults to "hero-heading" */
  headingId?: string;
};

export function Hero({ title, subtitle, children, headingId }: HeroProps) {
  return (
    <header
      aria-labelledby={headingId}
      className="from-brand-700 via-brand-800 to-brand-800 relative overflow-hidden
        bg-gradient-to-br text-white"
    >
      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 md:py-20 lg:py-24">
        <h1 id={headingId} className="text-h1 mt-5 font-bold text-balance">
          {title}
        </h1>

        {subtitle && (
          <p
            className="text-brand-50/90 mx-auto mt-4 max-w-2xl text-base leading-relaxed md:text-lg"
          >
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
