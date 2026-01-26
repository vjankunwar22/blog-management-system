import { auth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp } from "lucide-react";

async function getAnalytics(userId: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const posts = await prisma.post.findMany({
      where: { authorId: userId },
      include: { _count: { select: { comments: true } } },
      orderBy: { views: "desc" },
      take: 10,
    });

    const totalViews = posts.reduce((sum, post) => sum + post.views, 0);
    const totalComments = posts.reduce(
      (sum, post) => sum + post._count.comments,
      0
    );

    return { posts, totalViews, totalComments };
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return { posts: [], totalViews: 0, totalComments: 0 };
  }
}

export const metadata = {
  title: "Analytics | Admin Dashboard",
};

export default async function AnalyticsPage() {
  const session = await auth();
  const { posts, totalViews, totalComments } = await getAnalytics(
    session?.user?.id || ""
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Analytics</h2>
        <p className="text-muted-foreground">View your blog statistics and insights</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">across all posts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Comments
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalComments}</div>
            <p className="text-xs text-muted-foreground">from readers</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Posts</CardTitle>
        </CardHeader>
        <CardContent>
          {posts.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No posts published yet
            </p>
          ) : (
            <div className="space-y-4">
              {posts.map((post, index) => (
                <div key={post.id} className="flex items-center gap-4">
                  <div className="text-sm font-bold text-muted-foreground w-6">
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{post.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {post.views} views • {post._count.comments} comments
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-primary">
                      {post.views}
                    </div>
                    <p className="text-xs text-muted-foreground">views</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
