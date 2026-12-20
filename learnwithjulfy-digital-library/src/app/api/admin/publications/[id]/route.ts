import { NextResponse } from "next/server";
import { del } from "@vercel/blob";
import { isAdmin } from "../../../../../lib/auth";
import { getPublications, savePublications } from "../../../../../lib/publications";
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params; const { status } = await req.json(); if (!["draft","published","archived"].includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const items = await getPublications(); const item = items.find(p => p.id === id); if (!item) return NextResponse.json({ error: "Publication not found" }, { status: 404 }); item.status = status; item.updatedAt = new Date().toISOString(); await savePublications(items); return NextResponse.json(item);
}
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params; const items = await getPublications(); const item = items.find(p => p.id === id); if (!item) return NextResponse.json({ error: "Publication not found" }, { status: 404 });
  await del(item.blobUrl, { token: process.env.BLOB_READ_WRITE_TOKEN });
  await savePublications(items.filter(p => p.id !== id));
  return NextResponse.json({ ok: true, message: "Publication permanently deleted." });
}
