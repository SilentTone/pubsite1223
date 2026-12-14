import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ link: string }> }
) {
  const { link } = await params;
  const decoded = decodeURIComponent(link);

  const client = await clientPromise;
  const doc = await client.db().collection("links").findOne({ link: decoded });
  if (!doc) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(doc);
}