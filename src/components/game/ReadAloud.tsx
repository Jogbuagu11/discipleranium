import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { useEffect, useMemo } from "react";

import type { Verse } from "@/data/scripture";
import { speechSupported, splitSentences, useNarrator } from "@/lib/speech";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

const RATES = [0.75, 1, 1.25, 1.5];

type Narrator = ReturnType<typeof useNarrator>;

/** Speaker button with pause, replay and speed. Pass `segments` to be told which one is being read. */
export function ReadAloudControls({
  narrator,
  segments,
  label,
  tone = "dark",
}: {
  narrator: Narrator;
  segments: string[];
  label: string;
  tone?: "dark" | "paper";
}) {
  const { s, setSettings } = useGame();
  if (!s.settings.narration) return null;
  const supported = speechSupported();
  const active = narrator.state !== "idle";
  const base = cn(
    "inline-flex items-center gap-1.5 rounded-md border-2 border-ink px-2.5 py-1 text-xs font-bold uppercase tracking-wide transition-colors",
    tone === "paper"
      ? "bg-paper-foreground text-paper hover:bg-primary"
      : "bg-secondary text-secondary-foreground hover:bg-accent",
  );
  const rate = s.settings.narrationRate;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {!active ? (
        <button
          type="button"
          className={base}
          disabled={!supported}
          onClick={() => narrator.play(segments)}
          aria-label={`Read aloud: ${label}`}
        >
          <Volume2 className="size-4" aria-hidden /> Listen
        </button>
      ) : (
        <>
          <button
            type="button"
            className={base}
            onClick={() => (narrator.state === "playing" ? narrator.pause() : narrator.resume())}
            aria-label={narrator.state === "playing" ? "Pause narration" : "Resume narration"}
          >
            {narrator.state === "playing" ? (
              <Pause className="size-4" aria-hidden />
            ) : (
              <Play className="size-4" aria-hidden />
            )}
            {narrator.state === "playing" ? "Pause" : "Resume"}
          </button>
          <button
            type="button"
            className={base}
            onClick={() => narrator.play(segments)}
            aria-label="Replay narration from the start"
          >
            <RotateCcw className="size-4" aria-hidden /> Replay
          </button>
        </>
      )}
      <button
        type="button"
        className={base}
        onClick={() => {
          const i = RATES.indexOf(rate);
          setSettings({ narrationRate: RATES[(i + 1) % RATES.length] ?? 1 });
        }}
        aria-label={`Narration speed ${rate} times. Change speed`}
      >
        {rate}×
      </button>
      {!supported ? (
        <span className="text-xs opacity-80">Read-aloud isn't available in this browser.</span>
      ) : null}
    </div>
  );
}

/** A paragraph that can be read aloud, highlighting each sentence as it is spoken. */
export function Narrated({
  text,
  className,
  label,
}: {
  text: string;
  className?: string;
  label?: string;
}) {
  const { s } = useGame();
  const narrator = useNarrator(s.settings.narrationRate);
  const parts = useMemo(() => splitSentences(text), [text]);
  return (
    <div className={className}>
      <p className="leading-relaxed">
        {parts.map((p, i) => (
          <span
            key={i}
            className={cn(
              "rounded-sm transition-colors",
              narrator.index === i && "bg-amber text-ink",
            )}
          >
            {p}{" "}
          </span>
        ))}
      </p>
      <div className="mt-2">
        <ReadAloudControls narrator={narrator} segments={parts} label={label ?? "this text"} />
      </div>
    </div>
  );
}

function escapeRe(x: string) {
  return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

type ScriptureProps = {
  reference: string;
  verses: Verse[];
  /** Words that open a meaning when tapped. Keys are lower-case. */
  glossary?: Record<string, string>;
  explored?: string[];
  onWord?: (key: string) => void;
  /** Turns each verse into a button. */
  onPickVerse?: (n: number) => void;
  pickedWrong?: number | null;
  pickedRight?: number | null;
  /** Search or highlighter term. */
  mark?: string;
  onActiveVerse?: (n: number | null) => void;
  className?: string;
};

/** KJV passage on a "paper" panel with synchronized narration that highlights the verse being read. */
export function Scripture({
  reference,
  verses,
  glossary,
  explored = [],
  onWord,
  onPickVerse,
  pickedWrong,
  pickedRight,
  mark,
  onActiveVerse,
  className,
}: ScriptureProps) {
  const { s } = useGame();
  const narrator = useNarrator(s.settings.narrationRate);
  const segments = useMemo(() => verses.map((v) => v.t), [verses]);
  const active = narrator.index >= 0 ? (verses[narrator.index]?.n ?? null) : null;

  useEffect(() => {
    onActiveVerse?.(active);
  }, [active, onActiveVerse]);

  const re = useMemo(() => {
    if (glossary) {
      const keys = Object.keys(glossary)
        .sort((a, b) => b.length - a.length)
        .map(escapeRe);
      return keys.length ? new RegExp(`\\b(${keys.join("|")})\\b`, "gi") : null;
    }
    const term = mark?.trim();
    return term && term.length > 1 ? new RegExp(`(${escapeRe(term)})`, "gi") : null;
  }, [glossary, mark]);

  const renderText = (t: string) => {
    if (!re) return t;
    return t.split(re).map((part, i) => {
      if (i % 2 === 0) return part;
      const key = part.toLowerCase();
      if (glossary && onWord) {
        return (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWord(key);
            }}
            className={cn(
              "rounded-sm px-0.5 font-bold underline decoration-2 underline-offset-4 transition-colors",
              explored.includes(key)
                ? "bg-lime/60 decoration-paper-foreground"
                : "bg-paper-mark decoration-primary hover:bg-amber",
            )}
          >
            {part}
          </button>
        );
      }
      return (
        <mark key={i} className="rounded-sm bg-amber px-0.5 font-bold text-ink">
          {part}
        </mark>
      );
    });
  };

  return (
    <div className={cn("pop rounded-xl bg-paper p-4 text-paper-foreground sm:p-6", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold uppercase tracking-widest">
          {reference} <span className="font-semibold opacity-70">· King James Version</span>
        </p>
        <ReadAloudControls narrator={narrator} segments={segments} label={reference} tone="paper" />
      </div>
      <div className="space-y-2 font-serif text-lg leading-relaxed sm:text-xl">
        {verses.map((v) => {
          const body = (
            <>
              <sup className="mr-1.5 font-sans text-xs font-extrabold text-primary">{v.n}</sup>
              {renderText(v.t)}
            </>
          );
          const cls = cn(
            "block w-full rounded-md px-2 py-1 text-left transition-colors",
            active === v.n && "bg-paper-mark",
            pickedRight === v.n && "bg-lime ring-3 ring-ink",
            pickedWrong === v.n && "animate-shake bg-destructive/25",
          );
          return onPickVerse ? (
            <button
              key={v.n}
              type="button"
              className={cn(cls, "hover:bg-paper-mark/70")}
              onClick={() => onPickVerse(v.n)}
              aria-label={`Verse ${v.n}: ${v.t}`}
            >
              {body}
            </button>
          ) : (
            <p key={v.n} className={cls}>
              {body}
            </p>
          );
        })}
      </div>
    </div>
  );
}
