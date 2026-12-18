import orchard from "@/assets/lesson-fruit-orchard.jpg.asset.json";
import lamps from "@/assets/lesson-seven-lamps.jpg.asset.json";
import tower from "@/assets/lesson-last-days-tower.jpg.asset.json";

export type StageMeta = {
  n: number;
  title: string;
  blurb: string;
  kind: string;
  bonusXp: number;
  artifact: { id: string; name: string; icon: string };
};

export type LessonMeta = {
  id: string;
  number: number;
  title: string;
  territory: string;
  passage: string;
  tagline: string;
  image: string;
  /** CSS colour token that themes the whole lesson. */
  accent: "lime" | "amber" | "cyan";
  playable: boolean;
  stages: StageMeta[];
  preview?: {
    passages: string[];
    bigQuestion: string;
    plannedStages: string[];
    plannedVocabulary: string[];
    subjects: { name: string; idea: string }[];
  };
};

export const LESSONS: LessonMeta[] = [
  {
    id: "fruit-of-the-spirit",
    number: 1,
    title: "The Fruit of the Spirit",
    territory: "The Glowing Orchard",
    passage: "Galatians 5:16-26",
    tagline: "Nine qualities. One fruit. Investigate how a life led by the Spirit actually grows.",
    image: orchard.url,
    accent: "lime",
    playable: true,
    stages: [
      {
        n: 1,
        title: "Scripture Exploration",
        kind: "Read & investigate",
        blurb: "Open Galatians 5:16–26 a few verses at a time and prove you understood each part.",
        bonusXp: 25,
        artifact: { id: "scroll", name: "Traveler's Scroll", icon: "Scroll" },
      },
      {
        n: 2,
        title: "Vocabulary Discovery",
        kind: "Word study",
        blurb: "Meet all nine words with Webster's 1828 definitions and plain explanations.",
        bonusXp: 25,
        artifact: { id: "lantern", name: "Webster's Lantern", icon: "Lamp" },
      },
      {
        n: 3,
        title: "Complete the Paragraph",
        kind: "Drag & drop",
        blurb: "Drop the right fruit into each gap — and find out why it fits.",
        bonusXp: 25,
        artifact: { id: "key", name: "Paragraph Key", icon: "KeyRound" },
      },
      {
        n: 4,
        title: "Build Your Own Sentences",
        kind: "Writing",
        blurb: "Write an original sentence that shows each word in a real situation.",
        bonusXp: 25,
        artifact: { id: "quill", name: "Scribe's Quill", icon: "Feather" },
      },
      {
        n: 5,
        title: "Scripture Detective",
        kind: "Investigation",
        blurb: "Hunt through KJV passages to find where each word appears.",
        bonusXp: 25,
        artifact: { id: "lens", name: "Detective's Lens", icon: "Search" },
      },
      {
        n: 6,
        title: "Real-World Challenges",
        kind: "Branching scenarios",
        blurb: "Make choices, see the consequences, and name the fruit on display.",
        bonusXp: 25,
        artifact: { id: "compass", name: "Compass of Choices", icon: "Compass" },
      },
      {
        n: 7,
        title: "Deeper Investigation",
        kind: "Critical thinking",
        blurb: "Sequence Paul's argument, sort flesh from Spirit and explain your reasoning.",
        bonusXp: 25,
        artifact: { id: "crystal", name: "Root Crystal", icon: "Gem" },
      },
      {
        n: 8,
        title: "Academic Discoveries",
        kind: "Science · English · History · Greek",
        blurb: "Trace how fruit grows, map Galatia and decode the Greek words.",
        bonusXp: 25,
        artifact: { id: "coin", name: "Galatian Coin", icon: "Coins" },
      },
      {
        n: 9,
        title: "Final Challenge",
        kind: "Boss challenge",
        blurb: "Six rounds that pull the whole lesson together.",
        bonusXp: 50,
        artifact: { id: "crown", name: "Orchard Crown", icon: "Crown" },
      },
    ],
  },
  {
    id: "seven-spirits-of-god",
    number: 2,
    title: "The Seven Spirits of God",
    territory: "The Lamps of Fire",
    passage: "Isaiah 11:1-5",
    tagline: "A Branch from Jesse's roots, and seven lamps burning before the throne.",
    image: lamps.url,
    accent: "amber",
    playable: false,
    stages: [],
    preview: {
      passages: ["Isaiah 11:1-5", "Revelation 1:4", "Revelation 4:5", "Revelation 5:6"],
      bigQuestion:
        "Isaiah describes the Spirit resting on the Branch. Revelation speaks of “the seven Spirits of God.” How do these passages speak to each other?",
      plannedStages: [
        "Scripture exploration: Isaiah 11:1–5",
        "Vocabulary discovery",
        "Passage comparison: Isaiah and Revelation",
        "Scripture detective",
        "Family-tree timeline: Jesse to the Branch",
        "Final challenge",
      ],
      plannedVocabulary: [
        "wisdom",
        "understanding",
        "counsel",
        "might",
        "knowledge",
        "fear of the LORD",
        "equity",
        "reprove",
      ],
      subjects: [
        { name: "History", idea: "Who was Jesse, and why does Isaiah picture a cut-down stem?" },
        { name: "Hebrew", idea: "Selected Hebrew words from Isaiah 11:2." },
        { name: "English", idea: "Imagery and symbolism: rod, branch, girdle, lamps." },
      ],
    },
  },
  {
    id: "the-last-days",
    number: 3,
    title: "The Last Days",
    territory: "The Storm Watch",
    passage: "2 Timothy 3:1-17",
    tagline: "Perilous times — and the Scripture that equips you to stand in them.",
    image: tower.url,
    accent: "cyan",
    playable: false,
    stages: [],
    preview: {
      passages: ["2 Timothy 3:1-5", "2 Timothy 3:14-17"],
      bigQuestion:
        "Paul lists what people will be like in the last days, then tells Timothy what to hold on to. Why does he answer a dark list with Scripture?",
      plannedStages: [
        "Scripture exploration: 2 Timothy 3:1–17",
        "Vocabulary discovery",
        "Sorting challenge: the marks of perilous times",
        "Scripture detective",
        "Letter study: Paul and Timothy",
        "Final challenge",
      ],
      plannedVocabulary: [
        "perilous",
        "covetous",
        "blasphemers",
        "incontinent",
        "heady",
        "doctrine",
        "reproof",
        "inspiration",
      ],
      subjects: [
        { name: "History", idea: "Paul's last letter, written to Timothy." },
        { name: "Greek", idea: "The word behind “given by inspiration of God.”" },
        { name: "English", idea: "Lists, contrast and the turning word “But”." },
      ],
    },
  },
];

export function getLesson(id: string): LessonMeta | undefined {
  return LESSONS.find((l) => l.id === id);
}

export const TOTAL_STAGES = LESSONS.reduce((n, l) => n + l.stages.length, 0);
