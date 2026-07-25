import Link from "next/link";
import { FiArrowUpRight, FiUser, FiBriefcase } from "react-icons/fi";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/lib/data";

export default function LandingPage() {
  const profile = getProfile();

  return (
    <section className="min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center px-4 sm:px-6 text-center">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to new opportunities
        </span>
      </Reveal>

      <Reveal delay={0.1}>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
          Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
        </h1>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
          {profile.tagline}
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="mt-12 grid sm:grid-cols-2 gap-5 w-full max-w-2xl">
          <Link
            href="/about"
            className="group glass rounded-3xl p-8 text-left card-hover flex flex-col gap-4"
          >
            <div className="w-11 h-11 rounded-xl glass grid place-items-center text-accent">
              <FiUser size={20} />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                About Me
                <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
              </h2>
              <p className="text-sm text-muted mt-1">
                My story, journey, philosophy, and what makes me, me.
              </p>
            </div>
          </Link>

          <Link
            href="/portfolio"
            className="group glass rounded-3xl p-8 text-left card-hover flex flex-col gap-4"
          >
            <div className="w-11 h-11 rounded-xl glass grid place-items-center text-accent-2">
              <FiBriefcase size={20} />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                Portfolio
                <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
              </h2>
              <p className="text-sm text-muted mt-1">
                Projects, skills, achievements, and my professional work.
              </p>
            </div>
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <div className="mt-10">
          <Button href={profile.resumeUrl} target="_blank" variant="secondary">
            Download Resume
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
