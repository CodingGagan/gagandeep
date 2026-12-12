import type { ReactNode } from "react";

export default function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <div className="mb-12 flex items-baseline gap-4 border-b border-line pb-6">
        <span className="font-mono text-xs text-accent">{index}</span>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
