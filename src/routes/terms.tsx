import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel } from "@/components/game/ui";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Discipleranium" },
      {
        name: "description",
        content: "Terms and conditions for using Discipleranium, the Scripture-based learning adventure.",
      },
      { property: "og:title", content: "Terms and Conditions — Discipleranium" },
      { property: "og:description", content: "The rules of the adventure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          The rules of the adventure
        </p>
        <h1 className="mt-1 text-5xl">Terms and Conditions</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">Welcome, explorer</h2>
        <p className="mt-3 leading-relaxed">
          By using Discipleranium ("the app", "the service"), you agree to these Terms and
          Conditions. If you are under 18, your parent or guardian must agree to these terms on your
          behalf. If you do not agree, please do not use the app.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Who can use Discipleranium</h2>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Discipleranium is designed for users aged 10 and older.</li>
          <li>
            If you are under 13, you need a parent or guardian's permission to create an account or
            use any features that store data online.
          </li>
          <li>
            Parents and guardians are welcome to use the app alongside their children and are
            responsible for supervising their child's use.
          </li>
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Scripture content</h2>
        <p className="mt-3 leading-relaxed">
          All Bible text in Discipleranium is from the <strong>King James Version (KJV)</strong>,
          which is in the public domain. Dictionary definitions are sourced from{" "}
          <strong>Webster's 1828 Dictionary</strong>, also in the public domain. Educational
          explanations, questions, scenarios, and feedback are original content created for this app.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">Your content</h2>
        <p className="mt-3 leading-relaxed">
          When you write sentences, reflections, or journal entries in Discipleranium, that content
          belongs to you. We do not claim ownership of anything you create. By using the app, you
          give us permission to store your content so the app works properly — but we will never
          share it publicly or with third parties.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">How to use the app</h2>
        <p className="mt-3 leading-relaxed">Please use Discipleranium respectfully. You agree to:</p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Use the app for its intended educational and devotional purpose</li>
          <li>Not attempt to disrupt, hack, or reverse-engineer the app</li>
          <li>Not use the app to distribute harmful, offensive, or inappropriate content</li>
          <li>Not misrepresent your identity or impersonate others</li>
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Availability and changes</h2>
        <p className="mt-3 leading-relaxed">
          We do our best to keep Discipleranium running smoothly, but we cannot guarantee the app
          will always be available. We may update, change, or discontinue features at any time. We
          will try to give notice when making significant changes to these terms.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">No warranty</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium is provided "as is" and "as available." We do our best to make the app
          helpful and accurate, but we make no warranties — express or implied — about the app's
          reliability, accuracy, or fitness for a particular purpose. The sentence checker uses
          simple rules and does not replace an educator's review.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Limitation of liability</h2>
        <p className="mt-3 leading-relaxed">
          To the fullest extent allowed by law, Discipleranium and its creators are not liable for
          any indirect, incidental, special, or consequential damages arising from your use of the
          app. This includes but is not limited to loss of data, loss of progress, or interruption of
          service.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          If you have questions about these Terms, reach out:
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
