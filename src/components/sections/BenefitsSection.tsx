import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Lightbulb, Footprints, Users } from "lucide-react";

const benefits = [
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: "Track Your Impact",
    description: "Visualize your carbon footprint with intuitive charts and data.",
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-primary" />,
    title: "Get Personalized Tips",
    description: "Receive AI-powered suggestions tailored to your lifestyle.",
  },
  {
    icon: <Footprints className="h-10 w-10 text-primary" />,
    title: "Reduce Your Footprint",
    description: "Make meaningful changes that contribute to a healthier planet.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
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
            <Card key={benefit.title} className="flex flex-col items-center text-center p-6 transition-transform hover:scale-105 hover:shadow-lg bg-card">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                {benefit.icon}
              </div>
              <CardHeader className="p-0">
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
