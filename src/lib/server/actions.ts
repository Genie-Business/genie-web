"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSessionToken, verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/server/auth";
import * as store from "@/lib/server/store";
import type { ProductPageContent, BlogPost } from "@/types";
import type { TestimonialRecord, JobRecord, ContactMessageRecord } from "@/lib/server/store";

async function requireActorEmail(): Promise<string> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) throw new Error("Not authenticated.");
  return session.sub;
}

// ── Auth ──────────────────────────────────────────────────────────────
export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const token = await createSessionToken(email, password);
  if (!token) {
    return { error: "That email or password doesn't match our demo account. See the hint below the form." };
  }

  (await cookies()).set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  await store.touchUserLogin(email.toLowerCase());
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE_NAME);
  redirect("/admin/login");
}

// ── Products ──────────────────────────────────────────────────────────
export async function updateProductAction(slug: string, data: ProductPageContent) {
  const actor = await requireActorEmail();
  await store.updateProduct(slug, data, actor);
  revalidatePath(`/admin/products/${slug}`);
  revalidatePath("/admin/products");
  revalidatePath(`/products/${slug}`);
  revalidatePath(`/services/${slug}`);
  revalidatePath("/");
  return { ok: true };
}

// ── Blog ──────────────────────────────────────────────────────────────
export async function createBlogPostAction(post: BlogPost) {
  const actor = await requireActorEmail();
  await store.createBlogPost(post, actor);
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  return { ok: true };
}

export async function updateBlogPostAction(slug: string, post: BlogPost) {
  const actor = await requireActorEmail();
  await store.updateBlogPost(slug, post, actor);
  revalidatePath("/admin/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/blog");
  return { ok: true };
}

export async function deleteBlogPostAction(slug: string) {
  const actor = await requireActorEmail();
  await store.deleteBlogPost(slug, actor);
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  return { ok: true };
}

// ── Testimonials ──────────────────────────────────────────────────────
export async function createTestimonialAction(data: Omit<TestimonialRecord, "id">) {
  const actor = await requireActorEmail();
  await store.createTestimonial(data, actor);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  return { ok: true };
}

export async function updateTestimonialAction(id: string, data: Omit<TestimonialRecord, "id">) {
  const actor = await requireActorEmail();
  await store.updateTestimonial(id, data, actor);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteTestimonialAction(id: string) {
  const actor = await requireActorEmail();
  await store.deleteTestimonial(id, actor);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  return { ok: true };
}

// ── Careers / Jobs ────────────────────────────────────────────────────
export async function createJobAction(data: Omit<JobRecord, "id">) {
  const actor = await requireActorEmail();
  await store.createJob(data, actor);
  revalidatePath("/admin/careers");
  revalidatePath("/careers");
  return { ok: true };
}

export async function updateJobAction(id: string, data: Omit<JobRecord, "id">) {
  const actor = await requireActorEmail();
  await store.updateJob(id, data, actor);
  revalidatePath("/admin/careers");
  revalidatePath("/careers");
  return { ok: true };
}

export async function deleteJobAction(id: string) {
  const actor = await requireActorEmail();
  await store.deleteJob(id, actor);
  revalidatePath("/admin/careers");
  revalidatePath("/careers");
  return { ok: true };
}

// ── Contact messages ──────────────────────────────────────────────────
export async function updateContactMessageStatusAction(id: string, status: ContactMessageRecord["status"]) {
  const actor = await requireActorEmail();
  await store.updateContactMessageStatus(id, status, actor);
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  return { ok: true };
}

// ── Settings ──────────────────────────────────────────────────────────
export async function updateSettingsAction(updates: Record<string, string>) {
  const actor = await requireActorEmail();
  await store.updateSettings(updates, actor);
  revalidatePath("/admin/settings");
  return { ok: true };
}
