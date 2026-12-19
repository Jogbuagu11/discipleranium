import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Flame,
  Home,
  Library,
  Music,
  Settings,
  Trophy,
  Volume2,
  VolumeX,
  Mic,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import logo from "@/assets/discipleranium-logo.png.asset.json";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { AVATARS } from "@/data/rewards";
import { useAuth } from "@/lib/auth";
import { resumeAudio, sfx } from "@/lib/audio";
import { levelInfo } from "@/lib/progress";
import { useGame } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Avatar, Btn, Icon } from "./ui";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/journal", label: "Journal", icon: BookOpen },
  { to: "/vocabulary", label: "Words", icon: Library },
  { to: "/rewards", label: "Rewards", icon: Trophy },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function SoundMenu() {
  const { s, setSettings } = useGame();
  const st = s.settings;
  const anyOn = st.narration || st.music || st.sfx;
  const rows = [
    { key: "narration" as const, label: "Narration", icon: Mic },
    { key: "music" as const, label: "Background music", icon: Music },
    { key: "sfx" as const, label: "Sound effects", icon: Volume2 },
  ];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Sound controls"
          className="pop rounded-lg bg-secondary p-2"
        >
          {anyOn ? (
            <Volume2 className="size-5" aria-hidden />
          ) : (
            <VolumeX className="size-5" aria-hidden />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 border-2 border-ink">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-cyan">Sound</p>
        <div className="space-y-3">
          {rows.map((r) => (
            <label
              key={r.key}
              className="flex items-center justify-between gap-3 text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <r.icon className="size-4" aria-hidden />
                {r.label}
              </span>
              <Switch
                checked={st[r.key]}
                onCheckedChange={(v) => {
                  setSettings({ [r.key]: v });
                  if (v) resumeAudio();
                }}
              />
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Onboarding() {
  const { s, update } = useGame();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("Zap");
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ob-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/85 p-4"
    >
      <div className="pop-lg animate-pop-in w-full max-w-lg rounded-2xl bg-card p-6">
        <img
          src={logo.url}
          alt="Discipleranium"
          width={1920}
          height={673}
          className="mx-auto w-72"
        />
        <h1 id="ob-title" className="mt-4 text-center text-4xl text-amber">
          Create your explorer
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Your progress is saved on this device only.
        </p>
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            sfx("complete");
            resumeAudio();
            update((p) => ({ ...p, onboarded: true, name: name.trim() || "Explorer", avatar }));
          }}
        >
          <label className="block text-sm font-bold uppercase tracking-wider">
            What should we call you?
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              placeholder="Explorer"
              autoFocus
              className="pop mt-1 block w-full rounded-lg bg-paper px-3 py-2.5 text-lg font-bold normal-case text-paper-foreground"
            />
          </label>
          <fieldset>
            <legend className="text-sm font-bold uppercase tracking-wider">
              Choose your emblem
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {AVATARS.filter((a) => a.level === 1).map((a) => (
                <button
                  key={a.icon}
                  type="button"
                  aria-pressed={avatar === a.icon}
                  aria-label={a.name}
                  onClick={() => {
                    sfx("pick");
                    setAvatar(a.icon);
                  }}
                  className={cn(
                    "pop rounded-xl p-3",
                    avatar === a.icon ? "bg-amber text-ink" : "bg-secondary",
                  )}
                >
                  <Icon name={a.icon} className="size-7" />
                </button>
              ))}
            </div>
          </fieldset>
          <Btn type="submit" size="lg" variant="lime" className="w-full">
            Start the adventure
          </Btn>
        </form>
        <p className="sr-only">{s.name}</p>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { s, hydrated } = useGame();
  const { user } = useAuth();
  const lv = levelInfo(s.xp);

  // Browsers hold audio until the first tap or key press.
  useEffect(() => {
    const go = () => resumeAudio();
    window.addEventListener("pointerdown", go, { once: true });
    window.addEventListener("keydown", go, { once: true });
    return () => {
      window.removeEventListener("pointerdown", go);
      window.removeEventListener("keydown", go);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-amber focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b-3 border-ink bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 sm:px-5">
          <Link to="/" className="shrink-0" aria-label="Discipleranium home">
            <img
              src={logo.url}
              alt="Discipleranium"
              width={1920}
              height={673}
              className="h-11 w-auto sm:h-14"
              fetchPriority="high"
            />
          </Link>
          <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="rounded-md px-3 py-2 text-sm font-bold uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{
                  className: "bg-primary text-primary-foreground hover:text-primary-foreground",
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {hydrated ? (
              <>
                <span
                  className="hidden items-center gap-1 rounded-lg border-2 border-ink bg-amber px-2 py-1 text-sm font-extrabold text-ink sm:flex"
                  title="Daily streak"
                >
                  <Flame className="size-4" aria-hidden />
                  {s.streak}
                  <span className="sr-only"> day streak</span>
                </span>
                <span className="rounded-lg border-2 border-ink bg-secondary px-2 py-1 text-sm font-extrabold">
                  <span className="text-lime">LV {lv.level}</span> · {s.xp} XP
                </span>
                <Link to="/rewards" aria-label="Your avatar and rewards">
                  <Avatar icon={s.avatar} color={s.color} size="sm" />
                </Link>
              </>
            ) : null}
            <SoundMenu />
            {hydrated && !user ? (
              <Link
                to="/login"
                className="pop rounded-lg bg-lime px-3 py-1.5 text-xs font-extrabold text-ink"
              >
                Sign in
              </Link>
            ) : null}
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-3 pb-28 pt-6 sm:px-5 md:pb-12">
        {hydrated ? (
          children
        ) : (
          <div className="py-24 text-center font-display text-3xl text-muted-foreground">
            Loading your adventure…
          </div>
        )}
      </main>
      <footer className="hidden border-t-2 border-border bg-surface/60 md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-1 px-5 py-4 text-xs text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
          <Link to="/terms" className="hover:text-foreground">Terms</Link>
          <Link to="/cookies" className="hover:text-foreground">Cookies</Link>
          <Link to="/child-safety" className="hover:text-foreground">Child Safety</Link>
          <Link to="/delete-account" className="hover:text-foreground">Delete Account</Link>
          <span className="text-muted-foreground/60">&copy; {new Date().getFullYear()} Discipleranium</span>
        </div>
      </footer>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t-3 border-ink bg-surface md:hidden"
      >
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: n.to === "/" }}
            className="flex flex-col items-center gap-0.5 py-2 text-[0.7rem] font-bold uppercase text-muted-foreground"
            activeProps={{ className: "text-lime" }}
          >
            <n.icon className="size-5" aria-hidden />
            {n.label}
          </Link>
        ))}
      </nav>
      {hydrated && !s.onboarded ? <Onboarding /> : null}
    </div>
  );
}
