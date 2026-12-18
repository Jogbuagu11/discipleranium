import { useState } from "react";

import { Narrated } from "@/components/game/ReadAloud";
import { Btn, Panel, Tag } from "@/components/game/ui";
import { SCENARIOS, WORD_BANK, type Scenario } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { FruitPicker, Stepper, useStage, type StageProps, type Step } from "./common";
import { describeWord } from "./Stage3";

const QUALITY = {
  wise: { label: "A wise path", cls: "bg-lime text-ink" },
  mixed: { label: "A mixed result", cls: "bg-amber text-ink" },
  unwise: { label: "A costly path", cls: "bg-destructive text-destructive-foreground" },
} as const;

function ScenarioPlay({
  sc,
  onDone,
  onMiss,
}: {
  sc: Scenario;
  onDone: (tries: number) => void;
  onMiss: () => void;
}) {
  const [seen, setSeen] = useState<number[]>([]);
  const [cur, setCur] = useState<number | null>(null);
  const choice = cur !== null ? sc.choices[cur] : undefined;
  const foundWise = seen.some((i) => sc.choices[i]?.quality === "wise");

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div>
        <img
          src={sc.image}
          alt={sc.alt}
          width={1000}
          height={750}
          className="pop-lg aspect-4/3 w-full rounded-xl object-cover"
        />
        <p className="mt-3 text-xs font-bold uppercase tracking-widest text-cyan">
          Paths explored: {seen.length} of {sc.choices.length}
        </p>
      </div>
      <div className="space-y-4">
        <Tag className="bg-cyan text-ink">{sc.theme}</Tag>
        <Narrated className="text-lg font-medium" text={sc.setup} label="the situation" />
        <p className="text-xs font-extrabold uppercase tracking-widest text-amber">
          What do you do?
        </p>
        <div className="grid gap-2">
          {sc.choices.map((c, i) => (
            <Btn
              key={c.label}
              variant={cur === i ? "amber" : "dark"}
              className={cn(
                "justify-start text-left font-semibold normal-case",
                seen.includes(i) && cur !== i && "opacity-70",
              )}
              onClick={() => {
                sfx("pick");
                setCur(i);
                if (!seen.includes(i)) setSeen([...seen, i]);
              }}
            >
              {c.label}
            </Btn>
          ))}
        </div>
        {choice ? (
          <Panel key={cur} className="animate-pop-in bg-surface" aria-live="polite">
            <span
              className={cn(
                "inline-block rounded-md border-2 border-ink px-2 py-0.5 text-xs font-extrabold uppercase tracking-wider",
                QUALITY[choice.quality].cls,
              )}
            >
              Consequence · {QUALITY[choice.quality].label}
            </span>
            <p className="mt-2 leading-relaxed">{choice.outcome}</p>
            {choice.quality !== "wise" ? (
              <p className="mt-2 text-sm font-bold text-cyan">
                Nothing is lost — rewind and explore a different path.
              </p>
            ) : null}
          </Panel>
        ) : null}
        {foundWise ? (
          <Panel className="animate-pop-in">
            <p className="mb-3 text-lg font-semibold">
              Which fruit of the Spirit did the wise path put on display?
            </p>
            <FruitPicker
              words={WORD_BANK}
              accept={sc.fruits}
              describe={describeWord}
              why={sc.fruitWhy}
              onDone={onDone}
              onMiss={onMiss}
            />
          </Panel>
        ) : null}
      </div>
    </div>
  );
}

export function Stage6({ onComplete }: StageProps) {
  const st = useStage(6);
  const steps: Step[] = SCENARIOS.map((sc) => ({
    id: sc.id,
    title: sc.title,
    render: () => (
      <ScenarioPlay
        sc={sc}
        onMiss={() => st.miss(sc.id, `Scenario: ${sc.title}`)}
        onDone={(t) => st.mark(sc.id, st.solved(sc.id, 12, t), "Scenario solved")}
      />
    ),
  }));
  return (
    <Stepper steps={steps} doneIds={st.done} onStepDone={() => undefined} onAllDone={onComplete} />
  );
}
