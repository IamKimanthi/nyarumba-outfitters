"use client";

import { useState } from "react";

const input =
  "w-full rounded-lg border border-gold/30 bg-ink px-4 py-3 text-ivory focus:border-gold focus:outline-none";

type Message = { ok: boolean; text: string } | null;

export default function ChangePasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next.length < 10) {
      setMessage({
        ok: false,
        text: "The new password must be at least 10 characters.",
      });
      return;
    }
    if (next !== confirm) {
      setMessage({ ok: false, text: "The two new passwords do not match." });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current, next }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setMessage({ ok: true, text: "Your password has been changed." });
        setCurrent("");
        setNext("");
        setConfirm("");
      } else {
        setMessage({
          ok: false,
          text: data.error ?? "Could not change the password.",
        });
      }
    } catch {
      setMessage({ ok: false, text: "Could not reach the server." });
    } finally {
      setBusy(false);
    }
  }

  const type = show ? "text" : "password";

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Current password</span>
        <input
          type={type}
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          autoComplete="current-password"
          className={input}
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-muted">
          New password (at least 10 characters)
        </span>
        <input
          type={type}
          value={next}
          onChange={(e) => setNext(e.target.value)}
          autoComplete="new-password"
          className={input}
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Confirm new password</span>
        <input
          type={type}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
          className={input}
        />
      </label>
      <label className="flex items-center gap-2 text-sm text-muted">
        <input
          type="checkbox"
          checked={show}
          onChange={(e) => setShow(e.target.checked)}
        />
        Show passwords
      </label>

      {message && (
        <p className={`text-sm ${message.ok ? "text-gold" : "text-brand-red"}`}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light disabled:opacity-60"
      >
        {busy ? "Saving..." : "Change password"}
      </button>
    </form>
  );
}
