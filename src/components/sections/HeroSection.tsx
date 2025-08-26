import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="bg-secondary/30">
      <div className="container mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Understand and Improve Your Carbon Footprint
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground mx-auto lg:mx-0">
              Green Shield gives you the tools to track your environmental impact, discover personalized sustainability tips, and build a greener future.
            </p>
            <div className="mt-8 flex justify-center gap-3 lg:justify-start">
              <Button size="lg" asChild>
                <a href="#dashboard">Calculate Your Score</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#how-it-works">Learn More</a>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl">
             <Image
              src="https://picsum.photos/1200/800"
              alt="Green Shield Dashboard Preview"
              width={1200}
              height={800}
              className="rounded-xl shadow-2xl ring-1 ring-border"
              data-ai-hint="dashboard calculator"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
