import { auth } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, MessageSquare, Users, Eye } from "lucide-react";

async function getStats(userId: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const [posts, comments, views] = await Promise.all([
      prisma.post.count({ where: { authorId: userId } }),
      prisma.comment.count({ where: { post: { authorId: userId } } }),
      prisma.post.aggregate({
        where: { authorId: userId },
        _sum: { views: true },
      }),
    ]);

    return {
      posts,
      comments,
      views: views._sum.views || 0,
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    return {
      posts: 0,
      comments: 0,
      views: 0,
    };
  }
}

export default async function DashboardPage() {
  const session = await auth();
  const stats = await getStats(session?.user?.id || "");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
        <p className="text-muted-foreground mt-2">
          Here's an overview of your blog performance
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.posts}</div>
            <p className="text-xs text-muted-foreground">Published articles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.views.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time views</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Comments</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.comments}</div>
            <p className="text-xs text-muted-foreground">Total comments</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Start managing your blog content
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/posts/new">
              <Button>Create New Post</Button>
            </Link>
            <Link href="/admin/posts">
              <Button variant="outline">View All Posts</Button>
            </Link>
            <Link href="/admin/comments">
              <Button variant="outline">Manage Comments</Button>
            </Link>
            <Link href="/admin/media">
              <Button variant="outline">Upload Media</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
