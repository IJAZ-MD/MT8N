import { Children, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type PillCtaContentProps = {
  children: ReactNode;
  icon?: "arrow-right" | "arrow-up-right";
  inverted?: boolean;
  outline?: boolean;
  compact?: boolean;
};

function extractText(node: ReactNode): string | null {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    const parts = node.map(extractText);
    return parts.every((p) => p !== null) ? parts.join("") : null;
  }
  return null;
}

/**
 * Renders the pill CTA inner layout with a circular arrow badge that swaps from
 * right to left on hover while the label characters perform a staggered vertical roll.
 */
export function PillCtaContent({
  children,
  icon = "arrow-right",
  inverted = false,
  outline = false,
  compact = false,
}: PillCtaContentProps) {
  const Icon = icon === "arrow-up-right" ? ArrowUpRight : ArrowRight;

  const badgeSize = compact ? "h-6" : "h-8";
  const badgeExpandedWidth = compact
    ? "group-hover:w-6 group-hover:mr-2"
    : "group-hover:w-8 group-hover:mr-3";
  const badgeInitialWidth = compact ? "w-6 ml-2" : "w-8 ml-3";
  const iconSize = compact ? "w-3.5 h-3.5" : "w-4 h-4";
  const badgeColors = outline
    ? "bg-foreground/10 text-foreground group-hover:bg-background/15 group-hover:text-background"
    : inverted
      ? "bg-foreground/10 text-foreground"
      : "bg-background/15 text-background";

  const badgeMotion =
    "transition-[width,margin,transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[width,transform,opacity] motion-reduce:transition-none";
  const letterMotion =
    "block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";

  const labelText = extractText(Children.toArray(children));
  const chars = labelText ? Array.from(labelText) : null;
  const stepMs = chars && chars.length > 1 ? Math.min(30, Math.floor(260 / chars.length)) : 0;

  return (
    <>
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden ${badgeColors} ${badgeSize} w-0 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 ${badgeExpandedWidth} ${badgeMotion}`}
      >
        <Icon className={iconSize} />
      </span>

      {chars ? (
        <span className="inline-flex items-center whitespace-nowrap" aria-label={labelText ?? undefined}>
          {chars.map((char, i) => {
            const delay = `${i * stepMs}ms`;
            const displayChar = char === " " ? "\u00A0" : char;
            return (
              <span
                key={i}
                aria-hidden="true"
                className="relative inline-block overflow-hidden h-[1.15em] leading-[1.15em]"
              >
                <span className={letterMotion} style={{ transitionDelay: delay }}>
                  {displayChar}
                </span>
                <span className={letterMotion} style={{ transitionDelay: delay }}>
                  {displayChar}
                </span>
              </span>
            );
          })}
        </span>
      ) : (
        <span className="relative overflow-hidden inline-flex flex-col h-[1.15em] leading-[1.15em] text-left">
          <span className={letterMotion}>{children}</span>
          <span aria-hidden="true" className={letterMotion}>
            {children}
          </span>
        </span>
      )}

      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden ${badgeColors} ${badgeSize} ${badgeInitialWidth} opacity-100 scale-100 group-hover:w-0 group-hover:ml-0 group-hover:opacity-0 group-hover:scale-90 ${badgeMotion}`}
      >
        <Icon className={iconSize} />
      </span>
    </>
  );
}
