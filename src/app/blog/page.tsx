import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { posts, Post } from "./posts";
import { Button } from "@/components/ui/button";
import { ArrowRight, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const BlogCard = ({ post }: { post: Post }) => (
  <article className="group flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg">
    <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
      <Image
        src={post.imageUrl}
        alt={post.title}
        width={600}
        height={400}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        data-ai-hint="blog post"
      />
    </Link>
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="font-normal">
            {tag}
          </Badge>
        ))}
      </div>
      <h3 className="text-xl font-bold tracking-tight text-foreground">
        <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
      </h3>
      <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
      <div className="mt-auto flex items-center gap-4 pt-6">
        <Avatar className="h-10 w-10">
            <AvatarImage src={post.authorImageUrl} alt={post.author} />
            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
            <p className="text-sm font-medium text-foreground">{post.author}</p>
            <p className="text-sm text-muted-foreground">{post.date}</p>
        </div>
      </div>
    </div>
  </article>
);


export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                The Green Shield Blog
              </h1>
              <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
                Insights, tips, and stories on sustainability, environmental impact, and how to live a greener life.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
