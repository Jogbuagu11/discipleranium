import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Flame, Play, Sparkles, Trophy, Zap } from "lucide-react";

import { Avatar, btnClass, Icon, Meter, Panel, Tag } from "@/components/game/ui";
import { LESSONS, TOTAL_STAGES } from "@/data/lessons";
import { ACHIEVEMENTS, useGame } from "@/lib/store";
import { levelInfo } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your adventure — Discipleranium" },
      {
        name: "description",
        content: "Explore Scripture, unlock discoveries and grow your knowledge in Discipleranium.",
      },
      { property: "og:title", content: "Your adventure — Discipleranium" },
      {
        property: "og:description",
        content: "Explore Scripture, unlock discoveries and grow your knowledge in Discipleranium.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { s } = useGame();
  const lv = levelInfo(s.xp);
  const first = LESSONS[0];
  if (!first) return null;
  const done = s.stagesDone[first.id] ?? [];
  const next = first.stages.find((st) => !done.includes(st.n));
  const progress = Math.round((done.length / first.stages.length) * 100);
  const totalDone = Object.values(s.stagesDone).reduce((n, a) => n + a.length, 0);
  const recent = [...s.achievements].reverse().slice(0, 3);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan">
            Your adventure starts with the Word
          </p>
          <h1 className="mt-1 text-4xl sm:text-5xl">
            Hey, <span className="text-amber">{s.name}!</span> Ready to explore?
          </h1>
        </div>
        <Tag className="bg-secondary">
          <span className="size-2 rounded-full bg-lime" /> Local demo · no account needed
        </Tag>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="pop-lg relative isolate min-h-80 overflow-hidden rounded-2xl bg-hero">
          <img
            src={first.image}
            alt="A huge glowing tree bearing nine luminous fruits on a floating island"
            width={1400}
            height={787}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover object-right"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/65 to-ink/10" />
          <div className="relative max-w-md p-6 sm:p-8">
            <Tag className="-rotate-2 bg-lime text-ink">
              <Zap className="size-3" aria-hidden />{" "}
              {done.length ? "Your current adventure" : "Adventure 01 · Ready to enter"}
            </Tag>
            <h2 className="text-outline mt-4 text-5xl text-foreground sm:text-6xl">
              The Fruit
              <br />
              of the <span className="text-lime">Spirit</span>
            </h2>
            <p className="mt-2 text-sm font-bold uppercase tracking-widest text-cyan">
              Galatians 5:16–26
            </p>
            <p className="mt-2 max-w-72 text-base leading-snug text-foreground">
              Nine qualities. One fruit. Discover what grows when you walk in the Spirit.
            </p>
            <Link
              to="/lessons/$lessonId/stages/$stageId"
              params={{ lessonId: first.id, stageId: String(next?.n ?? 1) }}
              className={cn(btnClass({ variant: "amber", size: "lg" }), "mt-5")}
            >
              <Play className="size-5" fill="currentColor" aria-hidden />{" "}
              {done.length ? "Continue learning" : "Begin your adventure"}{" "}
              <ArrowRight className="size-5" aria-hidden />
            </Link>
            <p className="mt-3 text-xs font-semibold text-foreground/80">
              {next ? `Next: ${next.title}` : "Orchard mastered — replay any stage"}
            </p>
          </div>
        </section>

        <Panel className="flex flex-col justify-between bg-surface">
          <div className="flex items-center gap-3">
            <Avatar icon={s.avatar} color={s.color} />
            <div className="min-w-0">
              <p className="truncate text-xl font-extrabold">{s.name}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                Level {lv.level} · {lv.title}
              </p>
            </div>
          </div>
          <div className="my-5">
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span className="font-extrabold text-lime">{s.xp} XP</span>
              <span className="text-xs text-muted-foreground">
                {lv.nextAt ? `${lv.nextAt - s.xp} to level ${lv.level + 1}` : "Top level!"}
              </span>
            </div>
            <Meter value={lv.pct} label="Experience toward next level" />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t-2 border-border pt-4">
            <div>
              <Flame className="mb-1 size-6 text-amber" aria-hidden />
              <p className="text-xl font-extrabold">
                {s.streak}{" "}
                <span className="text-sm font-medium text-muted-foreground">
                  day{s.streak === 1 ? "" : "s"}
                </span>
              </p>
              <p className="text-xs font-bold uppercase text-muted-foreground">Learning streak</p>
            </div>
            <div>
              <Trophy className="mb-1 size-6 text-cyan" aria-hidden />
              <p className="text-xl font-extrabold">{s.achievements.length}</p>
              <p className="text-xs font-bold uppercase text-muted-foreground">Achievements</p>
            </div>
          </div>
          <Link to="/rewards" className="mt-4 text-sm font-bold text-cyan hover:underline">
            Customize your explorer <ArrowRight className="inline size-4" aria-hidden />
          </Link>
        </Panel>
      </div>

      <section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-3xl">
            <span className="text-cyan">Explore</span> the territories
          </h2>
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            1 playable adventure · 2 previews
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {LESSONS.map((l) => {
            const complete = (s.stagesDone[l.id] ?? []).length;
            return (
              <Link
                key={l.id}
                to="/lessons/$lessonId"
                params={{ lessonId: l.id }}
                className="pop-lg pop-press group overflow-hidden rounded-xl bg-card"
              >
                <div className="relative aspect-16/8 overflow-hidden">
                  <img
                    src={l.image}
                    alt={l.territory}
                    width={1400}
                    height={787}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-card to-transparent" />
                  <Tag
                    className={cn(
                      "absolute left-3 top-3 -rotate-2",
                      l.playable ? "bg-lime text-ink" : "bg-secondary",
                    )}
                  >
                    {l.playable ? "Playable now" : "Coming soon · preview"}
                  </Tag>
                  <span className="text-outline absolute bottom-2 right-3 font-display text-5xl text-foreground/75">
                    0{l.number}
                  </span>
                </div>
                <div className="p-4 pt-1">
                  <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-cyan">
                    {l.territory}
                  </p>
                  <h3 className="mt-1 text-3xl">{l.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">
                    {l.passage.replaceAll("-", "–")}
                  </p>
                  {l.playable ? (
                    <>
                      <div className="mb-1 mt-3 flex justify-between text-xs font-bold">
                        <span>
                          {complete} / {l.stages.length} stages
                        </span>
                        <span className="text-lime">
                          {Math.round((complete / l.stages.length) * 100)}%
                        </span>
                      </div>
                      <Meter
                        value={(complete / l.stages.length) * 100}
                        label={`${l.title} progress`}
                      />
                    </>
                  ) : (
                    <p className="mt-3 flex items-center gap-1 text-sm font-bold text-amber">
                      Peek inside <ArrowRight className="size-4" aria-hidden />
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <Panel>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-3xl">
              Your <span className="text-lime">orchard trail</span>
            </h2>
            <Tag>{done.length} / 9 stages</Tag>
          </div>
          <p className="mb-5 text-sm text-muted-foreground">
            Every discovery grows your world. Finish a stage to unlock the next.
          </p>
          <nav
            aria-label="Curriculum map"
            className="relative grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-5"
          >
            {first.stages.map((st) => {
              const d = done.includes(st.n);
              const unlocked = st.n === 1 || done.includes(st.n - 1) || s.settings.unlockAll;
              const common = "relative z-10 flex flex-col items-center gap-2 text-center";
              const content = (
                <>
                  <span
                    className={cn(
                      "pop flex size-13 rotate-3 items-center justify-center rounded-xl font-display text-3xl",
                      d
                        ? "bg-lime text-ink"
                        : unlocked
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon
                      name={d ? "Check" : unlocked ? st.artifact.icon : "LockKeyhole"}
                      className="size-6"
                    />
                  </span>
                  <span
                    className={cn(
                      "text-xs font-bold leading-tight",
                      !unlocked && "text-muted-foreground",
                    )}
                  >
                    {st.title}
                  </span>
                </>
              );
              return unlocked ? (
                <Link
                  key={st.n}
                  to="/lessons/$lessonId/stages/$stageId"
                  params={{ lessonId: first.id, stageId: String(st.n) }}
                  className={common}
                >
                  {content}
                </Link>
              ) : (
                <div key={st.n} className={common} aria-label={`${st.title}: locked`}>
                  {content}
                </div>
              );
            })}
          </nav>
          <div className="mt-5 border-t-2 border-dashed border-border pt-4">
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span>Lesson completion</span>
              <span className="text-lime">{progress}%</span>
            </div>
            <Meter value={progress} label="Lesson One completion" />
          </div>
        </Panel>
        <div className="space-y-4">
          <Link
            to="/challenges"
            className="pop pop-press halftone block rounded-xl bg-amber p-4 text-ink"
          >
            <Tag className="bg-ink text-amber">
              <Zap className="size-3" aria-hidden /> Daily challenge
            </Tag>
            <h3 className="mt-2 text-3xl">The Word Sprint</h3>
            <p className="mt-1 text-sm font-semibold">
              Three quick discoveries. A fresh chance to practice.
            </p>
            <p className="mt-3 flex items-center gap-1 text-sm font-extrabold uppercase">
              Play for +30 XP <ArrowRight className="size-4" aria-hidden />
            </p>
          </Link>
          <Panel className="p-4">
            <h3 className="text-2xl text-cyan">Your vocabulary</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {s.savedVocab.length} saved word{s.savedVocab.length === 1 ? "" : "s"}. A collection
              worth keeping.
            </p>
            <Link
              to="/vocabulary"
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-cyan"
            >
              <BookOpen className="size-4" aria-hidden /> Open collection{" "}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Panel>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel>
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl">
              Recently <span className="text-amber">unlocked</span>
            </h2>
            <Link to="/rewards" className="text-sm font-bold text-cyan">
              View all →
            </Link>
          </div>
          {recent.length ? (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {recent.map((a) => {
                const meta = ACHIEVEMENTS.find((x) => x.id === a.id);
                return meta ? (
                  <div key={a.id} className="text-center">
                    <span className="pop mx-auto flex size-14 rotate-3 items-center justify-center rounded-xl bg-amber text-ink">
                      <Icon name={meta.icon} className="size-7" />
                    </span>
                    <p className="mt-2 text-xs font-bold">{meta.name}</p>
                  </div>
                ) : null;
              })}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Your first badge is waiting. Finish Scripture Exploration to earn{" "}
              <strong className="text-amber">First Steps</strong>.
            </p>
          )}
        </Panel>
        <Panel>
          <h2 className="text-2xl">
            Every discovery <span className="text-lime">counts</span>
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { n: `${totalDone}/${TOTAL_STAGES}`, label: "Stages", icon: "Flag" },
              { n: s.savedScriptures.length, label: "Scriptures", icon: "BookOpen" },
              { n: s.artifacts.length, label: "Artifacts", icon: "Gem" },
            ].map((x) => (
              <div key={x.label}>
                <Icon name={x.icon} className="size-5 text-cyan" />
                <p className="mt-1 text-2xl font-extrabold">{x.n}</p>
                <p className="text-xs font-bold uppercase text-muted-foreground">{x.label}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        <Sparkles className="mr-1 inline size-3 text-cyan" aria-hidden /> Scripture is the
        curriculum. Curiosity is the invitation.
      </p>
    </div>
  );
}
