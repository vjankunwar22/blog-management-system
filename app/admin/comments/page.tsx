import { auth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

async function getComments(userId: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    return await prisma.comment.findMany({
      where: { post: { authorId: userId } },
      include: { author: true, post: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}

export const metadata = {
  title: "Comments | Admin Dashboard",
};

export default async function CommentsPage() {
  const session = await auth();
  const comments = await getComments(session?.user?.id || "");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Comments</h2>
        <p className="text-muted-foreground">Manage comments on your posts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Comments ({comments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No comments yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="border border-border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-medium">{comment.author.name}</p>
                        {comment.status && (
                          <Badge variant="outline">{comment.status}</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        On: <span className="font-medium">{comment.post.title}</span>
                      </p>
                      <p className="text-sm">{comment.content}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {formatDistanceToNow(new Date(comment.createdAt), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
