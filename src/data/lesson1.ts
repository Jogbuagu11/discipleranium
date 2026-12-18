// Lesson One content: The Fruit of the Spirit (Galatians 5:16-26).
// Scripture text lives in scripture.ts (KJV, fetched verbatim). Webster's 1828 definitions below are
// quoted verbatim from webstersdictionary1828.com. Plain explanations, examples, scenarios and
// feedback are original teaching content written for this prototype.
import couch from "@/assets/scene-friends-couch.jpg.asset.json";
import kitchen from "@/assets/scene-kitchen-homework.jpg.asset.json";
import hallway from "@/assets/scene-hallway.jpg.asset.json";
import artRoom from "@/assets/scene-art-room.jpg.asset.json";
import pantry from "@/assets/scene-food-pantry.jpg.asset.json";
import cafeteria from "@/assets/scene-cafeteria.jpg.asset.json";

export const LESSON1_ID = "fruit-of-the-spirit";
export const PASSAGE_REF = "Galatians 5:16-26";

/* ------------------------------ Stage 1 ------------------------------ */

export const GLOSSARY: Record<string, string> = {
  walk: "To live day by day — your habits, choices and direction.",
  lust: "A strong craving for something that is wrong.",
  lusteth: "Strongly desires; pulls hard in its own direction.",
  flesh:
    "Here, the selfish side of human nature that wants its own way apart from God — not simply the body.",
  contrary: "Opposite; pulling in different directions.",
  led: "Guided, the way a traveler follows a guide.",
  manifest: "Plain to see; obvious.",
  adultery: "Breaking the faithfulness promised in marriage.",
  fornication: "Sexual sin outside of marriage.",
  uncleanness: "Impurity in thoughts, words or actions.",
  lasciviousness: "Wild behavior with no shame or self-control.",
  idolatry: "Treating anything as more important than God.",
  variance: "Quarreling; constant disagreement.",
  emulations: "Jealous rivalry — needing to outdo other people.",
  wrath: "Violent, explosive anger.",
  strife: "Fighting and conflict.",
  seditions: "Stirring up division inside a group.",
  heresies: "False teachings that split people into factions.",
  envyings: "Resenting what other people have.",
  revellings: "Wild, out-of-control partying.",
  inherit: "To receive something as a son or daughter receives from a father.",
  fruit: "What naturally grows out of a life, the way fruit grows from a healthy tree.",
  longsuffering: "Patience that lasts a long time, even when someone keeps provoking you.",
  meekness: "Strength under control: humble and gentle instead of proud and harsh.",
  temperance: "Self-control over your appetites, feelings and reactions.",
  crucified: "Put to death on a cross. Here: a decisive “no” to the old selfish way of living.",
  affections: "Strong feelings and passions.",
  "vain glory": "Empty pride; showing off to be admired.",
  provoking: "Stirring other people up to anger or competition.",
  envying: "Resenting what other people have.",
};

export type ChunkCheck =
  | { type: "pick"; prompt: string; answer: number; explain: string }
  | {
      type: "multi";
      prompt: string;
      options: { label: string; correct: boolean; explain: string }[];
    }
  | { type: "hunt"; prompt: string; targets: string[]; explain: string }
  | { type: "tf"; statements: { text: string; answer: boolean; explain: string }[] };

export const CHUNKS: {
  id: string;
  title: string;
  verses: number[];
  context: string;
  check: ChunkCheck;
}[] = [
  {
    id: "c1",
    title: "Two directions",
    verses: [16, 17, 18],
    context:
      "Paul has just told the Galatians that they are free in Christ. Now he explains what to do with that freedom: “walk” — live every day — guided by God's Spirit. Notice that he describes a conflict inside every believer, with two desires pulling in opposite directions.",
    check: {
      type: "pick",
      prompt: "Tap the verse that tells you HOW a person avoids fulfilling the lust of the flesh.",
      answer: 16,
      explain:
        "Verse 16 gives the instruction and the result together: “Walk in the Spirit, and ye shall not fulfil the lust of the flesh.” Paul doesn't say “try harder” — he says to walk a different direction.",
    },
  },
  {
    id: "c2",
    title: "The works of the flesh",
    verses: [19, 20, 21],
    context:
      "“Manifest” means obvious. Paul says the results of living for self are easy to spot, and he lists them. Some are actions, some are attitudes, and several — like variance, strife and envyings — are about how we treat other people. He ends with a serious warning.",
    check: {
      type: "multi",
      prompt:
        "Which of these does Paul list among the works of the flesh? Select every one that appears in verses 19–21.",
      options: [
        { label: "hatred", correct: true, explain: "Yes — verse 20." },
        {
          label: "meekness",
          correct: false,
          explain: "Meekness belongs to the fruit of the Spirit (verse 23).",
        },
        { label: "strife", correct: true, explain: "Yes — verse 20." },
        { label: "envyings", correct: true, explain: "Yes — verse 21." },
        {
          label: "joy",
          correct: false,
          explain: "Joy belongs to the fruit of the Spirit (verse 22).",
        },
        { label: "wrath", correct: true, explain: "Yes — verse 20." },
      ],
    },
  },
  {
    id: "c3",
    title: "The fruit of the Spirit",
    verses: [22, 23],
    context:
      "“But” is the turning point of the whole passage. After the long list of works, Paul describes something completely different. Look closely at his grammar: he writes “the fruit … is”, not “the fruits … are”.",
    check: {
      type: "hunt",
      prompt: "Tap all nine words in these verses that make up the fruit of the Spirit.",
      targets: [
        "love",
        "joy",
        "peace",
        "longsuffering",
        "gentleness",
        "goodness",
        "faith",
        "meekness",
        "temperance",
      ],
      explain:
        "Nine qualities, one fruit: love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance.",
    },
  },
  {
    id: "c4",
    title: "Living it out",
    verses: [24, 25, 26],
    context:
      "Paul finishes with a picture and a plan. The picture: the flesh “crucified”. The plan: since the Spirit gives us life, keep in step with Him — and watch out for pride, provoking and envy, the very things that tear friendships apart.",
    check: {
      type: "tf",
      statements: [
        {
          text: "Verse 25 says that if we live in the Spirit, we should also walk in the Spirit.",
          answer: true,
          explain:
            "That is exactly what verse 25 says: “If we live in the Spirit, let us also walk in the Spirit.”",
        },
        {
          text: "Verse 26 encourages believers to compete with one another for glory.",
          answer: false,
          explain:
            "Verse 26 says the opposite: “Let us not be desirous of vain glory, provoking one another, envying one another.”",
        },
      ],
    },
  },
];

/* ------------------------------ Stage 2 ------------------------------ */

export type VocabWord = {
  id: string;
  word: string;
  say: string;
  greek: { script: string; translit: string };
  webster: {
    headword: string;
    pos: string;
    senses: { label: string; text: string }[];
    note?: string;
  };
  plain: string;
  short: string;
  examples: string[];
  refs: string[];
  scenario: { title: string; text: string };
  check: { right: string; wrong: string; why: string };
  forms: string[];
  starters: string[];
};

export const VOCAB: VocabWord[] = [
  {
    id: "love",
    word: "Love",
    say: "luv",
    greek: { script: "ἀγάπη", translit: "agapē" },
    webster: {
      headword: "LOVE",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "An affection of the mind excited by beauty and worth of any kind, or by the qualities of an object which communicate pleasure, sensual or intellectual. It is opposed to hatred.",
        },
        {
          label: "1 (continued)",
          text: "The love of God is the first duty of man, and this springs from just views of his attributes or excellencies of character, which afford the highest delight to the sanctified heart.",
        },
      ],
      note: "Excerpts from sense 1 of the noun entry.",
    },
    plain:
      "Choosing to care about God and other people and to act for their good, even when it costs you something.",
    short: "caring for someone's good, even at a cost",
    examples: [
      "Out of love for her grandmother, Naomi gave up her Saturday to help her move.",
      "Love is the reason he forgave his friend instead of getting even.",
    ],
    refs: ["John 15:13", "1 John 4:8"],
    scenario: {
      title: "The last seat",
      text: "On a packed bus after practice, Theo sees an older man standing. Theo is exhausted, but he stands up and offers his seat without being asked.",
    },
    check: {
      right: "Because she loves her sister, Ana shared the prize she had won.",
      wrong: "Ana felt love when she finally beat her sister at the game.",
      why: "Love acts for someone else's good. Enjoying a win is a feeling about yourself.",
    },
    forms: ["loved", "loves", "loving"],
    starters: ["Because of his love for…", "She showed love when…"],
  },
  {
    id: "joy",
    word: "Joy",
    say: "joy",
    greek: { script: "χαρά", translit: "chara" },
    webster: {
      headword: "JOY",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "The passion or emotion excited by the acquisition or expectation of good; that excitement of pleasurable feelings which is caused by success, good fortune, the gratification of desire or some good possessed, or by a rational prospect of possessing what we love or desire; gladness; exultation; exhilaration of spirits.",
        },
        { label: "3", text: "Happiness; felicity." },
      ],
    },
    plain:
      "A deep gladness that comes from God and what is truly good — it can stay even when circumstances are hard.",
    short: "deep gladness that doesn't depend on circumstances",
    examples: [
      "Even though it rained on the whole camping trip, the family sang with joy around the stove.",
      "Her joy did not disappear when she lost the election.",
    ],
    refs: ["Psalm 16:11", "Nehemiah 8:10"],
    scenario: {
      title: "Second place",
      text: "Imani's robot loses the final round. She is disappointed — but ten minutes later she is cheering for the winners and laughing with her team, glad for everything they learned.",
    },
    check: {
      right: "Although the trip was cancelled, he kept his joy and encouraged everyone else.",
      wrong: "He had joy only on the days when everything went his way.",
      why: "Joy as a fruit of the Spirit is not controlled by circumstances.",
    },
    forms: ["joyful", "joyfully", "joys"],
    starters: ["Even though…, she was full of joy because…", "His joy showed when…"],
  },
  {
    id: "peace",
    word: "Peace",
    say: "peess",
    greek: { script: "εἰρήνη", translit: "eirēnē" },
    webster: {
      headword: "PEACE",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "In a general sense, a state of quiet or tranquillity; freedom from disturbance or agitation; applicable to society, to individuals, or to the temper of the mind.",
        },
        {
          label: "5",
          text: "Freedom from agitation or disturbance by the passions, as from fear, terror, anger, anxiety or the like; quietness of mind; tranquillity; calmness; quiet of conscience.",
        },
        {
          label: "7",
          text: "Harmony; concord; a state of reconciliation between parties at variance.",
        },
      ],
    },
    plain:
      "A settled calm inside because you trust God — and the harmony you work to keep with other people.",
    short: "calm inside and harmony with others",
    examples: [
      "Before the recital, she prayed and felt peace instead of panic.",
      "He made peace with his brother by apologizing first.",
    ],
    refs: ["John 14:27", "Isaiah 26:3"],
    scenario: {
      title: "The group chat",
      text: "A heated argument breaks out in the class group chat. Instead of adding fuel, Rosa messages the two people privately and helps them sort it out.",
    },
    check: {
      right: "She felt peace during the storm because she trusted God to take care of her family.",
      wrong: "He kept the peace by yelling until everyone else stopped talking.",
      why: "Peace is calm and reconciliation — not winning by force.",
    },
    forms: ["peaceful", "peacefully", "peacemaker"],
    starters: [
      "Instead of worrying, he had peace because…",
      "She brought peace to the argument by…",
    ],
  },
  {
    id: "longsuffering",
    word: "Longsuffering",
    say: "LONG-suff-er-ing",
    greek: { script: "μακροθυμία", translit: "makrothumia" },
    webster: {
      headword: "LONG'SUF'FERING",
      pos: "adjective",
      senses: [
        {
          label: "",
          text: "Bearing injuries or provocation for a long time; patient; not easily provoked.",
        },
      ],
      note: "Webster's 1828 defines this headword as an adjective. In Galatians 5:22 the KJV uses it as a noun.",
    },
    plain:
      "Patience that keeps going. You put up with annoyance or unfair treatment for a long time without exploding or giving up on the person.",
    short: "patience that lasts through repeated provocation",
    examples: [
      "With longsuffering, the coach explained the same drill for the tenth time.",
      "Her longsuffering toward her teasing cousin surprised everyone.",
    ],
    refs: ["2 Peter 3:9", "Colossians 1:11"],
    scenario: {
      title: "Again and again",
      text: "Every afternoon Sam's little sister interrupts his homework. Every afternoon he stops, answers kindly, and gets back to work — for weeks.",
    },
    check: {
      right:
        "Even though his neighbor was rude every morning, he showed longsuffering by greeting him kindly each day.",
      wrong: "She showed longsuffering by quitting the team after one bad practice.",
      why: "Longsuffering endures provocation over a long time. Quitting quickly is the opposite.",
    },
    forms: [],
    starters: [
      "Even though… kept…, he showed longsuffering by…",
      "It took longsuffering for her to…",
    ],
  },
  {
    id: "gentleness",
    word: "Gentleness",
    say: "JEN-tul-ness",
    greek: { script: "χρηστότης", translit: "chrēstotēs" },
    webster: {
      headword: "GEN'TLENESS",
      pos: "noun",
      senses: [
        {
          label: "2",
          text: "Softness of manners; mildness of temper; sweetness of disposition; meekness.",
        },
        { label: "3", text: "Kindness; benevolence." },
        { label: "4", text: "Tenderness; mild treatment." },
      ],
      note: "Under sense 2, Webster quotes Galatians 5:22.",
    },
    plain:
      "A kind and tender way of treating people. You are careful with their feelings instead of harsh or rough.",
    short: "a kind, tender manner toward people",
    examples: [
      "The nurse spoke with such gentleness that the frightened child stopped crying.",
      "He corrected his teammate's mistake with gentleness, not sarcasm.",
    ],
    refs: ["2 Samuel 22:36", "Psalm 18:35"],
    scenario: {
      title: "The new kid",
      text: "A new student drops his tray in the cafeteria and everyone stares. Keoni quietly helps him clean up and says, “Happens to all of us. Come sit with us.”",
    },
    check: {
      right: "With gentleness, she helped the embarrassed boy pick up his scattered papers.",
      wrong: "He showed gentleness by pointing out her mistake loudly in front of the class.",
      why: "Gentleness is a soft, careful manner. Publicly embarrassing someone is harsh.",
    },
    forms: ["gentle", "gently"],
    starters: ["With gentleness, she…", "He showed gentleness when he spoke to…"],
  },
  {
    id: "goodness",
    word: "Goodness",
    say: "GOOD-ness",
    greek: { script: "ἀγαθωσύνη", translit: "agathōsunē" },
    webster: {
      headword: "GOOD'NESS",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "The moral qualities which constitute christian excellence; moral virtue; religion.",
        },
        {
          label: "2",
          text: "Kindness; benevolence; benignity of heart; but more generally, acts of kindness; charity; humanity exercised.",
        },
      ],
      note: "Under sense 1, Webster quotes Galatians 5:22.",
    },
    plain:
      "Doing what is right and actively doing good to others — goodness you can see in action.",
    short: "doing what is right and doing good to others",
    examples: [
      "In an act of goodness, the class collected coats for families who needed them.",
      "Her goodness showed when she returned the extra change the cashier gave her.",
    ],
    refs: ["Psalm 23:6", "Romans 2:4"],
    scenario: {
      title: "The wallet",
      text: "Diego finds a wallet with cash near the bike racks. Nobody is watching. He takes it straight to the school office.",
    },
    check: {
      right:
        "His goodness was clear when he shoveled his elderly neighbor's driveway without being asked.",
      wrong: "She showed goodness by keeping the lost phone because nobody saw her find it.",
      why: "Goodness does what is right and helps others, even unseen.",
    },
    forms: [],
    starters: ["Her goodness was clear when…", "In an act of goodness, he…"],
  },
  {
    id: "faith",
    word: "Faith",
    say: "fayth",
    greek: { script: "πίστις", translit: "pistis" },
    webster: {
      headword: "FAITH",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "Belief; the assent of the mind to the truth of what is declared by another, resting on his authority and veracity, without other evidence; the judgment that what another states or testifies is the truth.",
        },
        {
          label: "9",
          text: "Faithfulness; fidelity; a strict adherence to duty and fulfillment of promises.",
        },
      ],
    },
    plain:
      "Trusting God and what He has said — and being faithful yourself: dependable, loyal, keeping your word.",
    short: "trusting God and being dependable and loyal",
    examples: [
      "By faith, she kept praying for her friend even when nothing seemed to change.",
      "He showed faith by keeping his promise to help, though a better offer came along.",
    ],
    refs: ["Hebrews 11:1", "2 Corinthians 5:7"],
    scenario: {
      title: "Saturday mornings",
      text: "Zuri promised to serve at the food pantry every Saturday. On a cold, rainy morning when nobody would notice her absence, she still shows up.",
    },
    check: {
      right: "Because of her faith, she kept her commitment to the team even after a hard season.",
      wrong: "He showed faith by dropping his promise as soon as something more fun came up.",
      why: "Faith trusts and stays faithful. Breaking your word for something more fun is unfaithfulness.",
    },
    forms: ["faithful", "faithfully", "faithfulness"],
    starters: ["Even when it was hard, her faith led her to…", "He showed faith by keeping…"],
  },
  {
    id: "meekness",
    word: "Meekness",
    say: "MEEK-ness",
    greek: { script: "πρᾳότης", translit: "praotēs" },
    webster: {
      headword: "MEE'KNESS",
      pos: "noun",
      senses: [
        {
          label: "",
          text: "Softness of temper; mildness; gentleness; forbearance under injuries and provocations.",
        },
        {
          label: "1",
          text: "In an evangelical sense, humility; resignation; submission to the divine will, without murmuring or peevishness; opposed to pride, arrogance and refractoriness.",
        },
      ],
      note: "Webster cites Galatians 5:23 under the second sense.",
    },
    plain:
      "Strength under control. A meek person is humble and teachable, and doesn't need to fight back to prove a point. Meekness is not weakness.",
    short: "humble strength that doesn't need to fight back",
    examples: [
      "With meekness, the captain listened to the criticism and thanked the referee.",
      "Her meekness showed when she accepted correction without making excuses.",
    ],
    refs: ["Titus 3:2", "James 1:21"],
    scenario: {
      title: "Unfair review",
      text: "An older student mocks Clara's painting in front of others. Clara could list his mistakes too. Instead she says, “Thanks — I'll think about that,” and keeps working.",
    },
    check: {
      right: "Although he was the best player, he received the coach's correction with meekness.",
      wrong: "She showed meekness by bragging that nobody could teach her anything.",
      why: "Meekness is humble and teachable — the opposite of pride.",
    },
    forms: ["meek", "meekly"],
    starters: [
      "Instead of defending himself proudly, he showed meekness by…",
      "With meekness, she accepted…",
    ],
  },
  {
    id: "temperance",
    word: "Temperance",
    say: "TEM-per-ance",
    greek: { script: "ἐγκράτεια", translit: "enkrateia" },
    webster: {
      headword: "TEM'PERANCE",
      pos: "noun",
      senses: [
        {
          label: "1",
          text: "Moderation; particularly, habitual moderation in regard to the indulgence of the natural appetites and passions; restrained or moderate indulgence; as temperance in eating and drinking; temperance in the indulgence of joy or mirth.",
        },
        { label: "2", text: "Patience; calmness; sedateness; moderation of passion." },
      ],
    },
    plain:
      "Self-control. You rule your appetites, your temper and your impulses instead of letting them rule you.",
    short: "self-control over appetites, temper and impulses",
    examples: [
      "He practiced temperance by turning off the game when he said he would.",
      "It took temperance for her not to snap back at the insult.",
    ],
    refs: ["2 Peter 1:6", "Acts 24:25"],
    scenario: {
      title: "One more episode",
      text: "It is late and the next episode starts automatically. Ravi has a test tomorrow. He closes the laptop.",
    },
    check: {
      right:
        "When his friends dared him to lose his temper, he practiced temperance and walked away.",
      wrong: "She showed temperance by eating the whole cake because she wanted it.",
      why: "Temperance restrains an impulse. Giving in to every craving is the opposite.",
    },
    forms: ["temperate"],
    starters: [
      "When he was tempted to…, he practiced temperance by…",
      "It took temperance for her to…",
    ],
  },
];

export const WORD_BANK = VOCAB.map((v) => v.word);
export function vocab(id: string): VocabWord | undefined {
  return VOCAB.find((v) => v.id === id.toLowerCase());
}

/* ------------------------------ Stage 3 ------------------------------ */

export type Blank = { id: string; answer: string; hint: string; why: string };
export type ParagraphPart = string | Blank;
export type Paragraph = { id: string; level: string; parts: ParagraphPart[] };

export const PARAGRAPHS: Paragraph[] = [
  {
    id: "p1",
    level: "Warm-up",
    parts: [
      "Although Daniel was frustrated with his younger brother, who had interrupted him every evening that week, he demonstrated ",
      {
        id: "p1a",
        answer: "Longsuffering",
        hint: "Which word means patience that lasts through repeated provocation?",
        why: "Daniel has been provoked again and again and stays patient. That long-lasting patience is longsuffering.",
      },
      " by remaining patient. When his friends encouraged him to lose his temper, he practiced ",
      {
        id: "p1b",
        answer: "Temperance",
        hint: "Which word means ruling your own temper and impulses?",
        why: "Daniel is holding back an impulse — his temper. Controlling yourself is temperance.",
      },
      " instead.",
    ],
  },
  {
    id: "p2",
    level: "Rising",
    parts: [
      "When Maya's team lost the final, she still felt a deep ",
      {
        id: "p2a",
        answer: "Joy",
        hint: "A gladness that doesn't depend on the scoreboard.",
        why: "Maya is glad even though she lost. Gladness that survives disappointment is joy.",
      },
      " that did not depend on the scoreboard. Instead of arguing with the referee, she kept ",
      {
        id: "p2b",
        answer: "Peace",
        hint: "Calm inside, harmony with others.",
        why: "The sentence contrasts arguing with staying calm and settled. That is peace.",
      },
      " in her heart. Afterward she did an act of ",
      {
        id: "p2c",
        answer: "Goodness",
        hint: "Which word is about doing good deeds for others?",
        why: "Maya does something good for the other team. Webster's calls goodness “acts of kindness.”",
      },
      " by carrying the other team's equipment to their bus.",
    ],
  },
  {
    id: "p3",
    level: "Expert",
    parts: [
      "Elijah had promised to help at the food pantry every Saturday. Even when his friends invited him to the lake, he kept his word, showing ",
      {
        id: "p3a",
        answer: "Faith",
        hint: "Think of Webster's sense 9: fidelity, fulfilling promises.",
        why: "Elijah keeps a promise when it costs him. Being faithful and dependable is part of faith.",
      },
      ". When a volunteer criticized his work unfairly, he did not defend himself with pride but answered with ",
      {
        id: "p3b",
        answer: "Meekness",
        hint: "The opposite of pride and arrogance.",
        why: "The clue is “did not defend himself with pride.” Humble strength under unfair treatment is meekness.",
      },
      ". He spoke to a nervous first-time visitor with such ",
      {
        id: "p3c",
        answer: "Gentleness",
        hint: "A soft, tender manner of speaking.",
        why: "This blank describes the manner of his speech — soft and careful. That is gentleness.",
      },
      " that she relaxed right away. He did all of it out of ",
      {
        id: "p3d",
        answer: "Love",
        hint: "The motive behind everything else.",
        why: "This blank names his motive — caring about God and his neighbors. That is love.",
      },
      " for God and for his neighbors.",
    ],
  },
];

/* ------------------------------ Stage 5 ------------------------------ */

export type DetectiveCase = {
  word: string;
  target: string;
  decoys: string[];
  context: string;
  nearMiss?: Record<string, string>;
};

export const CASES: DetectiveCase[] = [
  {
    word: "love",
    target: "John 15:13",
    decoys: ["Psalm 119:105", "Hebrews 11:1", "Proverbs 3:5"],
    context:
      "Jesus is speaking to His disciples the night before the cross. He measures love by what it is willing to give up: the greatest love lays down its life for others.",
  },
  {
    word: "joy",
    target: "Psalm 16:11",
    decoys: ["John 14:27", "Joshua 1:9", "2 Peter 3:9"],
    context:
      "David says where complete joy is found: in God's presence. Joy here is tied to being near God, not to having an easy day.",
  },
  {
    word: "peace",
    target: "Isaiah 26:3",
    decoys: ["Psalm 23:6", "Philippians 4:13", "Titus 3:2"],
    context:
      "Isaiah connects peace with trust: the person whose mind is “stayed” — fixed — on God is kept in perfect peace.",
  },
  {
    word: "longsuffering",
    target: "2 Peter 3:9",
    decoys: ["Hebrews 11:1", "Psalm 16:11", "Proverbs 25:28"],
    context:
      "Peter describes God Himself as longsuffering. He is patient with people for a long time, giving them room to repent.",
  },
  {
    word: "gentleness",
    target: "Psalm 18:35",
    decoys: ["Titus 3:2", "John 15:13", "Joshua 1:9"],
    context:
      "David, a warrior king, says it was God's gentleness that made him great. Gentleness is not weakness — it comes from the strongest One of all.",
    nearMiss: {
      "Titus 3:2":
        "Close! Titus 3:2 has the word “gentle”, and it's a related idea. But the exact word you are hunting for is “gentleness”.",
    },
  },
  {
    word: "goodness",
    target: "Romans 2:4",
    decoys: ["Matthew 7:17", "Psalm 119:105", "John 14:27"],
    context:
      "Paul says the goodness of God leads people to repentance. God's kindness is meant to turn hearts toward Him.",
    nearMiss: {
      "Matthew 7:17":
        "Good eye — Matthew 7:17 says “good” more than once, and it is even about fruit. But the exact word “goodness” isn't there.",
    },
  },
  {
    word: "faith",
    target: "2 Corinthians 5:7",
    decoys: ["Proverbs 3:5", "Isaiah 26:3", "Psalm 1:3"],
    context:
      "Paul describes the believer's whole way of living — “we walk” — as trusting what God has said rather than only what the eyes can see.",
    nearMiss: {
      "Proverbs 3:5":
        "Proverbs 3:5 is about trusting the LORD, which is what faith does — but the word “faith” itself isn't in that verse.",
    },
  },
  {
    word: "meekness",
    target: "James 1:21",
    decoys: ["2 Samuel 22:36", "Romans 8:5", "Philippians 4:13"],
    context:
      "James tells believers how to receive God's word: with meekness — humbly and teachably, not arguing with it.",
  },
  {
    word: "temperance",
    target: "Acts 24:25",
    decoys: ["Proverbs 25:28", "Romans 15:13", "John 15:5"],
    context:
      "Paul is on trial before the governor Felix. He reasons about righteousness, temperance and judgment — and the powerful governor trembles.",
    nearMiss: {
      "Proverbs 25:28":
        "Sharp thinking — Proverbs 25:28 describes someone with no rule over his own spirit, the opposite of temperance. But the word itself isn't used there.",
    },
  },
];

/* ------------------------------ Stage 6 ------------------------------ */

export type ScenarioChoice = {
  label: string;
  outcome: string;
  quality: "wise" | "mixed" | "unwise";
};
export type Scenario = {
  id: string;
  theme: string;
  title: string;
  image: string;
  alt: string;
  setup: string;
  choices: ScenarioChoice[];
  fruits: string[];
  fruitWhy: string;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "sc1",
    theme: "Disagreement with a friend",
    title: "Game Over?",
    image: couch.url,
    alt: "Two boys on a couch, one holding a controller and frowning, the other with arms crossed",
    setup:
      "You and Leo are tied in the last round. You win — and Leo says you cheated. He crosses his arms and won't look at you. You know you played fairly.",
    choices: [
      {
        label: "“I didn't cheat. You're just a sore loser.”",
        outcome:
          "Leo grabs his jacket and leaves. You were right about the game — and you spend the evening alone, replaying the argument in your head.",
        quality: "unwise",
      },
      {
        label: "Say nothing, but refuse to play with him again.",
        outcome:
          "There is no shouting, but there is no friendship either. The silence stretches for days and the problem is still sitting there.",
        quality: "mixed",
      },
      {
        label:
          "“I played fair, but I don't want this to wreck our friendship. Want to watch the replay together?”",
        outcome:
          "Leo is quiet for a moment. You watch the replay, he sees it was fair, and mumbles “sorry.” You start a new round.",
        quality: "wise",
      },
    ],
    fruits: ["Peace"],
    fruitWhy:
      "You cared more about restoring harmony than about winning the argument. Webster's calls peace “a state of reconciliation between parties at variance.”",
  },
  {
    id: "sc2",
    theme: "A difficult family situation",
    title: "Homework Interrupted",
    image: kitchen.url,
    alt: "A girl doing homework at a kitchen table while her little brother tugs her sleeve holding a toy rocket",
    setup:
      "It is the fourth time tonight. Your five-year-old brother is tugging your sleeve again, asking you to look at his rocket. Your essay is due tomorrow.",
    choices: [
      {
        label: "Snap: “Go AWAY! You ruin everything!”",
        outcome:
          "He bursts into tears and runs out. Your mom comes in, the whole house is tense, and you can't concentrate anyway.",
        quality: "unwise",
      },
      {
        label:
          "Take a breath, look at his rocket for one minute, and promise ten minutes of play when you finish.",
        outcome:
          "He beams, and goes off to “fuel the rocket.” He comes back once more — and you answer kindly again. You finish the essay and keep your promise.",
        quality: "wise",
      },
      {
        label: "Ignore him completely and put on headphones.",
        outcome:
          "The tugging turns into shouting. You haven't been unkind, exactly, but he feels invisible and the interruptions get worse.",
        quality: "mixed",
      },
    ],
    fruits: ["Longsuffering"],
    fruitWhy:
      "You were provoked again and again and stayed patient. Webster's: “bearing … provocation for a long time; patient; not easily provoked.”",
  },
  {
    id: "sc3",
    theme: "Peer pressure",
    title: "The Side Door",
    image: hallway.url,
    alt: "A boy with a backpack hesitating in a school hallway while three classmates wave him toward an exit door",
    setup:
      "Three classmates are slipping out the side door to skip last period. “Come on, nobody will know. Don't be boring.” Part of you really wants to go.",
    choices: [
      {
        label: "Go with them. It's only one class.",
        outcome:
          "The afternoon is fun for about twenty minutes. Then the office calls home. Your parents' trust takes longer to rebuild than the class would have taken to sit through.",
        quality: "unwise",
      },
      {
        label: "“No thanks — I'm staying. See you tomorrow.” Then walk to class.",
        outcome:
          "They laugh, and it stings. But one of them catches up with you a minute later: “Honestly, I didn't want to go either.”",
        quality: "wise",
      },
      {
        label: "Stay, but tell everyone at lunch tomorrow what they did so they look bad.",
        outcome:
          "You did the right thing at the door, then used it to make yourself look better. The three of them stop trusting you.",
        quality: "mixed",
      },
    ],
    fruits: ["Temperance"],
    fruitWhy:
      "You wanted to go and ruled that impulse instead of letting it rule you. That self-control is temperance.",
  },
  {
    id: "sc4",
    theme: "Responding to criticism",
    title: "Tough Critic",
    image: artRoom.url,
    alt: "A girl with red braids holding her landscape painting while an older student points at it critically",
    setup:
      "An older student looks at your painting and says, loud enough for the room to hear, “The trees are way out of proportion. Did you even plan this?” Some of what he says might be true.",
    choices: [
      {
        label: "“At least I can paint. Yours looks like a kindergartner did it.”",
        outcome:
          "The room goes silent. You defended your pride, hurt him, and learned nothing about your trees.",
        quality: "unwise",
      },
      {
        label: "“Thanks. Show me what you mean about the proportions?”",
        outcome:
          "He is caught off guard. He points out one real problem, you fix it, and the painting improves. He even compliments your sky.",
        quality: "wise",
      },
      {
        label: "Say nothing, then quietly throw the painting away.",
        outcome:
          "You avoided a fight, but you let one harsh comment decide what your work is worth.",
        quality: "mixed",
      },
    ],
    fruits: ["Meekness"],
    fruitWhy:
      "You had every chance to strike back and chose humility instead. Webster's: “forbearance under injuries and provocations … opposed to pride.”",
  },
  {
    id: "sc5",
    theme: "Remaining faithful during difficulties",
    title: "Rainy Saturday",
    image: pantry.url,
    alt: "A girl in a rain jacket carrying a box of canned food toward a community food pantry on a rainy morning",
    setup:
      "You promised to serve at the food pantry every Saturday this term. Today it is cold and pouring. Two other volunteers have cancelled, and nobody would blame you for staying in bed.",
    choices: [
      {
        label: "Go anyway, because you gave your word.",
        outcome:
          "With two volunteers missing, you turn out to be badly needed. A mother thanks you as you carry her box to the car. You are soaked — and glad you came.",
        quality: "wise",
      },
      {
        label: "Text “sorry, can't make it” and go back to sleep.",
        outcome:
          "The line at the pantry moves slowly with so few helpers. Next week the coordinator is kind about it, but she no longer counts on you.",
        quality: "unwise",
      },
      {
        label: "Go, but complain the whole time about the weather.",
        outcome:
          "You kept your promise, and that matters. But your grumbling makes the morning heavier for everyone working beside you.",
        quality: "mixed",
      },
    ],
    fruits: ["Faith"],
    fruitWhy:
      "You were faithful — you kept your promise when it was costly. Webster's sense 9 of faith: “faithfulness; fidelity; a strict adherence to duty and fulfillment of promises.”",
  },
  {
    id: "sc6",
    theme: "Demonstrating kindness",
    title: "Room at the Table",
    image: cafeteria.url,
    alt: "A boy sliding over on a cafeteria bench to make room for a nervous new student holding a lunch tray",
    setup:
      "A new student is standing with his tray, scanning the cafeteria. Your table is full of your friends, mid-joke. He glances your way and quickly looks down.",
    choices: [
      {
        label: "Slide over: “Hey, there's room here. I'm glad you came over.”",
        outcome:
          "His shoulders drop with relief. By the end of lunch he has told the best story at the table.",
        quality: "wise",
      },
      {
        label: "Pretend you didn't see him.",
        outcome:
          "He eats alone by the wall. Nothing dramatic happens — which is exactly the problem.",
        quality: "unwise",
      },
      {
        label: "Wave him over, then tease him about his old school to make your friends laugh.",
        outcome:
          "He sits down, but he is the joke now. The invitation was kind; the way you treated him was not.",
        quality: "mixed",
      },
    ],
    fruits: ["Gentleness", "Goodness", "Love"],
    fruitWhy:
      "You treated a nervous person with a kind, careful manner — that is gentleness. Making room for him was also an act of goodness, and both flow from love.",
  },
];

/* ------------------------------ Stage 7 ------------------------------ */

export const DEEP = {
  whyFruit: {
    id: "deep-why-fruit",
    prompt:
      "Why do you think Paul describes these nine qualities as “fruit” instead of calling them rules, goals or works?",
    hints: [
      "Where does fruit come from? Does a branch produce it by straining?",
      "Compare the word “works” in verse 19 with “fruit” in verse 22.",
    ],
    ideas: [
      "Fruit grows naturally out of what a tree is and what it is connected to.",
      "“Works” are things a person produces; “fruit” is produced in a person by the Spirit.",
      "Fruit takes time to grow, and it shows what kind of tree it is.",
    ],
  },
  sort: {
    prompt: "Sort each word into the list where Paul places it.",
    categories: [
      { id: "flesh", label: "Works of the flesh (vv. 19–21)" },
      { id: "spirit", label: "Fruit of the Spirit (vv. 22–23)" },
    ],
    items: [
      { id: "wrath", label: "wrath", category: "flesh" },
      { id: "peace", label: "peace", category: "spirit" },
      { id: "strife", label: "strife", category: "flesh" },
      { id: "meekness", label: "meekness", category: "spirit" },
      { id: "envyings", label: "envyings", category: "flesh" },
      { id: "temperance", label: "temperance", category: "spirit" },
      { id: "variance", label: "variance", category: "flesh" },
      { id: "longsuffering", label: "longsuffering", category: "spirit" },
    ],
  },
  sequence: {
    prompt: "Put the steps of Paul's argument in the order they appear in Galatians 5:16–26.",
    items: [
      {
        id: "s1",
        label: "Walk in the Spirit, and you will not fulfil the lust of the flesh. (v. 16)",
      },
      { id: "s2", label: "The flesh and the Spirit are contrary to one another. (v. 17)" },
      { id: "s3", label: "The works of the flesh are manifest — and Paul lists them. (vv. 19–21)" },
      { id: "s4", label: "But the fruit of the Spirit is… (vv. 22–23)" },
      { id: "s5", label: "Those who are Christ's have crucified the flesh. (v. 24)" },
      { id: "s6", label: "If we live in the Spirit, let us also walk in the Spirit. (v. 25)" },
    ],
    explain:
      "Paul begins and ends with the same instruction — walk in the Spirit — and puts the contrast between flesh and Spirit in the middle.",
  },
  picks: [
    {
      prompt:
        "Tap the verse that explains what those who belong to Christ have done with the flesh.",
      answer: 24,
      explain:
        "Verse 24: “they that are Christ's have crucified the flesh with the affections and lusts.” To crucify is to put to death — a decisive break, not a negotiation.",
    },
    {
      prompt: "Tap the verse where Paul says “against such there is no law.”",
      answer: 23,
      explain:
        "Verse 23. No law forbids love, joy or temperance. You never need a rule to restrain someone from being too gentle or too faithful.",
    },
  ],
  map: {
    prompt: "Concept map: connect each phrase from the passage to what it means.",
    pairs: [
      { left: "Walk in the Spirit", right: "Live each day guided by God's Spirit" },
      { left: "The flesh", right: "The selfish nature that wants its own way" },
      { left: "Works … are manifest", right: "The results are obvious to see" },
      { left: "Crucified the flesh", right: "A decisive “no” to the old way of living" },
      { left: "Against such there is no law", right: "Nothing forbids these qualities" },
    ],
  },
  noLaw: {
    id: "deep-no-law",
    prompt:
      "What is the relationship between walking in the Spirit and the works of the flesh? Use verse 16 or 17 in your answer.",
    hints: [
      "Verse 17 says the two are “contrary the one to the other.”",
      "Can a person walk in two opposite directions at once?",
    ],
    ideas: [
      "They are opposites — verse 17 says they are contrary.",
      "Walking in the Spirit is how a person does not fulfil the lust of the flesh (v. 16).",
      "Paul doesn't say to fight the flesh by willpower alone; he says to walk in a different direction.",
    ],
  },
};

/* ------------------------------ Stage 8 ------------------------------ */

export const SCIENCE = {
  parts: [
    {
      id: "roots",
      name: "Roots",
      fact: "Roots anchor the tree and absorb water and dissolved minerals from the soil.",
    },
    {
      id: "trunk",
      name: "Trunk",
      fact: "Tube-like tissue called xylem carries water up from the roots; phloem carries sugars from the leaves to the rest of the tree.",
    },
    {
      id: "leaves",
      name: "Leaves",
      fact: "In photosynthesis, leaves use sunlight, water and carbon dioxide to make sugar — the tree's food.",
    },
    {
      id: "blossom",
      name: "Blossom",
      fact: "Flowers must be pollinated, often by bees. Pollination is what allows fruit to begin forming.",
    },
    {
      id: "fruit",
      name: "Fruit",
      fact: "After pollination, part of the flower develops into fruit around the seeds. It takes a whole season of water, nutrients and sunlight.",
    },
  ],
  bridge:
    "Paul uses fruit as a metaphor — a word-picture — not as a science lesson. The picture works because of what you just saw: fruit is not manufactured by effort. It grows over time from what the tree is connected to.",
  tf: [
    {
      text: "Fruit develops from a flower after it has been pollinated.",
      answer: true,
      explain: "Correct. No pollination, no fruit.",
    },
    {
      text: "A branch cut off from the tree can keep producing fruit by itself.",
      answer: false,
      explain:
        "A cut branch loses its supply of water and nutrients. Compare John 15:5: “without me ye can do nothing.”",
    },
    {
      text: "When Paul writes “the fruit of the Spirit”, he is making a scientific statement about plants.",
      answer: false,
      explain:
        "He is using a metaphor: comparing spiritual growth to something familiar in nature.",
    },
  ],
};

export const ENGLISH = {
  note: "A metaphor describes one thing as if it were another in order to explain it. Paul never says “this is like fruit” — he simply calls it fruit. Notice the grammar too: “works” (v. 19) is plural, but “fruit” (v. 22) is singular, with the singular verb “is”. Nine qualities, one fruit.",
  sort: {
    categories: [
      { id: "fig", label: "Figurative (a word-picture)" },
      { id: "lit", label: "Literal (plain fact)" },
    ],
    items: [
      { id: "e1", label: "“Walk in the Spirit”", category: "fig" },
      { id: "e2", label: "Paul wrote a letter to the churches of Galatia", category: "lit" },
      { id: "e3", label: "“the fruit of the Spirit”", category: "fig" },
      { id: "e4", label: "Galatia was a Roman province", category: "lit" },
      { id: "e5", label: "“crucified the flesh”", category: "fig" },
    ],
  },
};

export const HISTORY = {
  intro:
    "Galatia was a region in the middle of Asia Minor — modern Turkey. It took its name from Gauls, Celtic tribes who settled there in the 3rd century BC. Rome made it a province in 25 BC. On his first missionary journey Paul preached in cities in the southern part of the province (Acts 13–14).",
  places: [
    {
      id: "antioch-syria",
      name: "Antioch (Syria)",
      x: 78,
      y: 70,
      fact: "The church that sent Paul and Barnabas out (Acts 13:1–3).",
    },
    {
      id: "pisidian-antioch",
      name: "Antioch of Pisidia",
      x: 38,
      y: 44,
      fact: "Paul preached in the synagogue here; many believed and others stirred up opposition (Acts 13:14–50).",
    },
    {
      id: "iconium",
      name: "Iconium",
      x: 50,
      y: 48,
      fact: "Paul and Barnabas stayed “long time … speaking boldly” before being forced to flee (Acts 14:1–6).",
    },
    {
      id: "lystra",
      name: "Lystra",
      x: 52,
      y: 58,
      fact: "Paul healed a lame man here — and was later stoned and left for dead (Acts 14:8–20).",
    },
    {
      id: "derbe",
      name: "Derbe",
      x: 62,
      y: 60,
      fact: "They preached the gospel and taught many, then retraced their steps to strengthen the new churches (Acts 14:20–23).",
    },
  ],
  timeline: {
    prompt: "Put these events in order, earliest first.",
    items: [
      { id: "h1", label: "Celtic tribes (Gauls) settle in central Asia Minor — 3rd century BC" },
      { id: "h2", label: "Galatia becomes a Roman province — 25 BC" },
      { id: "h3", label: "Paul and Barnabas preach in cities of southern Galatia — Acts 13–14" },
      { id: "h4", label: "Paul writes his letter to the churches of Galatia" },
    ],
    explain:
      "Scholars date the letter between about AD 48 and the mid-50s, and discuss exactly which churches in the province first received it.",
  },
};

export const GREEK = {
  intro:
    "Paul wrote this letter in Greek, the common language of the Roman world. Here are some of the words behind the English of Galatians 5.",
  words: [
    { script: "καρπός", translit: "karpos", english: "fruit", note: "Singular in verse 22." },
    {
      script: "πνεῦμα",
      translit: "pneuma",
      english: "Spirit",
      note: "The word can also mean breath or wind.",
    },
    {
      script: "σάρξ",
      translit: "sarx",
      english: "flesh",
      note: "Used by Paul for the self-centered human nature.",
    },
    { script: "ἀγάπη", translit: "agapē", english: "love", note: "First in the list." },
    {
      script: "μακροθυμία",
      translit: "makrothumia",
      english: "longsuffering",
      note: "Built from makros (long) and thumos (temper): “long-tempered.”",
    },
    {
      script: "ἐγκράτεια",
      translit: "enkrateia",
      english: "temperance",
      note: "From kratos, strength or rule: mastery over oneself.",
    },
  ],
};

/* ------------------------------ Stage 9 ------------------------------ */

export const FINAL = {
  scriptureRounds: [
    { word: "faith", target: "Hebrews 11:1", decoys: ["Isaiah 26:3", "Psalm 23:6", "John 15:5"] },
    { word: "peace", target: "John 14:27", decoys: ["Psalm 16:11", "2 Peter 1:6", "James 1:21"] },
  ],
  paragraph: {
    id: "pf",
    level: "Final",
    parts: [
      "The night before the science fair, Priya's partner dropped out. Instead of panicking, she prayed and felt a quiet ",
      {
        id: "pfa",
        answer: "Peace",
        hint: "Calm inside instead of panic.",
        why: "The contrast is with panicking. A settled calm that comes from trusting God is peace.",
      },
      " settle over her. A classmate offered to send her last year's winning project to copy, but she refused, exercising ",
      {
        id: "pfb",
        answer: "Temperance",
        hint: "Ruling an impulse instead of giving in.",
        why: "Priya restrains a tempting shortcut. Mastery over your impulses is temperance.",
      },
      ". When her own display earned a ribbon, she was filled with ",
      {
        id: "pfc",
        answer: "Joy",
        hint: "Deep gladness.",
        why: "This blank names her gladness in something good. That is joy.",
      },
      " and thanked God.",
    ] as ParagraphPart[],
  },
  scenarios: [
    {
      id: "f1",
      text: "All season, Jonah's teammate keeps missing passes. Week after week, Jonah keeps encouraging him and never snaps.",
      fruits: ["Longsuffering"],
      why: "The key is “week after week.” Patience that endures over a long time is longsuffering.",
    },
    {
      id: "f2",
      text: "A rumor spreads about Ava. She corrects it calmly and humbly, without boasting and without attacking the person who started it.",
      fruits: ["Meekness"],
      why: "Ava has the strength to strike back and humbly chooses not to. That is meekness.",
    },
  ],
  written: {
    id: "final-reflection",
    prompt:
      "Paul says “the fruit of the Spirit is…” — not “the works of the believer are…”. In your own words, what difference does that make for how a person grows in these qualities?",
    hints: ["Think about who produces fruit, and who produces works.", "Look back at verse 25."],
    ideas: [
      "The Spirit produces the fruit; the believer's part is to walk in the Spirit.",
      "Growth takes time, like fruit on a tree.",
      "It keeps a person from pride (v. 26), because the fruit is the Spirit's.",
    ],
  },
  tf: [
    {
      text: "According to verse 18, those who are led of the Spirit are not under the law.",
      answer: true,
      explain: "Verse 18: “But if ye be led of the Spirit, ye are not under the law.”",
    },
    {
      text: "Paul lists exactly seven qualities as the fruit of the Spirit.",
      answer: false,
      explain:
        "There are nine: love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance.",
    },
    {
      text: "In verse 17, Paul says the flesh and the Spirit work together in harmony.",
      answer: false,
      explain: "He says they are “contrary the one to the other.”",
    },
  ],
};
