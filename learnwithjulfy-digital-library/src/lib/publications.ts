import { list, put } from "@vercel/blob";

export type Publication = { id: string; volume: string; title: string; subtitle: string; description: string; publicationDate: string; language: string; chapters: number; status: "draft" | "published" | "archived"; blobUrl: string; fileName: string; updatedAt: string; };
const META_PATH = "library/publications.json";
export async function getPublications(): Promise<Publication[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];
  const found = await list({ prefix: META_PATH, limit: 1 });
  const item = found.blobs.find(b => b.pathname === META_PATH); if (!item) return [];
  const res = await fetch(item.url, { cache: "no-store" }); if (!res.ok) return [];
  return await res.json() as Publication[];
}
export async function savePublications(items: Publication[]) {
  await put(META_PATH, JSON.stringify(items, null, 2), { access: "public", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json", token: process.env.BLOB_READ_WRITE_TOKEN });
}
export async function publishedPublications() { return (await getPublications()).filter(p => p.status === "published").sort((a,b) => b.publicationDate.localeCompare(a.publicationDate)); }
