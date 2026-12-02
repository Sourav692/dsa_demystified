// PROTOTYPE ONLY — one lesson template for all 21 foundations.
import Link from "next/link";
import { notFound } from "next/navigation";
import { assetUrl } from "@/lib/library";
import { getMarkdownContent } from "@/lib/content";
import { getTreeLesson } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/shell";
import { LessonControls } from "@/components/preferences";
import { ContentParts, SourceDownloads } from "@/components/rich-content";
import { ArticleTools } from "@/components/article-tools";
import { InteractiveView } from "@/components/interactive-view";
import { TreeExplorer } from "@/components/tree-explorer";
import { Icon } from "@/components/icons";
import {
  ORDERS,
  curriculum,
  relatedPatterns,
  pad,
  type OrderKey,
} from "../../model";
import { CurriculumSidebar, OrderSwitcher, Pager } from "../../switcher";
import { PartOverview } from "../../part-overview";

export const dynamicParams = false;
export const generateStaticParams = () =>
  (Object.keys(ORDERS) as OrderKey[]).flatMap((order) =>
    [
      ...curriculum(order).groups.map((g) => g.id),
      ...curriculum(order).flat.map((l) => l.slug),
    ].map((slug) => ({ order, slug })),
  );

export default async function Page({
  params,
}: {
  params: Promise<{ order: OrderKey; slug: string }>;
}) {
  const { order, slug } = await params;
  const { groups, flat } = curriculum(order);
  if (groups.some((g) => g.id === slug))
    return <PartOverview order={order} groupId={slug} />;
  const i = flat.findIndex((l) => l.slug === slug);
  if (i < 0) notFound();
  const lesson = flat[i];
  const base = `/prototype/foundations/${order}`;
  const content = await getMarkdownContent(lesson.source);
  // "What this lesson covers" comes from the README's own ## sections.
  const covers = content.headings
    .map((h) => h.title.replace(/^\d+\.\s*/, ""))
    .filter((t) => !/cheat ?sheet/i.test(t))
    .slice(0, 6);
  const tree = getTreeLesson(slug);
  const related = relatedPatterns(lesson.folder);

  return (
    <>
      <OrderSwitcher order={order} slug={slug} />
      <main id="main-content" className="lesson-layout">
        <CurriculumSidebar order={order} current={slug} />

        <article className="lesson-article">
          <Breadcrumbs
            items={[
              { title: "Foundations", href: `${base}/` },
              {
                title: `Part ${groups.findIndex((g) => g.id === lesson.groupId) + 1} · ${lesson.groupTitle}`,
                href: `${base}/${lesson.groupId}/`,
              },
              { title: lesson.short },
            ]}
          />
          <div className="lesson-topline">
            <span className="lesson-position">
              Lesson {pad(lesson.number)} of {flat.length} · {lesson.groupTitle}{" "}
              {lesson.groupIndex}/{lesson.groupSize}
            </span>
            <LessonControls slug={lesson.slug} title={lesson.short} />
          </div>
          <h1>{lesson.short}</h1>
          <p className="lesson-description">{lesson.description}</p>
          <SourceDownloads
            notebook={lesson.notebook}
            interactive={lesson.interactive}
            source={lesson.source}
          />

          {covers.length > 0 && (
            <section className="lesson-outcomes">
              <h2>What this lesson covers</h2>
              <div>
                {covers.map((c) => (
                  <p key={c}>
                    <Icon name="check" size={14} />
                    {c}
                  </p>
                ))}
              </div>
            </section>
          )}

          <section id="interactive" className="lesson-interactive">
            <div className="section-heading">
              <h2>See it work.</h2>
              <p>Explore the idea before reading the full tutorial.</p>
            </div>
            {tree ? (
              <TreeExplorer key={slug} mode={tree.mode} />
            ) : (
              <InteractiveView
                src={assetUrl(lesson.interactive)}
                title={lesson.short}
              />
            )}
          </section>

          <div className="tutorial-heading">
            <h2>The complete deep dive</h2>
            <p>The original tutorial, with diagrams, code, and examples.</p>
          </div>
          <ArticleTools key={slug}>
            <ContentParts parts={content.parts} />
          </ArticleTools>

          {related.length > 0 && (
            <section id="next-steps" className="lesson-next-steps">
              <h2>Connect the idea to a pattern.</h2>
              <div className="related-practice">
                {related.map((p) => (
                  <Link key={p.slug} href={`/patterns/${p.slug}/`}>
                    <span className="path-icon">
                      <Icon name="path" />
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.category}</p>
                    </div>
                    <Icon name="arrow" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <Pager order={order} current={slug} />
        </article>

        <aside className="lesson-toc" aria-label="On this page">
          <span className="sidebar-label">On this page</span>
          <a href="#interactive">See it work</a>
          {content.headings.map((h) => (
            <a key={h.id} href={`#${h.id}`}>
              {h.title}
            </a>
          ))}
          {related.length > 0 && <a href="#next-steps">Related patterns</a>}
        </aside>
      </main>
    </>
  );
}
