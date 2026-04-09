import Link from "next/link";

export function TopNav() {
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-bg-primary/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[800px] items-center justify-between px-[var(--space-6)] py-[var(--space-4)]">
        <Link href="/" className="font-heading text-[length:var(--text-xl)] text-text-primary tracking-wide">
          WOYM
        </Link>
        <div className="flex items-center gap-[var(--space-6)]">
          <Link
            href="/"
            className="text-[length:var(--text-sm)] text-text-secondary transition-colors duration-[var(--duration-fast)] hover:text-text-primary"
          >
            Dashboard
          </Link>
          <Link
            href="/about"
            className="text-[length:var(--text-sm)] text-text-secondary transition-colors duration-[var(--duration-fast)] hover:text-text-primary"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
