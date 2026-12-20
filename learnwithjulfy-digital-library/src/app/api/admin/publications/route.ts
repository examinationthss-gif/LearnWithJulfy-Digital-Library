import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { isAdmin } from "../../../../lib/auth";
import { getPublications, savePublications, type Publication } from "../../../../lib/publications";
export const runtime = "nodejs";
export async function GET() { if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); return NextResponse.json(await getPublications()); }
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: "Vercel Blob is not configured." }, { status: 503 });
  const form = await req.formData(); const file = form.get("file");
  if (!(file instanceof File) || !file.name.toLowerCase().endsWith(".html")) return NextResponse.json({ error: "Upload one .html file." }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "Maximum HTML file size is 4 MB on this server-upload setup." }, { status: 413 });
  const volume = String(form.get("volume") || "").trim(); const title = String(form.get("title") || "").trim(); const subtitle = String(form.get("subtitle") || "").trim(); const description = String(form.get("description") || "").trim(); const publicationDate = String(form.get("publicationDate") || "").trim(); const chapters = Number(form.get("chapters") || 0); const status = String(form.get("status") || "draft");
  if (!volume || !title || !publicationDate || !/^\d{4}-\d{2}-\d{2}$/.test(publicationDate)) return NextResponse.json({ error: "Volume, title and a valid publication date are required." }, { status: 400 });
  const id = `vol-${volume}-${publicationDate}`.toLowerCase().replace(/[^a-z0-9-]/g,"-"); const slug = `${publicationDate.slice(0,7)}-vol-${volume}`;
  const blob = await put(`issues/${slug}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"-")}`, file, { access: "public", addRandomSuffix: true, contentType: "text/html; charset=utf-8", token: process.env.BLOB_READ_WRITE_TOKEN });
  const items = await getPublications(); const next: Publication = { id, volume, title, subtitle, description, publicationDate, language: "বাংলা", chapters, status: status === "published" ? "published" : "draft", blobUrl: blob.url, fileName: file.name, updatedAt: new Date().toISOString() };
  const existing = items.findIndex(p => p.id === id); if (existing >= 0) items[existing] = next; else items.push(next); await savePublications(items);
  return NextResponse.json(next, { status: 201 });
}
