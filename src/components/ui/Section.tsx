// src/components/ui/Section.tsx
import type { ReactNode } from "react";

type Tone = "1" | "2";

type SectionProps = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
};

const toneClasses: Record<Tone, string> = {
  "1": "bg-white dark:bg-gray-800",
  "2": "bg-gray-50 dark:bg-gray-900",
};

export function Section({ children, tone = "1", className = "" }: SectionProps) {
  return (
    <section className={` ${toneClasses[tone]} py-12 md:py-20 ${className} `}>{children}</section>
  );
}
