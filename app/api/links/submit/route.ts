import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/auth";
import { MongoServerError } from "mongodb";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.name)
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { link, yes } = await req.json(); // yes: boolean //review logic in the future? I mean it works with boolean value. データベースにboolean値を保存する場合は問題なく動作します。機能を変更する場合は変わる可能性があります。
  if (!link) return NextResponse.json({ error: "missing link" }, { status: 400 });

  const client = await clientPromise;
  try {
    await client.db().collection("links").insertOne({
      link,
      votecount: 1,
      yes: yes ? 1 : 0,
      no: yes ? 0 : 1,
      votedusers: [session.user.name],
    });
    return NextResponse.json({ ok: true });
 } catch (e: unknown) {
  if (e instanceof MongoServerError && e.code === 11000) {
    return NextResponse.json({ error: "exists" }, { status: 409 });
  }
  throw e;
}
}