import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { shuffled } from "@/components/activities/basic";
import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { WordCard } from "@/components/stages/Stage2";
import { VOCAB } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vocabulary")({
  validateSearch: (
    raw: Record<string, unknown>,
  ): { q?: string; word?: string; filter?: string } => ({
    ...(typeof raw["q"] === "string" && raw["q"] ? { q: raw["q"] } : {}),
    ...(typeof raw["word"] === "string" && raw["word"] ? { word: raw["word"] } : {}),
    ...(typeof raw["filter"] === "string" && raw["filter"] ? { filter: raw["filter"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Vocabulary — Discipleranium" },
      {
        name: "description",
        content:
          "Your word collection, Webster's 1828 definitions, original sentences and practice.",
      },
      { property: "og:title", content: "Vocabulary — Discipleranium" },
      { property: "og:description", content: "Collect words. Understand them. Make them yours." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VocabularyPage,
});

function Practice({ onClose }: { onClose: () => void }) {
  const { s, update, markItem } = useGame();
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [right, setRight] = useState(false);
  const deck = useMemo(() => shuffled(VOCAB), []);
  const w = deck[i];
  const options = useMemo(() => {
    if (!w) return [];
    return shuffled([w, ...shuffled(VOCAB.filter((v) => v.id !== w.id)).slice(0, 2)]);
  }, [w]);
  if (!w)
    return (
      <Feedback tone="good" title="Review complete">
        You practiced all nine words!{" "}
        <Btn className="mt-3" size="sm" variant="dark" onClick={onClose}>
          Close practice
        </Btn>
      </Feedback>
    );
  return (
    <Panel className="bg-secondary">
      <Tag className="bg-cyan text-ink">Review practice · {i + 1} / 9</Tag>
      <p className="mt-3 text-xl font-extrabold">Which word means “{w.short}”?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <Btn
            key={o.id}
            variant={right && o.id === w.id ? "lime" : "dark"}
            disabled={right}
            onClick={() => {
              if (o.id === w.id) {
                sfx("correct");
                setRight(true);
                update((p) => ({
                  ...p,
                  practiced: { ...p.practiced, [w.id]: (p.practiced[w.id] ?? 0) + 1 },
                }));
                markItem("review", w.id, 3, "Vocabulary reviewed");
              } else {
                sfx("wrong");
                setWrong(o.word);
              }
            }}
          >
            {o.word}
          </Btn>
        ))}
      </div>
      {wrong && !right ? (
        <Feedback tone="try" title={`Not ${wrong}`}>
          {VOCAB.find((v) => v.word === wrong)?.plain}
        </Feedback>
      ) : null}
      {right ? (
        <>
          <Feedback tone="good" title={`Yes — ${w.word}`}>
            {w.plain}
          </Feedback>
          <Btn
            className="mt-3"
            variant="cyan"
            onClick={() => {
              setI(i + 1);
              setWrong(null);
              setRight(false);
            }}
          >
            Next word
          </Btn>
        </>
      ) : null}
      <button
        type="button"
        className="mt-3 block text-xs font-bold text-cyan underline"
        onClick={onClose}
      >
        Close practice
      </button>
      <p className="sr-only">{s.name}</p>
    </Panel>
  );
}

function VocabularyPage() {
  const { s } = useGame();
  const { q = "", word, filter = "saved" } = Route.useSearch();
  const nav = Route.useNavigate();
  const [practice, setPractice] = useState(false);
  const mode = filter === "all" ? "all" : "saved";
  const words = VOCAB.filter(
    (v) =>
      (mode === "all" || s.savedVocab.includes(v.id)) &&
      (!q || `${v.word} ${v.plain}`.toLowerCase().includes(q.toLowerCase())),
  );
  const current = VOCAB.find((v) => v.id === word);
  const discovered = s.items["fruit-of-the-spirit:2"] ?? [];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
            Collect words. Understand them. Make them yours.
          </p>
          <h1 className="mt-1 text-5xl">
            Your <span className="text-lime">vocabulary</span>
          </h1>
        </div>
        <Btn variant="amber" onClick={() => setPractice(!practice)}>
          {practice ? "Close practice" : "Practice vocabulary"}
        </Btn>
      </div>
      {practice ? <Practice onClose={() => setPractice(false)} /> : null}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {[
            { id: "saved", name: `My collection (${s.savedVocab.length})` },
            { id: "all", name: "All nine words" },
          ].map((f) => (
            <Link
              key={f.id}
              to="/vocabulary"
              search={{ filter: f.id }}
              className={cn(
                "pop rounded-lg px-3 py-2 text-sm font-bold",
                mode === f.id ? "bg-lime text-ink" : "bg-secondary",
              )}
            >
              {f.name}
            </Link>
          ))}
        </div>
        <label className="pop flex min-w-0 items-center gap-2 rounded-lg bg-paper px-3 py-2 text-paper-foreground">
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search vocabulary</span>
          <input
            value={q}
            placeholder="Search your words…"
            className="min-w-0 bg-transparent text-sm outline-hidden placeholder:text-paper-foreground/50"
            onChange={(e) =>
              void nav({
                to: ".",
                search: (p) => {
                  const { q: _q, ...rest } = p;
                  return e.target.value ? { ...rest, q: e.target.value } : rest;
                },
                replace: true,
              })
            }
          />
        </label>
      </div>
      {!words.length ? (
        <Panel>
          <BookOpen className="mb-2 size-8 text-cyan" aria-hidden />
          <h2 className="text-3xl">
            {q ? "No words match that search" : "Your collection is waiting"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {q
              ? "Try another word."
              : "Save a word while you explore Vocabulary Discovery, or browse all nine words here."}
          </p>
        </Panel>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {words.map((v) => (
            <Link
              key={v.id}
              to="/vocabulary"
              search={{ filter: mode, ...(q ? { q } : {}), word: v.id }}
              className={cn(
                "pop pop-press rounded-xl bg-card p-4",
                word === v.id && "ring-3 ring-cyan",
              )}
            >
              <h2 className="text-3xl text-lime">{v.word}</h2>
              <p className="mt-2 text-xs leading-snug text-muted-foreground">{v.short}</p>
              <p className="mt-3 text-[0.65rem] font-extrabold uppercase tracking-wider text-cyan">
                {discovered.includes(v.id) ? "Discovered" : "Not yet discovered"}
                {s.practiced[v.id] ? ` · Practiced ${s.practiced[v.id]}×` : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
      {current ? (
        <div className="space-y-4 border-t-2 border-dashed border-border pt-5">
          <WordCard w={current} />
          {s.sentences[current.id] ? (
            <Panel>
              <Tag className="bg-cyan text-ink">Your original sentence</Tag>
              <p className="mt-2 text-lg italic">{s.sentences[current.id]}</p>
            </Panel>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
