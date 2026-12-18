import { ArrowLeftRight, BookOpen, Footprints, Mail, Sprout, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";

import { MultiSelect, TrueFalse, WordHunt } from "@/components/activities/basic";
import { ExplainerPlayer, type ExplainerScene } from "@/components/game/ExplainerPlayer";
import { Narrated, Scripture } from "@/components/game/ReadAloud";
import { Btn, Panel, Tag } from "@/components/game/ui";
import { CHUNKS, GLOSSARY, PASSAGE_REF } from "@/data/lesson1";
import { passage } from "@/data/scripture";
import { sfx } from "@/lib/audio";
import { sayOnce } from "@/lib/speech";
import { PassagePick, Stepper, useStage, type StageProps, type Step } from "./common";

const big = "size-24 sm:size-32";
const INTRO: ExplainerScene[] = [
  {
    seconds: 8,
    bg: "bg-hero",
    caption:
      "Paul is writing to the churches of Galatia. He has told them they are free in Christ. Now he explains how to use that freedom.",
    art: <Mail className={`${big} animate-floaty text-amber`} aria-hidden />,
  },
  {
    seconds: 7,
    bg: "bg-secondary",
    caption: "He pictures life as a walk. Every day, your choices carry you in a direction.",
    art: <Footprints className={`${big} animate-floaty text-cyan`} aria-hidden />,
  },
  {
    seconds: 9,
    bg: "bg-accent",
    caption:
      "Two forces pull in opposite directions: the flesh — the selfish nature that wants its own way — and the Spirit of God.",
    art: <ArrowLeftRight className={`${big} animate-floaty text-lime`} aria-hidden />,
  },
  {
    seconds: 8,
    bg: "bg-hero",
    caption:
      "Each one produces something. The flesh produces works that are obvious. The Spirit produces fruit.",
    art: <Sprout className={`${big} animate-floaty text-lime`} aria-hidden />,
  },
  {
    seconds: 7,
    bg: "bg-secondary",
    caption:
      "As you read, watch for the turning word “But” at the start of verse 22. Now open the passage.",
    art: <BookOpen className={`${big} animate-floaty text-amber`} aria-hidden />,
  },
];

function Chunk({
  chunk,
  finish,
  miss,
}: {
  chunk: (typeof CHUNKS)[number];
  finish: (tries: number) => void;
  miss: () => void;
}) {
  const verses = useMemo(
    () => passage(PASSAGE_REF).filter((v) => chunk.verses.includes(v.n)),
    [chunk],
  );
  const glossary = useMemo(() => {
    const text = verses
      .map((v) => v.t)
      .join(" ")
      .toLowerCase();
    return Object.fromEntries(
      Object.entries(GLOSSARY).filter(([k]) => new RegExp(`\\b${k}\\b`).test(text)),
    );
  }, [verses]);
  const [explored, setExplored] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [showContext, setShowContext] = useState(false);
  const [tries, setTries] = useState(0);
  const need = Math.min(2, Object.keys(glossary).length);
  const unlocked = explored.length >= need;
  const wrong = () => {
    setTries((t) => t + 1);
    miss();
  };
  const c = chunk.check;

  return (
    <div className="space-y-5">
      <Scripture
        reference={`Galatians 5:${chunk.verses[0]}–${chunk.verses[chunk.verses.length - 1]}`}
        verses={verses}
        glossary={glossary}
        explored={explored}
        onWord={(k) => {
          sfx("discover");
          setOpen(k);
          if (!explored.includes(k)) setExplored([...explored, k]);
        }}
      />

      <Panel className="bg-surface" aria-live="polite">
        {open ? (
          <div className="animate-pop-in">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="bg-amber text-ink">Word meaning</Tag>
              <p className="text-xl font-extrabold capitalize">{open}</p>
              <button
                type="button"
                onClick={() => sayOnce(open)}
                aria-label={`Hear ${open}`}
                className="rounded-md border-2 border-ink bg-secondary p-1"
              >
                <Volume2 className="size-4" aria-hidden />
              </button>
            </div>
            <p className="mt-2 leading-relaxed">{glossary[open]}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Tap any highlighted word in the passage to investigate what it means.
          </p>
        )}
        <p className="mt-3 text-xs font-bold uppercase tracking-widest text-cyan">
          Words investigated: {explored.length} · need {need} to unlock the question
        </p>
      </Panel>

      <div>
        <Btn
          variant="dark"
          size="sm"
          onClick={() => setShowContext((v) => !v)}
          aria-expanded={showContext}
        >
          {showContext ? "Hide the context" : "What's going on here? (optional)"}
        </Btn>
        {showContext ? (
          <Panel className="animate-pop-in mt-3">
            <Narrated text={chunk.context} label="the context note" />
          </Panel>
        ) : null}
      </div>

      <Panel className={unlocked ? "" : "opacity-60"}>
        <Tag className="mb-3 bg-cyan text-ink">Prove you understood</Tag>
        {!unlocked ? (
          <p className="font-semibold">
            Investigate {need - explored.length} more highlighted word
            {need - explored.length === 1 ? "" : "s"} to unlock this question.
          </p>
        ) : c.type === "pick" ? (
          <PassagePick
            reference="Tap a verse"
            verses={verses}
            prompt={c.prompt}
            answer={c.answer}
            explain={c.explain}
            onDone={(t) => finish(t)}
            onMiss={miss}
          />
        ) : c.type === "multi" ? (
          <>
            <p className="mb-3 text-lg font-semibold leading-snug">{c.prompt}</p>
            <MultiSelect options={c.options} onDone={() => finish(tries)} onMiss={wrong} />
          </>
        ) : c.type === "hunt" ? (
          <>
            <p className="mb-3 text-lg font-semibold leading-snug">{c.prompt}</p>
            <WordHunt
              text={verses.map((v) => v.t).join(" ")}
              targets={c.targets}
              explain={c.explain}
              onDone={() => finish(tries)}
              onMiss={wrong}
            />
          </>
        ) : (
          <TrueFalse statements={c.statements} onDone={() => finish(tries)} onMiss={wrong} />
        )}
      </Panel>
    </div>
  );
}

export function Stage1({ onComplete }: StageProps) {
  const st = useStage(1);
  const steps: Step[] = [
    {
      id: "intro",
      title: "Briefing: Two Ways to Walk",
      render: (finish) => (
        <ExplainerPlayer
          title="Two Ways to Walk"
          scenes={INTRO}
          onDone={() => {
            finish();
            st.mark("intro", 10, "Briefing watched");
          }}
          checkpoints={[
            {
              afterScene: 2,
              question: "In this passage, what does Paul mean by “the flesh”?",
              options: [
                {
                  label: "Only the physical body — skin and muscle",
                  correct: false,
                  explain:
                    "Paul is talking about more than the body. Listen for the phrase “the selfish nature.”",
                },
                { label: "The selfish nature that wants its own way", correct: true, explain: "" },
                {
                  label: "Food that isn't allowed to be eaten",
                  correct: false,
                  explain:
                    "This passage isn't about diet. Paul is describing a force that pulls against the Spirit.",
                },
              ],
            },
          ]}
        />
      ),
    },
    ...CHUNKS.map((c): Step => ({
      id: c.id,
      title: `Verses ${c.verses[0]}–${c.verses[c.verses.length - 1]}: ${c.title}`,
      render: (finish) => (
        <Chunk
          chunk={c}
          miss={() =>
            st.miss(c.id, `Galatians 5:${c.verses[0]}–${c.verses[c.verses.length - 1]} question`)
          }
          finish={(tries) => {
            finish();
            st.mark(c.id, st.solved(c.id, 12, tries), "Passage understood");
          }}
        />
      ),
    })),
  ];
  return (
    <Stepper steps={steps} doneIds={st.done} onStepDone={() => undefined} onAllDone={onComplete} />
  );
}
