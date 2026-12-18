import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Avatar, Btn, Icon, Panel, Tag } from "@/components/game/ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { resumeAudio, sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Discipleranium" },
      {
        name: "description",
        content: "Tune your Discipleranium adventure: reading, sound, motion and demo controls.",
      },
      { property: "og:title", content: "Settings — Discipleranium" },
      { property: "og:description", content: "Tune your reading and sound preferences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { s, update, setSettings, reset } = useGame();
  const [name, setName] = useState(s.name);
  const [saved, setSaved] = useState(false);
  const st = s.settings;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Your adventure, your way
        </p>
        <h1 className="mt-1 text-5xl">Settings</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <h2 className="text-3xl text-amber">Your explorer</h2>
          <div className="mt-4 flex items-center gap-4">
            <Avatar icon={s.avatar} color={s.color} />
            <div className="min-w-0 flex-1">
              <label htmlFor="name" className="text-xs font-extrabold uppercase tracking-widest">
                Display name
              </label>
              <input
                id="name"
                value={name}
                maxLength={20}
                onChange={(e) => {
                  setName(e.target.value);
                  setSaved(false);
                }}
                className="pop mt-1 w-full rounded-lg bg-paper px-3 py-2 text-lg font-bold text-paper-foreground"
              />
            </div>
          </div>
          <Btn
            className="mt-4"
            variant="cyan"
            onClick={() => {
              update((p) => ({ ...p, name: name.trim() || "Explorer" }));
              sfx("correct");
              setSaved(true);
            }}
          >
            Save name
          </Btn>
          {saved ? (
            <span className="ml-3 text-sm font-bold text-lime" role="status">
              Saved!
            </span>
          ) : null}
        </Panel>
        <Panel>
          <h2 className="text-3xl text-cyan">Reading & accessibility</h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>Text size</span>
              <Select
                value={st.textSize}
                onValueChange={(v) => {
                  if (v === "m" || v === "l" || v === "xl") setSettings({ textSize: v });
                }}
              >
                <SelectTrigger className="w-36" aria-label="Text size">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="m">Standard</SelectItem>
                  <SelectItem value="l">Large</SelectItem>
                  <SelectItem value="xl">Extra large</SelectItem>
                </SelectContent>
              </Select>
            </label>
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>
                Reduced motion
                <span className="block text-xs font-normal text-muted-foreground">
                  Stops decorative animation and transitions.
                </span>
              </span>
              <Switch
                checked={st.reducedMotion}
                onCheckedChange={(v) => setSettings({ reducedMotion: v })}
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>High-contrast reading</span>
              <Switch
                checked={st.highContrast}
                onCheckedChange={(v) => setSettings({ highContrast: v })}
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>Captions in animations</span>
              <Switch checked={st.captions} onCheckedChange={(v) => setSettings({ captions: v })} />
            </label>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Drag-and-drop activities also work by tapping a word and then a gap or box. Use Tab to
              move between controls, Enter or Space to activate them.
            </p>
          </div>
        </Panel>
        <Panel>
          <h2 className="text-3xl text-lime">Read-aloud & sound</h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <Icon name="Mic" className="size-5 text-cyan" />
                Read-aloud narration
              </span>
              <Switch
                checked={st.narration}
                onCheckedChange={(v) => setSettings({ narration: v })}
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>Narration speed</span>
              <Select
                value={String(st.narrationRate)}
                onValueChange={(v) => setSettings({ narrationRate: Number(v) })}
              >
                <SelectTrigger className="w-36" aria-label="Narration speed">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[0.75, 1, 1.25, 1.5].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}×{n === 1 ? " · Normal" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <div className="border-t-2 border-border pt-4">
              <label className="flex items-center justify-between gap-3 text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <Icon name="Music" className="size-5 text-cyan" />
                  Background music
                </span>
                <Switch
                  checked={st.music}
                  onCheckedChange={(v) => {
                    setSettings({ music: v });
                    if (v) resumeAudio();
                  }}
                />
              </label>
              <label className="mt-2 flex items-center gap-3 text-xs font-bold">
                <span>Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={st.musicVolume}
                  onChange={(e) => setSettings({ musicVolume: Number(e.target.value) })}
                  aria-label="Background music volume"
                  className="flex-1 accent-(--lime)"
                />
              </label>
            </div>
            <div className="border-t-2 border-border pt-4">
              <label className="flex items-center justify-between gap-3 text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <Icon name="Volume2" className="size-5 text-cyan" />
                  Sound effects
                </span>
                <Switch checked={st.sfx} onCheckedChange={(v) => setSettings({ sfx: v })} />
              </label>
              <label className="mt-2 flex items-center gap-3 text-xs font-bold">
                <span>Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={st.sfxVolume}
                  onChange={(e) => setSettings({ sfxVolume: Number(e.target.value) })}
                  aria-label="Sound effects volume"
                  className="flex-1 accent-(--lime)"
                />
              </label>
              <Btn size="sm" variant="dark" className="mt-2" onClick={() => sfx("correct")}>
                Test sound
              </Btn>
            </div>
            <p className="text-xs text-muted-foreground">
              Narration uses your browser's voice. Voice availability varies by device. Music and
              effects are synthesized in the browser and begin only after you interact.
            </p>
          </div>
        </Panel>
        <div className="space-y-5">
          <Panel>
            <Tag className="bg-amber text-ink">Demo controls</Tag>
            <h2 className="mt-2 text-3xl">Explore without waiting</h2>
            <label className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold">
              <span>
                Open all lesson stages
                <span className="mt-1 block text-xs font-normal leading-relaxed text-muted-foreground">
                  For reviewing the prototype. This does not award XP, complete activities or mark
                  stages done.
                </span>
              </span>
              <Switch
                checked={st.unlockAll}
                onCheckedChange={(v) => setSettings({ unlockAll: v })}
              />
            </label>
          </Panel>
          <Panel>
            <h2 className="text-3xl">About this demo</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              No account, no server, no database. Your name and progress stay in this browser on
              this device. Clearing browser storage will clear your progress. Lesson One is
              playable; lessons Two and Three are previews. Video-style animations stand in for
              produced educational videos.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The sentence checker uses simple rules, not AI. It checks word use and whether you
              describe a situation; your own review of the meaning matters too.
            </p>
            <Link to="/sources" className="mt-3 inline-block text-sm font-bold text-cyan underline">
              Content sources & demo notes
            </Link>
          </Panel>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Btn variant="dark" size="sm">
                Reset my demo progress
              </Btn>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Start over?</AlertDialogTitle>
                <AlertDialogDescription>
                  This clears your explorer, XP, lessons, words and journal on this device. Your
                  reading and sound settings stay as they are. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep my progress</AlertDialogCancel>
                <AlertDialogAction onClick={reset}>Reset everything</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
