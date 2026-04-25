import type { ReactNode } from "react";

type SiteSectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

export default function SiteSection({
  children,
  id,
  className = "",
}: SiteSectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${className}`}>
      {children}
    </section>
  );
}
