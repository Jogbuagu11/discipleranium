import { FillBlank } from "@/components/activities/FillBlank";
import { Tag } from "@/components/game/ui";
import { PARAGRAPHS, vocab, WORD_BANK } from "@/data/lesson1";
import { Stepper, useStage, type StageProps, type Step } from "./common";

export const describeWord = (w: string) => vocab(w)?.short ?? "a different quality";

export function Stage3({ onComplete }: StageProps) {
  const st = useStage(3);
  const steps: Step[] = PARAGRAPHS.map((p, i) => ({
    id: p.id,
    title: `Paragraph ${i + 1}`,
    render: (finish) => (
      <div>
        <Tag className="mb-3 bg-amber text-ink">Difficulty: {p.level}</Tag>
        <FillBlank
          parts={p.parts}
          bank={WORD_BANK}
          describe={describeWord}
          onMiss={(b) => st.miss(b.id, `Paragraph gap: ${b.hint}`)}
          onBlank={(b, tries) => st.mark(b.id, st.solved(b.id, 6, tries), "Word placed")}
          onDone={() => {
            finish();
            st.mark(p.id);
          }}
        />
      </div>
    ),
  }));
  return (
    <Stepper steps={steps} doneIds={st.done} onStepDone={() => undefined} onAllDone={onComplete} />
  );
}
