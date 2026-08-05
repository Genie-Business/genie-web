import { getSettings } from "@/lib/server/store";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata = { title: "Settings — Admin" };

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Settings</h1>
      <p className="mt-1 text-[14.5px] text-slate">
        Contact details and social links shown in the footer and contact page.
      </p>
      <p className="mt-1 text-[13px] text-slate-heading/45">
        Not yet wired to the live footer/contact page — see README &ldquo;What&apos;s next&rdquo;. Saved here and
        ready for that connection.
      </p>
      <div className="mt-8">
        <SettingsForm initial={settings} />
      </div>
    </div>
  );
}
