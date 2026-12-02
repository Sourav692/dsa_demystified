// PROTOTYPE ONLY — shared chrome: order banner, curriculum sidebar, pager.
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ORDERS, curriculum, steps, pad, type OrderKey } from "./model";

export function OrderSwitcher({
  order,
  slug,
}: {
  order: OrderKey;
  slug?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        flexWrap: "wrap",
        padding: "10px 16px",
        margin: "16px auto 0",
        maxWidth: 1250,
        border: "1px dashed var(--border, #999)",
        borderRadius: 10,
        fontSize: 14,
      }}
    >
      <strong>Prototype · curriculum order:</strong>
      {(Object.keys(ORDERS) as OrderKey[]).map((key) => (
        <Link
          key={key}
          href={`/prototype/foundations/${key}/${slug ? slug + "/" : ""}`}
          className={key === order ? "button small primary" : "button small"}
        >
          {ORDERS[key].label}
        </Link>
      ))}
      <span style={{ opacity: 0.7 }}>
        Header &ldquo;Foundations&rdquo; still opens the live site.
      </span>
    </div>
  );
}

// Every part lists its overview first, then its numbered lessons.
export function CurriculumSidebar({
  order,
  current,
}: {
  order: OrderKey;
  current: string;
}) {
  const { groups, flat } = curriculum(order);
  const base = `/prototype/foundations/${order}`;
  const openGroup =
    groups.find((g) => g.id === current)?.id ??
    flat.find((l) => l.slug === current)?.groupId;
  const link = (slug: string, children: React.ReactNode) => (
    <Link
      href={`${base}/${slug}/`}
      className={`sidebar-link ${slug === current ? "selected" : ""}`}
      aria-current={slug === current ? "page" : undefined}
    >
      {children}
    </Link>
  );
  return (
    <aside className="curriculum-sidebar" aria-label="Foundation curriculum">
      <Link className="back-link" href={`${base}/`}>
        <Icon name="back" size={14} /> All foundations
      </Link>
      {groups.map((g, gi) => (
        <details key={g.id} open={g.id === openGroup}>
          <summary className="sidebar-label" style={{ cursor: "pointer" }}>
            Part {gi + 1} · {g.title}
          </summary>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li>
              {link(
                g.id,
                <>
                  <Icon name="list" size={15} /> Overview
                </>,
              )}
            </li>
            {flat
              .filter((l) => l.groupId === g.id)
              .map((l) => (
                <li key={l.slug}>
                  {link(
                    l.slug,
                    <>
                      <span className="sidebar-number">{pad(l.number)}</span>
                      {l.short}
                    </>,
                  )}
                </li>
              ))}
          </ol>
        </details>
      ))}
    </aside>
  );
}

// Previous/next walk the full sequence: overview → lessons → next overview.
export function Pager({
  order,
  current,
}: {
  order: OrderKey;
  current: string;
}) {
  const seq = steps(order),
    i = seq.findIndex((s) => s.slug === current),
    prev = seq[i - 1],
    next = seq[i + 1],
    base = `/prototype/foundations/${order}`;
  return (
    <div className="lesson-pagination">
      <Link href={prev ? `${base}/${prev.slug}/` : `${base}/`}>
        <Icon name="back" />
        <span>
          <small>Previous</small>
          {prev ? prev.label : "All foundations"}
        </span>
      </Link>
      <Link
        href={next ? `${base}/${next.slug}/` : "/practice/"}
        className="pagination-next"
      >
        <span>
          <small>
            {!next
              ? "You finished the curriculum"
              : next.kind === "part"
                ? "Next part"
                : "Next lesson"}
          </small>
          {next ? next.label : "Put it into practice"}
        </span>
        <Icon name="arrow" />
      </Link>
    </div>
  );
}
