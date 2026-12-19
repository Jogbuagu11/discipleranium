// Game progress: localStorage with optional cloud sync when signed in.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import { LESSONS } from "@/data/lessons";
import { configureAudio, sfx } from "./audio";
import { useAuth } from "./auth";
import { dayKey, levelInfo, nextStreak } from "./progress";
import { loadCloudProgress, saveCloudProgress, syncProfile } from "./sync";

export type Settings = {
  textSize: "m" | "l" | "xl";
  reducedMotion: boolean;
  highContrast: boolean;
  captions: boolean;
  narration: boolean;
  narrationRate: number;
  music: boolean;
  musicVolume: number;
  sfx: boolean;
  sfxVolume: number;
  unlockAll: boolean;
};

export type Struggle = {
  id: string;
  label: string;
  lessonId: string;
  stage: number;
  misses: number;
  resolved: boolean;
};
export type SavedResponse = { prompt: string; text: string; date: string };

export type GameState = {
  onboarded: boolean;
  name: string;
  avatar: string;
  color: string;
  xp: number;
  streak: number;
  lastActive: string | null;
  stagesDone: Record<string, number[]>;
  items: Record<string, string[]>;
  savedVocab: string[];
  practiced: Record<string, number>;
  savedScriptures: string[];
  sentences: Record<string, string>;
  responses: Record<string, SavedResponse>;
  reflections: { id: string; text: string; date: string }[];
  discoveries: string[];
  struggles: Struggle[];
  achievements: { id: string; date: string }[];
  artifacts: string[];
  dailyDone: string | null;
  settings: Settings;
};

export const DEFAULT_STATE: GameState = {
  onboarded: false,
  name: "Explorer",
  avatar: "Zap",
  color: "primary",
  xp: 0,
  streak: 0,
  lastActive: null,
  stagesDone: {},
  items: {},
  savedVocab: [],
  practiced: {},
  savedScriptures: [],
  sentences: {},
  responses: {},
  reflections: [],
  discoveries: [],
  struggles: [],
  achievements: [],
  artifacts: [],
  dailyDone: null,
  settings: {
    textSize: "m",
    reducedMotion: false,
    highContrast: false,
    captions: true,
    narration: true,
    narrationRate: 1,
    music: false,
    musicVolume: 0.4,
    sfx: true,
    sfxVolume: 0.7,
    unlockAll: false,
  },
};

export const ACHIEVEMENTS: {
  id: string;
  name: string;
  desc: string;
  icon: string;
  test: (s: GameState) => boolean;
}[] = [
  {
    id: "first-steps",
    name: "First Steps",
    desc: "Finish Scripture Exploration.",
    icon: "Footprints",
    test: (s) => stageDone(s, 1),
  },
  {
    id: "full-basket",
    name: "Full Basket",
    desc: "Discover all nine words.",
    icon: "Apple",
    test: (s) => stageDone(s, 2),
  },
  {
    id: "word-collector",
    name: "Word Collector",
    desc: "Save 5 words to your collection.",
    icon: "BookMarked",
    test: (s) => s.savedVocab.length >= 5,
  },
  {
    id: "gap-filler",
    name: "Gap Filler",
    desc: "Complete every paragraph.",
    icon: "Puzzle",
    test: (s) => stageDone(s, 3),
  },
  {
    id: "wordsmith",
    name: "Wordsmith",
    desc: "Write a sentence for all nine words.",
    icon: "PenLine",
    test: (s) => stageDone(s, 4),
  },
  {
    id: "sleuth",
    name: "Scripture Sleuth",
    desc: "Crack all nine detective cases.",
    icon: "Search",
    test: (s) => stageDone(s, 5),
  },
  {
    id: "wise-choices",
    name: "Wise Choices",
    desc: "Finish the real-world challenges.",
    icon: "Compass",
    test: (s) => stageDone(s, 6),
  },
  {
    id: "deep-roots",
    name: "Deep Roots",
    desc: "Finish the deeper investigation.",
    icon: "Sprout",
    test: (s) => stageDone(s, 7),
  },
  {
    id: "polymath",
    name: "Polymath",
    desc: "Make all four academic discoveries.",
    icon: "GraduationCap",
    test: (s) => stageDone(s, 8),
  },
  {
    id: "orchard-champion",
    name: "Orchard Champion",
    desc: "Complete Lesson One.",
    icon: "Trophy",
    test: (s) => stageDone(s, 9),
  },
  {
    id: "bounce-back",
    name: "Bounce Back",
    desc: "Get a question right after missing it.",
    icon: "RefreshCw",
    test: (s) => s.struggles.some((x) => x.resolved),
  },
  {
    id: "thinker",
    name: "Deep Thinker",
    desc: "Write a personal reflection.",
    icon: "Lightbulb",
    test: (s) => s.reflections.length >= 1,
  },
  {
    id: "streak-3",
    name: "On a Roll",
    desc: "Learn three days in a row.",
    icon: "Flame",
    test: (s) => s.streak >= 3,
  },
  {
    id: "level-3",
    name: "Rising Investigator",
    desc: "Reach level 3.",
    icon: "Star",
    test: (s) => levelInfo(s.xp).level >= 3,
  },
];

function stageDone(s: GameState, n: number): boolean {
  return (s.stagesDone["fruit-of-the-spirit"] ?? []).includes(n);
}

type Ctx = {
  s: GameState;
  hydrated: boolean;
  update: (fn: (s: GameState) => GameState) => void;
  addXp: (n: number, why?: string) => void;
  /** Marks one activity item done. XP is granted only the first time. Returns true if it was new. */
  markItem: (key: string, id: string, xp?: number, why?: string) => boolean;
  itemsDone: (key: string) => string[];
  completeStage: (lessonId: string, stage: number) => void;
  toggleVocab: (id: string) => void;
  saveScripture: (ref: string) => void;
  saveResponse: (id: string, prompt: string, text: string) => void;
  addDiscovery: (id: string) => void;
  miss: (id: string, label: string, stage: number) => void;
  resolve: (id: string) => void;
  setSettings: (p: Partial<Settings>) => void;
  reset: () => void;
};

const GameContext = createContext<Ctx | null>(null);
const KEY = "discipleranium:v1";

export function GameProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [s, setS] = useState<GameState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const ref = useRef<GameState>(DEFAULT_STATE);
  const syncTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevUserId = useRef<string | null>(null);

  // --- Hydrate from localStorage ---
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<GameState>;
        const merged: GameState = {
          ...DEFAULT_STATE,
          ...parsed,
          settings: { ...DEFAULT_STATE.settings, ...(parsed.settings ?? {}) },
        };
        ref.current = merged;
        setS(merged);
      }
    } catch {
      // Unreadable saved data: start fresh.
    }
    setHydrated(true);
  }, []);

  // --- Cloud sync: load on sign-in, merge by XP ---
  useEffect(() => {
    const userId = user?.id ?? null;
    // Only run when user changes (sign-in / sign-out)
    if (userId === prevUserId.current) return;
    prevUserId.current = userId;

    if (!userId || !hydrated) return;

    let cancelled = false;
    (async () => {
      try {
        const cloud = await loadCloudProgress(userId);
        if (cancelled || !cloud) return;

        const local = ref.current;
        // Keep whichever has more XP
        const winner: GameState =
          cloud.xp > local.xp
            ? { ...DEFAULT_STATE, ...cloud, settings: { ...DEFAULT_STATE.settings, ...(cloud.settings ?? {}) } }
            : local;

        ref.current = winner;
        setS(winner);
        try {
          window.localStorage.setItem(KEY, JSON.stringify(winner));
        } catch { /* ignore */ }

        // If local won, push it to cloud so they stay in sync
        if (local.xp >= cloud.xp) {
          await saveCloudProgress(userId, winner);
          await syncProfile(userId, winner);
        }
      } catch {
        // Cloud load failed: continue with local state.
      }
    })();

    return () => { cancelled = true; };
  }, [user?.id, hydrated]);

  const update = useCallback((fn: (s: GameState) => GameState) => {
    const prev = ref.current;
    let next = fn(prev);
    if (next === prev) return;

    // Any learning activity counts toward the daily streak.
    if (next.xp > prev.xp) {
      const today = dayKey(new Date());
      if (next.lastActive !== today) {
        next = {
          ...next,
          streak: nextStreak(next.lastActive, today, next.streak),
          lastActive: today,
        };
      }
    }
    const have = new Set(next.achievements.map((a) => a.id));
    const earned = ACHIEVEMENTS.filter((a) => !have.has(a.id) && a.test(next));
    if (earned.length) {
      const date = new Date().toISOString();
      next = {
        ...next,
        achievements: [...next.achievements, ...earned.map((a) => ({ id: a.id, date }))],
      };
    }
    ref.current = next;
    setS(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage full or blocked: progress stays for this visit only.
    }

    // Debounce cloud save (500ms)
    const uid = prevUserId.current;
    if (uid) {
      if (syncTimer.current) clearTimeout(syncTimer.current);
      syncTimer.current = setTimeout(() => {
        const current = ref.current;
        saveCloudProgress(uid, current).catch(() => {});
        // Sync profile if name/avatar/color changed
        if (
          next.name !== prev.name ||
          next.avatar !== prev.avatar ||
          next.color !== prev.color
        ) {
          syncProfile(uid, current).catch(() => {});
        }
      }, 500);
    }

    const before = levelInfo(prev.xp);
    const after = levelInfo(next.xp);
    if (after.level > before.level) {
      sfx("levelup");
      toast(`Level ${after.level}: ${after.title}!`, {
        description: "You levelled up. New avatar options may be unlocked.",
      });
    }
    earned.forEach((a, i) => {
      setTimeout(
        () => {
          sfx("achievement");
          toast(`Achievement unlocked: ${a.name}`, { description: a.desc });
        },
        500 + i * 700,
      );
    });
  }, []);

  useEffect(() => {
    const st = s.settings;
    const el = document.documentElement;
    el.dataset["text"] = st.textSize;
    el.dataset["contrast"] = st.highContrast ? "high" : "normal";
    el.dataset["motion"] = st.reducedMotion ? "reduce" : "full";
    configureAudio({
      sfx: st.sfx,
      sfxVolume: st.sfxVolume,
      music: st.music,
      musicVolume: st.musicVolume,
    });
  }, [s.settings]);

  const api = useMemo<Ctx>(() => {
    const addXp: Ctx["addXp"] = (n, why) => {
      if (n <= 0) return;
      update((p) => ({ ...p, xp: p.xp + n }));
      sfx("xp");
      toast(`+${n} XP`, why ? { description: why, duration: 1800 } : { duration: 1800 });
    };
    return {
      s,
      hydrated,
      update,
      addXp,
      markItem: (key, id, xp = 0, why) => {
        const done = ref.current.items[key] ?? [];
        if (done.includes(id)) return false;
        update((p) => ({ ...p, items: { ...p.items, [key]: [...(p.items[key] ?? []), id] } }));
        if (xp > 0) addXp(xp, why);
        return true;
      },
      itemsDone: (key) => s.items[key] ?? [],
      completeStage: (lessonId, stage) => {
        const done = ref.current.stagesDone[lessonId] ?? [];
        if (done.includes(stage)) return;
        const meta = LESSONS.find((l) => l.id === lessonId)?.stages.find((x) => x.n === stage);
        update((p) => ({
          ...p,
          stagesDone: { ...p.stagesDone, [lessonId]: [...(p.stagesDone[lessonId] ?? []), stage] },
          artifacts:
            meta && !p.artifacts.includes(meta.artifact.id)
              ? [...p.artifacts, meta.artifact.id]
              : p.artifacts,
        }));
        sfx("complete");
        if (meta) addXp(meta.bonusXp, `Stage ${stage} complete`);
      },
      toggleVocab: (id) => {
        const has = ref.current.savedVocab.includes(id);
        update((p) => ({
          ...p,
          savedVocab: has ? p.savedVocab.filter((x) => x !== id) : [...p.savedVocab, id],
        }));
        sfx(has ? "tap" : "discover");
      },
      saveScripture: (r) => {
        if (ref.current.savedScriptures.includes(r)) return;
        update((p) => ({ ...p, savedScriptures: [...p.savedScriptures, r] }));
      },
      saveResponse: (id, prompt, text) =>
        update((p) => ({
          ...p,
          responses: { ...p.responses, [id]: { prompt, text, date: new Date().toISOString() } },
        })),
      addDiscovery: (id) => {
        if (ref.current.discoveries.includes(id)) return;
        update((p) => ({ ...p, discoveries: [...p.discoveries, id] }));
      },
      miss: (id, label, stage) =>
        update((p) => {
          const ex = p.struggles.find((x) => x.id === id);
          return {
            ...p,
            struggles: ex
              ? p.struggles.map((x) =>
                  x.id === id ? { ...x, misses: x.misses + 1, resolved: false } : x,
                )
              : [
                  ...p.struggles,
                  { id, label, lessonId: "fruit-of-the-spirit", stage, misses: 1, resolved: false },
                ],
          };
        }),
      resolve: (id) => {
        const ex = ref.current.struggles.find((x) => x.id === id);
        if (!ex || ex.resolved) return;
        update((p) => ({
          ...p,
          struggles: p.struggles.map((x) => (x.id === id ? { ...x, resolved: true } : x)),
        }));
      },
      setSettings: (patch) => update((p) => ({ ...p, settings: { ...p.settings, ...patch } })),
      reset: () => {
        const keep = ref.current.settings;
        update(() => ({ ...DEFAULT_STATE, settings: keep }));
      },
    };
  }, [s, hydrated, update]);

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>;
}

export function useGame(): Ctx {
  const c = useContext(GameContext);
  if (!c) throw new Error("useGame must be used inside GameProvider");
  return c;
}
