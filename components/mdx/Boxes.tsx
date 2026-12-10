import { AlertTriangle, ArrowUpRight, Info, Lightbulb, Scale } from 'lucide-react';
import type { ReactNode } from 'react';

const CALLOUT_STYLES = {
  info: { icon: Info, className: 'border-sky-500/40 bg-sky-500/5' },
  warning: { icon: AlertTriangle, className: 'border-amber-500/50 bg-amber-500/5' },
  tip: { icon: Lightbulb, className: 'border-emerald-500/40 bg-emerald-500/5' },
} as const;

export type CalloutType = keyof typeof CALLOUT_STYLES;

export function Callout({
  type = 'info',
  title,
  children,
}: {
  readonly type?: CalloutType;
  readonly title?: string;
  readonly children?: ReactNode;
}) {
  const style = CALLOUT_STYLES[type] ?? CALLOUT_STYLES.info;
  const Icon = style.icon;
  return (
    <aside className={`my-6 rounded-lg border-l-4 border p-4 ${style.className}`}>
      {title && (
        <p className="not-prose mb-2 flex items-center gap-2 font-semibold">
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          {title}
        </p>
      )}
      <div className="[&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </aside>
  );
}

export function NotAdvice({ lastChecked }: { readonly lastChecked?: string }) {
  return (
    <aside
      className="not-prose my-6 flex gap-3 rounded-lg border bg-muted/50 p-4 text-sm"
      aria-label="Disclaimer"
    >
      <Scale className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <p className="text-muted-foreground">
        <strong className="text-foreground">General information, not advice.</strong> This guide explains the
        law and official rules in plain words. It is not tax, legal or financial advice. Rules change often,
        so confirm on the official portal or with a chartered accountant before you act.
        {lastChecked && <> Last checked {lastChecked}.</>}
      </p>
    </aside>
  );
}

interface ToolTarget {
  readonly href: string;
  readonly title: string;
  readonly text: string;
}

/** oriz.in app tools. Money routes follow the planned /money/ app (round 14 URL map). */
export const TOOLS: Readonly<Record<string, ToolTarget>> = {
  'money/gst': {
    href: 'https://oriz.in/money/gst/',
    title: 'GST calculator',
    text: 'Add or remove GST at any rate and split CGST, SGST and IGST.',
  },
  'money/income-tax': {
    href: 'https://oriz.in/money/income-tax/',
    title: 'Income tax calculator',
    text: 'Compare old and new regime tax for the current tax year.',
  },
  'money/emi': {
    href: 'https://oriz.in/money/emi/',
    title: 'EMI calculator',
    text: 'Work out the monthly instalment and total interest on a loan.',
  },
  'documents/invoice': {
    href: 'https://oriz.in/invoice/',
    title: 'Free GST invoice generator',
    text: 'Make a GST-ready tax invoice in your browser. Nothing is uploaded.',
  },
};

export function ToolLink({ app, tool }: { readonly app: string; readonly tool: string }) {
  const target = TOOLS[`${app}/${tool}`];
  if (!target)
    throw new Error(`Unknown ToolLink ${app}/${tool}: add it to TOOLS in components/mdx/Boxes.tsx`);
  return (
    <a
      href={target.href}
      className="not-prose group my-6 flex items-center justify-between gap-4 rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
    >
      <span>
        <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Free tool
        </span>
        <span className="block font-semibold">{target.title}</span>
        <span className="block text-sm text-muted-foreground">{target.text}</span>
      </span>
      <ArrowUpRight
        className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
