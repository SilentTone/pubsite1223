import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/auth";

type LinkDoc = {
  link: string;
  votecount: number;
  yes: number;
  no: number;
  votedusers: string[];
};

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.name)
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json();
  const { link, yes } = body ?? {};

  if (typeof link !== "string" || link.trim() === "")
    return NextResponse.json({ error: "missing link" }, { status: 400 });
  if (typeof yes !== "boolean")
    return NextResponse.json({ error: "invalid vote" }, { status: 400 });

  const username = session.user.name;
  const client = await clientPromise;
  const col = client.db().collection<LinkDoc>("links");

  const exists = await col.findOne({ link }, { projection: { _id: 1 } });
  if (!exists)
    return NextResponse.json({ error: "link not found" }, { status: 404 });

  const result = await col.updateOne(
    { link, votedusers: { $ne: username } },
    {
      $inc: { votecount: 1, yes: yes ? 1 : 0, no: yes ? 0 : 1 },
      $push: { votedusers: username },
    }
  );

  if (result.matchedCount === 0)
    return NextResponse.json({ error: "already voted" }, { status: 409 });

  return NextResponse.json({ ok: true });
}