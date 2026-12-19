import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel } from "@/components/game/ui";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Discipleranium" },
      {
        name: "description",
        content:
          "How Discipleranium handles your data. COPPA-compliant, no data selling, designed for ages 10–14.",
      },
      { property: "og:title", content: "Privacy Policy — Discipleranium" },
      { property: "og:description", content: "How we handle your data — simply and safely." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Your privacy matters
        </p>
        <h1 className="mt-1 text-5xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">Who we are</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium ("we", "us", "our") is a Scripture-based learning adventure built for young
          explorers ages 10–14. We take your privacy seriously — especially because many of our users
          are children.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">What we collect</h2>
        <p className="mt-3 leading-relaxed">
          We keep things simple. Here is what Discipleranium stores:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>
            <strong>Display name</strong> — the explorer name you choose. This is not your real name
            unless you decide to use it.
          </li>
          <li>
            <strong>Game progress</strong> — completed stages, XP earned, saved vocabulary words, and
            journal reflections.
          </li>
          <li>
            <strong>Settings</strong> — your reading, sound, and accessibility preferences.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          By default, all data is stored <strong>locally in your browser</strong> on your device. If
          you sign in with an account, your progress is also stored in our database (Supabase) so you
          can pick up where you left off on another device.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">COPPA compliance</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium is designed for children ages 10–14 and complies with the Children's Online
          Privacy Protection Act (COPPA). We do not:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Collect personal information from children under 13 without parental consent</li>
          <li>Require real names, email addresses, or phone numbers from children to play</li>
          <li>Allow chat, messaging, or any communication between users</li>
          <li>Use behavioral tracking or targeted advertising</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          If a child under 13 creates an account, parental or guardian consent is required. Parents
          can review, update, or request deletion of their child's data at any time by contacting us.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">We never sell your data</h2>
        <p className="mt-3 leading-relaxed">
          Period. We do not sell, rent, trade, or share your personal information with third parties
          for advertising or marketing purposes. Your data exists only to make your learning
          experience work.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Cookies & local storage</h2>
        <p className="mt-3 leading-relaxed">
          We use browser localStorage to save your game progress and preferences. If you are signed
          in, we use a session cookie for authentication. We do not use third-party tracking cookies.
          See our{" "}
          <Link to="/cookies" className="font-bold text-cyan underline">
            Cookie Policy
          </Link>{" "}
          for more details.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Your rights</h2>
        <p className="mt-3 leading-relaxed">You (or your parent/guardian) can:</p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Ask what data we have about you</li>
          <li>Request correction of your data</li>
          <li>Request deletion of your account and all associated data</li>
          <li>Clear your local browser data at any time through your browser settings</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Visit the{" "}
          <Link to="/delete-account" className="font-bold text-cyan underline">
            Delete Account
          </Link>{" "}
          page or contact us to exercise these rights.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          If you have questions about this Privacy Policy or want to make a request about your data,
          reach out:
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
