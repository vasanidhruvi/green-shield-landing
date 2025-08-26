import { Logo } from "@/components/Logo";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Logo />
            <p className="text-center text-sm text-muted-foreground md:text-left">
              Your personal guide to a sustainable lifestyle.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-3 md:text-left">
            <div>
              <h3 className="font-semibold text-foreground">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="/#benefits" className="text-muted-foreground hover:text-primary">Benefits</a></li>
                <li><a href="/#how-it-works" className="text-muted-foreground hover:text-primary">How It Works</a></li>
                <li><a href="/#dashboard" className="text-muted-foreground hover:text-primary">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Resources</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="/about" className="text-muted-foreground hover:text-primary">About Us</a></li>
                <li><a href="/blog" className="text-muted-foreground hover:text-primary">Blog</a></li>
                <li><a href="/faq" className="text-muted-foreground hover:text-primary">FAQ</a></li>
                <li><a href="/contact" className="text-muted-foreground hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Legal</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="/privacy-policy" className="text-muted-foreground hover:text-primary">Privacy Policy</a></li>
                <li><a href="/terms-of-service" className="text-muted-foreground hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Green Shield. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
