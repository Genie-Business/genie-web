import Link from "next/link";
import { Package, Newspaper, Quote, Briefcase, Mail, ArrowUpRight } from "lucide-react";
import { getDashboardSummary } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard — Admin" };

export default async function AdminDashboardPage() {
  const summary = await getDashboardSummary();

  const cards = [
    { label: "Products & services", value: summary.productCount, href: "/admin/products", icon: Package },
    { label: "Blog posts", value: summary.blogPostCount, href: "/admin/blog", icon: Newspaper },
    { label: "Testimonials", value: summary.testimonialCount, href: "/admin/testimonials", icon: Quote },
    { label: "Open roles", value: summary.openJobCount, href: "/admin/careers", icon: Briefcase },
    { label: "New messages", value: summary.newMessageCount, href: "/admin/messages", icon: Mail, highlight: summary.newMessageCount > 0 },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Dashboard</h1>
      <p className="mt-1 text-[14.5px] text-slate">A snapshot of everything editable on the site.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`rounded-xl2 border p-5 shadow-card transition-shadow hover:shadow-card-hover ${
              card.highlight ? "border-teal-300 bg-teal-50" : "border-slate-heading/8 bg-white"
            }`}
          >
            <card.icon className={`size-5 ${card.highlight ? "text-teal-600" : "text-slate-heading/40"}`} strokeWidth={1.8} />
            <div className="mt-3 font-display text-2xl font-bold text-slate-heading">{card.value}</div>
            <div className="mt-1 text-[13px] text-slate">{card.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-slate-heading">Recent messages</h2>
            <Link href="/admin/messages" className="flex items-center gap-1 text-[13px] font-semibold text-teal-600">
              View all <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          {summary.recentMessages.length === 0 ? (
            <p className="mt-6 text-[14px] text-slate">No messages yet — submissions from /contact will show up here.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-heading/8">
              {summary.recentMessages.map((m) => (
                <li key={m.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-semibold text-slate-heading">{m.name}</p>
                    <span className="text-[12px] text-slate-heading/40">{formatDate(m.createdAt)}</span>
                  </div>
                  <p className="text-[13px] text-slate">{m.service}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-slate-heading">Recent activity</h2>
            <Link href="/admin/audit-log" className="flex items-center gap-1 text-[13px] font-semibold text-teal-600">
              Full log <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-heading/8">
            {summary.recentAudit.map((entry) => (
              <li key={entry.id} className="py-3">
                <p className="text-[13.5px] text-slate-heading">{entry.summary}</p>
                <p className="mt-0.5 text-[12px] text-slate-heading/40">
                  {entry.actorEmail} &middot; {formatDate(entry.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
