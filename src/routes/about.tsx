import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel } from "@/components/game/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Discipleranium" },
      {
        name: "description",
        content:
          "Discipleranium is a Scripture-based learning adventure for ages 10–14. KJV Bible, Webster's 1828, nine interactive stages per lesson.",
      },
      { property: "og:title", content: "About — Discipleranium" },
      { property: "og:description", content: "Scripture is the curriculum." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Scripture is the curriculum
        </p>
        <h1 className="mt-1 text-5xl">About Discipleranium</h1>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">What is Discipleranium?</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium is a Scripture-based learning adventure for young explorers ages 10–14. It
          turns Bible study into an interactive journey where you discover, understand, and apply
          God's Word — not by memorizing answers for a test, but by truly exploring what Scripture
          means and how it connects to your life.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Our mission</h2>
        <p className="mt-3 leading-relaxed">
          We believe Bible study should be as engaging as the best learning apps out there — but with
          Scripture at the center. Our mission is to make Bible study interactive, immersive, and
          genuinely fun for young learners. No shortcuts on content, no watering down the Word.
          Scripture is the curriculum.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">What makes it different</h2>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>
            <strong>Real Scripture</strong> — every lesson is built on actual Bible passages from the
            King James Version (public domain).
          </li>
          <li>
            <strong>Original definitions</strong> — word studies use Webster's 1828 Dictionary, so
            you learn what words meant when the KJV was the common Bible.
          </li>
          <li>
            <strong>Nine interactive stages per lesson</strong> — discovery videos, context maps,
            read-aloud passages, vocabulary builders, Greek word matching, drag-and-drop activities,
            sentence writing, real-life scenarios, and reflection journals.
          </li>
          <li>
            <strong>No busywork</strong> — every activity has a purpose. You are not filling in
            blanks; you are building understanding.
          </li>
          <li>
            <strong>Safe and private</strong> — no chat, no social features, no ads, no tracking.
            Just you and the Word.
          </li>
        </ul>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">The building blocks</h2>
        <p className="mt-3 leading-relaxed">
          Every lesson in Discipleranium is built from trusted sources:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>
            <strong>King James Bible</strong> — the full text of the passage, presented with
            read-aloud narration and verse-by-verse study.
          </li>
          <li>
            <strong>Webster's 1828 Dictionary</strong> — original definitions from the era of the
            KJV, bringing depth to vocabulary study.
          </li>
          <li>
            <strong>Greek word study</strong> — interlinear references for New Testament lessons,
            connecting English words to their Greek roots.
          </li>
          <li>
            <strong>Historical and geographical context</strong> — maps, timelines, and background
            that bring Bible stories to life.
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          See{" "}
          <Link to="/sources" className="font-bold text-cyan underline">
            Content Sources
          </Link>{" "}
          for detailed attributions.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Built with love</h2>
        <p className="mt-3 leading-relaxed">
          Discipleranium is built with love for young learners and deep respect for Scripture. We
          want every explorer who opens the app to feel invited into an adventure — not a lecture.
          The Word of God is living and active, and we believe the way kids study it should feel that
          way too.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl">Get in touch</h2>
        <p className="mt-3 leading-relaxed">
          Have questions, ideas, or feedback? We would love to hear from you.
        </p>
        <a
          href="mailto:support@discipleranium.app"
          className="mt-3 inline-block font-bold text-cyan underline"
        >
          support@discipleranium.app
        </a>
      </Panel>

      <div className="pb-4">
        <Link to="/" className="text-sm font-bold text-cyan underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
