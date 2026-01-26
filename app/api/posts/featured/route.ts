import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { prisma } = await import("@/lib/prisma");
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true },
      orderBy: { views: "desc" },
      take: 3,
    });

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Error fetching featured posts:", error);
    return NextResponse.json({ posts: [] });
  }
}
