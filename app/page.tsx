"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "./providers";
import LangToggle from "@/components/LangToggle";
import SubmitModal from "@/components/SubmitModal";

export default function Page() {
  const { data: session } = useSession();
  const { tr } = useLang();
  const router = useRouter();

  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);

  async function handleCheck() {
    setError("");
    setNotFound(false);

    if (!URL.canParse(input)) {
      setError(tr.mustBeLink);
      return;
    }

    const res = await fetch(`/api/links/check?link=${encodeURIComponent(input)}`);
    const data = await res.json();

    if (!data.exists) {
      setNotFound(true);
      return;
    }
    router.push(`/slopmeter?link=${encodeURIComponent(input)}`);
  }

  return (
    <main className="home-shell">
      <LangToggle />

      <div className="corner-left">
        {session?.user ? (
          <button className="btn-outline" onClick={() => signOut()}>
            {tr.logout}
          </button>
        ) : (
          <Link href="/login" className="btn-outline">
            {tr.login}
          </Link>
        )}
      </div>

      {session?.user && (
        <div className="corner-right">
          <button className="btn-primary" onClick={() => setShowSubmit(true)}>
            {tr.submit}
          </button>
        </div>
      )}

      <div className="hero">
        <h1>{tr.isThisSlop}</h1>
        <div className="hero-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://..."
          />
          <button onClick={handleCheck} aria-label="check">?</button>
        </div>
        {error && <p className="msg-red">{error}</p>}
        {notFound && !session?.user && (
          <div className="popup">
            <p>{tr.notSubmittedLogin}</p>
            <Link href="/login" className="btn-primary">{tr.login}</Link>
          </div>
        )}
        {notFound && session?.user && (
          <div className="popup">
            <p>{tr.notSubmittedSubmit}</p>
            <button
              className="btn-primary"
              onClick={() => {
                setNotFound(false);
                setShowSubmit(true);
              }}
            >
              {tr.submit}
            </button>
          </div>
        )}
      </div>

      {showSubmit && (
        <SubmitModal
          initialLink={input}
          onClose={() => setShowSubmit(false)}
        />
      )}
    </main>
  );
}