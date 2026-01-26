import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, PenTool, Share2 } from "lucide-react";

export const metadata = {
  title: "BlogHub - Your Personal Blog Platform",
  description: "Create, manage, and share your stories with BlogHub",
};

export default function HomePage() {
  // Static featured posts placeholder - in production, use API route
  const featuredPosts = [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
              B
            </div>
            <span className="text-lg font-bold">BlogHub</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/blog" className="text-sm hover:text-primary transition-colors">
              Blog
            </Link>
            <Link href="/auth/login" className="text-sm hover:text-primary transition-colors">
              Sign In
            </Link>
            <Link href="/auth/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold">
            Share Your Stories with the World
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            BlogHub is the ultimate platform for bloggers to create, manage, and publish their content with ease.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/blog">
            <Button size="lg" variant="outline">
              Read Blog <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button size="lg">
              Start Writing <PenTool className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Why BlogHub?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <PenTool className="h-8 w-8 text-primary mb-4" />
              <CardTitle>Easy Editor</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Write with Markdown support, live preview, and rich formatting options.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BookOpen className="h-8 w-8 text-primary mb-4" />
              <CardTitle>Professional Design</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Beautiful, responsive layouts that look great on any device.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Share2 className="h-8 w-8 text-primary mb-4" />
              <CardTitle>Share & Grow</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Reach your audience with powerful publishing and analytics tools.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-20 border-t border-border">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Posts</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    {post.category && (
                      <p className="text-sm text-muted-foreground">
                        {post.category.name}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <Button variant="outline">
                View all posts <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center space-y-6 border-t border-border">
        <h2 className="text-3xl font-bold">Ready to start blogging?</h2>
        <p className="text-muted-foreground">
          Join thousands of writers creating amazing content on BlogHub
        </p>
        <Link href="/auth/register">
          <Button size="lg">Create Your Account</Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 BlogHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
