import { ImageOff } from "lucide-react";

export const metadata = { title: "Media — Admin" };

export default function AdminMediaPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Media</h1>
      <p className="mt-1 text-[14.5px] text-slate">File uploads and the media library.</p>

      <div className="mt-8 flex flex-col items-center rounded-xl2 border border-dashed border-slate-heading/20 bg-white px-8 py-16 text-center">
        <ImageOff className="size-9 text-slate-heading/25" />
        <h2 className="mt-4 font-display text-[16px] font-bold text-slate-heading">Not built yet — and here&apos;s why</h2>
        <p className="mt-2 max-w-md text-[14px] leading-relaxed text-slate">
          A real media library needs object storage (S3, Cloudinary, Vercel Blob, or similar) to actually hold
          uploaded files — the local JSON store backing the rest of this admin has nowhere real to put binary
          files, and faking an upload button that doesn&apos;t actually store anything would be worse than not
          building it.
        </p>
        <p className="mt-4 max-w-md text-[13px] leading-relaxed text-slate-heading/50">
          The <code className="rounded bg-paper px-1.5 py-0.5">Media</code> and{" "}
          <code className="rounded bg-paper px-1.5 py-0.5">Gallery</code> models are already in
          prisma/schema.prisma — once you pick a storage provider, this page is where the upload UI and library
          grid belong.
        </p>
      </div>
    </div>
  );
}
