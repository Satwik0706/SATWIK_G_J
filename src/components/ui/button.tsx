import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  target?: string;
  type?: "button" | "submit";
}

export function Button({ children, href, onClick, variant = "primary", className, target, type = "button" }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-95";
  const styles = {
    primary: "bg-foreground text-background hover:opacity-90 hover:shadow-lg hover:shadow-accent/20",
    secondary: "glass hover:border-accent/50",
    ghost: "hover:bg-white/5",
  };

  const classes = cn(base, styles[variant], className);

  if (href) {
    return (
      <Link href={href} target={target} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button onClick={onClick} type={type} className={classes}>
      {children}
    </button>
  );
}
