import { Captions, Maximize, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Btn, Feedback } from "@/components/game/ui";
import { sfx } from "@/lib/audio";
import { sayOnce, stopAllSpeech } from "@/lib/speech";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";

export type ExplainerScene = { seconds: number; caption: string; art: ReactNode; bg: string };
export type Checkpoint = {
  afterScene: number;
  question: string;
  options: { label: string; correct: boolean; explain: string }[];
};

/**
 * Video-style player for animated explainers: play/pause, scrubbing, captions, transcript,
 * fullscreen and comprehension questions that pause playback at set points.
 * The scenes are animated in the browser and stand in for produced video.
 */
export function ExplainerPlayer({
  title,
  scenes,
  checkpoints,
  onDone,
}: {
  title: string;
  scenes: ExplainerScene[];
  checkpoints: Checkpoint[];
  onDone: () => void;
}) {
  const { s, setSettings } = useGame();
  const total = scenes.reduce((n, x) => n + x.seconds, 0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [answered, setAnswered] = useState<number[]>([]);
  const [question, setQuestion] = useState<Checkpoint | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [transcript, setTranscript] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const spoken = useRef(-1);

  let acc = 0;
  let idx = 0;
  const starts = scenes.map((sc) => {
    const st = acc;
    acc += sc.seconds;
    return st;
  });
  starts.forEach((st, i) => {
    if (t >= st) idx = i;
  });
  const scene = scenes[idx];

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => Math.min(total, v + 0.1)), 100);
    return () => clearInterval(id);
  }, [playing, total]);

  // Narrate each scene's caption once as it begins.
  useEffect(() => {
    if (playing && spoken.current !== idx && s.settings.narration && scene) {
      spoken.current = idx;
      sayOnce(scene.caption, s.settings.narrationRate);
    }
  }, [idx, playing, s.settings.narration, s.settings.narrationRate, scene]);

  // Pause for a question when a scene with a checkpoint ends.
  useEffect(() => {
    const cp = checkpoints.find(
      (c) =>
        !answered.includes(c.afterScene) &&
        t >= (starts[c.afterScene] ?? 0) + (scenes[c.afterScene]?.seconds ?? 0) - 0.05,
    );
    if (cp && !question) {
      setPlaying(false);
      setQuestion(cp);
    } else if (t >= total && !finished && !cp && !question) {
      setPlaying(false);
      setFinished(true);
      onDone();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  useEffect(() => () => stopAllSpeech(), []);

  const toggle = () => {
    if (question) return;
    if (t >= total) {
      setT(0);
      spoken.current = -1;
    }
    if (playing) stopAllSpeech();
    else spoken.current = -1;
    setPlaying(!playing);
  };
  const fmt = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;

  return (
    <div>
      <div ref={box} className="pop-lg relative overflow-hidden rounded-xl bg-ink">
        <div
          className={cn(
            "relative flex aspect-video items-center justify-center overflow-hidden",
            scene?.bg,
          )}
        >
          <div key={idx} className="animate-pop-in flex size-full items-center justify-center p-6">
            {scene?.art}
          </div>
          {s.settings.captions && scene ? (
            <p className="absolute inset-x-3 bottom-3 mx-auto max-w-2xl rounded-md bg-ink/85 px-3 py-2 text-center text-sm font-semibold text-foreground sm:text-base">
              {scene.caption}
            </p>
          ) : null}
          {question ? (
            <div className="absolute inset-0 flex items-center justify-center overflow-y-auto bg-ink/90 p-4">
              <div className="w-full max-w-lg">
                <p className="text-xs font-bold uppercase tracking-widest text-amber">
                  Checkpoint question
                </p>
                <p className="mt-1 text-lg font-bold">{question.question}</p>
                <div className="mt-3 grid gap-2">
                  {question.options.map((o) => (
                    <Btn
                      key={o.label}
                      variant={wrong === o.label ? "amber" : "dark"}
                      className="justify-start text-left normal-case"
                      onClick={() => {
                        if (o.correct) {
                          sfx("correct");
                          setAnswered([...answered, question.afterScene]);
                          setQuestion(null);
                          setWrong(null);
                          setPlaying(true);
                        } else {
                          sfx("wrong");
                          setWrong(o.label);
                        }
                      }}
                    >
                      {o.label}
                    </Btn>
                  ))}
                </div>
                {wrong ? (
                  <Feedback tone="try" title="Think again">
                    {question.options.find((o) => o.label === wrong)?.explain}
                  </Feedback>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2 bg-ink p-2.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="rounded-md bg-primary p-2 text-primary-foreground"
          >
            {playing ? (
              <Pause className="size-5" aria-hidden />
            ) : (
              <Play className="size-5" aria-hidden />
            )}
          </button>
          <button
            type="button"
            aria-label="Restart"
            className="rounded-md bg-secondary p-2"
            onClick={() => {
              stopAllSpeech();
              spoken.current = -1;
              setT(0);
              setPlaying(true);
            }}
          >
            <RotateCcw className="size-5" aria-hidden />
          </button>
          <input
            type="range"
            min={0}
            max={total}
            step={0.1}
            value={t}
            aria-label="Seek"
            onChange={(e) => {
              const v = Number(e.target.value);
              const cap = checkpoints.find((c) => !answered.includes(c.afterScene));
              const limit = cap
                ? (starts[cap.afterScene] ?? 0) + (scenes[cap.afterScene]?.seconds ?? 0)
                : total;
              spoken.current = -1;
              setT(Math.min(v, limit));
            }}
            className="h-2 min-w-24 flex-1 accent-(--lime)"
          />
          <span className="text-xs font-bold tabular-nums">
            {fmt(t)} / {fmt(total)}
          </span>
          <button
            type="button"
            aria-label="Captions"
            aria-pressed={s.settings.captions}
            onClick={() => setSettings({ captions: !s.settings.captions })}
            className={cn(
              "rounded-md p-2",
              s.settings.captions ? "bg-lime text-ink" : "bg-secondary",
            )}
          >
            <Captions className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Fullscreen"
            className="rounded-md bg-secondary p-2"
            onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
              else void box.current?.requestFullscreen?.();
            }}
          >
            <Maximize className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <p className="text-sm font-bold">{title}</p>
        <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
          Demo animation — stands in for a produced video
        </span>
        <button
          type="button"
          className="text-xs font-bold text-cyan underline"
          onClick={() => setTranscript((v) => !v)}
        >
          {transcript ? "Hide transcript" : "Show transcript"}
        </button>
      </div>
      {transcript ? (
        <ol className="mt-2 list-decimal space-y-1 rounded-lg bg-surface p-4 pl-8 text-sm leading-relaxed">
          {scenes.map((sc) => (
            <li key={sc.caption}>{sc.caption}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
