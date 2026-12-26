import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  action?: ReactNode;
  className?: string;
};

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  action,
  className,
}: SectionHeadingProps) => {
  const isInverse = tone === "inverse";

  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em]",
          isInverse
            ? "border-white/10 bg-white/10 text-white/70"
            : "border-primary/10 bg-primary/5 text-primary"
        )}
      >
        {eyebrow}
      </div>
      <div className="space-y-3">
        <h2
          className={cn(
            "text-3xl font-display font-semibold leading-tight sm:text-4xl lg:text-5xl",
            isInverse ? "text-white" : "text-foreground"
          )}
        >
          {title}
        </h2>
        <p
          className={cn(
            "max-w-2xl text-base leading-7 sm:text-lg",
            align === "center" && "mx-auto",
            isInverse ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      </div>
      {action}
    </div>
  );
};

export default SectionHeading;
