import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel } from "@/components/game/ui";

export const Route = createFileRoute("/child-safety")({
  head: () => ({
    meta: [
      { title: "Child Safety — Discipleranium" },
      {
        name: "description",
        content:
          "How Discipleranium protects young learners. COPPA compliant, no chat, Scripture-based content only.",
      },
      { property: "og:title", content: "Child Safety — Discipleranium" },
      { property: "og:description", content: "Built with young explorers' safety in mind." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChildSafetyPage,
});

function ChildSafetyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Safety first, always
        </p>
        <h1 className="mt-1 text-5xl">Child Safety</h1>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">Our commitment</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium is built for young learners ages 10–14. Keeping our explorers safe is not
          just a feature — it is the foundation of everything we build. Every design decision starts
          with the question: "Is this safe and appropriate for a child?"
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">COPPA compliance</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium complies with the{" "}
          <strong>Children's Online Privacy Protection Act (COPPA)</strong>. This means:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>
            We do not knowingly collect personal information from children under 13 without
            verifiable parental consent.
          </li>
          <li>
            Children can use the app with local-only storage (no account needed), which collects no
            personal data at all.
          </li>
          <li>
            If a child under 13 creates an account, parental consent is required before any data is
            stored online.
          </li>
          <li>
            Parents can review, correct, or delete their child's data at any time.
          </li>
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">No chat or messaging</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium has <strong>no chat, no messaging, no forums, and no social features</strong>.
          Users cannot contact, communicate with, or see other users. The app is a private learning
          experience — your child interacts only with Scripture content and lesson activities, never
          with strangers.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">No personal information required</h2>
        <p className="mt-3 leading-relaxed">
          To play Discipleranium, a child does not need to provide:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Their real name</li>
          <li>An email address</li>
          <li>A phone number</li>
          <li>A photo or profile picture</li>
          <li>Their location</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          The only user-provided content is a display name (which can be anything, like "Explorer"
          or "BiblNinja42") and their written sentences and reflections during lessons.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Safe, Scripture-based content</h2>
        <p className="mt-3 leading-relaxed">
          All content in Discipleranium is based on Scripture from the King James Bible and
          definitions from Webster's 1828 Dictionary. Lessons are carefully designed to be
          age-appropriate for children ages 10–14. There are no ads, no external links during
          gameplay, and no user-generated content visible to other users.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Parental controls</h2>
        <p className="mt-3 leading-relaxed">
          Parents and guardians have full control over their child's experience:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>
            <strong>No account required</strong> — your child can play using local storage only,
            with no data leaving the device.
          </li>
          <li>
            <strong>Review progress</strong> — all progress, saved words, and journal entries are
            visible in the app.
          </li>
          <li>
            <strong>Delete data</strong> — you can clear local storage or request full account
            deletion at any time.
          </li>
          <li>
            <strong>Sound and reading controls</strong> — adjust narration, music, text size, and
            accessibility settings in{" "}
            <Link to="/settings" className="font-bold text-cyan underline">
              Settings
            </Link>
            .
          </li>
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">Reporting concerns</h2>
        <p className="mt-3 leading-relaxed">
          If you have any concerns about child safety, content appropriateness, or believe a child's
          privacy has been compromised, please contact us immediately. We take every report seriously
          and will respond promptly.
        </p>
        <a
          href="mailto:support@discipleranium.app"
          className="mt-3 inline-block font-bold text-cyan underline"
        >
          support@discipleranium.app
        </a>
        <p className="mt-3 text-sm text-muted-foreground">
          You can also contact the FTC at{" "}
          <a
            href="https://www.ftc.gov/tips-advice/business-center/privacy-and-security/children%27s-privacy"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-cyan underline"
          >
            ftc.gov
          </a>{" "}
          if you believe COPPA has been violated.
        </p>
      </Panel>

      <div className="pb-4">
        <Link to="/settings" className="text-sm font-bold text-cyan underline">
          Back to Settings
        </Link>
      </div>
    </div>
  );
}
