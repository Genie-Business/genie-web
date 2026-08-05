import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/server/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  // Defense in depth: middleware already protects everything under /admin,
  // but checking again here means this layout is safe even if it's ever
  // reused somewhere middleware doesn't run (e.g. certain static export
  // configurations), and it's what gives us the user's name for the
  // sidebar without a second round-trip.
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-paper">
      <AdminSidebar userName={session.name} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-8 py-10">{children}</div>
      </main>
    </div>
  );
}
