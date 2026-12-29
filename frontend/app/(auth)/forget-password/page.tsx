import type { Metadata } from "next";
import Link from "next/link";
import ForgetPasswordForm from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Forgot your password?</h1>
      <p className="mt-1 mb-6 text-sm text-muted">Enter your email and we will send you a reset link.</p>
      <ForgetPasswordForm />
      <p className="mt-6 text-center text-sm">
        Remembered it?{" "}
        <Link href="/login" className="text-link">
          Back to log in
        </Link>
      </p>
    </>
  );
}
