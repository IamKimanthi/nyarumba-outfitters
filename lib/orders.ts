export type OrderRow = {
  id: string | number;
  reference: string;
  created_at: Date | string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  delivery_zone: string;
  delivery_fee: number;
  delivery_address: string | null;
  notes: string | null;
  subtotal: number;
  total: number;
  status: string;
  payment_status: string;
};

export type ItemRow = {
  order_id: string | number;
  product_name: string;
  size: string | null;
  unit_price: number;
  quantity: number;
};

export const statusLabel: Record<string, string> = {
  new: "New",
  confirmed: "Confirmed",
  making: "Making",
  ready: "Ready",
  delivered: "Completed",
  cancelled: "Cancelled",
};

export const paymentLabel: Record<string, string> = {
  unpaid: "Unpaid",
  deposit_paid: "Deposit paid",
  paid: "Paid",
  refunded: "Refunded",
};

export function waLink(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("0")) d = "254" + d.slice(1);
  else if (d.length === 9) d = "254" + d;
  return `https://wa.me/${d}`;
}

export function formatWhen(value: Date | string) {
  return new Date(value).toLocaleString("en-KE", {
    timeZone: "Africa/Nairobi",
    dateStyle: "medium",
    timeStyle: "short",
  });
}
