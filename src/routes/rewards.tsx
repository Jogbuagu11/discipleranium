import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";

import { Avatar, Icon, Meter, Panel, Tag } from "@/components/game/ui";
import { LESSONS } from "@/data/lessons";
import { AVATARS, COLORS } from "@/data/rewards";
import { sfx } from "@/lib/audio";
import { levelInfo } from "@/lib/progress";
import { ACHIEVEMENTS, useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Rewards — Discipleranium" },
      {
        name: "description",
        content: "Your achievements, artifacts and unlocked explorer customizations.",
      },
      { property: "og:title", content: "Rewards — Discipleranium" },
      { property: "og:description", content: "Every discovery leaves a mark." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RewardsPage,
});
function RewardsPage() {
  const { s, update } = useGame();
  const lv = levelInfo(s.xp);
  const arts = LESSONS.flatMap((l) => l.stages.map((st) => ({ ...st.artifact, stage: st.n })));
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Earned, not given
        </p>
        <h1 className="mt-1 text-5xl">
          Your <span className="text-amber">rewards</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Every discovery leaves a mark. Keep growing your collection.
        </p>
      </div>
      <Panel className="bg-surface">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar icon={s.avatar} color={s.color} size="lg" />
          <div className="min-w-0 flex-1">
            <h2 className="text-4xl">{s.name}</h2>
            <p className="mt-1 text-sm font-extrabold uppercase tracking-widest text-lime">
              Level {lv.level} · {lv.title} · {s.xp} XP
            </p>
            <div className="mt-3 max-w-xl">
              <Meter value={lv.pct} label="Level progress" />
              <p className="mt-1 text-xs text-muted-foreground">
                {lv.nextAt
                  ? `${lv.nextAt - s.xp} XP until level ${lv.level + 1}`
                  : "Maximum level reached!"}
              </p>
            </div>
          </div>
        </div>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <h2 className="text-3xl text-cyan">Choose an emblem</h2>
          <p className="mt-1 text-sm text-muted-foreground">New emblems unlock as you level up.</p>
          <div className="mt-4 grid grid-cols-5 gap-3">
            {AVATARS.map((a) => {
              const locked = lv.level < a.level;
              return (
                <button
                  key={a.icon}
                  type="button"
                  disabled={locked}
                  aria-label={`${a.name}${locked ? `, unlocks at level ${a.level}` : ""}`}
                  aria-pressed={s.avatar === a.icon}
                  onClick={() => {
                    sfx("pick");
                    update((p) => ({ ...p, avatar: a.icon }));
                  }}
                  className={cn(
                    "pop rounded-xl p-2 text-center disabled:opacity-40",
                    s.avatar === a.icon ? "bg-amber text-ink" : "bg-secondary hover:bg-accent",
                  )}
                >
                  <Icon name={locked ? "LockKeyhole" : a.icon} className="mx-auto size-7" />
                  <span className="mt-1 block text-[0.65rem] font-bold">
                    {locked ? `LV ${a.level}` : a.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel>
          <h2 className="text-3xl text-lime">Pick your color</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {COLORS.map((c) => {
              const locked = lv.level < c.level;
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={locked}
                  aria-pressed={s.color === c.id}
                  aria-label={`${c.name}${locked ? `, unlocks at level ${c.level}` : ""}`}
                  onClick={() => {
                    sfx("pick");
                    update((p) => ({ ...p, color: c.id }));
                  }}
                  className={cn(
                    "pop rounded-xl p-3 disabled:opacity-40",
                    s.color === c.id ? "ring-3 ring-foreground" : "",
                  )}
                >
                  <span className={cn("block size-10 rounded-lg border-2 border-ink", c.cls)}>
                    {locked ? (
                      <LockKeyhole className="mx-auto mt-2 size-5 text-ink" aria-hidden />
                    ) : null}
                  </span>
                  <span className="mt-1 block text-[0.65rem] font-bold">
                    {locked ? `LV ${c.level}` : c.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Panel>
      </div>
      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-3xl">
            Achievement <span className="text-amber">collection</span>
          </h2>
          <Tag>
            {s.achievements.length} / {ACHIEVEMENTS.length}
          </Tag>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => {
            const earned = s.achievements.find((x) => x.id === a.id);
            return (
              <Panel key={a.id} className={cn("flex gap-3 p-4", !earned && "bg-surface")}>
                <span
                  className={cn(
                    "pop flex size-12 shrink-0 -rotate-3 items-center justify-center rounded-xl",
                    earned ? "bg-amber text-ink" : "bg-muted text-muted-foreground",
                  )}
                >
                  <Icon name={a.icon} className="size-6" />
                </span>
                <div>
                  <p
                    className={cn(
                      "text-sm font-extrabold",
                      earned ? "text-amber" : "text-muted-foreground",
                    )}
                  >
                    {a.name}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">{a.desc}</p>
                  {earned ? (
                    <p className="mt-1 text-[0.65rem] font-bold uppercase text-lime">
                      Unlocked {new Date(earned.date).toLocaleDateString()}
                    </p>
                  ) : null}
                </div>
              </Panel>
            );
          })}
        </div>
      </section>
      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-3xl">
            Orchard <span className="text-cyan">artifacts</span>
          </h2>
          <Tag>
            {s.artifacts.length} / {arts.length}
          </Tag>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {arts.map((a) => {
            const has = s.artifacts.includes(a.id);
            return (
              <Panel key={a.id} className={cn("p-3 text-center", !has && "bg-surface")}>
                <Icon
                  name={a.icon}
                  className={cn("mx-auto size-8", has ? "text-cyan" : "text-muted-foreground/40")}
                />
                <p className="mt-2 text-xs font-bold leading-tight">{a.name}</p>
                <p className="mt-1 text-[0.6rem] font-bold uppercase text-muted-foreground">
                  {has ? "Collected" : `Stage ${a.stage}`}
                </p>
              </Panel>
            );
          })}
        </div>
      </section>
    </div>
  );
}
