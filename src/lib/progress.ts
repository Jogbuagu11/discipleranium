// Pure game rules: levels, streaks, unlocks and the sentence checker.
// Kept free of React and browser APIs so they can be unit-tested.

export const LEVELS = [
  { at: 0, title: "Seeker" },
  { at: 100, title: "Explorer" },
  { at: 250, title: "Investigator" },
  { at: 450, title: "Word Detective" },
  { at: 700, title: "Scholar" },
  { at: 1000, title: "Lorekeeper" },
  { at: 1400, title: "Sage" },
  { at: 1900, title: "Master Disciple" },
] as const;

export type LevelInfo = {
  level: number;
  title: string;
  into: number;
  span: number;
  pct: number;
  nextAt: number | null;
};

export function levelInfo(xp: number): LevelInfo {
  let idx = 0;
  LEVELS.forEach((l, i) => {
    if (xp >= l.at) idx = i;
  });
  const cur = LEVELS[idx] ?? LEVELS[0];
  const next = LEVELS[idx + 1];
  const span = next ? next.at - cur.at : 1;
  const into = next ? xp - cur.at : 1;
  return {
    level: idx + 1,
    title: cur.title,
    into,
    span,
    pct: Math.min(100, Math.round((into / span) * 100)),
    nextAt: next ? next.at : null,
  };
}

export function dayKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Streak after learning on `today`: same day keeps it, the next day adds one, a gap restarts at 1. */
export function nextStreak(lastActive: string | null, today: string, streak: number): number {
  if (!lastActive) return 1;
  if (lastActive === today) return Math.max(1, streak);
  const last = new Date(`${lastActive}T12:00:00`);
  const now = new Date(`${today}T12:00:00`);
  const days = Math.round((now.getTime() - last.getTime()) / 86_400_000);
  return days === 1 ? streak + 1 : 1;
}

/** A stage opens once the one before it is complete (stage 1 is always open). */
export function isStageUnlocked(done: number[], stage: number, unlockAll = false): boolean {
  if (unlockAll || stage <= 1) return true;
  return done.includes(stage - 1);
}

/** XP for an answer: wrong tries never subtract, a first-try answer earns a small bonus. */
export function xpForAnswer(base: number, wrongTries: number): number {
  return wrongTries === 0 ? base + Math.ceil(base * 0.25) : base;
}

function editDistance(a: string, b: string): number {
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0] ?? 0;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j] ?? 0;
      dp[j] = Math.min(
        (dp[j] ?? 0) + 1,
        (dp[j - 1] ?? 0) + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      prev = tmp;
    }
  }
  return dp[b.length] ?? 0;
}

const SITUATION_CUES = [
  "when",
  "because",
  "by",
  "even though",
  "although",
  "instead",
  "after",
  "while",
  "so",
  "but",
  "until",
  "before",
  "since",
  "as",
];

export type SentenceCheck = {
  ok: boolean;
  issues: string[];
  spelling: string | null;
};

/**
 * Rule-based check of a student's own sentence. It cannot judge meaning the way a teacher can,
 * but it refuses the shortcuts: a missing word, a bare definition, or a sentence with no situation.
 */
export function checkSentence(
  word: string,
  forms: string[],
  plainMeaning: string,
  text: string,
): SentenceCheck {
  const clean = text.trim();
  const lower = clean.toLowerCase();
  const tokens = lower.split(/[^a-z']+/).filter(Boolean);
  const issues: string[] = [];
  let spelling: string | null = null;

  const accepted = [word.toLowerCase(), ...forms.map((f) => f.toLowerCase())];
  const hasWord = tokens.some((t) => accepted.includes(t));
  if (!hasWord) {
    const near = tokens.find(
      (t) => t.length > 3 && accepted.some((a) => editDistance(t, a) <= (a.length > 6 ? 2 : 1)),
    );
    if (near) {
      spelling = `Check your spelling: "${near}" looks like it should be "${word.toLowerCase()}".`;
      issues.push(spelling);
    } else {
      issues.push(`Your sentence needs to use the word "${word.toLowerCase()}".`);
    }
  }

  if (tokens.length < 8) {
    issues.push("Add more detail — who is involved, and what happens? Aim for at least 8 words.");
  }

  const w = word.toLowerCase();
  if (new RegExp(`^(the word )?${w} (means|is when|is defined|is the)\\b`).test(lower)) {
    issues.push("Don't define the word — show a person living it out in a real situation.");
  }

  const meaningStart = plainMeaning.toLowerCase().split(/\s+/).slice(0, 5).join(" ");
  if (meaningStart.length > 12 && lower.includes(meaningStart)) {
    issues.push("That repeats the definition. Describe your own situation instead.");
  }

  const hasCue = SITUATION_CUES.some((c) => new RegExp(`\\b${c}\\b`).test(lower));
  if (tokens.length >= 8 && !hasCue) {
    issues.push(
      'Show the situation that calls for this quality. Try a word like "when", "because" or "even though".',
    );
  }

  return { ok: issues.length === 0, issues, spelling };
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
