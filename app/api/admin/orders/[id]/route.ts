import { NextResponse } from "next/server";
import { getDatabase } from "@netlify/database";
import { isAdmin } from "../../../../../lib/auth";

const STATUSES = [
  "new",
  "confirmed",
  "making",
  "ready",
  "delivered",
  "cancelled",
];
const PAYMENTS = ["unpaid", "deposit_paid", "paid", "refunded"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not allowed." }, { status: 401 });
  }

  const { id } = await context.params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) {
    return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const status = typeof body.status === "string" ? body.status : null;
  const paymentStatus =
    typeof body.paymentStatus === "string" ? body.paymentStatus : null;

  if (
    (status && !STATUSES.includes(status)) ||
    (paymentStatus && !PAYMENTS.includes(paymentStatus))
  ) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }
  if (!status && !paymentStatus) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  const db = getDatabase();
  if (status)
    await db.sql`UPDATE orders SET status = ${status} WHERE id = ${orderId}`;
  if (paymentStatus) {
    await db.sql`UPDATE orders SET payment_status = ${paymentStatus} WHERE id = ${orderId}`;
  }

  return NextResponse.json({ ok: true });
}
