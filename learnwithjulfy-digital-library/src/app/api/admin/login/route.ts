import { NextResponse } from "next/server";
import { createAdminSession } from "../../../../lib/auth";
export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) return NextResponse.json({ error: "Admin environment variables are not configured." }, { status: 503 });
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  await createAdminSession(); return NextResponse.json({ ok: true });
}
