import { useState } from "react";

import { ScriptureLineup } from "@/components/activities/ScriptureLineup";
import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { CASES, type DetectiveCase } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { wordCount } from "@/lib/progress";
import { Stepper, useStage, type StageProps, type Step } from "./common";

function Case({
  c,
  onSolved,
  onMiss,
  onExplained,
}: {
  c: DetectiveCase;
  onSolved: (tries: number) => void;
  onMiss: () => void;
  onExplained: (text: string) => void;
}) {
  const [found, setFound] = useState(false);
  const [text, setText] = useState("");
  const [short, setShort] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="space-y-4">
      <Panel className="bg-accent">
        <Tag className="bg-amber text-ink">Case file</Tag>
        <p className="mt-2 text-2xl font-extrabold">
          Find the Scripture containing the word “{c.word}”.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Four passages are in the lineup. Search them, highlight them, listen to them — then make
          your call.
        </p>
      </Panel>
      <ScriptureLineup
        word={c.word}
        target={c.target}
        decoys={c.decoys}
        nearMiss={c.nearMiss}
        onMiss={onMiss}
        onFound={(t) => {
          setFound(true);
          onSolved(t);
        }}
      />
      {found ? (
        <Panel className="animate-pop-in">
          <Feedback tone="good" title={`Case cracked: ${c.target}`}>
            {c.context} This verse has been added to your saved Scriptures.
          </Feedback>
          <label htmlFor={`ex-${c.word}`} className="mt-5 block text-lg font-semibold leading-snug">
            In your own words: how does “{c.word}” relate to the meaning of {c.target}?
          </label>
          <textarea
            id={`ex-${c.word}`}
            rows={3}
            spellCheck
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="pop mt-2 w-full rounded-lg bg-paper p-3 text-paper-foreground"
            placeholder="Explain the connection…"
          />
          <Btn
            className="mt-2"
            variant="cyan"
            onClick={() => {
              if (wordCount(text) < 8) {
                sfx("wrong");
                setShort(true);
                return;
              }
              setShort(false);
              setSent(true);
              sfx("correct");
              onExplained(text.trim());
            }}
          >
            {sent ? "Save my revision" : "File my report"}
          </Btn>
          {short ? (
            <Feedback tone="try" title="Give a fuller report">
              Use at least 8 words. What is the verse saying, and what part does “{c.word}” play in
              it?
            </Feedback>
          ) : null}
          {sent ? (
            <Feedback tone="good" title="Report filed">
              Your explanation is saved in your journal.
            </Feedback>
          ) : null}
        </Panel>
      ) : null}
    </div>
  );
}

export function Stage5({ onComplete }: StageProps) {
  const st = useStage(5);
  const steps: Step[] = CASES.map((c, i) => ({
    id: c.word,
    title: `Case ${i + 1} of ${CASES.length}`,
    render: () => (
      <Case
        c={c}
        onMiss={() => st.miss(c.word, `Finding “${c.word}” in Scripture`)}
        onSolved={(t) => {
          st.g.saveScripture(c.target);
          st.mark(`${c.word}:found`, st.solved(c.word, 10, t), "Biblical discovery points");
        }}
        onExplained={(text) => {
          st.g.saveResponse(
            `detective-${c.word}`,
            `How does “${c.word}” relate to the meaning of ${c.target}?`,
            text,
          );
          st.mark(c.word, 5, "Report filed");
        }}
      />
    ),
  }));
  return (
    <Stepper steps={steps} doneIds={st.done} onStepDone={() => undefined} onAllDone={onComplete} />
  );
}
