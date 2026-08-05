import { ScrollText } from "lucide-react";
import { getAuditLog } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Audit Log — Admin" };

export default async function AdminAuditLogPage() {
  const entries = await getAuditLog(100);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Audit log</h1>
      <p className="mt-1 text-[14.5px] text-slate">Every create, update, and delete made through this admin, most recent first.</p>

      <div className="mt-8 overflow-hidden rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
        <table className="w-full text-left text-[13.5px]">
          <thead className="border-b border-slate-heading/8 bg-paper text-[12px] uppercase tracking-wide text-slate-heading/50">
            <tr>
              <th className="px-5 py-3 font-semibold">Action</th>
              <th className="px-5 py-3 font-semibold">Entity</th>
              <th className="px-5 py-3 font-semibold">Actor</th>
              <th className="px-5 py-3 font-semibold">When</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-heading/6">
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-slate-heading">{entry.summary}</p>
                  <p className="text-[12px] uppercase tracking-wide text-slate-heading/35">{entry.action}</p>
                </td>
                <td className="px-5 py-3.5 text-slate-heading/70">{entry.entityType}</td>
                <td className="px-5 py-3.5 text-slate-heading/70">{entry.actorEmail}</td>
                <td className="px-5 py-3.5 whitespace-nowrap text-slate-heading/50">{formatDate(entry.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {entries.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <ScrollText className="size-8 text-slate-heading/25" />
            <p className="mt-3 text-[14px] text-slate">Nothing logged yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
