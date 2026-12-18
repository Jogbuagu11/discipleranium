import { useState } from "react";

import { Btn, Feedback } from "@/components/game/ui";
import { sfx } from "@/lib/audio";
import { wordCount } from "@/lib/progress";
import { sayOnce } from "@/lib/speech";
import { useGame } from "@/lib/store";

/** Open-ended written answer. Saved to the journal; the student compares it with guiding ideas and may revise. */
export function WrittenResponse({
  id,
  prompt,
  hints,
  ideas,
  minWords = 12,
  onDone,
}: {
  id: string;
  prompt: string;
  hints: string[];
  ideas: string[];
  minWords?: number;
  onDone: () => void;
}) {
  const { s, saveResponse } = useGame();
  const saved = s.responses[id]?.text ?? "";
  const [text, setText] = useState(saved);
  const [showHints, setShowHints] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [short, setShort] = useState(false);
  const n = wordCount(text);

  const submit = () => {
    if (n < minWords) {
      sfx("wrong");
      setShort(true);
      return;
    }
    setShort(false);
    saveResponse(id, prompt, text.trim());
    sfx("correct");
    if (!submitted) onDone();
    setSubmitted(true);
  };

  return (
    <div>
      <label htmlFor={id} className="text-lg font-semibold leading-snug">
        {prompt}
      </label>
      <textarea
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        spellCheck
        placeholder="Write your thinking here…"
        className="pop mt-3 w-full rounded-lg bg-paper p-3 text-base text-paper-foreground placeholder:text-paper-foreground/50"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Btn variant="cyan" onClick={submit}>
          {submitted ? "Save my revision" : "Submit my answer"}
        </Btn>
        <Btn variant="dark" size="sm" onClick={() => setShowHints((v) => !v)}>
          {showHints ? "Hide hints" : "I need a hint"}
        </Btn>
        {s.settings.narration ? (
          <Btn
            variant="dark"
            size="sm"
            onClick={() => sayOnce(text || prompt, s.settings.narrationRate)}
          >
            Read it back to me
          </Btn>
        ) : null}
        <span className="text-xs font-bold text-muted-foreground">{n} words</span>
      </div>
      {showHints ? (
        <Feedback tone="info" title="Think about this">
          {hints.map((h) => (
            <p key={h}>• {h}</p>
          ))}
        </Feedback>
      ) : null}
      {short ? (
        <Feedback tone="try" title="Say a little more">
          Explain your reasoning in at least {minWords} words. A reason usually needs a “because”.
        </Feedback>
      ) : null}
      {submitted ? (
        <Feedback tone="good" title="Saved to your journal">
          <p>
            Compare your answer with these ideas. Did you include any of them? You can revise and
            save again.
          </p>
          {ideas.map((x) => (
            <p key={x}>• {x}</p>
          ))}
        </Feedback>
      ) : null}
    </div>
  );
}
