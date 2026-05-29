import type { Metadata } from "next";
import { buildBlogMetadata, renderBlogList } from "@/components/blog/BlogShared";

export async function generateMetadata(): Promise<Metadata> {
  return buildBlogMetadata("es");
}

export default async function NewsPage() {
  return renderBlogList("es");
}
