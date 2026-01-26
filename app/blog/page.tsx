import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, Eye } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const metadata = {
  title: "Blog | BlogHub",
  description: "Read the latest articles about technology, design, and business",
};

export default function BlogPage() {
  // Static empty state - in production, fetch from API route
  const posts = [];
  const total = 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold">Blog</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Stories, ideas, and insights from our team
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts published yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold">{post.title}</h2>
                        <p className="text-muted-foreground mt-1">
                          {post.excerpt}
                        </p>
                      </div>
                      {post.featuredImage && (
                        <div className="w-32 h-32 bg-muted rounded-lg flex-shrink-0 overflow-hidden">
                          <img
                            src={post.featuredImage || "/placeholder.svg"}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      {post.category && (
                        <Badge variant="secondary">{post.category.name}</Badge>
                      )}

                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDistanceToNow(new Date(post.createdAt), {
                          addSuffix: true,
                        })}
                      </div>

                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {post.views} views
                      </div>

                      <div className="ml-auto flex items-center gap-1 text-primary">
                        Read more <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
