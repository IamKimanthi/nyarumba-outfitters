"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import StatusSelect from "./StatusSelect";
import { STATUSES, PAYMENTS } from "../data/orderOptions";

type Message = { ok: boolean; text: string } | null;

export function OrderControls({
  id,
  status,
  paymentStatus,
  backHref,
}: {
  id: string;
  status: string;
  paymentStatus: string;
  backHref?: string;
}) {
  const router = useRouter();
  const [s, setS] = useState(status);
  const [p, setP] = useState(paymentStatus);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const changed = s !== status || p !== paymentStatus;

  async function save() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: s, paymentStatus: p }),
      });
      if (res.ok) {
        setMessage({ ok: true, text: "Saved." });
        router.refresh();
      } else {
        setMessage({ ok: false, text: "Could not save. Please try again." });
      }
    } catch {
      setMessage({ ok: false, text: "Could not reach the server." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <StatusSelect
          label="Order status"
          value={s}
          options={STATUSES}
          onChange={setS}
        />
        <StatusSelect
          label="Payment"
          value={p}
          options={PAYMENTS}
          onChange={setP}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={save}
          disabled={!changed || busy}
          className="rounded-full bg-gold px-7 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy ? "Saving..." : "Save changes"}
        </button>
        {message && (
          <p
            className={`text-sm ${message.ok ? "text-gold" : "text-brand-red"}`}
          >
            {message.text}
          </p>
        )}
        {message?.ok && backHref && (
          <Link href={backHref} className="text-sm text-gold underline">
            Back to orders
          </Link>
        )}
      </div>
    </div>
  );
}
