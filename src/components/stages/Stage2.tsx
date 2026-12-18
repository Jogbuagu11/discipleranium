import { BookmarkCheck, BookmarkPlus, Check, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";

import { shuffled } from "@/components/activities/basic";
import { Narrated } from "@/components/game/ReadAloud";
import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { VOCAB, type VocabWord } from "@/data/lesson1";
import { passageText } from "@/data/scripture";
import { sfx } from "@/lib/audio";
import { sayOnce } from "@/lib/speech";
import { useGame } from "@/lib/store";
import { ReadAloudControls } from "@/components/game/ReadAloud";
import { useNarrator } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { useStage, type StageProps } from "./common";

/** Full study card for one vocabulary word. Reused by the vocabulary collection page. */
export function WordCard({ w }: { w: VocabWord }) {
  const { s, toggleVocab } = useGame();
  const saved = s.savedVocab.includes(w.id);
  const defNarrator = useNarrator(s.settings.narrationRate);
  const examplesNarrator = useNarrator(s.settings.narrationRate);
  const refsNarrator = useNarrator(s.settings.narrationRate);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-5xl text-lesson text-outline">{w.word}</h3>
        <Btn
          size="sm"
          variant="dark"
          onClick={() => sayOnce(w.word, 0.85)}
          aria-label={`Hear how to say ${w.word}`}
        >
          <Volume2 className="size-4" aria-hidden /> {w.say}
        </Btn>
        <Tag title="Greek word in Galatians 5">
          {w.greek.script} · {w.greek.translit}
        </Tag>
        <Btn
          size="sm"
          variant={saved ? "lime" : "amber"}
          onClick={() => toggleVocab(w.id)}
          aria-pressed={saved}
        >
          {saved ? (
            <BookmarkCheck className="size-4" aria-hidden />
          ) : (
            <BookmarkPlus className="size-4" aria-hidden />
          )}
          {saved ? "In my collection" : "Save to my collection"}
        </Btn>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="pop rounded-xl bg-paper p-4 text-paper-foreground">
          <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
            Webster's 1828 Dictionary — original definition
          </p>
          <p className="mt-2 font-serif text-lg font-bold">
            {w.webster.headword}, <em className="font-normal">{w.webster.pos}</em>
          </p>
          <div className="mt-1 space-y-2 font-serif leading-relaxed">
            {w.webster.senses.map((x) => (
              <p key={x.text}>
                {x.label ? <strong>{x.label}. </strong> : null}
                {x.text}
              </p>
            ))}
          </div>
          <div className="mt-2">
            <ReadAloudControls
              narrator={defNarrator}
              segments={w.webster.senses.map((x) => x.text)}
              label={`Webster's definition of ${w.word}`}
              tone="paper"
            />
          </div>
          {w.webster.note ? (
            <p className="mt-2 text-xs italic opacity-75">{w.webster.note}</p>
          ) : null}
        </div>
        <Panel className="bg-secondary">
          <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
            In plain words — our explanation
          </p>
          <Narrated
            className="mt-2 text-lg font-semibold"
            text={w.plain}
            label={`the meaning of ${w.word}`}
          />
          <p className="mt-4 text-xs font-extrabold uppercase tracking-widest text-cyan">
            Example sentences
          </p>
          <ul className="mt-1 space-y-1.5">
            {w.examples.map((e) => (
              <li key={e} className="border-l-4 border-amber pl-3 italic">
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-2">
            <ReadAloudControls
              narrator={examplesNarrator}
              segments={w.examples}
              label="the example sentences"
            />
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
            Cross-references (KJV)
          </p>
          <div className="mt-2 space-y-3">
            {w.refs.map((r) => (
              <div key={r}>
                <p className="text-sm font-extrabold text-amber">{r}</p>
                <p className="font-serif leading-relaxed">{passageText(r)}</p>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <ReadAloudControls
              narrator={refsNarrator}
              segments={w.refs.map((r) => passageText(r))}
              label="the cross-references"
            />
          </div>
        </Panel>
        <Panel className="halftone bg-accent">
          <p className="text-xs font-extrabold uppercase tracking-widest text-lime">
            Real life — {w.scenario.title}
          </p>
          <Narrated
            className="mt-2 text-base font-medium"
            text={w.scenario.text}
            label="the real-life scenario"
          />
        </Panel>
      </div>
    </div>
  );
}

function Check2({
  w,
  onRight,
  onWrong,
}: {
  w: VocabWord;
  onRight: (tries: number) => void;
  onWrong: () => void;
}) {
  const opts = useMemo(
    () =>
      shuffled([
        { t: w.check.right, ok: true },
        { t: w.check.wrong, ok: false },
      ]),
    [w],
  );
  const [state, setState] = useState<"open" | "wrong" | "right">("open");
  return (
    <Panel>
      <Tag className="mb-3 bg-cyan text-ink">Discovery check</Tag>
      <p className="text-lg font-semibold">
        Which sentence uses “{w.word.toLowerCase()}” correctly?
      </p>
      <div className="mt-3 grid gap-2">
        {opts.map((o) => (
          <Btn
            key={o.t}
            variant="dark"
            className="justify-start text-left font-semibold normal-case"
            disabled={state === "right"}
            onClick={() => {
              if (o.ok) {
                sfx("discover");
                onRight(state === "wrong" ? 1 : 0);
                setState("right");
              } else {
                sfx("wrong");
                setState("wrong");
                onWrong();
              }
            }}
          >
            {o.t}
          </Btn>
        ))}
      </div>
      {state === "wrong" ? (
        <Feedback tone="try" title="Look again">
          {w.check.why} Re-read the plain explanation above and try the other sentence.
        </Feedback>
      ) : null}
      {state === "right" ? (
        <Feedback tone="good" title={`${w.word} discovered`}>
          {w.check.why}
        </Feedback>
      ) : null}
    </Panel>
  );
}

export function Stage2({ onComplete }: StageProps) {
  const st = useStage(2);
  const [cur, setCur] = useState(() => VOCAB.find((v) => !st.done.includes(v.id))?.id ?? "love");
  const w = VOCAB.find((v) => v.id === cur) ?? VOCAB[0];
  const all = VOCAB.every((v) => st.done.includes(v.id));
  if (!w) return null;
  return (
    <div>
      <div className="mb-5 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {VOCAB.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => {
              sfx("tap");
              setCur(v.id);
            }}
            aria-current={v.id === cur}
            className={cn(
              "pop rounded-lg px-1 py-2 text-xs font-extrabold transition-colors",
              v.id === cur
                ? "bg-amber text-ink"
                : st.done.includes(v.id)
                  ? "bg-lime text-ink"
                  : "bg-secondary hover:bg-accent",
            )}
          >
            {st.done.includes(v.id) ? (
              <Check className="mx-auto mb-0.5 size-4" aria-hidden />
            ) : null}
            {v.word}
          </button>
        ))}
      </div>
      <p className="mb-4 text-sm font-bold text-cyan">
        {st.done.length} of 9 words discovered. Study each card, then pass its discovery check.
      </p>
      <div key={w.id} className="animate-rise space-y-4">
        <WordCard w={w} />
        {st.done.includes(w.id) ? (
          <Feedback tone="good" title={`${w.word} is discovered`}>
            Pick another word above{all ? " — or complete the stage below." : "."}
          </Feedback>
        ) : (
          <Check2
            w={w}
            onWrong={() => st.miss(w.id, `Using “${w.word.toLowerCase()}” correctly`)}
            onRight={(t) => st.mark(w.id, st.solved(w.id, 7, t), `${w.word} discovered`)}
          />
        )}
      </div>
      {all ? (
        <div className="mt-6 border-t-2 border-dashed border-border pt-5">
          <Btn variant="lime" size="lg" onClick={onComplete}>
            Complete this stage
          </Btn>
        </div>
      ) : null}
    </div>
  );
}
