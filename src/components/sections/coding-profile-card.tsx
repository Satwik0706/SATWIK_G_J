"use client";

import { IconType } from "react-icons";
import { FiGithub, FiLinkedin, FiCode, FiHash } from "react-icons/fi";
import { SiLeetcode, SiCodeforces, SiHackerrank, SiCodechef } from "react-icons/si";
import { Reveal } from "@/components/shared/reveal";
import type { Socials } from "@/lib/data";

interface Platform {
  key: keyof Socials;
  label: string;
  icon: IconType;
  stat?: string;
}

// Add new platforms here — the grid below adapts automatically.
const PLATFORMS: Platform[] = [
  { key: "github", label: "GitHub", icon: FiGithub, stat: "Repositories & contributions" },
  { key: "leetcode", label: "LeetCode", icon: SiLeetcode, stat: "Problem solving" },
  { key: "linkedin", label: "LinkedIn", icon: FiLinkedin, stat: "Professional network" },
  { key: "codeforces", label: "Codeforces", icon: SiCodeforces, stat: "Competitive programming" },
  { key: "hackerrank", label: "HackerRank", icon: SiHackerrank, stat: "Skill certifications" },
  { key: "codechef", label: "CodeChef", icon: SiCodechef, stat: "Contests & rating" },
];

export function CodingProfiles({ socials }: { socials: Socials }) {
  const active = PLATFORMS.filter((p) => socials[p.key]);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {active.map((platform, i) => {
        const Icon = platform.icon;
        return (
          <Reveal key={platform.key} delay={i * 0.06}>
            <a
              href={socials[platform.key]}
              target="_blank"
              rel="noreferrer"
              className="group glass rounded-2xl p-6 flex items-center gap-4 card-hover h-full"
            >
              <div className="w-12 h-12 rounded-xl glass grid place-items-center text-accent group-hover:text-accent-2 transition-colors shrink-0">
                <Icon size={22} />
              </div>
              <div>
                <p className="font-medium">{platform.label}</p>
                <p className="text-xs text-muted mt-0.5">{platform.stat}</p>
              </div>
              <FiHash className="ml-auto text-muted opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
            </a>
          </Reveal>
        );
      })}
      <Reveal delay={active.length * 0.06}>
        <div className="rounded-2xl p-6 flex flex-col items-center justify-center gap-2 text-center border border-dashed border-border h-full min-h-[92px]">
          <FiCode className="text-muted" size={18} />
          <p className="text-xs text-muted">More platforms coming soon</p>
        </div>
      </Reveal>
    </div>
  );
}
