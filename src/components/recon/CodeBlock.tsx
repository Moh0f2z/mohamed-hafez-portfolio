import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CodeBlockProps = {
  title: string;
  code: string;
  note?: string;
};

export function CodeBlock({ title, code, note }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden border border-line bg-[#070b10]">
      <div className="flex items-center justify-between gap-4 border-b border-line/80 px-4 py-2.5">
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.15em] text-muted">{title}</p>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/80 transition-colors hover:text-accent"
          aria-label={copied ? "Code copied" : "Copy code example"}
        >
          {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-[0.72rem] leading-[1.75] text-[#c8d4e2]">
        <code>{code}</code>
      </pre>
      {note ? (
        <p className="border-t border-line/70 px-4 py-2.5 text-[0.72rem] leading-relaxed text-muted/80">
          {note}
        </p>
      ) : null}
    </div>
  );
}
