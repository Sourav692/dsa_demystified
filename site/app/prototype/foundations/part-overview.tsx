// PROTOTYPE ONLY — the same overview page for every part (Trees included).
import Link from "next/link";
import { Breadcrumbs } from "@/components/shell";
import { PathProgress } from "@/components/preferences";
import { Icon } from "@/components/icons";
import { curriculum, pad, type OrderKey } from "./model";
import { CurriculumSidebar, OrderSwitcher, Pager } from "./switcher";

export function PartOverview({
  order,
  groupId,
}: {
  order: OrderKey;
  groupId: string;
}) {
  const { groups, flat } = curriculum(order);
  const gi = groups.findIndex((g) => g.id === groupId),
    group = groups[gi],
    lessons = flat.filter((l) => l.groupId === groupId),
    base = `/prototype/foundations/${order}`;
  return (
    <>
      <OrderSwitcher order={order} slug={groupId} />
      <main id="main-content" className="lesson-layout">
        <CurriculumSidebar order={order} current={groupId} />
        <article className="lesson-article">
          <Breadcrumbs
            items={[
              { title: "Foundations", href: `${base}/` },
              { title: `Part ${gi + 1} · ${group.title}` },
            ]}
          />
          <div className="lesson-topline">
            <span className="lesson-position">
              Part {gi + 1} of {groups.length} · Lessons{" "}
              {pad(lessons[0].number)}–{pad(lessons.at(-1)!.number)}
            </span>
          </div>
          <h1>{group.title}</h1>
          <p className="lesson-description">{group.description}</p>
          <PathProgress slugs={lessons.map((l) => l.slug)} />
          <div className="lesson-resource-links">
            <Link
              className="button primary"
              href={`${base}/${lessons[0].slug}/`}
            >
              Start with {pad(lessons[0].number)} · {lessons[0].short}{" "}
              <Icon name="arrow" />
            </Link>
          </div>
          <section className="lesson-next-steps">
            <h2>The lessons in this part</h2>
            <div className="topic-list">
              {lessons.map((l) => (
                <Link
                  key={l.slug}
                  href={`${base}/${l.slug}/`}
                  className="topic-row"
                >
                  <span className="topic-number">{pad(l.number)}</span>
                  <div>
                    <h3>{l.short}</h3>
                    <p>{l.description.slice(0, 140)}</p>
                  </div>
                  <span />
                  <Icon name="arrow" size={16} />
                </Link>
              ))}
            </div>
          </section>
          <Pager order={order} current={groupId} />
        </article>
        <aside className="lesson-toc" aria-label="On this page">
          <span className="sidebar-label">In this part</span>
          {lessons.map((l) => (
            <a key={l.slug} href={`${base}/${l.slug}/`}>
              {pad(l.number)} · {l.short}
            </a>
          ))}
        </aside>
      </main>
    </>
  );
}
