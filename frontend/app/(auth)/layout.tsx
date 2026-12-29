import AuthAside from "@/components/auth/AuthAside";
import Logo from "@/components/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <AuthAside />
      <main className="flex flex-col items-center justify-center px-4 py-10">
        <Logo className="mb-6" />
        <div className="w-full max-w-md rounded-2xl border border-outline bg-surface p-6 sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
