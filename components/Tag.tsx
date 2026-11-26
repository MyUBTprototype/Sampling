import type { ReactNode } from "react";

export function Tag({ children, external = false }: { children: ReactNode; external?: boolean }) {
  return <span className={`tag${external ? " tag--external" : ""}`}>{children}</span>;
}

/** Tags for an activity: its type plus Internal/External. */
export function TagRow({ labels }: { labels: { label: string; external?: boolean }[] }) {
  return (
    <span className="tag-row">
      {labels.map((t) => (
        <Tag key={t.label} external={t.external}>
          {t.label}
        </Tag>
      ))}
    </span>
  );
}
