import { ArrowUpRight, ChevronDown, Terminal } from "lucide-react";
import type { ReconTool } from "../../data/recon";

type ToolCardProps = {
  tool: ReconTool;
};

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="border-t border-line/70 py-4 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-display text-[0.92rem] leading-tight tracking-[-0.01em] text-ink">
            {tool.name}
          </h4>
          <p className="mt-1.5 text-[0.78rem] leading-[1.65] text-muted">{tool.role}</p>
        </div>
        {tool.href ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
            aria-label={`Open ${tool.name} official page`}
          >
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : null}
      </div>

      {tool.command ? (
        <details className="method-details group mt-3 border border-line/80 bg-bg/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted/85 transition-colors hover:text-accent">
            <span className="inline-flex items-center gap-2">
              <Terminal size={11} aria-hidden="true" />
              Command example
            </span>
            <ChevronDown
              size={12}
              aria-hidden="true"
              className="transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <pre className="overflow-x-auto border-t border-line/70 px-3 py-3 text-[0.66rem] leading-[1.7] text-[#c8d4e2]">
            <code>{tool.command}</code>
          </pre>
        </details>
      ) : null}

      {tool.caveat ? (
        <p className="mt-2.5 border-l border-line pl-3 text-[0.7rem] leading-relaxed text-muted/75">
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-muted/60">Limit · </span>
          {tool.caveat}
        </p>
      ) : null}
    </div>
  );
}
