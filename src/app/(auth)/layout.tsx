import { Logo } from "@/components/shared/Logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-auth-gradient flex min-h-full flex-1 items-center justify-center px-4 py-8 md:px-6">
      <div
        className="w-full max-w-[420px] rounded-[24px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
        role="region"
        aria-label="Authentication"
      >
        <header className="flex justify-center px-6 pt-8 pb-4 md:px-8">
          <Logo />
        </header>
        <div className="auth-localized px-6 pb-8 md:px-8">{children}</div>
      </div>
    </main>
  );
}
