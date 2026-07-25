import type { Metadata } from "next";
import { AdminGate } from "@/components/admin/admin-gate";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <div className="px-4 sm:px-6 section-pad max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold">Content Admin</h1>
        <p className="text-muted mt-2 max-w-xl text-sm">
          Edit JSON-backed content below. Changes save to your browser&apos;s local storage for
          preview. Click <strong>Export</strong> and replace the matching file in{" "}
          <code className="text-xs bg-white/5 px-1.5 py-0.5 rounded">src/data/</code> to publish for real.
        </p>
      </div>
      <AdminGate />
    </div>
  );
}
