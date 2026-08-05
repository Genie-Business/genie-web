import { getJobs } from "@/lib/server/store";
import { JobsManager } from "@/components/admin/JobsManager";

export const metadata = { title: "Careers — Admin" };

export default async function AdminCareersPage() {
  const jobs = await getJobs();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Careers</h1>
      <p className="mt-1 text-[14.5px] text-slate">Open roles shown on /careers. Closed roles stay in the list but are hidden from the public page.</p>
      <div className="mt-8">
        <JobsManager initial={jobs} />
      </div>
    </div>
  );
}
