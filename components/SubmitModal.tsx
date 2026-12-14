"use client";

import { useState } from "react";
import { useLang } from "@/app/providers";

export default function SubmitModal({
  initialLink,
  onClose,
}: {
  initialLink: string;
  onClose: () => void;
}) {
  const { tr } = useLang();
  const [link, setLink] = useState(initialLink);
  const [choice, setChoice] = useState<"no" | "yes">("no");
  const [msg, setMsg] = useState<{ text: string; kind: "red" | "blue" } | null>(null);

  async function handleSubmit() {
    setMsg(null);
    if (!URL.canParse(link)) {
      setMsg({ text: tr.mustBeLink, kind: "red" });
      return;
    }

    const res = await fetch("/api/links/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ link, yes: choice === "yes" }),
    });

    if (res.status === 409) {
      setMsg({ text: tr.alreadySubmitted, kind: "blue" });
      return;
    }
    if (res.ok) {
      onClose();
      window.location.reload(); // simple refresh after success
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-input-row">
          <input value={link} onChange={(e) => setLink(e.target.value)} />
          <button onClick={handleSubmit}>{tr.submit}</button>
        </div>

        {msg && (
          <p className={msg.kind === "red" ? "msg-red" : "msg-blue"}>{msg.text}</p>
        )}

        <p className="modal-question">{tr.isThisSlop}</p>

        <div className="vote-slider">
          <button
            className={choice === "yes" ? "yes active" : "yes"}
            onClick={() => setChoice("yes")}
          >
            {tr.yes}
          </button>
          <button
            className={choice === "no" ? "no active" : "no"}
            onClick={() => setChoice("no")}
          >
            {tr.no}
          </button>
        </div>
      </div>
    </div>
  );
}