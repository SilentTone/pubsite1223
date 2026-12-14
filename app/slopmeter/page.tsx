"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useLang } from "@/app/providers";

type Doc = {
  link: string;
  votecount: number;
  yes: number;
  no: number;
  votedusers: string[];
};

function SlopmeterContent() {
  const params = useSearchParams();
  const link = params.get("link") ?? "";
  const { data: session } = useSession();
  const { tr } = useLang();

  const [doc, setDoc] = useState<Doc | null>(null);
  const [toast, setToast] = useState("");
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    if (!link) return;
    fetch(`/api/links/${encodeURIComponent(link)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setDoc);
  }, [link]);

  async function vote(yes: boolean) {
    if (voting) return;
    setVoting(true);
    try {
      const res = await fetch("/api/links/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link, yes }),
      });
      if (res.status === 409) {
        setToast(tr.alreadyVoted);
        setTimeout(() => setToast(""), 5000);
        return;
      }
      if (res.status === 404) {
        setToast("Link not found");
        setTimeout(() => setToast(""), 5000);
        return;
      }
      const updated = await fetch(`/api/links/${encodeURIComponent(link)}`).then((r) => r.json());
      setDoc(updated);
    } finally {
      setVoting(false);
    }
  }

  if (!doc) return <p>Loading…</p>;

  const pct = (doc.yes / doc.votecount) * 100;
  const verdict =
    pct > 80 ? { text: tr.yesHigh, cls: "green" }
    : pct >= 59 ? { text: tr.yesMid, cls: "lightgreen" }
    : pct >= 41 ? { text: tr.uncertain, cls: "yellow" }
    : pct >= 20 ? { text: tr.noMid, cls: "lightred" }
    : { text: tr.noLow, cls: "red" };

  return (
    <main className="slopmeter-shell">
      {toast && <div className="toast">{toast}</div>}

      <h1 className="slop-link">{doc.link}</h1>
      <h2 className="slop-question">{tr.isThisSlop}</h2>
      <p className={`verdict ${verdict.cls}`}>{verdict.text}</p>

      <p className="voted-label">{tr.usersVoted}</p>
      <p className="voted-count">{doc.votecount}</p>

      {session?.user ? (
        <div className="vote-buttons">
          <button className="vote-slop" onClick={() => vote(true)} disabled={voting}>
            {tr.slop}
          </button>
          <button className="vote-notslop" onClick={() => vote(false)} disabled={voting}>
            {tr.notSlop}
          </button>
        </div>
      ) : (
        <div className="signin-prompt">
            <p className="signin-text">{tr.signInToVote}</p>
            <Link href="/login" className="signin-button">{tr.signIn}</Link>
        </div>
      )}
    </main>
  );
}

export default function Slopmeter() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <SlopmeterContent />
    </Suspense>
  );
}