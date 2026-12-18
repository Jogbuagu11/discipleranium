import { Check, Volume2 } from "lucide-react";
import { useState } from "react";

import { Btn, Feedback, Panel, Tag } from "@/components/game/ui";
import { VOCAB } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { checkSentence, type SentenceCheck } from "@/lib/progress";
import { sayOnce } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { useStage, type StageProps } from "./common";

export function Stage4({ onComplete }: StageProps) {
  const st = useStage(4);
  const { s, update } = st.g;
  const [cur, setCur] = useState(() => VOCAB.find((v) => !st.done.includes(v.id))?.id ?? "love");
  const w = VOCAB.find((v) => v.id === cur) ?? VOCAB[0];
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SentenceCheck | null>(null);
  const [showWebster, setShowWebster] = useState(false);
  if (!w) return null;
  const text = drafts[w.id] ?? s.sentences[w.id] ?? "";
  const all = VOCAB.every((v) => st.done.includes(v.id));
  const setText = (t: string) => {
    setDrafts({ ...drafts, [w.id]: t });
    setResult(null);
  };

  const check = () => {
    const r = checkSentence(w.word, w.forms, w.plain, text);
    setResult(r);
    if (r.ok) {
      sfx("correct");
      update((p) => ({ ...p, sentences: { ...p.sentences, [w.id]: text.trim() } }));
      st.mark(w.id, st.solved(w.id, 12, 0), "Original sentence written");
    } else {
      sfx("wrong");
      st.miss(w.id, `Writing a sentence with “${w.word.toLowerCase()}”`);
    }
  };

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
              setResult(null);
              setShowWebster(false);
            }}
            aria-current={v.id === cur}
            className={cn(
              "pop rounded-lg px-1 py-2 text-xs font-extrabold",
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

      <div key={w.id} className="animate-rise grid gap-4 lg:grid-cols-[1fr_20rem]">
        <Panel>
          <Tag className="bg-cyan text-ink">Word: {w.word}</Tag>
          <label htmlFor="sentence" className="mt-3 block text-lg font-semibold leading-snug">
            Write a sentence demonstrating {w.word.toLowerCase()} in a real-life situation.
          </label>
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Optional sentence starters
          </p>
          <div className="mt-1 flex flex-wrap gap-2">
            {w.starters.map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => setText(x.replace(/…$/, " "))}
                className="rounded-md border-2 border-dashed border-cyan px-2 py-1 text-left text-sm font-semibold text-cyan hover:bg-secondary"
              >
                {x}
              </button>
            ))}
          </div>
          <textarea
            id="sentence"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            spellCheck
            lang="en"
            placeholder="Your own sentence…"
            className="pop mt-3 w-full rounded-lg bg-paper p-3 text-lg text-paper-foreground placeholder:text-paper-foreground/50"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Btn variant="cyan" onClick={check} disabled={!text.trim()}>
              {st.done.includes(w.id) ? "Check my revision" : "Check my sentence"}
            </Btn>
            {s.settings.narration ? (
              <Btn
                variant="dark"
                size="sm"
                disabled={!text.trim()}
                onClick={() => sayOnce(text, s.settings.narrationRate)}
              >
                <Volume2 className="size-4" aria-hidden /> Read it back
              </Btn>
            ) : null}
            <span className="text-xs text-muted-foreground">
              Your browser underlines possible spelling mistakes as you type.
            </span>
          </div>
          {result && !result.ok ? (
            <Feedback tone="try" title="Almost — revise and check again">
              {result.issues.map((x) => (
                <p key={x}>• {x}</p>
              ))}
            </Feedback>
          ) : null}
          {result?.ok ? (
            <Feedback tone="good" title="Saved to your journal">
              Now be your own editor: does the situation in your sentence really show {w.short}? If
              not, revise it — you can check again as often as you like.
            </Feedback>
          ) : null}
        </Panel>

        <Panel className="bg-secondary">
          <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
            Definition reminder
          </p>
          <p className="mt-2 font-semibold leading-relaxed">{w.plain}</p>
          <Btn
            className="mt-3"
            size="sm"
            variant="dark"
            onClick={() => setShowWebster((v) => !v)}
            aria-expanded={showWebster}
          >
            {showWebster ? "Hide Webster's 1828" : "Show Webster's 1828"}
          </Btn>
          {showWebster ? (
            <div className="animate-pop-in mt-3 rounded-lg bg-paper p-3 font-serif text-sm leading-relaxed text-paper-foreground">
              {w.webster.senses.map((x) => (
                <p key={x.text} className="mb-1.5">
                  {x.text}
                </p>
              ))}
            </div>
          ) : null}
          <p className="mt-4 text-xs font-extrabold uppercase tracking-widest text-cyan">
            A strong sentence…
          </p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
            <li>shows a person in a specific situation</li>
            <li>makes the meaning clear without defining the word</li>
            <li>could not swap in a different fruit and still make sense</li>
          </ul>
        </Panel>
      </div>
      <p className="mt-4 text-sm font-bold text-cyan">{st.done.length} of 9 sentences written.</p>
      {all ? (
        <div className="mt-4 border-t-2 border-dashed border-border pt-5">
          <Btn variant="lime" size="lg" onClick={onComplete}>
            Complete this stage
          </Btn>
        </div>
      ) : null}
    </div>
  );
}
