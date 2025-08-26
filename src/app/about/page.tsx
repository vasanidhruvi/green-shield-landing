import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

const teamMembers = [
  {
    name: "Jane Doe",
    role: "Founder & CEO",
    avatar: "https://picsum.photos/200/200?random=1",
    bio: "Jane is passionate about leveraging technology to create a sustainable future for generations to come.",
  },
  {
    name: "John Smith",
    role: "Lead Developer",
    avatar: "https://picsum.photos/200/200?random=2",
    bio: "John is the mastermind behind the Green Shield platform, dedicated to creating intuitive and impactful user experiences.",
  },
  {
    name: "Emily White",
    role: "Sustainability Expert",
    avatar: "https://picsum.photos/200/200?random=3",
    bio: "Emily brings years of research in environmental science to ensure our tips and metrics are accurate and effective.",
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
                  layout="fill"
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
            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="text-primary">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
