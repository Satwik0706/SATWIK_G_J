import { FiClock } from "react-icons/fi";

/** Elegant placeholder used for sections without content yet (hackathons, blogs, etc.) */
export function ComingSoonCard({ label }: { label: string }) {
  return (
    <div className="glass rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-3 border-dashed">
      <div className="w-12 h-12 rounded-full glass grid place-items-center text-accent">
        <FiClock size={20} />
      </div>
      <p className="font-display font-medium">{label}</p>
      <p className="text-sm text-muted max-w-xs">
        This section is being curated. Check back soon — new content is added regularly via satwikportfolio's JSON data files.
      </p>
    </div>
  );
}
