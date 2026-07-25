"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiDownload, FiRefreshCw } from "react-icons/fi";

// All JSON data files editable from /admin. Import raw JSON as defaults.
import profileDefault from "@/data/profile.json";
import projectsDefault from "@/data/projects.json";
import skillsDefault from "@/data/skills.json";
import educationDefault from "@/data/education.json";
import experienceDefault from "@/data/experience.json";
import achievementsDefault from "@/data/achievements.json";
import certificatesDefault from "@/data/certificates.json";
import hackathonsDefault from "@/data/hackathons.json";
import blogsDefault from "@/data/blogs.json";
import galleryDefault from "@/data/gallery.json";
import socialsDefault from "@/data/socials.json";
import timelineDefault from "@/data/timeline.json";

const FILES: { key: string; label: string; data: unknown }[] = [
  { key: "profile", label: "Profile", data: profileDefault },
  { key: "projects", label: "Projects", data: projectsDefault },
  { key: "skills", label: "Skills", data: skillsDefault },
  { key: "education", label: "Education", data: educationDefault },
  { key: "experience", label: "Experience", data: experienceDefault },
  { key: "achievements", label: "Achievements", data: achievementsDefault },
  { key: "certificates", label: "Certificates", data: certificatesDefault },
  { key: "hackathons", label: "Hackathons", data: hackathonsDefault },
  { key: "blogs", label: "Blogs", data: blogsDefault },
  { key: "gallery", label: "Gallery", data: galleryDefault },
  { key: "socials", label: "Socials", data: socialsDefault },
  { key: "timeline", label: "Timeline", data: timelineDefault },
];

const STORAGE_PREFIX = "portfolio_admin_override_";

export function JsonEditor() {
  const [active, setActive] = useState(FILES[0].key);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  const activeFile = FILES.find((f) => f.key === active)!;

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_PREFIX + active);
    setDraft(stored ?? JSON.stringify(activeFile.data, null, 2));
    setStatus("idle");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const handleSave = () => {
    try {
      JSON.parse(draft); // validate
      window.localStorage.setItem(STORAGE_PREFIX + active, draft);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  };

  const handleReset = () => {
    window.localStorage.removeItem(STORAGE_PREFIX + active);
    setDraft(JSON.stringify(activeFile.data, null, 2));
    setStatus("idle");
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid lg:grid-cols-[220px_1fr] gap-6">
      <aside className="glass rounded-2xl p-3 h-fit lg:sticky lg:top-24">
        <nav className="flex lg:flex-col gap-1 overflow-x-auto">
          {FILES.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`text-left px-4 py-2.5 rounded-xl text-sm whitespace-nowrap transition-colors ${
                active === f.key ? "bg-white/10 text-foreground" : "text-muted hover:bg-white/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="font-display font-semibold">{activeFile.label}.json</h2>
          <div className="flex items-center gap-2">
            <button onClick={handleReset} className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full glass hover:border-accent/50">
              <FiRefreshCw size={12} /> Reset
            </button>
            <button onClick={handleDownload} className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full glass hover:border-accent/50">
              <FiDownload size={12} /> Export
            </button>
            <button onClick={handleSave} className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-full bg-foreground text-background font-medium">
              <FiCheck size={12} /> Save
            </button>
          </div>
        </div>

        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          spellCheck={false}
          className="w-full h-[500px] rounded-xl bg-black/30 border border-border p-4 font-mono text-xs leading-relaxed focus:outline-none focus:border-accent/50 resize-y"
        />

        {status === "saved" && <p className="text-xs text-emerald-400 mt-3">Saved to local storage ✓ Export and replace the file in /src/data to publish.</p>}
        {status === "error" && <p className="text-xs text-red-400 mt-3">Invalid JSON — please fix syntax before saving.</p>}
      </div>
    </div>
  );
}
