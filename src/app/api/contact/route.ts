import { NextResponse } from "next/server";
import { z } from "zod";
import { createContactMessage } from "@/lib/server/store";

/**
 * Handles submissions from both the main contact form and the solar
 * enquiry form. Validates, then persists via the same local JSON store
 * that backs /admin — submissions show up in Admin → Messages
 * immediately. Once DATABASE_URL is set, swap createContactMessage's
 * implementation in src/lib/server/store.ts for
 * `prisma.contactMessage.create(...)` (the ContactMessage model already
 * matches this payload) — this route doesn't need to change.
 *
 * Email relay (RESEND_API_KEY) is still a TODO — add a fetch() call to
 * your provider here once that's configured.
 */
const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  service: z.string().trim().min(1).max(120),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const submission = parsed.data;

  try {
    await createContactMessage(submission);
  } catch (error) {
    console.error("[contact] failed to persist submission", error);
    return NextResponse.json({ error: "Could not save your message. Please try again." }, { status: 500 });
  }

  // TODO(next phase): once RESEND_API_KEY is set, relay via email here too.

  return NextResponse.json({ ok: true });
}
