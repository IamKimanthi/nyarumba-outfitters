import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import AdminHeader from "../../../components/AdminHeader";
import ChangePasswordForm from "../../../components/ChangePasswordForm";

export const metadata: Metadata = {
  title: "Change password | Admin",
  robots: { index: false, follow: false },
};

async function Gate() {
  if (!(await isAdmin())) redirect("/admin/login");
  return <ChangePasswordForm />;
}

export default function PasswordPage() {
  return (
    <>
      <AdminHeader current="password" />
      <main className="mx-auto max-w-md px-5 py-10">
        <h1 className="font-display text-3xl">Change password</h1>
        <p className="mb-6 mt-2 text-muted">
          Choose a new password. Anyone logged in on another phone or computer
          will be logged out.
        </p>
        <Suspense fallback={null}>
          <Gate />
        </Suspense>
      </main>
    </>
  );
}
