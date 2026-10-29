import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import AdminLogin from "../../../components/AdminLogin";
import { isAdmin } from "../../../lib/auth";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

async function LoginGate() {
  if (await isAdmin()) redirect("/admin");
  return <AdminLogin />;
}

export default function AdminLoginPage() {
  return (
    <main className="px-5 py-20">
      <h1 className="text-center font-display text-4xl">Admin</h1>
      <p className="mb-8 mt-2 text-center text-muted">
        Nyarumba Outfitters orders
      </p>
      <Suspense fallback={null}>
        <LoginGate />
      </Suspense>
    </main>
  );
}
