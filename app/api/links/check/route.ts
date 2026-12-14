import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const link = req.nextUrl.searchParams.get("link");
  if (!link) return NextResponse.json({ error: "missing link" }, { status: 400 });

  const client = await clientPromise;
  const doc = await client.db().collection("links").findOne({ link });
  return NextResponse.json({ exists: !!doc });
}