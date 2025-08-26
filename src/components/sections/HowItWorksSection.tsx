import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

const steps = [
  {
    image: "https://picsum.photos/400/300",
    hint: "data entry form",
    title: "1. Input Your Data",
    description: "Answer a few simple questions about your daily habits in areas like energy, travel, and diet.",
  },
  {
    image: "https://picsum.photos/400/300",
    hint: "dashboard score",
    title: "2. See Your Score",
    description: "Instantly get your personalized sustainability score and see a breakdown of your environmental impact.",
  },
  {
    image: "https://picsum.photos/400/300",
    hint: "growth chart",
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
        <div className="relative mt-12">
          <div className="absolute left-0 top-1/2 hidden h-px w-full -translate-y-1/2 transform border-t-2 border-dashed border-primary/30 lg:block"></div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="relative z-10">
                   <div className="absolute -inset-2 rounded-full bg-primary/20 blur-lg"></div>
                   <Image
                    src={step.image}
                    alt={step.title}
                    width={160}
                    height={160}
                    className="rounded-full ring-4 ring-background relative"
                    data-ai-hint={step.hint}
                  />
                </div>
                <Card className="mt-[-4rem] w-full pt-[5rem]">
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
