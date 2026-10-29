export type AdminView = {
  key: string;
  label: string;
  kind: "all" | "status" | "payment";
  value: string;
};

export const ORDER_VIEWS: AdminView[] = [
  { key: "all", label: "All orders", kind: "all", value: "" },
  { key: "new", label: "New (unmarked)", kind: "status", value: "new" },
  { key: "confirmed", label: "Confirmed", kind: "status", value: "confirmed" },
  { key: "making", label: "Making", kind: "status", value: "making" },
  { key: "ready", label: "Ready", kind: "status", value: "ready" },
  { key: "delivered", label: "Completed", kind: "status", value: "delivered" },
  { key: "cancelled", label: "Cancelled", kind: "status", value: "cancelled" },
];

export const PAYMENT_VIEWS: AdminView[] = [
  { key: "unpaid", label: "Unpaid", kind: "payment", value: "unpaid" },
  {
    key: "deposit_paid",
    label: "Deposit paid",
    kind: "payment",
    value: "deposit_paid",
  },
  { key: "paid", label: "Paid", kind: "payment", value: "paid" },
  { key: "refunded", label: "Refunded", kind: "payment", value: "refunded" },
];

const ALL_VIEWS = [...ORDER_VIEWS, ...PAYMENT_VIEWS];

export function findView(key?: string): AdminView {
  return ALL_VIEWS.find((v) => v.key === key) ?? ORDER_VIEWS[0];
}
