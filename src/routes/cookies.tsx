import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel } from "@/components/game/ui";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Discipleranium" },
      {
        name: "description",
        content: "How Discipleranium uses cookies and local storage. No tracking, no ads — just your progress.",
      },
      { property: "og:title", content: "Cookie Policy — Discipleranium" },
      { property: "og:description", content: "Simple cookies for a simple mission." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          No tracking, no tricks
        </p>
        <h1 className="mt-1 text-5xl">Cookie Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">What are cookies?</h2>
        <p className="mt-3 leading-relaxed">
          Cookies are small pieces of data that websites store on your device. Some websites use lots
          of cookies to track you around the internet. We do not do that. Discipleranium keeps things
          simple and only uses what is needed to make your adventure work.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Local storage (your game save)</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium uses your browser's <strong>localStorage</strong> to save your progress,
          settings, and preferences right on your device. Think of it like a save file for a video
          game — it stays on your computer or tablet and is not sent anywhere else.
        </p>
        <p className="mt-3 leading-relaxed">What gets saved locally:</p>
        <ul className="mt-2 list-inside list-disc space-y-2 leading-relaxed">
          <li>Your display name and avatar</li>
          <li>Lesson progress and XP</li>
          <li>Saved vocabulary words and journal reflections</li>
          <li>Reading, sound, and accessibility settings</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Clearing your browser data or storage will erase your local progress.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Authentication cookies</h2>
        <p className="mt-3 leading-relaxed">
          If you sign in with an account, Discipleranium uses a <strong>session cookie</strong> to
          keep you logged in. This is an essential cookie — it does not track you or collect personal
          information. It simply tells the app "this is your session" so you do not have to sign in
          every time you open the page.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">Third-party cookies</h2>
        <p className="mt-3 leading-relaxed">
          <strong>We do not use any third-party tracking cookies.</strong> There are no analytics
          trackers, no advertising cookies, and no social media pixels. Nobody is watching what you
          do in the app except you.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Managing cookies</h2>
        <p className="mt-3 leading-relaxed">
          You can clear your browser's cookies and localStorage at any time through your browser
          settings. Keep in mind that clearing localStorage will erase your game progress if you are
          not signed in to an account. If you are signed in, your progress is also saved in our
          database and will sync back when you sign in again.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl">Questions?</h2>
        <p className="mt-3 leading-relaxed">
          If you have questions about how Discipleranium uses cookies or storage, reach out:
        </p>
        <a
          href="mailto:support@discipleranium.app"
          className="mt-3 inline-block font-bold text-cyan underline"
        >
          support@discipleranium.app
        </a>
      </Panel>

      <div className="pb-4">
        <Link to="/settings" className="text-sm font-bold text-cyan underline">
          Back to Settings
        </Link>
      </div>
    </div>
  );
}
