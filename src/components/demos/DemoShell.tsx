import type { CSSProperties, ReactNode } from "react";

/** Frame shared by every preview. --accent is the product color; globals.css derives readable tokens from it. */
export default function DemoShell({
  accent,
  title,
  note,
  sample = true,
  children,
}: {
  accent: string;
  title: string;
  note?: ReactNode;
  /** Shows the label that tells visitors the content is made up. */
  sample?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mockup-root" style={{ "--accent": accent } as CSSProperties}>
      <div className="demo-bar flex items-center justify-between gap-3 px-3 py-2 shrink-0">
        <span className="demo-ink font-display text-label-sm font-semibold truncate">{title}</span>
        {note && <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">{note}</span>}
      </div>
      <div className="flex flex-1 flex-col min-h-0">{children}</div>
      {sample && (
        <div className="shrink-0 border-t border-outline-variant px-3 py-1 text-right font-mono text-mono-sm text-on-surface-variant">
          Preview · sample data
        </div>
      )}
    </div>
  );
}
