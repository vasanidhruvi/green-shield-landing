import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Gauge, Target } from "lucide-react";

const steps = [
  {
    icon: <FileText className="h-12 w-12 text-primary" />,
    title: "1. Input Your Data",
    description: "Answer a few simple questions about your daily habits in areas like energy, travel, and diet.",
  },
  {
    icon: <Gauge className="h-12 w-12 text-primary" />,
    title: "2. See Your Score",
    description: "Instantly get your personalized sustainability score and see a breakdown of your environmental impact.",
  },
  {
    icon: <Target className="h-12 w-12 text-primary" />,
    title: "3. Improve & Track",
    description: "Use our AI-powered tips to lower your score and track your progress towards a greener lifestyle.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get Started in 3 Easy Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Becoming more sustainable has never been easier.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.title} className="flex flex-col items-center p-6 text-center transition-shadow hover:shadow-xl bg-muted/30">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                {step.icon}
              </div>
              <CardHeader className="p-0">
                <CardTitle>{step.title}</CardTitle>
                <CardDescription className="mt-2">
                  {step.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
