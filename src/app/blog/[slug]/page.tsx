import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getPostBySlug, posts } from "../posts";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <article>
          <header className="py-12 sm:py-16">
            <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
              <div className="mb-6 flex flex-wrap justify-center gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {post.title}
              </h1>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={post.authorImageUrl} alt={post.author} />
                  <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </div>
              </div>
            </div>
          </header>

          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={1200}
              height={600}
              className="rounded-xl shadow-2xl ring-1 ring-border aspect-video object-cover"
              data-ai-hint="footprint illustration"
            />
          </div>

          <div className="prose prose-lg mx-auto py-16 px-4 text-foreground prose-h3:text-foreground prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-foreground">
             <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

        </article>
      </main>
      <Footer />
    </div>
  );
}
