import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { useState } from "react";

import { btnClass, Icon, Panel, Tag } from "@/components/game/ui";
import { Stage1 } from "@/components/stages/Stage1";
import { Stage2 } from "@/components/stages/Stage2";
import { Stage3 } from "@/components/stages/Stage3";
import { Stage4 } from "@/components/stages/Stage4";
import { Stage5 } from "@/components/stages/Stage5";
import { Stage6 } from "@/components/stages/Stage6";
import { Stage7 } from "@/components/stages/Stage7";
import { Stage8 } from "@/components/stages/Stage8";
import { Stage9 } from "@/components/stages/Stage9";
import type { StageProps } from "@/components/stages/common";
import { getLesson } from "@/data/lessons";
import { isStageUnlocked } from "@/lib/progress";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons/$lessonId_/stages/$stageId")({
  loader: ({ params }) => {
    const l = getLesson(params.lessonId);
    const n = Number(params.stageId);
    const stage = l?.stages.find((st) => st.n === n);
    if (!l || !l.playable || !Number.isInteger(n) || !stage) throw notFound();
    return { lesson: l, stage };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.stage.title} — Discipleranium`
      : "Stage — Discipleranium";
    const desc = loaderData?.stage.blurb ?? "Discover Scripture one step at a time.";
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
  component: StagePage,
  notFoundComponent: () => (
    <Panel>
      <h1 className="text-3xl">Stage not found</h1>
      <Link to="/" className="text-cyan underline">
        Return home
      </Link>
    </Panel>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Panel>
      <h1 className="text-3xl">This stage didn't load</h1>
      <p>{error instanceof Error ? error.message : "Try again."}</p>
      <Link to="/" className="text-cyan underline">
        Return home
      </Link>
    </Panel>
  ),
});

const STAGES: Record<number, (p: StageProps) => React.ReactNode> = {
  1: Stage1,
  2: Stage2,
  3: Stage3,
  4: Stage4,
  5: Stage5,
  6: Stage6,
  7: Stage7,
  8: Stage8,
  9: Stage9,
};
const CONFETTI = ["bg-primary", "bg-cyan", "bg-lime", "bg-amber", "bg-destructive"];

function StagePage() {
  const data = Route.useLoaderData();
  const { lesson: l, stage: st } = data;
  const { s, completeStage } = useGame();
  const done = s.stagesDone[l.id] ?? [];
  const unlocked = isStageUnlocked(done, st.n, s.settings.unlockAll);
  const C = STAGES[st.n];
  const [celebrate, setCelebrate] = useState(false);

  return (
    <div className="space-y-5" style={{ "--lesson": `var(--${l.accent})` } as React.CSSProperties}>
      <Link
        to="/lessons/$lessonId"
        params={{ lessonId: l.id }}
        className="inline-flex items-center gap-1 text-sm font-bold text-cyan"
      >
        <ArrowLeft className="size-4" aria-hidden /> {l.title} · overview
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <Tag className="bg-lesson text-ink">
          Stage {st.n} / {l.stages.length}
        </Tag>
        <Tag>{st.kind}</Tag>
        {done.includes(st.n) ? (
          <Tag className="bg-lime text-ink">Completed · review mode</Tag>
        ) : null}
      </div>
      <div>
        <h1 className="text-4xl sm:text-5xl">{st.title}</h1>
        <p className="mt-2 text-base text-muted-foreground">{st.blurb}</p>
      </div>
      {!unlocked ? (
        <Panel className="py-10 text-center">
          <Icon name="LockKeyhole" className="mx-auto mb-3 size-12 text-amber" />
          <h2 className="text-3xl">This stage is still locked</h2>
          <p className="mt-2">
            Finish stage {st.n - 1} first — there is something important to discover there.
          </p>
          <Link
            to="/lessons/$lessonId"
            params={{ lessonId: l.id }}
            className={cn(btnClass({ variant: "amber" }), "mt-4")}
          >
            Back to the trail
          </Link>
        </Panel>
      ) : C ? (
        <div key={`${l.id}:${st.n}`}>
          <C
            onComplete={() => {
              completeStage(l.id, st.n);
              setCelebrate(true);
            }}
          />
        </div>
      ) : null}
      {celebrate ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reward-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/90 p-4"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {Array.from({ length: 45 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "animate-confetti absolute top-0 h-4 w-2 rounded-sm",
                  CONFETTI[i % CONFETTI.length],
                )}
                style={{
                  left: `${(i * 23) % 100}%`,
                  animationDelay: `${(i % 7) * 0.1}s`,
                  animationDuration: `${2 + (i % 5) * 0.3}s`,
                }}
              />
            ))}
          </div>
          <Panel className="pop-lg animate-pop-in relative w-full max-w-lg py-8 text-center">
            <span className="pop mx-auto flex size-24 -rotate-6 items-center justify-center rounded-2xl bg-amber text-ink">
              <Icon name={st.n === 9 ? "Trophy" : st.artifact.icon} className="size-14" />
            </span>
            <h2 id="reward-title" className="mt-6 text-5xl text-lime">
              {st.n === 9 ? "Orchard mastered!" : "Stage cleared!"}
            </h2>
            <p className="mt-2 text-xl font-bold">
              {st.n === 9 ? "You completed The Fruit of the Spirit." : st.title}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Artifact collected: <strong className="text-amber">{st.artifact.name}</strong>
            </p>
            <Tag className="mt-3 bg-cyan text-ink">+{st.bonusXp} XP completion bonus</Tag>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {st.n < 9 ? (
                <Link
                  to="/lessons/$lessonId/stages/$stageId"
                  params={{ lessonId: l.id, stageId: String(st.n + 1) }}
                  className={btnClass({ variant: "lime", size: "lg" })}
                  onClick={() => setCelebrate(false)}
                >
                  Next stage <ArrowRight className="size-5" aria-hidden />
                </Link>
              ) : (
                <Link to="/rewards" className={btnClass({ variant: "lime", size: "lg" })}>
                  <Trophy className="size-5" aria-hidden /> See your rewards
                </Link>
              )}
              <Link to="/" className={btnClass({ variant: "dark" })}>
                Return home
              </Link>
            </div>
            {st.n === 9 ? (
              <p className="mt-5 text-sm text-muted-foreground">
                The next two territories are ready to preview on your homepage.
              </p>
            ) : null}
          </Panel>
        </div>
      ) : null}
    </div>
  );
}
