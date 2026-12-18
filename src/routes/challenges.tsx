import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { VOCAB } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { dayKey } from "@/lib/progress";
import { useGame } from "@/lib/store";

export const Route = createFileRoute("/challenges")({
  head: () => ({
    meta: [
      { title: "Daily challenges — Discipleranium" },
      {
        name: "description",
        content: "Three quick word discoveries to keep your knowledge growing.",
      },
      { property: "og:title", content: "Daily challenges — Discipleranium" },
      { property: "og:description", content: "A fresh chance to practice, every day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChallengesPage,
});
function ChallengesPage() {
  const { s, update, markItem } = useGame();
  const today = dayKey(new Date());
  const seed = [...today].reduce((n, c) => n + c.charCodeAt(0), 0);
  const rounds = useMemo(
    () => [0, 1, 2].map((i) => VOCAB[(seed + i * 4) % VOCAB.length]).filter((v) => !!v),
    [seed],
  );
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [right, setRight] = useState(false);
  const w = rounds[i];
  const completed = s.dailyDone === today;
  const done = i >= rounds.length;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Tag className="-rotate-2 bg-amber text-ink">Daily challenge · +30 XP</Tag>
        <h1 className="mt-4 text-6xl">
          The <span className="text-cyan">Word Sprint</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Three quick discoveries. No timer, no penalty — just a chance to practice.
        </p>
      </div>
      {completed || done ? (
        <Panel className="py-8 text-center">
          <h2 className="text-4xl text-lime">Challenge cleared!</h2>
          <p className="mt-2">Today's 30 XP reward is collected. A new set arrives tomorrow.</p>
          <Link to="/vocabulary" className="mt-4 inline-block text-sm font-bold text-cyan">
            Keep practicing vocabulary →
          </Link>
        </Panel>
      ) : w ? (
        <Panel>
          <Tag className="bg-cyan text-ink">Discovery {i + 1} of 3</Tag>
          <p className="mt-4 text-2xl font-extrabold">Which word means “{w.short}”?</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {VOCAB.map((v) => (
              <Btn
                key={v.id}
                size="sm"
                variant={right && v.id === w.id ? "lime" : "dark"}
                disabled={right}
                onClick={() => {
                  if (v.id === w.id) {
                    sfx("correct");
                    setRight(true);
                  } else {
                    sfx("wrong");
                    setWrong(v.word);
                  }
                }}
              >
                {v.word}
              </Btn>
            ))}
          </div>
          {wrong && !right ? (
            <Feedback tone="try" title={`Not ${wrong}`}>
              {VOCAB.find((v) => v.word === wrong)?.plain} Try another word.
            </Feedback>
          ) : null}
          {right ? (
            <>
              <Feedback tone="good" title={`Exactly — ${w.word}`}>
                {w.plain}
              </Feedback>
              <Btn
                className="mt-4"
                variant="cyan"
                onClick={() => {
                  if (i === rounds.length - 1) {
                    markItem("daily", today, 30, "Daily challenge completed");
                    update((p) => ({ ...p, dailyDone: today }));
                  }
                  setI(i + 1);
                  setWrong(null);
                  setRight(false);
                }}
              >
                {i === rounds.length - 1 ? "Collect my XP" : "Next discovery"}
              </Btn>
            </>
          ) : null}
        </Panel>
      ) : null}
      <Panel>
        <h2 className="text-3xl text-amber">Current challenges</h2>
        <div className="mt-3 space-y-3">
          {[
            {
              title: "Fill your basket",
              text: `Discover all nine words: ${(s.items["fruit-of-the-spirit:2"] ?? []).length} / 9`,
              stage: "2",
            },
            {
              title: "Become a Scripture sleuth",
              text: `File all nine case reports: ${(s.items["fruit-of-the-spirit:5"] ?? []).filter((x) => !x.includes(":")).length} / 9`,
              stage: "5",
            },
            {
              title: "Master the orchard",
              text: `Complete the lesson: ${(s.stagesDone["fruit-of-the-spirit"] ?? []).length} / 9 stages`,
              stage: "1",
            },
          ].map((c) => (
            <div key={c.title} className="border-t-2 border-dashed border-border pt-3">
              <p className="font-extrabold">{c.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: "fruit-of-the-spirit" }}
                className="mt-1 inline-block text-sm font-bold text-cyan"
              >
                Open the lesson →
              </Link>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
