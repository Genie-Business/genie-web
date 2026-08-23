import { ShieldCheck, Info } from "lucide-react";
import { getUsers, getRoles } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Users & Roles — Admin" };

export default async function AdminUsersPage() {
  const [users, roles] = await Promise.all([getUsers(), getRoles()]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Users &amp; roles</h1>
      <p className="mt-1 text-[14.5px] text-slate">
        Reflects the Role/Permission/User model in prisma/schema.prisma.
      </p>

      <div className="mt-4 flex items-start gap-3 rounded-xl2 border border-gold/40 bg-gold/10 p-4">
        <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" />
        <p className="text-[13.5px] leading-relaxed text-slate-heading/80">
          This admin currently runs on three shared demo logins, one per role (see README), so the roles
          below are illustrative of the intended access model rather than actively enforced yet — any of the
          three accounts can reach every page here. Once real per-user auth is connected to a database, each
          user&apos;s role will actually gate what they can do in this dashboard.
        </p>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Roles</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {roles.map((role) => (
            <div key={role.id} className="rounded-xl2 border border-slate-heading/8 bg-white p-5 shadow-card">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-teal-600" />
                <p className="text-[14.5px] font-bold text-slate-heading">{role.name}</p>
              </div>
              <p className="mt-2 text-[13.5px] text-slate">{role.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {role.permissions.map((p) => (
                  <span key={p} className="rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-medium text-slate-heading/60">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Users</h2>
        <div className="mt-4 divide-y divide-slate-heading/8 rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-[14px] font-semibold text-slate-heading">{user.name}</p>
                <p className="text-[13px] text-slate">{user.email}</p>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11.5px] font-bold text-teal-600">
                  {roles.find((r) => r.id === user.roleId)?.name ?? user.roleId}
                </span>
                <p className="mt-1 text-[12px] text-slate-heading/40">
                  {user.lastLoginAt ? `Last login ${formatDate(user.lastLoginAt)}` : "Never signed in"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
