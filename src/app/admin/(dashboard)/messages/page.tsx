import { getContactMessages } from "@/lib/server/store";
import { MessagesManager } from "@/components/admin/MessagesManager";

export const metadata = { title: "Messages — Admin" };

export default async function AdminMessagesPage() {
  const messages = await getContactMessages();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Messages</h1>
      <p className="mt-1 text-[14.5px] text-slate">Submissions from the contact form and the solar enquiry form.</p>
      <div className="mt-8">
        <MessagesManager initial={messages} />
      </div>
    </div>
  );
}
