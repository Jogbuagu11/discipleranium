import { Highlighter, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Scripture } from "@/components/game/ReadAloud";
import { Btn, Feedback } from "@/components/game/ui";
import { passage, passageText } from "@/data/scripture";
import { sfx } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { shuffled } from "./basic";

/** "Find the passage containing this word": searchable KJV passages with a highlighter and read-aloud. */
export function ScriptureLineup({
  word,
  target,
  decoys,
  nearMiss,
  onFound,
  onMiss,
}: {
  word: string;
  target: string;
  decoys: string[];
  nearMiss?: Record<string, string> | undefined;
  onFound: (wrongTries: number) => void;
  onMiss?: (ref: string) => void;
}) {
  const refs = useMemo(() => shuffled([target, ...decoys]), [target, decoys]);
  const [query, setQuery] = useState("");
  const [marker, setMarker] = useState(false);
  const [wrong, setWrong] = useState<string[]>([]);
  const [found, setFound] = useState(false);
  const term = marker ? word : query;
  const q = query.trim().toLowerCase();
  const shown = refs.filter(
    (r) => !q || passageText(r).toLowerCase().includes(q) || r.toLowerCase().includes(q),
  );
  const last = wrong[wrong.length - 1];

  const choose = (r: string) => {
    if (found) return;
    if (r === target) {
      sfx("discover");
      setFound(true);
      onFound(wrong.length);
    } else if (!wrong.includes(r)) {
      sfx("wrong");
      setWrong([...wrong, r]);
      onMiss?.(r);
    }
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="pop flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-paper px-3 py-2 text-paper-foreground">
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search these passages</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search these passages…"
            className="w-full min-w-0 bg-transparent text-sm font-semibold outline-hidden placeholder:text-paper-foreground/50"
          />
        </label>
        <Btn
          size="sm"
          variant={marker ? "amber" : "dark"}
          aria-pressed={marker}
          onClick={() => setMarker((m) => !m)}
        >
          <Highlighter className="size-4" aria-hidden /> Highlighter
        </Btn>
      </div>
      {shown.length === 0 ? (
        <p className="text-sm text-muted-foreground">No passage here contains “{query}”.</p>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-2">
        {shown.map((r) => (
          <div key={r} className={cn("flex flex-col gap-2", wrong.includes(r) && "opacity-60")}>
            <Scripture
              reference={r}
              verses={passage(r)}
              mark={term}
              className={cn(found && r === target && "ring-4 ring-lime")}
            />
            {!found ? (
              <Btn size="sm" variant="cyan" disabled={wrong.includes(r)} onClick={() => choose(r)}>
                {wrong.includes(r) ? "Not this one" : `This passage has “${word}”`}
              </Btn>
            ) : null}
          </div>
        ))}
      </div>
      {!found && last ? (
        <Feedback tone="try" title={`${last} isn't the one`}>
          {nearMiss?.[last] ??
            `Read ${last} again slowly — the word “${word}” never appears in it. Try the search box or the highlighter.`}
        </Feedback>
      ) : null}
    </div>
  );
}
