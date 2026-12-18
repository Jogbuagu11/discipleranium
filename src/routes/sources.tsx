import { createFileRoute } from "@tanstack/react-router";
import { Panel, Tag } from "@/components/game/ui";

export const Route = createFileRoute("/sources")({
  head: () => ({
    meta: [
      { title: "Content sources — Discipleranium" },
      {
        name: "description",
        content:
          "Sources for the King James verses, Webster's 1828 definitions and lesson discoveries.",
      },
      { property: "og:title", content: "Content sources — Discipleranium" },
      { property: "og:description", content: "Where the lesson's words come from." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SourcesPage,
});
function SourcesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <Tag className="bg-cyan text-ink">Know where the words come from</Tag>
        <h1 className="mt-3 text-5xl">Content sources</h1>
      </div>
      <Panel>
        <h2 className="text-3xl text-lime">Scripture</h2>
        <p className="mt-3 leading-relaxed">
          All Scripture displayed in this prototype is from the King James Version. Verse text was
          fetched from Bible API with its KJV translation and is included in the app so it does not
          need a live connection to read it. The API identifies the text as public domain.
        </p>
        <a
          href="https://bible-api.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block font-bold text-cyan underline"
        >
          Bible API · KJV text
        </a>
      </Panel>
      <Panel>
        <h2 className="text-3xl text-amber">Webster's 1828 Dictionary</h2>
        <p className="mt-3 leading-relaxed">
          The original-definition panels quote selected senses or excerpts from Webster's 1828
          Dictionary. They are not modern paraphrases. Each panel identifies its part of speech and
          the quoted sense numbers. The “In plain words” explanations, example sentences and
          real-life situations are original teaching content written for this demo.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {[
            "Love",
            "Joy",
            "Peace",
            "Longsuffering",
            "Gentleness",
            "Goodness",
            "Faith",
            "Meekness",
            "Temperance",
          ].map((w) => (
            <a
              key={w}
              href={`https://webstersdictionary1828.com/Dictionary/${w.toLowerCase()}`}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-bold text-cyan underline"
            >
              {w}
            </a>
          ))}
        </div>
      </Panel>
      <Panel>
        <h2 className="text-3xl text-cyan">Greek word study</h2>
        <p className="mt-3">
          The Greek words and English equivalents are based on interlinear text and lexicon entries
          for Galatians 5:22–23. Transliteration conventions vary (for example, “enkrateia” and
          “egkrateia”). The English equivalents in the activity follow the KJV vocabulary.
        </p>
        <div className="mt-3 space-y-2">
          <a
            href="https://biblehub.com/interlinear/galatians/5-22.htm"
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-bold text-cyan underline"
          >
            Bible Hub · Galatians 5:22 interlinear
          </a>
          <a
            href="https://www.blueletterbible.org/tools/interlinear/mgnt/gal/5/22-23/"
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-bold text-cyan underline"
          >
            Blue Letter Bible · Galatians 5:22–23 interlinear
          </a>
        </div>
      </Panel>
      <Panel>
        <h2 className="text-3xl text-amber">History & science</h2>
        <p className="mt-3">
          The Galatia discovery follows Paul's first missionary journey in Acts 13–14. The
          destination and date of the letter are debated; the lesson notes this rather than
          presenting one date as certain. The map is stylized and not to scale.
        </p>
        <div className="mt-3 space-y-2">
          <a
            href="https://bible.org/article/date-and-destination-galatians"
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-bold text-cyan underline"
          >
            Bible.org · The Date and Destination of Galatians
          </a>
          <a
            href="https://zondervanacademic.com/blog/who-were-the-galatians"
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-bold text-cyan underline"
          >
            Zondervan Academic · Who Were the Galatians?
          </a>
          <a
            href="https://web.extension.illinois.edu/gpe/tg/c1-background.html"
            target="_blank"
            rel="noreferrer"
            className="block text-sm font-bold text-cyan underline"
          >
            University of Illinois Extension · Plant Parts
          </a>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Paul's fruit picture is taught as a metaphor, not as a scientific claim.
        </p>
      </Panel>
      <Panel>
        <h2 className="text-3xl">Demonstration content</h2>
        <p className="mt-3 leading-relaxed">
          The educational explanations, questions, scenarios and answer feedback are original
          demonstration content, not quotations of Scripture or dictionary definitions. Lesson
          artwork and scenario illustrations were generated for this prototype. The player contains
          browser-animated scenes that stand in for produced educational videos, clearly labelled
          where they appear. The sentence checker uses simple rules and does not replace an
          educator's assessment of meaning. Lessons Two and Three contain sourced passage previews,
          not complete learning adventures.
        </p>
      </Panel>
    </div>
  );
}
