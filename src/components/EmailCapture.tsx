"use client";

import { useState } from "react";
import { subscribeEmail } from "@/lib/klaviyo";

/** Email capture form. Posts to the Klaviyo server action; no key touches the client. */
export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const result = await subscribeEmail(email);
    setStatus(result.ok ? "done" : "idle");
    setMessage(result.message);
    if (result.ok) setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      <div className="flex items-stretch border-b-2 border-ink">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="w-full bg-transparent py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 px-1 text-sm font-medium text-accent-strong disabled:opacity-50"
        >
          {status === "loading" ? "Sending" : "Join →"}
        </button>
      </div>
      {message && <p className="text-xs text-ink-faint">{message}</p>}
    </form>
  );
}
