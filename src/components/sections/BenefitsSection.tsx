import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

const benefits = [
  {
    image: "https://picsum.photos/400/300",
    hint: "data analytics",
    title: "Track Your Impact",
    description: "Visualize your carbon footprint with intuitive charts and data.",
  },
  {
    image: "https://picsum.photos/400/300",
    hint: "bright idea",
    title: "Get Personalized Tips",
    description: "Receive AI-powered suggestions tailored to your lifestyle.",
  },
  {
    image: "https://picsum.photos/400/300",
    hint: "nature path",
    title: "Reduce Your Footprint",
    description: "Make meaningful changes that contribute to a healthier planet.",
  },
  {
    image: "https://picsum.photos/400/300",
    hint: "community people",
    title: "Join a Community",
    description: "Connect with others who are passionate about sustainability.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-muted/50 py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Choose Green Shield?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to live a more sustainable life, all in one place.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg bg-card overflow-hidden">
               <div className="aspect-video overflow-hidden">
                <Image
                  src={benefit.image}
                  alt={benefit.title}
                  width={400}
                  height={300}
                  className="object-cover transition-transform hover:scale-110"
                  data-ai-hint={benefit.hint}
                />
              </div>
              <CardHeader>
                <CardTitle>{benefit.title}</CardTitle>
                <CardDescription className="pt-2">{benefit.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
