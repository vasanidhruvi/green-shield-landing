import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "How is my sustainability score calculated?",
    answer:
      "Your score is calculated based on your responses to questions about your lifestyle, including energy consumption, travel habits, and dietary choices. We use established models to estimate your carbon footprint relative to the average person in your region.",
  },
  {
    question: "Are the AI tips really personalized?",
    answer:
      "Yes. Our AI considers your current score, the areas where you have the most room for improvement, and any preferences you provide to generate tips that are relevant and actionable for you.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We take data privacy seriously. Your personal data is anonymized and encrypted. We only use it to calculate your score and provide personalized tips. We will never sell your data to third parties.",
  },
  {
    question: "How often should I update my data?",
    answer:
      "We recommend updating your data every few months, or whenever you make a significant lifestyle change (like moving, changing jobs, or adopting a new diet). This ensures your score and tips remain accurate.",
  },
  {
    question: "Can I use Green Shield with my family?",
    answer:
      "Currently, Green Shield is designed for individual use. However, we are exploring options for household or family accounts in the future. Stay tuned for updates!",
  },
];

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Frequently Asked Questions
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
                Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
              </p>
            </div>
            <div className="mt-12">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item) => (
                  <AccordionItem key={item.question} value={item.question}>
                    <AccordionTrigger className="text-lg font-medium text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
