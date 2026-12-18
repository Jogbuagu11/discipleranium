import { useState } from "react";

import { Categorize, MatchPairs, Sequence, TrueFalse } from "@/components/activities/basic";
import { Narrated } from "@/components/game/ReadAloud";
import { Feedback, Panel, Tag } from "@/components/game/ui";
import { ENGLISH, GREEK, HISTORY, SCIENCE } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Stepper, useStage, type StageProps, type Step } from "./common";

const SPOTS: Record<string, { x: number; y: number }> = {
  roots: { x: 50, y: 90 },
  trunk: { x: 50, y: 64 },
  leaves: { x: 22, y: 30 },
  blossom: { x: 74, y: 22 },
  fruit: { x: 66, y: 46 },
};

function Science({ onDone, onMiss }: { onDone: () => void; onMiss: () => void }) {
  const [seen, setSeen] = useState<string[]>([]);
  const [cur, setCur] = useState<string | null>(null);
  const part = SCIENCE.parts.find((p) => p.id === cur);
  const all = seen.length === SCIENCE.parts.length;
  return (
    <div className="space-y-5">
      <Tag className="bg-lime text-ink">Science · how fruit develops</Tag>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="pop-lg relative aspect-square overflow-hidden rounded-xl bg-hero">
          <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
            <rect x="0" y="80" width="100" height="20" className="fill-ink/60" />
            <path
              d="M50 80 C44 86 34 88 24 96 M50 80 C56 87 66 88 78 97 M50 80 L50 98"
              className="stroke-amber"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M46 82 L47 48 L53 48 L54 82 Z"
              className="fill-amber stroke-ink"
              strokeWidth="1"
            />
            <circle cx="34" cy="34" r="20" className="fill-lime stroke-ink" strokeWidth="1.2" />
            <circle cx="64" cy="30" r="22" className="fill-lime stroke-ink" strokeWidth="1.2" />
            <circle cx="50" cy="20" r="16" className="fill-lime stroke-ink" strokeWidth="1.2" />
            <circle
              cx="66"
              cy="46"
              r="4.5"
              className="fill-destructive stroke-ink"
              strokeWidth="1"
            />
            <circle cx="40" cy="44" r="4" className="fill-destructive stroke-ink" strokeWidth="1" />
            <circle cx="74" cy="22" r="3.5" className="fill-paper stroke-ink" strokeWidth="1" />
          </svg>
          {SCIENCE.parts.map((p, i) => {
            const pos = SPOTS[p.id] ?? { x: 50, y: 50 };
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  sfx("discover");
                  setCur(p.id);
                  if (!seen.includes(p.id)) setSeen([...seen, p.id]);
                }}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                aria-label={`${p.name}${seen.includes(p.id) ? " (explored)" : ""}`}
                className={cn(
                  "pop absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-xs font-extrabold",
                  cur === p.id
                    ? "bg-amber text-ink"
                    : seen.includes(p.id)
                      ? "bg-cyan text-ink"
                      : "animate-glow bg-paper text-paper-foreground",
                )}
              >
                {i + 1} · {p.name}
              </button>
            );
          })}
        </div>
        <div className="space-y-3">
          <Panel aria-live="polite">
            {part ? (
              <>
                <p className="text-2xl font-extrabold text-lime">{part.name}</p>
                <p className="mt-1 leading-relaxed">{part.fact}</p>
              </>
            ) : (
              <p className="text-muted-foreground">
                Tap each numbered part of the tree, from the roots up, to see how fruit develops.
              </p>
            )}
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-cyan">
              {seen.length} of {SCIENCE.parts.length} parts explored
            </p>
          </Panel>
          {all ? (
            <Panel className="animate-pop-in bg-secondary">
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber">
                Back to Galatians
              </p>
              <Narrated className="mt-1 font-medium" text={SCIENCE.bridge} />
            </Panel>
          ) : null}
        </div>
      </div>
      {all ? (
        <Panel className="animate-pop-in">
          <TrueFalse statements={SCIENCE.tf} onDone={onDone} onMiss={onMiss} />
        </Panel>
      ) : null}
    </div>
  );
}

function History({ onDone, onMiss }: { onDone: () => void; onMiss: () => void }) {
  const [seen, setSeen] = useState<string[]>([]);
  const [cur, setCur] = useState<string | null>(null);
  const place = HISTORY.places.find((p) => p.id === cur);
  const all = seen.length === HISTORY.places.length;
  return (
    <div className="space-y-5">
      <Tag className="bg-amber text-ink">History · the Roman province of Galatia</Tag>
      <Narrated className="text-base" text={HISTORY.intro} label="the history introduction" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="pop-lg relative aspect-4/3 overflow-hidden rounded-xl bg-secondary">
          <svg viewBox="0 0 100 75" className="size-full" aria-hidden>
            <rect width="100" height="75" className="fill-cyan/25" />
            <path
              d="M4 22 Q20 10 46 14 Q72 10 98 16 L98 60 Q88 62 84 74 L74 74 Q74 62 62 64 Q46 72 30 62 Q14 66 6 50 Z"
              className="fill-accent stroke-ink"
              strokeWidth="1"
            />
            <path
              d="M30 26 Q50 20 66 28 Q72 46 64 62 Q48 66 34 56 Q26 42 30 26 Z"
              className="fill-primary/60 stroke-amber"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            <text
              x="48"
              y="36"
              textAnchor="middle"
              className="fill-foreground"
              style={{ font: "700 5px var(--font-sans)", letterSpacing: "1.5px" }}
            >
              GALATIA
            </text>
            <polyline
              points="78,70 62,60 52,58 50,48 38,44"
              className="stroke-lime"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 1.5"
            />
            <text
              x="20"
              y="72"
              className="fill-foreground/70"
              style={{ font: "600 3.5px var(--font-sans)" }}
            >
              Mediterranean Sea
            </text>
          </svg>
          {HISTORY.places.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                sfx("discover");
                setCur(p.id);
                if (!seen.includes(p.id)) setSeen([...seen, p.id]);
              }}
              style={{ left: `${p.x}%`, top: `${(p.y / 75) * 100}%` }}
              aria-label={`${p.name}${seen.includes(p.id) ? " (visited)" : ""}`}
              className={cn(
                "absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink",
                cur === p.id
                  ? "bg-amber"
                  : seen.includes(p.id)
                    ? "bg-cyan"
                    : "animate-glow bg-paper",
              )}
            />
          ))}
          <p className="absolute right-2 top-2 rounded-sm bg-ink/70 px-1.5 py-0.5 text-[0.65rem]">
            Stylised map — not to scale
          </p>
        </div>
        <Panel aria-live="polite">
          {place ? (
            <>
              <p className="text-2xl font-extrabold text-amber">{place.name}</p>
              <p className="mt-1 leading-relaxed">{place.fact}</p>
            </>
          ) : (
            <p className="text-muted-foreground">
              Tap each marker to follow Paul and Barnabas through the cities of southern Galatia.
            </p>
          )}
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-cyan">
            {seen.length} of {HISTORY.places.length} places visited
          </p>
        </Panel>
      </div>
      {all ? (
        <Panel className="animate-pop-in">
          <p className="mb-3 text-lg font-semibold">{HISTORY.timeline.prompt}</p>
          <Sequence
            items={HISTORY.timeline.items}
            explain={HISTORY.timeline.explain}
            onDone={onDone}
            onMiss={onMiss}
          />
        </Panel>
      ) : null}
    </div>
  );
}

function Greek({ onDone, onMiss }: { onDone: () => void; onMiss: () => void }) {
  const [flipped, setFlipped] = useState<string[]>([]);
  const all = flipped.length === GREEK.words.length;
  return (
    <div className="space-y-5">
      <Tag className="bg-cyan text-ink">Greek · the words Paul wrote</Tag>
      <p>{GREEK.intro} Tap each card to turn it over.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GREEK.words.map((g) => {
          const open = flipped.includes(g.translit);
          return (
            <button
              key={g.translit}
              type="button"
              aria-pressed={open}
              onClick={() => {
                sfx("discover");
                if (!open) setFlipped([...flipped, g.translit]);
              }}
              className={cn(
                "pop min-h-32 rounded-xl p-3 text-center transition-colors",
                open ? "bg-paper text-paper-foreground" : "bg-primary text-primary-foreground",
              )}
            >
              <span className="block font-serif text-3xl">{g.script}</span>
              <span className="block text-sm font-bold italic">{g.translit}</span>
              {open ? (
                <span className="animate-pop-in mt-1 block">
                  <strong className="uppercase">{g.english}</strong>
                  <span className="block text-xs">{g.note}</span>
                </span>
              ) : (
                <span className="mt-1 block text-xs opacity-80">tap to reveal</span>
              )}
            </button>
          );
        })}
      </div>
      {all ? (
        <Panel className="animate-pop-in">
          <p className="mb-3 text-lg font-semibold">
            Now match each Greek word to its English meaning.
          </p>
          <MatchPairs
            pairs={GREEK.words.map((g) => ({ left: g.translit, right: g.english }))}
            leftTitle="Greek"
            rightTitle="English (KJV)"
            onDone={onDone}
            onMiss={onMiss}
          />
        </Panel>
      ) : (
        <p className="text-sm font-bold text-cyan">
          {flipped.length} of {GREEK.words.length} cards revealed
        </p>
      )}
    </div>
  );
}

export function Stage8({ onComplete }: StageProps) {
  const st = useStage(8);
  const fin = (id: string) => () => {
    st.g.addDiscovery(id);
    st.mark(id, st.solved(id, 15, 0), "Discovery made");
  };
  const steps: Step[] = [
    {
      id: "science",
      title: "From root to fruit",
      render: () => (
        <Science onDone={fin("science")} onMiss={() => st.miss("science", "How fruit develops")} />
      ),
    },
    {
      id: "english",
      title: "A word-picture",
      render: () => (
        <div className="space-y-5">
          <Tag className="bg-primary">English · figurative language</Tag>
          <Narrated className="text-base" text={ENGLISH.note} label="the English note" />
          <Panel>
            <p className="mb-3 text-lg font-semibold">Is each phrase figurative or literal?</p>
            <Categorize
              items={ENGLISH.sort.items}
              categories={ENGLISH.sort.categories}
              onDone={fin("english")}
              onMiss={(l) => st.miss("english", `Figurative or literal: ${l}`)}
              missHelp="Ask: could this be photographed happening exactly as it is written? If not, it is a word-picture."
            />
          </Panel>
        </div>
      ),
    },
    {
      id: "history",
      title: "Mapping Galatia",
      render: () => (
        <History onDone={fin("history")} onMiss={() => st.miss("history", "Galatia timeline")} />
      ),
    },
    {
      id: "greek",
      title: "Decoding the Greek",
      render: () => (
        <Greek onDone={fin("greek")} onMiss={() => st.miss("greek", "Greek word meanings")} />
      ),
    },
  ];
  return (
    <>
      <Stepper
        steps={steps}
        doneIds={st.done}
        onStepDone={() => undefined}
        onAllDone={onComplete}
      />
      {st.done.length === 4 ? (
        <Feedback tone="info" title="Four discoveries logged">
          Find them any time in your journal.
        </Feedback>
      ) : null}
    </>
  );
}
