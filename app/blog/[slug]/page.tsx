import { contentfulClient } from "@/lib/contentful";
import type { EntrySkeletonType } from "contentful";
import type { Document } from "@contentful/rich-text-types";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { draftMode } from "next/headers";

interface BlogPostFields {
  title: string;
  slug: string;
  content: Document;
}

interface BlogPostSkeleton extends EntrySkeletonType {
  contentTypeId: "blogPost";
  fields: BlogPostFields;
}

type ContentfulFieldQuery = {
  [key: `fields.${string}`]: string;
};

export async function generateStaticParams() {
  const client = contentfulClient(false);
  const res = await client.getEntries<BlogPostSkeleton>({
    content_type: "blogPost",
    select: ["fields.slug"],
  });

  return res.items.map((item) => ({
    slug: item.fields.slug,
  }));
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // ✅ MUST be awaited in Next.js 15
  const { isEnabled } = await draftMode();

  // ✅ Switch client based on preview mode
  const client = contentfulClient(isEnabled);

  const fieldQuery: ContentfulFieldQuery = {
    "fields.slug": slug,
  };

  const res = await client.getEntries<BlogPostSkeleton>({
    content_type: "blogPost",
    limit: 1,
    ...fieldQuery,
  });

  if (!res.items.length) {
    return <div style={{ padding: 20 }}>Blog not found</div>;
  }

  const blog = res.items[0];

  return (
    <main style={{ padding: 20 }}>
      <h1>{blog.fields.title}</h1>
      <div>{documentToReactComponents(blog.fields.content)}</div>
    </main>
  );
}
