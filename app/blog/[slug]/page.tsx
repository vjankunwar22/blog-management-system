import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

const post = {
  featuredImage: "/placeholder.svg",
  title: "Sample Post",
  author: { name: "John Doe" },
  createdAt: new Date().toISOString(),
  views: 100,
  category: { name: "Technology" },
  excerpt: "This is a sample post excerpt.",
  content: "This is the content of the sample post.",
  tags: [{ id: 1, name: "Tag1" }, { id: 2, name: "Tag2" }],
};

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return { title: "Post not found" };
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Static not found - in production, implement with API route
  notFound();

  return (
    <div className="min-h-screen bg-background">
      <article className="max-w-3xl mx-auto px-4 py-12">
        <header className="mb-8">
          {post.featuredImage && (
            <div className="mb-8 rounded-lg overflow-hidden bg-muted h-96">
              <img
                src={post.featuredImage || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            {post.author && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {post.author.name}
              </div>
            )}

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formatDistanceToNow(new Date(post.createdAt), {
                addSuffix: true,
              })}
            </div>

            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              {post.views} views
            </div>
          </div>

          {post.category && (
            <Badge className="mb-6">{post.category.name}</Badge>
          )}

          <p className="text-lg text-muted-foreground">{post.excerpt}</p>
        </header>

        <div className="prose dark:prose-invert prose-lg max-w-none mb-8">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              a: ({ node, ...props }) => (
                <a {...props} target="_blank" rel="noopener noreferrer" />
              ),
              code: ({ node, inline, ...props }) =>
                inline ? (
                  <code
                    className="bg-muted px-2 py-1 rounded text-sm font-mono"
                    {...props}
                  />
                ) : (
                  <code
                    className="bg-muted p-4 rounded block overflow-x-auto text-sm font-mono my-4"
                    {...props}
                  />
                ),
              h1: ({ node, ...props }) => (
                <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />
              ),
              h2: ({ node, ...props }) => (
                <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />
              ),
              h3: ({ node, ...props }) => (
                <h3 className="text-xl font-bold mt-4 mb-2" {...props} />
              ),
              p: ({ node, ...props }) => (
                <p className="leading-7 my-4" {...props} />
              ),
              img: ({ node, ...props }) => (
                <img
                  {...props}
                  className="rounded-lg my-6 max-w-full h-auto"
                  alt="Blog image"
                />
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-8 border-t border-border">
            {post.tags.map((tag) => (
              <Badge key={tag.id} variant="outline">
                {tag.name}
              </Badge>
            ))}
          </div>
        )}
      </article>

      <section className="max-w-3xl mx-auto px-4 py-12 border-t border-border">
        <h2 className="text-2xl font-bold mb-8">More Posts</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent posts will be loaded here */}
          <Link href="/blog" className="hover:underline">
            View all posts
          </Link>
        </div>
      </section>
    </div>
  );
}
