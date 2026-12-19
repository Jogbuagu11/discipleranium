import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock, Play } from "lucide-react";

import { Scripture } from "@/components/game/ReadAloud";
import { btnClass, Icon, Meter, Panel, Tag } from "@/components/game/ui";
import { getLesson } from "@/data/lessons";
import { passage } from "@/data/scripture";
import { useGame } from "@/lib/store";
import { usePurchase, isFreeTier } from "@/lib/purchases";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons/$lessonId")({
  loader: ({ params }) => {
    const lesson = getLesson(params.lessonId);
    if (!lesson) throw notFound();
    return lesson;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Discipleranium` : "Lesson — Discipleranium";
    const desc = loaderData?.tagline ?? "Explore the territories of Scripture.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: LessonPage,
  notFoundComponent: () => (
    <Panel>
      <h1 className="text-3xl">Territory not found</h1>
      <Link to="/" className="text-cyan underline">
        Return home
      </Link>
    </Panel>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Panel>
      <h1 className="text-3xl">Couldn't open this lesson</h1>
      <p>{error instanceof Error ? error.message : "Please try again."}</p>
      <Link to="/" className="text-cyan underline">
        Return home
      </Link>
    </Panel>
  ),
});

function LessonPage() {
  const l = Route.useLoaderData();
  const { s } = useGame();
  const { purchased } = usePurchase();
  const locked = !isFreeTier(l.number) && !purchased;
  const done = s.stagesDone[l.id] ?? [];
  const next = l.stages.find((x) => !done.includes(x.n));

  if (locked && l.playable) {
    return (
      <div className="space-y-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-cyan">
          <ArrowLeft className="size-4" aria-hidden /> Back to your adventure
        </Link>
        <Panel className="space-y-4 text-center">
          <Lock className="mx-auto size-12 text-amber" />
          <h1 className="text-4xl text-amber">{l.title}</h1>
          <p className="text-muted-foreground">This lesson requires Full Access.</p>
          <Link
            to="/unlock"
            className={cn(btnClass({ variant: "amber", size: "lg" }), "mx-auto")}
          >
            Unlock everything — $11.99
          </Link>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-6" style={{ "--lesson": `var(--${l.accent})` } as React.CSSProperties}>
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-cyan">
        <ArrowLeft className="size-4" aria-hidden /> Back to your adventure
      </Link>
      <section className="pop-lg relative isolate min-h-72 overflow-hidden rounded-2xl">
        <img
          src={l.image}
          alt={l.territory}
          width={1400}
          height={787}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/70 to-ink/10" />
        <div className="max-w-2xl p-6 sm:p-8">
          <Tag className="-rotate-2 bg-lesson text-ink">
            Adventure 0{l.number} · {l.territory}
          </Tag>
          <h1 className="text-outline mt-4 text-5xl text-foreground sm:text-6xl">{l.title}</h1>
          <p className="mt-2 text-sm font-extrabold uppercase tracking-widest text-lesson">
            {l.passage.replaceAll("-", "–")}
          </p>
          <p className="mt-2 max-w-lg text-lg leading-snug">{l.tagline}</p>
          {l.playable ? (
            <Link
              to="/lessons/$lessonId/stages/$stageId"
              params={{ lessonId: l.id, stageId: String(next?.n ?? 1) }}
              className={cn(btnClass({ variant: "amber", size: "lg" }), "mt-5")}
            >
              <Play className="size-5" fill="currentColor" aria-hidden />
              {done.length ? "Continue learning" : "Enter the orchard"}
              <ArrowRight className="size-5" aria-hidden />
            </Link>
          ) : (
            <Tag className="mt-4 bg-secondary">Preview only · full adventure coming soon</Tag>
          )}
        </div>
      </section>
      {l.playable ? (
        <>
          <Panel>
            <div className="mb-2 flex justify-between text-sm font-bold">
              <span>Your lesson progress</span>
              <span className="text-lime">
                {done.length} / {l.stages.length} stages
              </span>
            </div>
            <Meter value={(done.length / l.stages.length) * 100} label="Lesson progress" />
          </Panel>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-3xl text-lesson">Your nine-stage adventure</h2>
            <Tag>Read · Think · Write · Discover</Tag>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {l.stages.map((st) => {
              const d = done.includes(st.n);
              const open = st.n === 1 || done.includes(st.n - 1) || s.settings.unlockAll;
              const content = (
                <>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "pop flex size-10 shrink-0 items-center justify-center rounded-lg font-display text-2xl",
                        d ? "bg-lime text-ink" : open ? "bg-primary" : "bg-muted",
                      )}
                    >
                      <Icon
                        name={d ? "Check" : open ? st.artifact.icon : "LockKeyhole"}
                        className="size-5"
                      />
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-cyan">
                      Stage {st.n} · {st.kind}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl">{st.title}</h3>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{st.blurb}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-amber">
                    {d
                      ? "Completed · replay anytime"
                      : open
                        ? "Start stage →"
                        : `Finish stage ${st.n - 1} to unlock`}
                  </p>
                </>
              );
              return open ? (
                <Link
                  key={st.n}
                  to="/lessons/$lessonId/stages/$stageId"
                  params={{ lessonId: l.id, stageId: String(st.n) }}
                  className="pop pop-press rounded-xl bg-card p-4"
                >
                  {content}
                </Link>
              ) : (
                <div key={st.n} className="pop rounded-xl bg-surface p-4 opacity-65">
                  {content}
                </div>
              );
            })}
          </div>
        </>
      ) : l.preview ? (
        <>
          <Panel className="bg-secondary">
            <Tag className="bg-lesson text-ink">The big question</Tag>
            <NarratedPreview text={l.preview.bigQuestion} />
            <p className="mt-3 text-sm text-muted-foreground">
              This is a content preview, not a complete lesson. You can explore these sourced
              passages now; activities are planned.
            </p>
          </Panel>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl text-lesson">Open the passages</h2>
              {l.preview.passages.map((r) => (
                <Scripture key={r} reference={r} verses={passage(r)} />
              ))}
            </div>
            <div className="space-y-4">
              <Panel>
                <h2 className="text-3xl">Inside the adventure</h2>
                <ol className="mt-3 space-y-3">
                  {l.preview.plannedStages.map((x, i) => (
                    <li key={x} className="flex gap-3 text-sm font-semibold">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-lesson text-ink">
                        {i + 1}
                      </span>
                      {x}
                    </li>
                  ))}
                </ol>
              </Panel>
              <Panel>
                <h2 className="text-2xl text-lesson">Words to investigate</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {l.preview.plannedVocabulary.map((v) => (
                    <Tag key={v}>{v}</Tag>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Dictionary definitions for this preview are not yet included.
                </p>
              </Panel>
              <Panel>
                <h2 className="text-2xl">Connected discoveries</h2>
                <div className="mt-3 space-y-3">
                  {l.preview.subjects.map((x) => (
                    <div key={x.name}>
                      <p className="text-xs font-extrabold uppercase tracking-widest text-lesson">
                        {x.name}
                      </p>
                      <p className="text-sm">{x.idea}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
function NarratedPreview({ text }: { text: string }) {
  return <p className="mt-2 text-xl font-semibold leading-snug">{text}</p>;
}
