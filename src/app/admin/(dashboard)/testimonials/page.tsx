import { getTestimonials } from "@/lib/server/store";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export const metadata = { title: "Testimonials — Admin" };

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Testimonials</h1>
      <p className="mt-1 text-[14.5px] text-slate">
        Shown on the homepage carousel and, where relevant, on individual service pages.
      </p>
      <div className="mt-8">
        <TestimonialsManager initial={testimonials} />
      </div>
    </div>
  );
}
