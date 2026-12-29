import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mt-1 mb-6 text-sm text-muted">Log in to continue planning your treks.</p>
      <LoginForm />
      <p className="mt-6 text-center text-sm">
        New to TrekMitra?{" "}
        <Link href="/register" className="text-link">
          Create an account
        </Link>
      </p>
    </>
  );
}
