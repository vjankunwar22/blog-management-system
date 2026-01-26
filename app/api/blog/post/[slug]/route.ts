import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const { slug } = await params;

    const post = await prisma.post.findUnique({
      where: { slug },
      include: { category: true, tags: true, author: true },
    });

    if (!post || post.status !== "PUBLISHED") {
      return NextResponse.json(
        { message: "Post not found" },
        { status: 404 }
      );
    }

    // Increment views
    await prisma.post.update({
      where: { id: post.id },
      data: { views: { increment: 1 } },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { message: "Error fetching post" },
      { status: 500 }
    );
  }
}
