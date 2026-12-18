import { Lightbulb } from "lucide-react";
import { useState } from "react";

import { ReadAloudControls } from "@/components/game/ReadAloud";
import { Btn, Feedback } from "@/components/game/ui";
import type { Blank, ParagraphPart } from "@/data/lesson1";
import { sfx } from "@/lib/audio";
import { useNarrator } from "@/lib/speech";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

/**
 * Paragraph with gaps and a word bank. Words can be dragged into a gap, or tapped and then
 * placed with a second tap (also works with the keyboard). A wrong word is explained, not just refused.
 */
export function FillBlank({
  parts,
  bank,
  describe,
  onBlank,
  onMiss,
  onDone,
}: {
  parts: ParagraphPart[];
  bank: string[];
  describe: (word: string) => string;
  onBlank?: (blank: Blank, wrongTries: number) => void;
  onMiss?: (blank: Blank) => void;
  onDone: () => void;
}) {
  const { s } = useGame();
  const narrator = useNarrator(s.settings.narrationRate);
  const blanks = parts.filter((p): p is Blank => typeof p !== "string");
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [tries, setTries] = useState<Record<string, number>>({});
  const [note, setNote] = useState<{
    tone: "good" | "try" | "info";
    title: string;
    body: string;
  } | null>(null);
  const [shake, setShake] = useState<string | null>(null);

  const attempt = (blank: Blank, word: string | null) => {
    if (!word || placed[blank.id]) return;
    if (word === blank.answer) {
      sfx("correct");
      const next = { ...placed, [blank.id]: word };
      setPlaced(next);
      setSel(null);
      setShake(null);
      setNote({ tone: "good", title: `${word} fits`, body: blank.why });
      onBlank?.(blank, tries[blank.id] ?? 0);
      if (Object.keys(next).length === blanks.length) onDone();
    } else {
      sfx("wrong");
      const n = (tries[blank.id] ?? 0) + 1;
      setTries({ ...tries, [blank.id]: n });
      setShake(blank.id);
      onMiss?.(blank);
      setNote({
        tone: "try",
        title: `“${word}” doesn't fit this gap`,
        body: `${word} is about ${describe(word)}. This gap needs something different. ${n >= 2 ? blank.why : `Clue: ${blank.hint}`}`,
      });
    }
  };

  const speech = parts.map((p) => (typeof p === "string" ? p : (placed[p.id] ?? "blank"))).join("");
  const firstOpen = blanks.find((b) => !placed[b.id]);

  return (
    <div>
      <div className="pop rounded-xl bg-paper p-4 text-lg leading-loose text-paper-foreground sm:p-6 sm:text-xl">
        {parts.map((p, i) =>
          typeof p === "string" ? (
            <span key={i}>{p}</span>
          ) : placed[p.id] ? (
            <span
              key={p.id}
              className="animate-pop-in mx-1 inline-block rounded-md border-2 border-ink bg-lime px-2 font-extrabold text-ink"
            >
              {placed[p.id]}
            </span>
          ) : (
            <button
              key={p.id}
              type="button"
              onClick={() => attempt(p, sel)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                attempt(p, e.dataTransfer.getData("text/plain"));
              }}
              aria-label={sel ? `Place ${sel} in this gap` : "Empty gap. Choose a word first."}
              className={cn(
                "mx-1 inline-block min-w-28 rounded-md border-3 border-dashed border-primary bg-paper-mark/60 px-3 align-baseline text-base font-bold text-primary",
                shake === p.id && "animate-shake",
                sel && "bg-amber/70",
              )}
            >
              {sel ? "drop here" : "?"}
            </button>
          ),
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <ReadAloudControls narrator={narrator} segments={[speech]} label="the paragraph" />
        {firstOpen ? (
          <button
            type="button"
            onClick={() =>
              setNote({ tone: "info", title: "Hint for the next gap", body: firstOpen.hint })
            }
            className="inline-flex items-center gap-1.5 rounded-md border-2 border-ink bg-secondary px-2.5 py-1 text-xs font-bold uppercase tracking-wide hover:bg-accent"
          >
            <Lightbulb className="size-4" aria-hidden /> Hint
          </button>
        ) : null}
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-cyan">
        Word bank — drag a word, or tap it and then tap a gap
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {bank.map((w) => {
          const used = Object.values(placed).includes(w);
          return (
            <Btn
              key={w}
              size="sm"
              variant={sel === w ? "amber" : "dark"}
              disabled={used}
              draggable={!used}
              aria-pressed={sel === w}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", w);
                sfx("pick");
              }}
              onClick={() => {
                sfx("pick");
                setSel(sel === w ? null : w);
              }}
              className="normal-case"
            >
              {w}
            </Btn>
          );
        })}
      </div>
      {note ? (
        <Feedback tone={note.tone} title={note.title}>
          {note.body}
        </Feedback>
      ) : null}
    </div>
  );
}
