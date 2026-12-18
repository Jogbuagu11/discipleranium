import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Scripture } from "@/components/game/ReadAloud";
import { Btn, Feedback } from "@/components/game/ui";
import { LESSON1_ID } from "@/data/lesson1";
import type { Verse } from "@/data/scripture";
import { sfx } from "@/lib/audio";
import { xpForAnswer } from "@/lib/progress";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export type StageProps = { onComplete: () => void };

/** Progress helpers for one stage of Lesson One. */
export function useStage(n: number) {
  const g = useGame();
  const key = `${LESSON1_ID}:${n}`;
  return {
    g,
    done: g.itemsDone(key),
    mark: (id: string, xp = 0, why?: string) => g.markItem(key, id, xp, why),
    miss: (id: string, label: string) => g.miss(`${n}:${id}`, label, n),
    /** Call when an item is answered correctly: clears it from "tricky questions" and returns XP for the try count. */
    solved: (id: string, base: number, wrongTries: number) => {
      g.resolve(`${n}:${id}`);
      return xpForAnswer(base, wrongTries);
    },
  };
}

export type Step = { id: string; title: string; render: (finish: () => void) => ReactNode };

/**
 * Walks through a stage's steps one at a time. A step only offers "Continue" once its activity
 * reports that it is finished, so nothing can be skipped by clicking through.
 */
export function Stepper({
  steps,
  doneIds,
  onStepDone,
  onAllDone,
  finishLabel = "Complete this stage",
}: {
  steps: Step[];
  doneIds: string[];
  onStepDone: (id: string) => void;
  onAllDone: () => void;
  finishLabel?: string;
}) {
  const firstOpen = steps.findIndex((s) => !doneIds.includes(s.id));
  const [i, setI] = useState(firstOpen === -1 ? 0 : firstOpen);
  const step = steps[i];
  if (!step) return null;
  const isDone = doneIds.includes(step.id);
  const allDone = steps.every((s) => doneIds.includes(s.id));
  const last = i === steps.length - 1;

  return (
    <div>
      <nav aria-label="Steps in this stage" className="mb-5 flex flex-wrap gap-2">
        {steps.map((s, k) => {
          const d = doneIds.includes(s.id);
          const reachable = d || k === firstOpen || k <= i;
          return (
            <button
              key={s.id}
              type="button"
              disabled={!reachable}
              onClick={() => {
                sfx("tap");
                setI(k);
              }}
              aria-current={k === i ? "step" : undefined}
              aria-label={`Step ${k + 1}: ${s.title}${d ? " (done)" : ""}`}
              className={cn(
                "flex h-9 min-w-9 items-center justify-center rounded-md border-2 border-ink px-2 text-xs font-extrabold transition-colors disabled:opacity-40",
                k === i ? "bg-amber text-ink" : d ? "bg-lime text-ink" : "bg-secondary",
              )}
            >
              {d && k !== i ? <Check className="size-4" aria-hidden /> : k + 1}
            </button>
          );
        })}
      </nav>
      <h2 className="mb-4 text-3xl text-lesson">{step.title}</h2>
      <div key={step.id} className="animate-rise">
        {step.render(() => onStepDone(step.id))}
      </div>
      {isDone ? (
        <div className="mt-6 flex flex-wrap gap-3 border-t-2 border-dashed border-border pt-5">
          {!last ? (
            <Btn
              variant="lime"
              size="lg"
              onClick={() => {
                sfx("tap");
                setI(i + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Continue
            </Btn>
          ) : null}
          {last && allDone ? (
            <Btn variant="lime" size="lg" onClick={onAllDone}>
              {finishLabel}
            </Btn>
          ) : null}
          {last && !allDone ? (
            <p className="text-sm font-semibold text-amber">
              Finish the earlier steps to complete this stage.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** "Tap the verse that…" — passage selection. */
export function PassagePick({
  reference,
  verses,
  prompt,
  answer,
  explain,
  onDone,
  onMiss,
}: {
  reference: string;
  verses: Verse[];
  prompt: string;
  answer: number;
  explain: string;
  onDone: (wrongTries: number) => void;
  onMiss?: () => void;
}) {
  const [wrong, setWrong] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const [right, setRight] = useState(false);
  return (
    <div>
      <p className="mb-3 text-lg font-semibold leading-snug">{prompt}</p>
      <Scripture
        reference={reference}
        verses={verses}
        pickedWrong={wrong}
        pickedRight={right ? answer : null}
        onPickVerse={(n) => {
          if (right) return;
          if (n === answer) {
            sfx("correct");
            setRight(true);
            setWrong(null);
            onDone(tries);
          } else {
            sfx("wrong");
            setWrong(n);
            setTries(tries + 1);
            onMiss?.();
          }
        }}
      />
      {wrong !== null && !right ? (
        <Feedback tone="try" title={`Verse ${wrong} doesn't say that`}>
          Read the question again, then look for the verse whose words answer it directly.
        </Feedback>
      ) : null}
      {right ? (
        <Feedback tone="good" title={`Verse ${answer} — well spotted`}>
          {explain}
        </Feedback>
      ) : null}
    </div>
  );
}

/** Pick which fruit a situation shows. Explains a wrong pick using that word's meaning. */
export function FruitPicker({
  words,
  accept,
  describe,
  why,
  onDone,
  onMiss,
}: {
  words: string[];
  accept: string[];
  describe: (w: string) => string;
  why: string;
  onDone: (wrongTries: number) => void;
  onMiss?: () => void;
}) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState<string | null>(null);
  const last = wrong[wrong.length - 1];
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {words.map((w) => (
          <Btn
            key={w}
            size="sm"
            className="normal-case"
            disabled={right !== null || wrong.includes(w)}
            variant={right === w ? "lime" : wrong.includes(w) ? "amber" : "dark"}
            onClick={() => {
              if (accept.includes(w)) {
                sfx("correct");
                setRight(w);
                onDone(wrong.length);
              } else {
                sfx("wrong");
                setWrong([...wrong, w]);
                onMiss?.();
              }
            }}
          >
            {w}
          </Btn>
        ))}
      </div>
      {!right && last ? (
        <Feedback tone="try" title={`${last} isn't the best fit`}>
          {last} is about {describe(last)}. Look at what the person actually did in this situation —
          which quality does that action display most clearly?
        </Feedback>
      ) : null}
      {right ? (
        <Feedback tone="good" title={`Yes — ${right}`}>
          {why}
        </Feedback>
      ) : null}
    </div>
  );
}
