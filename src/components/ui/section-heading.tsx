import { Reveal } from "@/components/shared/reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <Reveal className={`mb-12 ${align === "center" ? "text-center mx-auto" : "text-left"} max-w-2xl`}>
      {eyebrow && (
        <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-muted leading-relaxed">{description}</p>}
    </Reveal>
  );
}
