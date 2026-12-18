import { useMemo, useState } from "react";

import { Categorize, MatchPairs, Sequence } from "@/components/activities/basic";
import { WrittenResponse } from "@/components/activities/Written";
import { DEEP, PASSAGE_REF } from "@/data/lesson1";
import { passage } from "@/data/scripture";
import { PassagePick, Stepper, useStage, type StageProps, type Step } from "./common";

function TwoPicks({ onDone, onMiss }: { onDone: () => void; onMiss: () => void }) {
  const verses = useMemo(() => passage(PASSAGE_REF).filter((v) => v.n >= 22), []);
  const [first, setFirst] = useState(false);
  const a = DEEP.picks[0];
  const b = DEEP.picks[1];
  if (!a || !b) return null;
  return (
    <div className="space-y-8">
      <PassagePick
        reference="Galatians 5:22–26"
        verses={verses}
        prompt={a.prompt}
        answer={a.answer}
        explain={a.explain}
        onDone={() => setFirst(true)}
        onMiss={onMiss}
      />
      {first ? (
        <PassagePick
          reference="Galatians 5:22–26"
          verses={verses}
          prompt={b.prompt}
          answer={b.answer}
          explain={b.explain}
          onDone={onDone}
          onMiss={onMiss}
        />
      ) : null}
    </div>
  );
}

export function Stage7({ onComplete }: StageProps) {
  const st = useStage(7);
  const fin = (id: string) => () => st.mark(id, st.solved(id, 13, 0), "Investigation step");
  const steps: Step[] = [
    {
      id: "why",
      title: "Why “fruit”?",
      render: () => <WrittenResponse {...DEEP.whyFruit} onDone={fin("why")} />,
    },
    {
      id: "sort",
      title: "Flesh or Spirit?",
      render: () => (
        <>
          <p className="mb-3 text-lg font-semibold">{DEEP.sort.prompt}</p>
          <Categorize
            items={DEEP.sort.items}
            categories={DEEP.sort.categories}
            onDone={fin("sort")}
            onMiss={(l) => st.miss("sort", `Sorting “${l}”: flesh or Spirit?`)}
            missHelp="Check verses 19–21 for the works of the flesh and verses 22–23 for the fruit of the Spirit."
          />
        </>
      ),
    },
    {
      id: "seq",
      title: "Trace Paul's argument",
      render: () => (
        <>
          <p className="mb-3 text-lg font-semibold">{DEEP.sequence.prompt}</p>
          <Sequence
            items={DEEP.sequence.items}
            explain={DEEP.sequence.explain}
            onDone={fin("seq")}
            onMiss={() => st.miss("seq", "Ordering Paul's argument")}
          />
        </>
      ),
    },
    {
      id: "pick",
      title: "Find the evidence",
      render: () => (
        <TwoPicks
          onDone={fin("pick")}
          onMiss={() => st.miss("pick", "Finding a verse in Galatians 5:22–26")}
        />
      ),
    },
    {
      id: "map",
      title: "Concept map",
      render: () => (
        <>
          <p className="mb-3 text-lg font-semibold">{DEEP.map.prompt}</p>
          <MatchPairs
            pairs={DEEP.map.pairs}
            leftTitle="Phrase in the passage"
            rightTitle="What it means"
            onDone={fin("map")}
            onMiss={(l) => st.miss("map", `Meaning of “${l}”`)}
          />
        </>
      ),
    },
    {
      id: "rel",
      title: "Flesh and Spirit",
      render: () => <WrittenResponse {...DEEP.noLaw} onDone={fin("rel")} />,
    },
  ];
  return (
    <Stepper steps={steps} doneIds={st.done} onStepDone={() => undefined} onAllDone={onComplete} />
  );
}
