import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getPostBySlug, posts, Post } from "../posts";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const RelatedPostCard = ({ post }: { post: Post }) => (
  <Link href={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg">
    <div className="overflow-hidden">
      <Image
        src={post.imageUrl}
        alt={post.title}
        width={600}
        height={400}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        data-ai-hint="related post"
      />
    </div>
    <div className="flex flex-1 flex-col p-6">
       <div className="mb-2 flex flex-wrap gap-2">
        {post.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="secondary" className="font-normal">
            {tag}
          </Badge>
        ))}
      </div>
      <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary">
        {post.title}
      </h3>
       <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
    </div>
  </Link>
);


export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter(p => p.slug !== params.slug).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-muted/20">
      <Header />
      <main className="flex-1">
        <article className="py-16 sm:py-24">
          <header className="container mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-sm">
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
          </header>

          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-12">
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={1200}
              height={600}
              className="rounded-xl shadow-2xl ring-1 ring-border aspect-video object-cover"
              data-ai-hint="footprint illustration"
              priority
            />
          </div>
          
          <div className="container mx-auto max-w-3xl">
            <div 
                className="prose prose-lg mx-auto py-16 px-4 text-foreground prose-h2:text-foreground prose-h3:text-foreground prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-foreground prose-ul:text-muted-foreground prose-li:marker:text-primary"
                dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </div>
          
          {relatedPosts.length > 0 && (
            <section className="border-t mt-16 pt-16">
              <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold tracking-tight text-foreground mb-12">
                  Read More
                </h2>
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedPosts.map((relatedPost) => (
                    <RelatedPostCard key={relatedPost.slug} post={relatedPost} />
                  ))}
                </div>
              </div>
            </section>
          )}

        </article>
      </main>
      <Footer />
    </div>
  );
}
