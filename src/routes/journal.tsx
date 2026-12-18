import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Narrated, Scripture } from "@/components/game/ReadAloud";
import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { GREEK, HISTORY, SCIENCE, VOCAB } from "@/data/lesson1";
import { passage } from "@/data/scripture";
import { dayKey, wordCount } from "@/lib/progress";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal")({
  validateSearch: (raw: Record<string, unknown>): { tab?: string } =>
    typeof raw["tab"] === "string" && raw["tab"] ? { tab: raw["tab"] } : {},
  head: () => ({
    meta: [
      { title: "Learning journal — Discipleranium" },
      {
        name: "description",
        content: "Revisit your Scriptures, writing, reflections and discoveries.",
      },
      { property: "og:title", content: "Learning journal — Discipleranium" },
      { property: "og:description", content: "Your discoveries, in your own words." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JournalPage,
});
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "scriptures", label: "Scriptures" },
  { id: "writing", label: "My writing" },
  { id: "reflections", label: "Reflections" },
  { id: "discoveries", label: "Discoveries" },
  { id: "tricky", label: "Tricky questions" },
];
function Empty({ title, text }: { title: string; text: string }) {
  return (
    <Panel>
      <h2 className="text-3xl">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </Panel>
  );
}

function JournalPage() {
  const { s, update, markItem } = useGame();
  const { tab: raw = "overview" } = Route.useSearch();
  const tab = TABS.some((t) => t.id === raw) ? raw : "overview";
  const [reflection, setReflection] = useState("");
  const [short, setShort] = useState(false);
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Your discoveries, in your own words
        </p>
        <h1 className="mt-1 text-5xl">
          Learning <span className="text-amber">journal</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          A place to keep what you find — and return to what is still growing.
        </p>
      </div>
      <nav aria-label="Journal sections" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.id}
            to="/journal"
            search={{ tab: t.id }}
            className={cn(
              "pop rounded-lg px-3 py-2 text-sm font-bold",
              tab === t.id ? "bg-amber text-ink" : "bg-secondary",
            )}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {tab === "overview" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              { n: s.savedVocab.length, label: "Saved words", to: "/vocabulary" as const },
              {
                n: s.savedScriptures.length,
                label: "Saved Scriptures",
                to: "/journal" as const,
                tab: "scriptures",
              },
              {
                n: Object.keys(s.sentences).length + Object.keys(s.responses).length,
                label: "Written answers",
                to: "/journal" as const,
                tab: "writing",
              },
              { n: s.achievements.length, label: "Achievements", to: "/rewards" as const },
            ].map((x) => (
              <Link
                key={x.label}
                to={x.to}
                search={x.tab ? { tab: x.tab } : {}}
                className="pop pop-press rounded-xl bg-card p-4"
              >
                <p className="text-4xl font-extrabold text-lime">{x.n}</p>
                <p className="mt-1 text-sm font-bold">{x.label} →</p>
              </Link>
            ))}
          </div>
          <Panel>
            <h2 className="text-3xl text-cyan">Keep growing</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Your saved words, verses, sentences and lesson responses show up here as you learn.
              Mistakes are not failures — they become questions worth revisiting.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: "fruit-of-the-spirit" }}
                className="text-sm font-bold text-lime"
              >
                Return to The Fruit of the Spirit →
              </Link>
              <Link to="/vocabulary" className="text-sm font-bold text-cyan">
                Practice vocabulary →
              </Link>
            </div>
          </Panel>
        </>
      ) : null}
      {tab === "scriptures" ? (
        <div className="space-y-4">
          {s.savedScriptures.length ? (
            s.savedScriptures.map((r) => <Scripture key={r} reference={r} verses={passage(r)} />)
          ) : (
            <Empty
              title="Your Scripture shelf is waiting"
              text="Passages you discover in Scripture Detective are saved here automatically."
            />
          )}
        </div>
      ) : null}
      {tab === "writing" ? (
        <div className="space-y-4">
          {!Object.keys(s.sentences).length && !Object.keys(s.responses).length ? (
            <Empty
              title="Your own words belong here"
              text="Write sentences and lesson responses to start filling this page."
            />
          ) : null}
          {Object.entries(s.sentences).map(([id, text]) => (
            <Panel key={id}>
              <Tag className="bg-lime text-ink">
                Sentence · {VOCAB.find((v) => v.id === id)?.word ?? id}
              </Tag>
              <Narrated className="mt-3 text-lg italic" text={text} />
            </Panel>
          ))}
          {Object.entries(s.responses).map(([id, r]) => (
            <Panel key={id}>
              <p className="text-sm font-bold text-cyan">{r.prompt}</p>
              <Narrated className="mt-3 text-base" text={r.text} />
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(r.date).toLocaleDateString()}
              </p>
            </Panel>
          ))}
        </div>
      ) : null}
      {tab === "reflections" ? (
        <>
          <Panel>
            <h2 className="text-3xl text-lime">Pause and reflect</h2>
            <label htmlFor="reflection" className="mt-2 block text-base font-semibold">
              What did you discover today? What question are you still thinking about?
            </label>
            <textarea
              id="reflection"
              rows={4}
              spellCheck
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write a personal reflection…"
              className="pop mt-3 w-full rounded-lg bg-paper p-3 text-paper-foreground"
            />
            <Btn
              className="mt-2"
              variant="cyan"
              onClick={() => {
                if (wordCount(reflection) < 5) {
                  setShort(true);
                  return;
                }
                const date = new Date().toISOString();
                update((p) => ({
                  ...p,
                  reflections: [
                    ...p.reflections,
                    { id: `r${Date.now()}`, text: reflection.trim(), date },
                  ],
                }));
                markItem("reflections", dayKey(new Date()), 5, "Thoughtful reflection");
                setReflection("");
                setShort(false);
              }}
            >
              Save reflection
            </Btn>
            {short ? (
              <Feedback tone="try" title="Write a little more">
                Aim for at least five words so you will remember what you were thinking.
              </Feedback>
            ) : null}
          </Panel>
          {[...s.reflections].reverse().map((r) => (
            <Panel key={r.id}>
              <p className="text-xs font-bold uppercase tracking-widest text-amber">
                {new Date(r.date).toLocaleDateString()}
              </p>
              <Narrated className="mt-2 italic" text={r.text} />
            </Panel>
          ))}
        </>
      ) : null}
      {tab === "discoveries" ? (
        <div className="space-y-4">
          {!s.discoveries.length ? (
            <Empty
              title="There is a world to discover"
              text="Science, English, history and Greek discoveries from Stage 8 will be kept here."
            />
          ) : null}
          {s.discoveries.includes("science") ? (
            <Panel>
              <h2 className="text-3xl text-lime">Science · root to fruit</h2>
              {SCIENCE.parts.map((p) => (
                <p key={p.id} className="mt-2 text-sm">
                  <strong>{p.name}:</strong> {p.fact}
                </p>
              ))}
            </Panel>
          ) : null}
          {s.discoveries.includes("history") ? (
            <Panel>
              <h2 className="text-3xl text-amber">History · Galatia</h2>
              <Narrated className="mt-3" text={HISTORY.intro} />
            </Panel>
          ) : null}
          {s.discoveries.includes("english") ? (
            <Panel>
              <h2 className="text-3xl text-primary">English · metaphor</h2>
              <Narrated
                className="mt-3"
                text="Paul uses “fruit” as a metaphor — a word-picture. The word “fruit” is singular, and Paul uses the singular verb “is” in Galatians 5:22."
              />
            </Panel>
          ) : null}
          {s.discoveries.includes("greek") ? (
            <Panel>
              <h2 className="text-3xl text-cyan">Greek · Paul's words</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {GREEK.words.map((w) => (
                  <Tag key={w.translit}>
                    {w.script} · {w.translit} · {w.english}
                  </Tag>
                ))}
              </div>
            </Panel>
          ) : null}
        </div>
      ) : null}
      {tab === "tricky" ? (
        <div className="space-y-3">
          {!s.struggles.length ? (
            <Empty
              title="No tricky questions yet"
              text="When something takes a few tries, it will appear here. You can return to that stage and practice again."
            />
          ) : null}
          {s.struggles.map((x) => (
            <Panel key={x.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-bold">{x.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {x.misses} attempt{x.misses === 1 ? "" : "s"} ·{" "}
                  {x.resolved ? "You worked it out!" : "Worth another look"}
                </p>
              </div>
              <Link
                to="/lessons/$lessonId/stages/$stageId"
                params={{ lessonId: x.lessonId, stageId: String(x.stage) }}
                className="text-sm font-bold text-cyan"
              >
                Review stage {x.stage} →
              </Link>
            </Panel>
          ))}
        </div>
      ) : null}
    </div>
  );
}
