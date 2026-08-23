import { promises as fs } from "fs";
import path from "path";
import type { ProductPageContent, BlogPost, Testimonial, CareerListing } from "@/types";
import { PRODUCTS } from "@/lib/data/products";
import { BLOG_POSTS } from "@/lib/data/blog";
import { HOME_TESTIMONIALS } from "@/lib/data/testimonials";
import { CAREER_LISTINGS } from "@/lib/data/careers";
import { SITE } from "@/lib/constants";

/**
 * Local JSON-file "database" backing the /admin CMS.
 *
 * WHY THIS EXISTS: the brief's CMS (section 8) needs a real database to be
 * anything other than a hollow shell, and this build environment has no
 * network access to provision one. Rather than fake the admin with disabled
 * buttons, this gives it a genuinely working, genuinely persistent (across
 * server restarts, on your machine) data layer — you can actually create,
 * edit, and delete content and see it take effect.
 *
 * THE MIGRATION PATH: every function below is written with the same shape
 * a Prisma-backed equivalent would have (`getProducts()` →
 * `prisma.product.findMany()`, etc.). When you provision DATABASE_URL,
 * swap the body of each function in this file for the matching Prisma
 * call — the admin pages and Server Actions that call these functions
 * don't need to change.
 *
 * LIMITS: writes to a file on the local filesystem. That's fine for local
 * dev and even fine for a single-instance Node.js deployment, but it will
 * NOT persist on serverless/edge platforms (Vercel's default deploy) where
 * the filesystem is ephemeral per invocation. Don't rely on this in
 * production — it exists to make local development and evaluation of the
 * admin genuinely functional today.
 */

const DB_PATH = path.join(process.cwd(), ".data", "db.json");

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roleId: string;
  isActive: boolean;
  lastLoginAt: string | null;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface AuditEntry {
  id: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  createdAt: string;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESOLVED";
  createdAt: string;
}

export interface JobRecord extends CareerListing {
  status: "OPEN" | "CLOSED";
}

export interface TestimonialRecord extends Testimonial {
  id: string;
  productSlug?: string;
  isFeatured: boolean;
}

interface DBShape {
  products: Record<string, ProductPageContent>;
  blogPosts: BlogPost[];
  testimonials: TestimonialRecord[];
  jobs: JobRecord[];
  contactMessages: ContactMessageRecord[];
  settings: Record<string, string>;
  auditLog: AuditEntry[];
  users: AdminUser[];
  roles: Role[];
}

const DEMO_ROLE_ADMIN: Role = {
  id: "role_admin",
  name: "Admin",
  description: "Full access to every CMS section, including users and settings.",
  permissions: ["*"],
};

const DEMO_ROLE_EDITOR: Role = {
  id: "role_editor",
  name: "Editor",
  description: "Can create and edit content (products, blog, testimonials, careers) but not manage users or settings.",
  permissions: ["products:write", "blog:write", "testimonials:write", "careers:write", "messages:write"],
};

const DEMO_ROLE_VIEWER: Role = {
  id: "role_viewer",
  name: "Viewer",
  description: "Read-only access to every CMS section — for stakeholders who need visibility without edit rights.",
  permissions: [],
};

function seedData(): DBShape {
  const testimonials: TestimonialRecord[] = HOME_TESTIMONIALS.map((t, i) => ({
    ...t,
    id: `testimonial_seed_${i}`,
    isFeatured: true,
  }));

  const jobs: JobRecord[] = CAREER_LISTINGS.map((job) => ({ ...job, status: "OPEN" as const }));

  return {
    products: structuredClone(PRODUCTS),
    blogPosts: structuredClone(BLOG_POSTS),
    testimonials,
    jobs,
    contactMessages: [],
    settings: {
      "site.email": SITE.email,
      "site.phone": SITE.phone,
      "site.address": SITE.address,
      "social.linkedin": "https://www.linkedin.com/company/genieapps",
      "social.twitter": "https://x.com/genieapps",
      "social.instagram": "https://instagram.com/genieapps",
    },
    auditLog: [
      {
        id: "audit_seed_1",
        actorEmail: "system",
        action: "seed",
        entityType: "database",
        entityId: "-",
        summary: "Local admin database initialised from the site's default content.",
        createdAt: new Date().toISOString(),
      },
    ],
    users: [
      {
        id: "user_demo_admin",
        name: "Demo Admin",
        email: "admin@genieapps.co",
        roleId: "role_admin",
        isActive: true,
        lastLoginAt: null,
      },
      {
        id: "user_demo_editor",
        name: "Demo Editor",
        email: "editor@genieapps.co",
        roleId: "role_editor",
        isActive: true,
        lastLoginAt: null,
      },
      {
        id: "user_demo_viewer",
        name: "Demo Viewer",
        email: "viewer@genieapps.co",
        roleId: "role_viewer",
        isActive: true,
        lastLoginAt: null,
      },
    ],
    roles: [DEMO_ROLE_ADMIN, DEMO_ROLE_EDITOR, DEMO_ROLE_VIEWER],
  };
}

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureDB(): Promise<DBShape> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(raw) as DBShape;
  } catch {
    const fresh = seedData();
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(fresh, null, 2), "utf-8");
    return fresh;
  }
}

async function readDB(): Promise<DBShape> {
  return ensureDB();
}

/** Writes are queued so two concurrent Server Actions can't interleave and
 *  corrupt the file (there's no real transaction layer here — a JSON file
 *  is not a database — but this at least avoids a torn write). */
async function writeDB(db: DBShape): Promise<void> {
  writeQueue = writeQueue.then(() =>
    fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8")
  );
  await writeQueue;
}

async function logAudit(
  db: DBShape,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId: string,
  summary: string
) {
  db.auditLog.unshift({
    id: `audit_${crypto.randomUUID()}`,
    actorEmail,
    action,
    entityType,
    entityId,
    summary,
    createdAt: new Date().toISOString(),
  });
  db.auditLog = db.auditLog.slice(0, 200); // cap growth
}

// ── Products ──────────────────────────────────────────────────────────
export async function getProducts(): Promise<ProductPageContent[]> {
  const db = await readDB();
  return Object.values(db.products);
}

export async function getProduct(slug: string): Promise<ProductPageContent | null> {
  const db = await readDB();
  return db.products[slug] ?? null;
}

export async function updateProduct(
  slug: string,
  data: ProductPageContent,
  actorEmail: string
): Promise<void> {
  const db = await readDB();
  db.products[slug] = data;
  await logAudit(db, actorEmail, "update", "product", slug, `Updated ${data.name}`);
  await writeDB(db);
}

// ── Blog ──────────────────────────────────────────────────────────────
export async function getBlogPosts(): Promise<BlogPost[]> {
  const db = await readDB();
  return db.blogPosts;
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const db = await readDB();
  return db.blogPosts.find((p) => p.slug === slug) ?? null;
}

export async function createBlogPost(post: BlogPost, actorEmail: string): Promise<void> {
  const db = await readDB();
  if (db.blogPosts.some((p) => p.slug === post.slug)) {
    throw new Error("A post with this slug already exists.");
  }
  db.blogPosts.unshift(post);
  await logAudit(db, actorEmail, "create", "blogPost", post.slug, `Created "${post.title}"`);
  await writeDB(db);
}

export async function updateBlogPost(slug: string, post: BlogPost, actorEmail: string): Promise<void> {
  const db = await readDB();
  const index = db.blogPosts.findIndex((p) => p.slug === slug);
  if (index === -1) throw new Error("Post not found.");
  db.blogPosts[index] = post;
  await logAudit(db, actorEmail, "update", "blogPost", slug, `Updated "${post.title}"`);
  await writeDB(db);
}

export async function deleteBlogPost(slug: string, actorEmail: string): Promise<void> {
  const db = await readDB();
  const post = db.blogPosts.find((p) => p.slug === slug);
  db.blogPosts = db.blogPosts.filter((p) => p.slug !== slug);
  await logAudit(db, actorEmail, "delete", "blogPost", slug, `Deleted "${post?.title ?? slug}"`);
  await writeDB(db);
}

// ── Testimonials ──────────────────────────────────────────────────────
export async function getTestimonials(): Promise<TestimonialRecord[]> {
  const db = await readDB();
  return db.testimonials;
}

export async function createTestimonial(
  data: Omit<TestimonialRecord, "id">,
  actorEmail: string
): Promise<void> {
  const db = await readDB();
  const record: TestimonialRecord = { ...data, id: `testimonial_${crypto.randomUUID()}` };
  db.testimonials.unshift(record);
  await logAudit(db, actorEmail, "create", "testimonial", record.id, `Added testimonial from ${record.name}`);
  await writeDB(db);
}

export async function updateTestimonial(
  id: string,
  data: Omit<TestimonialRecord, "id">,
  actorEmail: string
): Promise<void> {
  const db = await readDB();
  const index = db.testimonials.findIndex((t) => t.id === id);
  if (index === -1) throw new Error("Testimonial not found.");
  db.testimonials[index] = { ...data, id };
  await logAudit(db, actorEmail, "update", "testimonial", id, `Updated testimonial from ${data.name}`);
  await writeDB(db);
}

export async function deleteTestimonial(id: string, actorEmail: string): Promise<void> {
  const db = await readDB();
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  await logAudit(db, actorEmail, "delete", "testimonial", id, "Deleted a testimonial");
  await writeDB(db);
}

// ── Careers / Jobs ────────────────────────────────────────────────────
export async function getJobs(): Promise<JobRecord[]> {
  const db = await readDB();
  return db.jobs;
}

export async function createJob(data: Omit<JobRecord, "id">, actorEmail: string): Promise<void> {
  const db = await readDB();
  const record: JobRecord = { ...data, id: `job_${crypto.randomUUID()}` };
  db.jobs.unshift(record);
  await logAudit(db, actorEmail, "create", "job", record.id, `Posted role "${record.title}"`);
  await writeDB(db);
}

export async function updateJob(id: string, data: Omit<JobRecord, "id">, actorEmail: string): Promise<void> {
  const db = await readDB();
  const index = db.jobs.findIndex((j) => j.id === id);
  if (index === -1) throw new Error("Job not found.");
  db.jobs[index] = { ...data, id };
  await logAudit(db, actorEmail, "update", "job", id, `Updated role "${data.title}"`);
  await writeDB(db);
}

export async function deleteJob(id: string, actorEmail: string): Promise<void> {
  const db = await readDB();
  const job = db.jobs.find((j) => j.id === id);
  db.jobs = db.jobs.filter((j) => j.id !== id);
  await logAudit(db, actorEmail, "delete", "job", id, `Removed role "${job?.title ?? id}"`);
  await writeDB(db);
}

// ── Contact messages ──────────────────────────────────────────────────
export async function getContactMessages(): Promise<ContactMessageRecord[]> {
  const db = await readDB();
  return db.contactMessages;
}

export async function createContactMessage(
  data: Omit<ContactMessageRecord, "id" | "status" | "createdAt">
): Promise<void> {
  const db = await readDB();
  db.contactMessages.unshift({
    ...data,
    id: `msg_${crypto.randomUUID()}`,
    status: "NEW",
    createdAt: new Date().toISOString(),
  });
  await logAudit(db, data.email, "create", "contactMessage", data.email, `New enquiry: ${data.service}`);
  await writeDB(db);
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactMessageRecord["status"],
  actorEmail: string
): Promise<void> {
  const db = await readDB();
  const index = db.contactMessages.findIndex((m) => m.id === id);
  if (index === -1) throw new Error("Message not found.");
  db.contactMessages[index]!.status = status;
  await logAudit(db, actorEmail, "update", "contactMessage", id, `Marked message as ${status}`);
  await writeDB(db);
}

// ── Settings ──────────────────────────────────────────────────────────
export async function getSettings(): Promise<Record<string, string>> {
  const db = await readDB();
  return db.settings;
}

export async function updateSettings(
  updates: Record<string, string>,
  actorEmail: string
): Promise<void> {
  const db = await readDB();
  db.settings = { ...db.settings, ...updates };
  await logAudit(db, actorEmail, "update", "settings", "-", "Updated site settings");
  await writeDB(db);
}

// ── Users & roles (display-oriented in this demo — see README) ────────
export async function getUsers(): Promise<AdminUser[]> {
  const db = await readDB();
  return db.users;
}

export async function getRoles(): Promise<Role[]> {
  const db = await readDB();
  return db.roles;
}

export async function touchUserLogin(email: string): Promise<void> {
  const db = await readDB();
  const user = db.users.find((u) => u.email === email);
  if (user) user.lastLoginAt = new Date().toISOString();
  await writeDB(db);
}

// ── Audit log ─────────────────────────────────────────────────────────
export async function getAuditLog(limit = 50): Promise<AuditEntry[]> {
  const db = await readDB();
  return db.auditLog.slice(0, limit);
}

// ── Dashboard summary ─────────────────────────────────────────────────
export async function getDashboardSummary() {
  const db = await readDB();
  return {
    productCount: Object.keys(db.products).length,
    blogPostCount: db.blogPosts.length,
    testimonialCount: db.testimonials.length,
    openJobCount: db.jobs.filter((j) => j.status === "OPEN").length,
    newMessageCount: db.contactMessages.filter((m) => m.status === "NEW").length,
    recentMessages: db.contactMessages.slice(0, 5),
    recentAudit: db.auditLog.slice(0, 8),
  };
}
