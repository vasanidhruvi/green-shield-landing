import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export function NewsletterSection() {
  return (
    <section id="newsletter" className="bg-secondary/30 py-16 sm:py-24">
      <div className="container mx-auto flex justify-center px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-2xl text-center shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Stay Ahead of the Curve
            </CardTitle>
            <CardDescription className="mt-2 text-lg text-muted-foreground">
              Subscribe to our newsletter for the latest in sustainability news and tips.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="mt-4 flex flex-col gap-4 sm:flex-row">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
                aria-label="Email for newsletter"
              />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="mt-4 text-xs text-muted-foreground">
              We care about your data. Read our <a href="#" className="underline hover:text-primary">privacy policy</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
