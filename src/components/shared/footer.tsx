import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { getSocials, getProfile } from "@/lib/data";

export function Footer() {
  const socials = getSocials();
  const profile = getProfile();

  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-semibold">
            Satwik<span className="text-gradient">.dev</span>
          </p>
          <p className="text-sm text-muted mt-1">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.github && (
            <Link href={socials.github} target="_blank" className="w-10 h-10 grid place-items-center rounded-full glass card-hover">
              <FiGithub size={16} />
            </Link>
          )}
          {socials.linkedin && (
            <Link href={socials.linkedin} target="_blank" className="w-10 h-10 grid place-items-center rounded-full glass card-hover">
              <FiLinkedin size={16} />
            </Link>
          )}
          {socials.leetcode && (
            <Link href={socials.leetcode} target="_blank" className="w-10 h-10 grid place-items-center rounded-full glass card-hover">
              <FiCode size={16} />
            </Link>
          )}
          <Link href={`mailto:${profile.email}`} className="w-10 h-10 grid place-items-center rounded-full glass card-hover">
            <FiMail size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
