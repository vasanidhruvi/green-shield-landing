import { ClipboardPenLine, Gauge, Goal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const steps = [
  {
    icon: <ClipboardPenLine className="h-10 w-10" />,
    title: "1. Input Your Data",
    description: "Answer a few simple questions about your daily habits in areas like energy, travel, and diet.",
  },
  {
    icon: <Gauge className="h-10 w-10" />,
    title: "2. See Your Score",
    description: "Instantly get your personalized sustainability score and see a breakdown of your environmental impact.",
  },
  {
    icon: <Goal className="h-10 w-10" />,
    title: "3. Improve & Track",
    description: "Use our AI-powered tips to lower your score and track your progress towards a greener lifestyle.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-secondary/30 py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get Started in 3 Easy Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Becoming more sustainable has never been easier.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-10 hidden h-full w-px -translate-x-1/2 transform border-l-2 border-dashed border-primary/30 lg:block"></div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center">
                <div className="z-10 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {step.icon}
                </div>
                <Card className="mt-[-2.5rem] w-full pt-16 text-center">
                  <CardHeader>
                    <CardTitle>{step.title}</CardTitle>
                    <CardDescription className="pt-2">{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
