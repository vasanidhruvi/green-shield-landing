import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Dhruvi",
    role: "Co-founder & CEO",
    avatar: "https://picsum.photos/200/200?random=1",
    bio: "Dhruvi is passionate about leveraging technology to create a sustainable future for generations to come.",
  },
  {
    name: "Purvang",
    role: "Co-founder & CTO",
    avatar: "https://picsum.photos/200/200?random=2",
    bio: "Purvang is the mastermind behind the Green Shield platform, dedicated to creating intuitive and impactful user experiences.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                About Green Shield
              </h1>
              <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
                Our mission is to empower individuals to understand and reduce their environmental impact through accessible technology and actionable insights.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Our Story</h2>
                <p className="mt-4 text-muted-foreground">
                  Green Shield started as a small project born from a shared passion for environmentalism and technology. We saw a need for a tool that could demystify the concept of a carbon footprint and make sustainable living feel achievable for everyone.
                </p>
                <p className="mt-4 text-muted-foreground">
                  We believe that small, consistent changes can lead to a massive collective impact. Our platform is designed to be your personal guide on this journey, providing the data, motivation, and community support you need to make a real difference.
                </p>
              </div>
              <div className="relative h-96">
                <Image
                  src="https://picsum.photos/1200/800"
                  alt="Team working together"
                  fill
                  objectFit="cover"
                  className="rounded-xl shadow-2xl ring-1 ring-border"
                  data-ai-hint="nature collaboration"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-muted/50 py-16 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Meet the Team
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The passionate individuals behind Green Shield.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-12">
              {teamMembers.map((member) => (
                <Card key={member.name} className="overflow-hidden text-center transition-shadow hover:shadow-xl">
                    <CardHeader className="p-6">
                        <div className="flex justify-center">
                            <Avatar className="h-32 w-32 border-4 border-background">
                                <AvatarImage src={member.avatar} alt={member.name} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </div>
                        <h3 className="mt-4 text-2xl font-bold text-foreground">{member.name}</h3>
                        <p className="text-primary">{member.role}</p>
                    </CardHeader>
                    <CardContent className="px-6 pb-6">
                        <p className="text-muted-foreground">{member.bio}</p>
                    </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
