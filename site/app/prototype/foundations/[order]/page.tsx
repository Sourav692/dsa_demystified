// PROTOTYPE ONLY — topic-neutral Foundations home: the parts, in order.
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Breadcrumbs } from "@/components/shell";
import { PathProgress } from "@/components/preferences";
import { ORDERS, curriculum, pad, type OrderKey } from "../model";
import { OrderSwitcher } from "../switcher";

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(ORDERS).map((order) => ({ order }));

export default async function Page({
  params,
}: {
  params: Promise<{ order: OrderKey }>;
}) {
  const { order } = await params;
  const { groups, flat } = curriculum(order);
  const base = `/prototype/foundations/${order}`;
  return (
    <>
      <OrderSwitcher order={order} />
      <main id="main-content" className="container">
        <div className="page-heading">
          <Breadcrumbs items={[{ title: "Foundations" }]} />
          <h1>
            Strong foundations.
            <br />
            Clear thinking.
          </h1>
          <p>
            {flat.length} lessons in {groups.length} parts. Read them in order:
            each part builds on the one before.
          </p>
          <PathProgress slugs={flat.map((l) => l.slug)} />
        </div>

        <section className="home-section">
          <div className="home-paths">
            {groups.map((g, gi) => {
              const lessons = flat.filter((l) => l.groupId === g.id);
              return (
                <Link
                  key={g.id}
                  className="home-path"
                  href={`${base}/${g.id}/`}
                >
                  <span className="path-icon">
                    <Icon name={g.icon as IconName} size={24} />
                  </span>
                  <div>
                    <h3>
                      Part {gi + 1} · {g.title}
                    </h3>
                    <p>{g.description}</p>
                    <small>
                      Lessons {pad(lessons[0].number)}–
                      {pad(lessons.at(-1)!.number)} · {lessons.length} lessons
                    </small>
                  </div>
                  <Icon name="arrow" />
                </Link>
              );
            })}
          </div>
        </section>

        <section className="home-section">
          <div className="section-heading">
            <h2>Every lesson, in reading order.</h2>
          </div>
          {groups.map((g, gi) => (
            <section key={g.id} id={g.id} className="foundation-group">
              <div className="group-heading">
                <div>
                  <h2>
                    Part {gi + 1} · {g.title}
                  </h2>
                  <p>{g.description}</p>
                </div>
                <Link className="text-link" href={`${base}/${g.id}/`}>
                  Part overview <Icon name="arrow" size={14} />
                </Link>
              </div>
              <div className="topic-list">
                {flat
                  .filter((l) => l.groupId === g.id)
                  .map((l) => (
                    <Link
                      key={l.slug}
                      href={`${base}/${l.slug}/`}
                      className="topic-row"
                    >
                      <span className="topic-number">{pad(l.number)}</span>
                      <div>
                        <h3>{l.short}</h3>
                        <p>{l.description.slice(0, 100)}</p>
                      </div>
                      <span />
                      <Icon name="arrow" size={16} />
                    </Link>
                  ))}
              </div>
            </section>
          ))}
        </section>
      </main>
    </>
  );
}
