import { contentfulClient } from "@/lib/contentful";

export default async function Home() {
  const client = contentfulClient(false);
  const response = await client.getEntries({
    content_type: "blogPost",
    order: ["-fields.publishDate"],
  });

  return (
    <main style={{ padding: "20px" }}>
      <h1>Blog List</h1>

      {response.items.map((item: any) => (
        <div key={item.sys.id} style={{ marginBottom: "20px" }}>
          <h2>{item.fields.title}</h2>
          <a href={`/blog/${item.fields.slug}`}>Read more</a>
        </div>
      ))}
    </main>
  );
}
