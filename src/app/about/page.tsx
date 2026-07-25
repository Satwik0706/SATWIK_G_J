import Image from "next/image";
import type { Metadata } from "next";
import {
  FiBook,
  FiTarget,
  FiCompass,
  FiUsers,
  FiHeart,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { GiChessKing, GiGamepad } from "react-icons/gi";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProfile, getTimeline, getEducation } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const profile = getProfile();
  const timeline = getTimeline();
  const education = getEducation();

  return (
    <div className="px-4 sm:px-6">
      {/* Hero */}
      <section className="max-w-5xl mx-auto section-pad text-center flex flex-col items-center">
        <Reveal>
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden glass mb-6 mx-auto">
            <Image src={profile.avatar} alt={profile.name} fill className="object-cover" sizes="144px" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            {profile.name}
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-accent mt-2 font-medium">{profile.title}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-muted leading-relaxed">{profile.bio}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <FiMapPin size={14} /> {profile.location}
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={profile.resumeUrl} target="_blank">Download Resume</Button>
            <Button href={`mailto:${profile.email}`} variant="secondary">
              <FiMail size={16} /> Contact Me
            </Button>
          </div>
        </Reveal>
      </section>

      {/* My Journey */}
      <section className="max-w-4xl mx-auto section-pad">
        <SectionHeading eyebrow="My Story" title="Personal Journey" />
        <Reveal>
          <div className="glass rounded-3xl p-8 sm:p-10 leading-relaxed text-muted">
            {profile.journey}
          </div>
        </Reveal>
      </section>

      {/* Education Timeline */}
      <section className="max-w-4xl mx-auto section-pad">
        <SectionHeading eyebrow="Milestones" title="Education Timeline" />
        <div className="relative pl-8 space-y-10 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-border">
          {education.map((edu, i) => (
            <Reveal key={edu.id} delay={i * 0.08}>
              <div className="relative">
                <span className="absolute -left-8 top-1 w-6 h-6 rounded-full glass grid place-items-center">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                </span>
                <p className="text-xs text-accent font-medium">{edu.duration}</p>
                <h3 className="font-display text-lg font-semibold mt-1">{edu.degree}</h3>
                <p className="text-sm text-muted">{edu.institution} · {edu.score}</p>
                <p className="text-sm text-muted mt-2 leading-relaxed">{edu.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Life timeline */}
      <section className="max-w-5xl mx-auto section-pad">
        <SectionHeading eyebrow="Growth" title="How I Got Here" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {timeline.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 h-full card-hover">
                <p className="font-display text-2xl font-semibold text-gradient">{t.year}</p>
                <h3 className="font-medium mt-2">{t.title}</h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">{t.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills overview (link out) + Philosophy + Leadership + Goals */}
      <section className="max-w-5xl mx-auto section-pad grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="glass rounded-3xl p-8 h-full">
            <div className="w-11 h-11 rounded-xl glass grid place-items-center text-accent mb-4">
              <FiCompass size={20} />
            </div>
            <h3 className="font-display text-xl font-semibold">Life Philosophy</h3>
            <p className="text-sm text-muted mt-3 leading-relaxed">{profile.philosophy}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-8 h-full">
            <div className="w-11 h-11 rounded-xl glass grid place-items-center text-accent-2 mb-4">
              <FiUsers size={20} />
            </div>
            <h3 className="font-display text-xl font-semibold">Leadership Aspirations</h3>
            <p className="text-sm text-muted mt-3 leading-relaxed">{profile.leadership}</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="glass rounded-3xl p-8 h-full md:col-span-2">
            <div className="w-11 h-11 rounded-xl glass grid place-items-center text-accent-3 mb-4">
              <FiTarget size={20} />
            </div>
            <h3 className="font-display text-xl font-semibold">Current Goals</h3>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {profile.currentGoals.map((g) => (
                <li key={g} className="text-sm text-muted flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    {/* Life Principles */}
<section className="max-w-5xl mx-auto section-pad">
  <Reveal>
    <div className="glass rounded-3xl p-8">
      <FiCompass className="text-accent mb-4" size={22} />
      <h3 className="font-display text-2xl font-semibold">
        My Principles
      </h3>
      <p className="text-muted mt-2">
        Lessons that shape how I think, build, lead, and live.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mt-8">
        {profile.principles.map((principle) => (
          <div
            key={principle}
            className="glass rounded-2xl p-5 card-hover border border-border/50"
          >
            <p className="leading-relaxed text-sm text-muted italic">
              "{principle}"
            </p>
          </div>
        ))}
      </div>
    </div>
  </Reveal>
</section>
{/* Hobbies, Books, Games */}
<section className="max-w-5xl mx-auto section-pad grid md:grid-cols-3 gap-6">
  <Reveal>
    <div className="glass rounded-3xl p-8 h-full">
      <FiHeart className="text-accent-3 mb-4" size={20} />
      <h3 className="font-display text-lg font-semibold">Hobbies</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        {profile.hobbies.map((h) => (
          <Badge key={h}>{h}</Badge>
        ))}
      </div>
    </div>
  </Reveal>

  <Reveal delay={0.1}>
    <div className="glass rounded-3xl p-8 h-full">
      <FiBook className="text-accent mb-4" size={20} />
      <h3 className="font-display text-lg font-semibold">Favorite Books</h3>
      <ul className="mt-4 space-y-2">
        {profile.favoriteBooks.map((b) => (
          <li key={b.title} className="text-sm">
            <span className="text-foreground">{b.title}</span>
            <span className="text-muted"> — {b.author}</span>
          </li>
        ))}
      </ul>
    </div>
  </Reveal>

  <Reveal delay={0.15}>
    <div className="glass rounded-3xl p-8 h-full">
      <GiGamepad className="text-accent-2 mb-4" size={20} />
      <h3 className="font-display text-lg font-semibold">Favorite Games</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        {profile.favoriteGames.map((g) => (
          <Badge key={g}>{g}</Badge>
        ))}
      </div>

      <GiChessKing className="mt-4 text-muted" size={18} />
    </div>
  </Reveal>
</section>

      {/* Contact CTA */}
      <section className="max-w-3xl mx-auto section-pad text-center">
        <div className="glass-strong rounded-3xl p-10 sm:p-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Let&apos;s build something together</h2>
          <p className="text-muted mt-3 max-w-md mx-auto">
            Open to internships, full-time roles, and interesting collaborations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={`mailto:${profile.email}`}><FiMail size={16} /> {profile.email}</Button>
            <Button href="/portfolio" variant="secondary">View Portfolio</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
