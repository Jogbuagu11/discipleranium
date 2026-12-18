// Reusable activity components. Each one reports `onDone` once the student has worked through it,
// `onMiss` for a wrong try (so the journal can list tricky questions) and never blocks on a mistake.
import { ArrowDown, ArrowUp, Check } from "lucide-react";
import { useMemo, useState } from "react";

import { Btn, Feedback } from "@/components/game/ui";
import { sfx } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function shuffled<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const x = a[i] as T;
    a[i] = a[j] as T;
    a[j] = x;
  }
  return a;
}

type Common = { onDone: () => void; onMiss?: (label: string) => void };

/* ---------------------------- Match pairs ---------------------------- */
export function MatchPairs({
  pairs,
  leftTitle,
  rightTitle,
  onDone,
  onMiss,
}: Common & {
  pairs: { left: string; right: string }[];
  leftTitle: string;
  rightTitle: string;
}) {
  const rights = useMemo(() => shuffled(pairs.map((p) => p.right)), [pairs]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);

  const tryRight = (r: string) => {
    if (!sel) return;
    const pair = pairs.find((p) => p.left === sel);
    if (pair?.right === r) {
      sfx("correct");
      const next = [...matched, sel];
      setMatched(next);
      setSel(null);
      setWrong(null);
      if (next.length === pairs.length) onDone();
    } else {
      sfx("wrong");
      setWrong(r);
      onMiss?.(sel);
    }
  };
  const matchedRights = pairs.filter((p) => matched.includes(p.left)).map((p) => p.right);

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">
        Tap an item on the left, then its match on the right.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">{leftTitle}</p>
          {pairs.map((p) => {
            const done = matched.includes(p.left);
            return (
              <button
                key={p.left}
                type="button"
                disabled={done}
                aria-pressed={sel === p.left}
                onClick={() => {
                  sfx("pick");
                  setSel(p.left);
                  setWrong(null);
                }}
                className={cn(
                  "pop w-full rounded-lg px-3 py-2.5 text-left text-sm font-bold transition-colors",
                  done
                    ? "bg-lime text-ink"
                    : sel === p.left
                      ? "bg-amber text-ink"
                      : "bg-secondary hover:bg-accent",
                )}
              >
                {done ? <Check className="mr-1 inline size-4" aria-hidden /> : null}
                {p.left}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">{rightTitle}</p>
          {rights.map((r) => {
            const done = matchedRights.includes(r);
            return (
              <button
                key={r}
                type="button"
                disabled={done || !sel}
                onClick={() => tryRight(r)}
                className={cn(
                  "pop w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  done ? "bg-lime text-ink" : "bg-card hover:bg-accent",
                  wrong === r && "animate-shake bg-destructive/40",
                )}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>
      {wrong ? (
        <Feedback tone="try" title="Not a match">
          Read both sides again. Which meaning fits “{sel}” best?
        </Feedback>
      ) : null}
    </div>
  );
}

/* ---------------------------- Categorize ---------------------------- */
export function Categorize({
  items,
  categories,
  onDone,
  onMiss,
  missHelp,
}: Common & {
  items: { id: string; label: string; category: string }[];
  categories: { id: string; label: string }[];
  missHelp: string;
}) {
  const order = useMemo(() => shuffled(items), [items]);
  const [sel, setSel] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [wrong, setWrong] = useState(false);

  const drop = (cat: string, id: string | null) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    if (item.category === cat) {
      sfx("drop");
      const next = { ...placed, [item.id]: cat };
      setPlaced(next);
      setSel(null);
      setWrong(false);
      if (Object.keys(next).length === items.length) {
        sfx("correct");
        onDone();
      }
    } else {
      sfx("wrong");
      setWrong(true);
      onMiss?.(item.label);
    }
  };

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">
        Tap a card, then tap the box it belongs in — or drag it there.
      </p>
      <div className="mb-4 flex min-h-12 flex-wrap gap-2">
        {order
          .filter((i) => !placed[i.id])
          .map((i) => (
            <button
              key={i.id}
              type="button"
              draggable
              aria-pressed={sel === i.id}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", i.id);
                sfx("pick");
              }}
              onClick={() => {
                sfx("pick");
                setSel(i.id);
                setWrong(false);
              }}
              className={cn(
                "pop rounded-lg px-3 py-2 text-sm font-bold",
                sel === i.id ? "bg-amber text-ink" : "bg-secondary hover:bg-accent",
              )}
            >
              {i.label}
            </button>
          ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => drop(c.id, sel)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              drop(c.id, e.dataTransfer.getData("text/plain"));
            }}
            className="min-h-28 rounded-xl border-3 border-dashed border-cyan bg-surface p-3 text-left transition-colors hover:bg-secondary"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan">
              {c.label}
            </span>
            <span className="mt-2 flex flex-wrap gap-1.5">
              {items
                .filter((i) => placed[i.id] === c.id)
                .map((i) => (
                  <span
                    key={i.id}
                    className="animate-pop-in rounded-md border-2 border-ink bg-lime px-2 py-1 text-xs font-bold text-ink"
                  >
                    {i.label}
                  </span>
                ))}
            </span>
          </button>
        ))}
      </div>
      {wrong ? (
        <Feedback tone="try" title="That one belongs elsewhere">
          {missHelp}
        </Feedback>
      ) : null}
    </div>
  );
}

/* ----------------------------- Sequence ----------------------------- */
export function Sequence({
  items,
  explain,
  onDone,
  onMiss,
}: Common & { items: { id: string; label: string }[]; explain: string }) {
  const [order, setOrder] = useState(() => {
    let o = shuffled(items);
    if (o.every((x, i) => x.id === items[i]?.id)) o = [...o.slice(1), ...o.slice(0, 1)];
    return o;
  });
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState(false);

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    const a = order[i];
    const b = order[j];
    if (!a || !b) return;
    const next = [...order];
    next[i] = b;
    next[j] = a;
    sfx("drop");
    setOrder(next);
    setChecked(false);
  };
  const rightAt = (i: number) => order[i]?.id === items[i]?.id;
  const check = () => {
    setChecked(true);
    if (order.every((_, i) => rightAt(i))) {
      sfx("correct");
      setSolved(true);
      onDone();
    } else {
      sfx("wrong");
      onMiss?.("ordering");
    }
  };
  const correctCount = order.filter((_, i) => rightAt(i)).length;

  return (
    <div>
      <ol className="space-y-2">
        {order.map((it, i) => (
          <li
            key={it.id}
            className={cn(
              "pop flex items-center gap-2 rounded-lg p-2.5 text-sm font-medium",
              checked && rightAt(i) ? "bg-lime text-ink" : "bg-secondary",
            )}
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-ink text-xs font-extrabold text-foreground">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">{it.label}</span>
            {!solved ? (
              <span className="flex shrink-0 gap-1">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  aria-label={`Move “${it.label}” up`}
                  className="rounded-md border-2 border-ink bg-card p-1 text-card-foreground disabled:opacity-30"
                >
                  <ArrowUp className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  disabled={i === order.length - 1}
                  onClick={() => move(i, 1)}
                  aria-label={`Move “${it.label}” down`}
                  className="rounded-md border-2 border-ink bg-card p-1 text-card-foreground disabled:opacity-30"
                >
                  <ArrowDown className="size-4" aria-hidden />
                </button>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {!solved ? (
        <Btn className="mt-4" variant="cyan" onClick={check}>
          Check the order
        </Btn>
      ) : null}
      {checked && !solved ? (
        <Feedback tone="try" title={`${correctCount} of ${order.length} in the right place`}>
          The green ones are set. Re-read the passage and move the others.
        </Feedback>
      ) : null}
      {solved ? (
        <Feedback tone="good" title="Perfect order">
          {explain}
        </Feedback>
      ) : null}
    </div>
  );
}

/* ---------------------------- True / False ---------------------------- */
export function TrueFalse({
  statements,
  onDone,
  onMiss,
}: Common & { statements: { text: string; answer: boolean; explain: string }[] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const cur = statements[i];
  if (!cur) return null;
  const right = picked === cur.answer;
  const answer = (v: boolean) => {
    if (picked !== null) return;
    setPicked(v);
    if (v === cur.answer) sfx("correct");
    else {
      sfx("wrong");
      onMiss?.(cur.text);
    }
  };
  const next = () => {
    if (i + 1 >= statements.length) {
      onDone();
      return;
    }
    setI(i + 1);
    setPicked(null);
  };
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-cyan">
        Statement {i + 1} of {statements.length}
      </p>
      <p className="mt-2 text-lg font-semibold leading-snug">{cur.text}</p>
      <div className="mt-4 flex gap-3">
        <Btn
          variant={picked === true ? (right ? "lime" : "amber") : "dark"}
          disabled={picked !== null && picked !== true}
          onClick={() => answer(true)}
        >
          True
        </Btn>
        <Btn
          variant={picked === false ? (right ? "lime" : "amber") : "dark"}
          disabled={picked !== null && picked !== false}
          onClick={() => answer(false)}
        >
          False
        </Btn>
      </div>
      {picked !== null ? (
        <>
          <Feedback
            tone={right ? "good" : "try"}
            title={
              right ? "Correct" : `Actually, that statement is ${cur.answer ? "true" : "false"}`
            }
          >
            {cur.explain}
          </Feedback>
          <Btn className="mt-4" variant="cyan" onClick={next}>
            {i + 1 >= statements.length ? "Finish" : "Next statement"}
          </Btn>
        </>
      ) : null}
    </div>
  );
}

/* ---------------------------- Multi-select ---------------------------- */
export function MultiSelect({
  options,
  onDone,
  onMiss,
}: Common & { options: { label: string; correct: boolean; explain: string }[] }) {
  const [sel, setSel] = useState<string[]>([]);
  const [result, setResult] = useState<"none" | "wrong" | "right">("none");
  const toggle = (l: string) => {
    if (result === "right") return;
    sfx("tap");
    setResult("none");
    setSel((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));
  };
  const wrongPicks = options.filter((o) => !o.correct && sel.includes(o.label));
  const missing = options.filter((o) => o.correct && !sel.includes(o.label)).length;
  const check = () => {
    if (!wrongPicks.length && !missing) {
      sfx("correct");
      setResult("right");
      onDone();
    } else {
      sfx("wrong");
      setResult("wrong");
      onMiss?.("selection");
    }
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            role="checkbox"
            aria-checked={sel.includes(o.label)}
            onClick={() => toggle(o.label)}
            className={cn(
              "pop rounded-lg px-4 py-2.5 text-sm font-bold transition-colors",
              sel.includes(o.label)
                ? result === "right"
                  ? "bg-lime text-ink"
                  : "bg-amber text-ink"
                : "bg-secondary hover:bg-accent",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      {result !== "right" ? (
        <Btn className="mt-4" variant="cyan" disabled={!sel.length} onClick={check}>
          Check my selection
        </Btn>
      ) : null}
      {result === "wrong" ? (
        <Feedback tone="try" title="Not quite — look again">
          {wrongPicks.map((w) => (
            <p key={w.label}>
              <strong>{w.label}:</strong> {w.explain}
            </p>
          ))}
          {missing ? <p>You are still missing {missing}. Scan the verses once more.</p> : null}
        </Feedback>
      ) : null}
      {result === "right" ? (
        <Feedback tone="good" title="Exactly right">
          You found every one, and nothing extra.
        </Feedback>
      ) : null}
    </div>
  );
}

/* ----------------------------- Word hunt ----------------------------- */
export function WordHunt({
  text,
  targets,
  explain,
  onDone,
  onMiss,
}: Common & { text: string; targets: string[]; explain: string }) {
  const [found, setFound] = useState<string[]>([]);
  const [bad, setBad] = useState<number | null>(null);
  const tokens = useMemo(() => text.split(/(\s+)/), [text]);
  const tap = (tok: string, i: number) => {
    const w = tok.toLowerCase().replace(/[^a-z]/g, "");
    if (targets.includes(w)) {
      if (found.includes(w)) return;
      sfx("discover");
      const next = [...found, w];
      setFound(next);
      setBad(null);
      if (next.length === targets.length) onDone();
    } else {
      sfx("wrong");
      setBad(i);
      onMiss?.(w);
    }
  };
  const done = found.length === targets.length;
  return (
    <div>
      <div className="pop rounded-xl bg-paper p-4 font-serif text-xl leading-loose text-paper-foreground">
        {tokens.map((tok, i) => {
          if (/^\s+$/.test(tok)) return " ";
          const w = tok.toLowerCase().replace(/[^a-z]/g, "");
          const hit = found.includes(w);
          return (
            <button
              key={i}
              type="button"
              onClick={() => tap(tok, i)}
              className={cn(
                "rounded-sm px-0.5 transition-colors hover:bg-paper-mark",
                hit && "bg-lime font-bold",
                bad === i && "animate-shake bg-destructive/30",
              )}
            >
              {tok}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm font-bold text-cyan" aria-live="polite">
        {found.length} of {targets.length} found
      </p>
      {bad !== null && !done ? (
        <Feedback tone="try" title="That word isn't one of the nine">
          Look for the qualities Paul names, not the connecting words.
        </Feedback>
      ) : null}
      {done ? (
        <Feedback tone="good" title="All nine found">
          {explain}
        </Feedback>
      ) : null}
    </div>
  );
}
