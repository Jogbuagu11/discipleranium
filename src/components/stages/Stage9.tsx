import { useState } from "react";

import { MatchPairs, TrueFalse } from "@/components/activities/basic";
import { FillBlank } from "@/components/activities/FillBlank";
import { ScriptureLineup } from "@/components/activities/ScriptureLineup";
import { WrittenResponse } from "@/components/activities/Written";
import { Feedback, Panel, Tag } from "@/components/game/ui";
import { FINAL, VOCAB, WORD_BANK } from "@/data/lesson1";
import { FruitPicker, Stepper, useStage, type StageProps, type Step } from "./common";
import { describeWord } from "./Stage3";

function Rounds<T>({
  items,
  render,
}: {
  items: T[];
  render: (item: T, next: () => void, i: number) => React.ReactNode;
}) {
  const [i, setI] = useState(0);
  const item = items[i];
  if (item === undefined)
    return (
      <Feedback tone="good" title="Round cleared">
        Continue to the next round.
      </Feedback>
    );
  return (
    <div key={i} className="animate-rise">
      {render(item, () => setTimeout(() => setI(i + 1), 1600), i)}
    </div>
  );
}

export function Stage9({ onComplete }: StageProps) {
  const st = useStage(9);
  const fin = (id: string) => () => st.mark(id, st.solved(id, 20, 0), "Final challenge round");
  const miss = (id: string, label: string) => () => st.miss(id, label);
  const steps: Step[] = [
    {
      id: "match",
      title: "Round 1 · Vocabulary matching",
      render: () => (
        <MatchPairs
          pairs={VOCAB.map((v) => ({ left: v.word, right: v.short }))}
          leftTitle="Word"
          rightTitle="Meaning"
          onDone={fin("match")}
          onMiss={(l) => st.miss("match", `Final: meaning of ${l}`)}
        />
      ),
    },
    {
      id: "scripture",
      title: "Round 2 · Scripture identification",
      render: () => (
        <Rounds
          items={FINAL.scriptureRounds}
          render={(r, next, i) => (
            <div className="space-y-3">
              <Panel className="bg-accent">
                <Tag className="bg-amber text-ink">
                  Passage {i + 1} of {FINAL.scriptureRounds.length}
                </Tag>
                <p className="mt-2 text-2xl font-extrabold">
                  Find the Scripture containing the word “{r.word}”.
                </p>
              </Panel>
              <ScriptureLineup
                word={r.word}
                target={r.target}
                decoys={r.decoys}
                onMiss={miss("scripture", `Final: finding “${r.word}”`)}
                onFound={() => {
                  st.g.saveScripture(r.target);
                  if (i === FINAL.scriptureRounds.length - 1) fin("scripture")();
                  next();
                }}
              />
            </div>
          )}
        />
      ),
    },
    {
      id: "paragraph",
      title: "Round 3 · Paragraph completion",
      render: () => (
        <FillBlank
          parts={FINAL.paragraph.parts}
          bank={WORD_BANK}
          describe={describeWord}
          onMiss={(b) => st.miss(b.id, `Final paragraph: ${b.hint}`)}
          onDone={fin("paragraph")}
        />
      ),
    },
    {
      id: "scenarios",
      title: "Round 4 · Scenario interpretation",
      render: () => (
        <Rounds
          items={FINAL.scenarios}
          render={(sc, next, i) => (
            <Panel>
              <Tag className="bg-cyan text-ink">
                Situation {i + 1} of {FINAL.scenarios.length}
              </Tag>
              <p className="my-3 text-lg font-semibold leading-snug">{sc.text}</p>
              <p className="mb-2 text-sm text-muted-foreground">
                Which fruit of the Spirit is on display?
              </p>
              <FruitPicker
                words={WORD_BANK}
                accept={sc.fruits}
                describe={describeWord}
                why={sc.why}
                onMiss={miss(sc.id, `Final scenario ${i + 1}`)}
                onDone={() => {
                  if (i === FINAL.scenarios.length - 1) fin("scenarios")();
                  next();
                }}
              />
            </Panel>
          )}
        />
      ),
    },
    {
      id: "written",
      title: "Round 5 · Short written response",
      render: () => <WrittenResponse {...FINAL.written} onDone={fin("written")} />,
    },
    {
      id: "comprehension",
      title: "Round 6 · Comprehension",
      render: () => (
        <Panel>
          <TrueFalse
            statements={FINAL.tf}
            onDone={fin("comprehension")}
            onMiss={(l) => st.miss("comprehension", `Final: ${l}`)}
          />
        </Panel>
      ),
    },
  ];
  return (
    <Stepper
      steps={steps}
      doneIds={st.done}
      onStepDone={() => undefined}
      onAllDone={onComplete}
      finishLabel="Claim your reward"
    />
  );
}
