import Link from "next/link";

type SiteHeaderProps = {
  currentPath: "/" | "/about" | "/contact";
};

type NavItem = {
  href: "/" | "/about" | "/contact";
  label: "Home" | "About" | "Contact";
};

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader({ currentPath }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:py-5">
        <Link
          href="/"
          className="text-sm font-medium uppercase tracking-[0.22em] text-white/90"
        >
          CoGenesis
        </Link>

        <nav className="hidden gap-6 text-sm text-white/65 md:flex">
          {navItems.map((item) => {
            const isActive = item.href === currentPath;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`transition ${
                  isActive ? "text-white" : "hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <nav className="mx-auto flex max-w-6xl gap-5 px-6 pb-3 text-xs text-white/65 md:hidden">
        {navItems.map((item) => {
          const isActive = item.href === currentPath;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`transition ${isActive ? "text-white" : "hover:text-white"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
