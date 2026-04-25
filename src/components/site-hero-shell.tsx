import type { ReactNode } from "react";

type SiteHeroShellProps = {
  children: ReactNode;
  containerClassName?: string;
  leftGlowClassName?: string;
  rightGlowClassName?: string;
};

export default function SiteHeroShell({
  children,
  containerClassName = "",
  leftGlowClassName = "absolute left-20 top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl",
  rightGlowClassName = "absolute right-10 top-40 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl",
}: SiteHeroShellProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className={leftGlowClassName} />
        <div className={rightGlowClassName} />
      </div>

      <div className={`relative mx-auto max-w-6xl px-6 py-24 md:py-32 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
