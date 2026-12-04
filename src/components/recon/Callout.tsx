import type { ReactNode } from "react";
import { AlertTriangle, Check, Info } from "lucide-react";

type CalloutTone = "info" | "warning" | "success";

type CalloutProps = {
  tone: CalloutTone;
  title: string;
  children: ReactNode;
  className?: string;
};

const toneStyles: Record<
  CalloutTone,
  { wrapper: string; icon: string; label: string; Icon: typeof Info }
> = {
  info: {
    wrapper: "border-sky-400/20 bg-sky-400/[0.035]",
    icon: "text-sky-300",
    label: "text-sky-200",
    Icon: Info,
  },
  warning: {
    wrapper: "border-amber-400/25 bg-amber-400/[0.04]",
    icon: "text-amber-300",
    label: "text-amber-200",
    Icon: AlertTriangle,
  },
  success: {
    wrapper: "border-accent/25 bg-accent/[0.04]",
    icon: "text-accent",
    label: "text-accent",
    Icon: Check,
  },
};

export function Callout({ tone, title, children, className = "" }: CalloutProps) {
  const styles = toneStyles[tone];
  const Icon = styles.Icon;

  return (
    <div className={`border p-4 sm:p-5 ${styles.wrapper} ${className}`} role="note">
      <div className="flex items-start gap-3">
        <Icon size={16} strokeWidth={1.7} className={`mt-0.5 shrink-0 ${styles.icon}`} aria-hidden="true" />
        <div>
          <p className={`font-mono text-[0.58rem] uppercase tracking-[0.16em] ${styles.label}`}>{title}</p>
          <div className="mt-2 text-[0.82rem] leading-[1.75] text-muted">{children}</div>
        </div>
      </div>
    </div>
  );
}
