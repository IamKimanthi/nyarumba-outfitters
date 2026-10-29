import { NextResponse } from "next/server";
import { getDatabase } from "@netlify/database";
import { products } from "../../../data/products";
import { deliveryZones } from "../../../data/delivery";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeReference() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return (
    "NO-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("")
  );
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request.");
  }

  // Hidden field that real customers never fill in. Bots do.
  if (text(body.website, 50)) {
    return NextResponse.json({ reference: "NO-XXXXXX", total: 0 });
  }

  const name = text(body.name, 100);
  const phone = text(body.phone, 20);
  const email = text(body.email, 120);
  const address = text(body.address, 300);
  const notes = text(body.notes, 500);
  const zoneName = text(body.zone, 100);

  if (!name) return fail("Please add your name.");
  if (!/^[0-9+\s()-]{9,20}$/.test(phone))
    return fail("Please add a valid phone number.");

  const zone = deliveryZones.find((z) => z.name === zoneName);
  if (!zone) return fail("Please choose a delivery option.");
  if (zone.fee > 0 && !address)
    return fail("Please add your delivery town or address.");

  if (
    !Array.isArray(body.items) ||
    body.items.length === 0 ||
    body.items.length > 30
  ) {
    return fail("Your cart is empty.");
  }

  let subtotal = 0;
  const lines: {
    slug: string;
    name: string;
    size: string;
    price: number;
    qty: number;
  }[] = [];

  for (const raw of body.items as unknown[]) {
    if (typeof raw !== "object" || raw === null)
      return fail("Invalid item in your cart.");
    const item = raw as Record<string, unknown>;
    const product = products.find((p) => p.slug === item.slug);
    if (!product)
      return fail("One of the items in your cart is no longer available.");

    const size = typeof item.size === "string" ? item.size : "";
    const sizeOk =
      product.sizes.length > 0 ? product.sizes.includes(size) : size === "";
    if (!sizeOk) return fail(`Please choose a valid size for ${product.name}.`);

    const qty = Number(item.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 50)
      return fail("Invalid quantity.");

    subtotal += product.price * qty;
    lines.push({
      slug: product.slug,
      name: product.name,
      size,
      price: product.price,
      qty,
    });
  }

  const total = subtotal + zone.fee;

  const db = getDatabase();
  const client = await db.pool.connect();

  try {
    await client.query("BEGIN");

    let orderId: number | null = null;
    let reference = "";
    for (let attempt = 0; attempt < 5 && orderId === null; attempt++) {
      reference = makeReference();
      const result = await client.query(
        `INSERT INTO orders
           (reference, customer_name, customer_phone, customer_email, delivery_zone,
            delivery_fee, delivery_address, notes, subtotal, total)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT (reference) DO NOTHING
         RETURNING id`,
        [
          reference,
          name,
          phone,
          email || null,
          zone.name,
          zone.fee,
          address || null,
          notes || null,
          subtotal,
          total,
        ],
      );
      if (result.rows.length > 0) orderId = Number(result.rows[0].id);
    }
    if (orderId === null)
      throw new Error("Could not create a unique order reference.");

    for (const line of lines) {
      await client.query(
        `INSERT INTO order_items (order_id, product_slug, product_name, size, unit_price, quantity)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          orderId,
          line.slug,
          line.name,
          line.size || null,
          line.price,
          line.qty,
        ],
      );
    }

    await client.query("COMMIT");
    return NextResponse.json({ reference, total });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Order failed:", error);
    return fail("We could not save your order. Please try again.", 500);
  } finally {
    client.release();
  }
}
