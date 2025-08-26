import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/#benefits" className="transition-colors hover:text-primary">
            Benefits
          </a>
          <a href="/#how-it-works" className="transition-colors hover:text-primary">
            How It Works
          </a>
          <a href="/#dashboard" className="transition-colors hover:text-primary">
            Dashboard
          </a>
          <a href="/about" className="transition-colors hover:text-primary">
            About
          </a>
          <a href="/faq" className="transition-colors hover:text-primary">
            FAQ
          </a>
          <a href="/contact" className="transition-colors hover:text-primary">
            Contact
          </a>
        </nav>
        <Button asChild>
          <a href="/#dashboard">Get Started</a>
        </Button>
      </div>
    </header>
  );
}
