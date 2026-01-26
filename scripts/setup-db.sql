-- Create the blog database schema using Neon PostgreSQL
-- This script sets up all tables for the Blog Management System

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User roles enum
CREATE TYPE "public"."UserRole" AS ENUM ('ADMIN', 'EDITOR', 'READER');

-- Post status enum  
CREATE TYPE "public"."PostStatus" AS ENUM ('DRAFT', 'SCHEDULED', 'PUBLISHED');

-- Comment status enum
CREATE TYPE "public"."CommentStatus" AS ENUM ('PENDING', 'APPROVED', 'SPAM', 'REJECTED');

-- User table
CREATE TABLE "public"."User" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "email" TEXT NOT NULL UNIQUE,
  "name" TEXT,
  "image" TEXT,
  "bio" TEXT,
  "role" "public"."UserRole" NOT NULL DEFAULT 'READER',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "emailVerified" TIMESTAMP(3)
);

CREATE INDEX "User_email_idx" ON "public"."User"("email");
CREATE INDEX "User_role_idx" ON "public"."User"("role");

-- Settings table
CREATE TABLE "public"."Settings" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE,
  "siteName" TEXT NOT NULL DEFAULT 'My Blog',
  "siteDescription" TEXT NOT NULL DEFAULT '',
  "logo" TEXT,
  "favicon" TEXT,
  "primaryColor" TEXT NOT NULL DEFAULT '#000000',
  "secondaryColor" TEXT NOT NULL DEFAULT '#666666',
  "accentColor" TEXT NOT NULL DEFAULT '#3b82f6',
  "theme" TEXT NOT NULL DEFAULT 'light',
  "enableAnalytics" BOOLEAN NOT NULL DEFAULT true,
  "googleAnalyticsId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE
);

CREATE INDEX "Settings_userId_idx" ON "public"."Settings"("userId");

-- Category table
CREATE TABLE "public"."Category" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL UNIQUE,
  "slug" TEXT NOT NULL UNIQUE,
  "description" TEXT,
  "color" TEXT NOT NULL DEFAULT '#3b82f6',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "Category_slug_idx" ON "public"."Category"("slug");

-- Tag table
CREATE TABLE "public"."Tag" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL UNIQUE,
  "slug" TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "Tag_slug_idx" ON "public"."Tag"("slug");

-- Post table
CREATE TABLE "public"."Post" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "excerpt" TEXT,
  "content" TEXT NOT NULL,
  "status" "public"."PostStatus" NOT NULL DEFAULT 'DRAFT',
  "metaTitle" TEXT,
  "metaDescription" TEXT,
  "canonicalUrl" TEXT,
  "ogImage" TEXT,
  "coverImage" TEXT,
  "coverImageAlt" TEXT,
  "wordCount" INTEGER NOT NULL DEFAULT 0,
  "readingTime" INTEGER NOT NULL DEFAULT 0,
  "publishedAt" TIMESTAMP(3),
  "scheduledAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "views" INTEGER NOT NULL DEFAULT 0,
  "uniqueViews" INTEGER NOT NULL DEFAULT 0,
  "authorId" TEXT NOT NULL,
  "categoryId" TEXT,
  FOREIGN KEY ("authorId") REFERENCES "public"."User"("id") ON DELETE CASCADE,
  FOREIGN KEY ("categoryId") REFERENCES "public"."Category"("id") ON DELETE SET NULL
);

CREATE INDEX "Post_authorId_idx" ON "public"."Post"("authorId");
CREATE INDEX "Post_categoryId_idx" ON "public"."Post"("categoryId");
CREATE INDEX "Post_slug_idx" ON "public"."Post"("slug");
CREATE INDEX "Post_status_idx" ON "public"."Post"("status");
CREATE INDEX "Post_publishedAt_idx" ON "public"."Post"("publishedAt");

-- Post_Tag join table
CREATE TABLE "public"."_PostToTag" (
  "A" TEXT NOT NULL,
  "B" TEXT NOT NULL,
  UNIQUE("A", "B"),
  FOREIGN KEY ("A") REFERENCES "public"."Post"("id") ON DELETE CASCADE,
  FOREIGN KEY ("B") REFERENCES "public"."Tag"("id") ON DELETE CASCADE
);

CREATE INDEX "_PostToTag_B_idx" ON "public"."_PostToTag"("B");

-- PostVersion table
CREATE TABLE "public"."PostVersion" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "postId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "excerpt" TEXT,
  "authorId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("postId") REFERENCES "public"."Post"("id") ON DELETE CASCADE,
  FOREIGN KEY ("authorId") REFERENCES "public"."User"("id") ON DELETE CASCADE
);

CREATE INDEX "PostVersion_postId_idx" ON "public"."PostVersion"("postId");
CREATE INDEX "PostVersion_authorId_idx" ON "public"."PostVersion"("authorId");

-- Comment table
CREATE TABLE "public"."Comment" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "content" TEXT NOT NULL,
  "status" "public"."CommentStatus" NOT NULL DEFAULT 'PENDING',
  "authorName" TEXT,
  "authorEmail" TEXT,
  "authorUrl" TEXT,
  "postId" TEXT NOT NULL,
  "authorId" TEXT,
  "parentId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  FOREIGN KEY ("postId") REFERENCES "public"."Post"("id") ON DELETE CASCADE,
  FOREIGN KEY ("authorId") REFERENCES "public"."User"("id") ON DELETE SET NULL,
  FOREIGN KEY ("parentId") REFERENCES "public"."Comment"("id") ON DELETE CASCADE
);

CREATE INDEX "Comment_postId_idx" ON "public"."Comment"("postId");
CREATE INDEX "Comment_authorId_idx" ON "public"."Comment"("authorId");
CREATE INDEX "Comment_status_idx" ON "public"."Comment"("status");

-- Media table
CREATE TABLE "public"."Media" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "url" TEXT NOT NULL,
  "alt" TEXT,
  "width" INTEGER,
  "height" INTEGER,
  "size" INTEGER,
  "mimeType" TEXT,
  "uploadedById" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  FOREIGN KEY ("uploadedById") REFERENCES "public"."User"("id") ON DELETE CASCADE
);

CREATE INDEX "Media_uploadedById_idx" ON "public"."Media"("uploadedById");

-- PostAnalytics table
CREATE TABLE "public"."PostAnalytics" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "postId" TEXT NOT NULL UNIQUE,
  "viewsLast7Days" INTEGER NOT NULL DEFAULT 0,
  "viewsLast30Days" INTEGER NOT NULL DEFAULT 0,
  "viewsAllTime" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  FOREIGN KEY ("postId") REFERENCES "public"."Post"("id") ON DELETE CASCADE
);

CREATE INDEX "PostAnalytics_postId_idx" ON "public"."PostAnalytics"("postId");

-- Session table (for next-auth)
CREATE TABLE "public"."Session" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "sessionToken" TEXT NOT NULL UNIQUE,
  "userId" TEXT NOT NULL,
  "expires" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE
);

-- VerificationToken table (for next-auth)
CREATE TABLE "public"."VerificationToken" (
  "identifier" TEXT NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "expires" TIMESTAMP(3) NOT NULL,
  UNIQUE("identifier", "token")
);
