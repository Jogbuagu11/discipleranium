// Read-aloud narration using the browser's built-in text-to-speech.
// One narration plays at a time across the whole app. Browser-only.
import { useCallback, useEffect, useRef, useState } from "react";

export type NarrationState = "idle" | "playing" | "paused";

let activeStop: (() => void) | null = null;

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => /en-GB|en_GB/.test(v.lang) && /Google|Daniel|Serena/.test(v.name)) ??
    voices.find((v) => v.lang.startsWith("en") && v.default) ??
    voices.find((v) => v.lang.startsWith("en")) ??
    null
  );
}

/** Say one short thing right away (pronunciations, captions). */
export function sayOnce(text: string, rate = 1) {
  if (!speechSupported()) return;
  activeStop?.();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate;
  const v = pickVoice();
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}

export function stopAllSpeech() {
  activeStop?.();
  if (speechSupported()) window.speechSynthesis.cancel();
}

/**
 * Narrates a list of segments (verses or sentences) one after another and reports which
 * segment is being spoken, so the page can highlight it. Supports pause, resume and replay.
 */
export function useNarrator(rate: number) {
  const [state, setState] = useState<NarrationState>("idle");
  const [index, setIndex] = useState(-1);
  const token = useRef(0);
  const segs = useRef<string[]>([]);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const stop = useCallback(() => {
    token.current++;
    if (speechSupported()) window.speechSynthesis.cancel();
    setState("idle");
    setIndex(-1);
  }, []);

  const speakFrom = useCallback((i: number, my: number) => {
    const text = segs.current[i];
    if (my !== token.current) return;
    if (text === undefined) {
      setState("idle");
      setIndex(-1);
      if (activeStop === stopRef.current) activeStop = null;
      return;
    }
    setIndex(i);
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rateRef.current;
    const v = pickVoice();
    if (v) u.voice = v;
    u.onend = () => speakFrom(i + 1, my);
    u.onerror = () => {
      if (my === token.current) {
        setState("idle");
        setIndex(-1);
      }
    };
    window.speechSynthesis.speak(u);
  }, []);

  const stopRef = useRef(stop);
  stopRef.current = stop;

  const play = useCallback(
    (segments: string[], from = 0) => {
      if (!speechSupported()) return;
      if (activeStop && activeStop !== stopRef.current) activeStop();
      window.speechSynthesis.cancel();
      const my = ++token.current;
      segs.current = segments;
      activeStop = stopRef.current;
      setState("playing");
      // Chrome drops speech queued in the same tick as cancel(); wait one frame.
      setTimeout(() => speakFrom(from, my), 60);
    },
    [speakFrom],
  );

  const pause = useCallback(() => {
    if (!speechSupported()) return;
    window.speechSynthesis.pause();
    setState("paused");
  }, []);

  const resume = useCallback(() => {
    if (!speechSupported()) return;
    window.speechSynthesis.resume();
    setState("playing");
  }, []);

  useEffect(
    () => () => {
      token.current++;
      if (activeStop === stopRef.current) {
        activeStop = null;
        if (speechSupported()) window.speechSynthesis.cancel();
      }
    },
    [],
  );

  return { state, index, play, pause, resume, stop };
}

export function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?;:]+[.!?;:]+["')\]]*|[^.!?;:]+$/g);
  return (parts ?? [text]).map((p) => p.trim()).filter(Boolean);
}
