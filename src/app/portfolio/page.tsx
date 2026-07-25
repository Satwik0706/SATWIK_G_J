import type { Metadata } from "next";
import {
  FiAward,
  FiBookOpen,
  FiCode,
  FiFolder,
  FiMail,
  FiTrendingUp,
} from "react-icons/fi";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ComingSoonCard } from "@/components/ui/coming-soon-card";
import { ProjectCard } from "@/components/sections/project-card";
import { CodingProfiles } from "@/components/sections/coding-profile-card";
import {
  getProfile,
  getProjects,
  getSkills,
  getEducation,
  getAchievements,
  getCertificates,
  getHackathons,
  getSocials,
} from "@/lib/data";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  const profile = getProfile();
  const projects = getProjects();
  const skills = getSkills();
  const education = getEducation();
  const achievements = getAchievements();
  const certificates = getCertificates();
  const hackathons = getHackathons();
  const socials = getSocials();

  const stats = [
    { label: "Projects Shipped", value: projects.length, icon: FiFolder },
    { label: "Skills", value: skills.categories.reduce((a, c) => a + c.items.length, 0), icon: FiCode },
    { label: "Achievements", value: achievements.length, icon: FiAward },
    { label: "Certifications", value: certificates.length, icon: FiBookOpen },
  ];

  return (
    <div className="px-4 sm:px-6">
      {/* Dashboard hero */}
      <section className="max-w-6xl mx-auto section-pad !pb-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-accent text-sm font-medium mb-2">Portfolio Dashboard</p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
                Work &amp; Craft
              </h1>
              <p className="text-muted mt-3 max-w-lg">
                A snapshot of what I&apos;ve built, learned, and achieved so far.
              </p>
            </div>
            <div className="flex gap-3">
              <Button href={profile.resumeUrl} target="_blank" variant="secondary">Resume</Button>
              <Button href={`mailto:${profile.email}`}><FiMail size={16} /> Hire Me</Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="glass rounded-2xl p-6 card-hover">
                <s.icon className="text-accent mb-3" size={18} />
                <p className="font-display text-3xl font-semibold">{s.value}+</p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="max-w-6xl mx-auto section-pad">
        <SectionHeading eyebrow="Selected Work" title="Featured Projects" align="left" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard project={p} index={i} key={p.id} />
          ))}
        </div>
      </section>

      {/* Technical skills */}
      <section className="max-w-6xl mx-auto section-pad">
        <SectionHeading eyebrow="Toolbox" title="Technical Skills" align="left" />
        <div className="grid md:grid-cols-2 gap-8">
          {skills.categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.08}>
              <div className="glass rounded-3xl p-8">
                <h3 className="font-display font-semibold mb-6 flex items-center gap-2">
                  <FiTrendingUp className="text-accent" size={18} /> {cat.name}
                </h3>
                <div className="space-y-5">
                  {cat.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span>{skill.name}</span>
                        <span className="text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-6xl mx-auto section-pad">
        <SectionHeading eyebrow="Academics" title="Education" align="left" />
        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <Reveal key={edu.id} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 h-full card-hover">
                <p className="text-xs text-accent font-medium">{edu.duration}</p>
                <h3 className="font-display font-semibold mt-2">{edu.degree}</h3>
                <p className="text-sm text-muted mt-1">{edu.institution}</p>
                <p className="text-sm text-muted mt-2">{edu.score}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Coding profiles */}
      <section className="max-w-6xl mx-auto section-pad">
        <SectionHeading eyebrow="Presence" title="Coding Profiles" align="left" />
        <CodingProfiles socials={socials} />
      </section>

      {/* Achievements & Certifications */}
      <section className="max-w-6xl mx-auto section-pad grid md:grid-cols-2 gap-10">
        <div>
          <SectionHeading eyebrow="Recognition" title="Achievements" align="left" />
          <div className="space-y-4">
            {achievements.length ? (
              achievements.map((a, i) => (
                <Reveal key={a.id} delay={i * 0.08}>
                  <div className="glass rounded-2xl p-5 flex items-start gap-4 card-hover">
                    <FiAward className="text-accent shrink-0 mt-1" size={18} />
                    <div>
                      <p className="font-medium">{a.title}</p>
                      <p className="text-sm text-muted mt-1">{a.description}</p>
                      <p className="text-xs text-muted mt-2">{a.date}</p>
                    </div>
                  </div>
                </Reveal>
              ))
            ) : (
              <ComingSoonCard label="Achievements" />
            )}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Credentials" title="Certifications" align="left" />
          {certificates.length ? null : <ComingSoonCard label="Certifications" />}
        </div>
      </section>

      {/* Placeholder sections */}
      <section className="max-w-6xl mx-auto section-pad">
        <SectionHeading eyebrow="More" title="Coming Soon" align="left" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ComingSoonCard label="Hackathons" />
          <ComingSoonCard label="Experience" />
          <ComingSoonCard label="Open Source" />
          <ComingSoonCard label="Blogs" />
          <ComingSoonCard label="Testimonials" />
          <ComingSoonCard label="Volunteer Work" />
          <ComingSoonCard label="Publications" />
          <ComingSoonCard label="Future Projects" />
          {hackathons.length === 0 && <ComingSoonCard label="Upcoming Hackathons" />}
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-3xl mx-auto section-pad text-center">
        <div className="glass-strong rounded-3xl p-10 sm:p-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Have a role or project in mind?</h2>
          <p className="text-muted mt-3">I&apos;d love to hear about it.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={`mailto:${profile.email}`}><FiMail size={16} /> Get in Touch</Button>
            <Button href={profile.resumeUrl} target="_blank" variant="secondary">Download Resume</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
