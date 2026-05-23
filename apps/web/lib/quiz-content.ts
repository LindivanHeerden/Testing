export type TypeCode = "rr" | "pp" | "av" | "gr" | "es" | "wf" | "hs";

export type AuPairType = {
  code: TypeCode;
  shortLabel: string;
  headline: string;
  color: string;
  deep: string;
  wash: string;
  soft: string;
  description: string;
  strength: string;
  watchOut: string;
  challenge: string;
  tryThis: string;
  traits: string[];
};

export type Answer = { text: string; type: TypeCode };
export type Question = { q: string; answers: Answer[] };

export const TYPES: Record<TypeCode, AuPairType> = {
  rr: {
    code: "rr",
    shortLabel: "The Ready One",
    headline: "Grounded and growing",
    color: "#7A8B6C",
    deep: "#5C6E50",
    wash: "#E4EADD",
    soft: "#C9D4BC",
    description:
      "You handle this year the way it deserves to be handled. You communicate when things are hard, you adapt without losing yourself, and you know that a bumpy week does not mean a failed placement.",
    strength:
      "You can hold your own in difficult conversations without it becoming a conflict. Host families trust you quickly.",
    watchOut:
      "Be careful not to take on the emotional weight of a struggling host family. Your stability is an asset, not a free service.",
    challenge:
      "Your real challenge this year is learning when to invest more and when to protect your own energy.",
    tryThis:
      "Check in with yourself honestly. Are you genuinely thriving, or just coping well? There is a difference.",
    traits: ["grounded", "self-aware", "adaptable", "steady"],
  },
  pp: {
    code: "pp",
    shortLabel: "The Caring Giver",
    headline: "Your warmth is your gift. And your trap.",
    color: "#E89B8B",
    deep: "#C77562",
    wash: "#FBE8E1",
    soft: "#F4CFC4",
    description:
      "You are one of the warmest people in any room. You pick up on what others need and you want to help. But you say yes when you mean no, and over time that gap between what you feel and what you say becomes exhausting.",
    strength:
      "Host families love you. You are attuned, patient, and genuinely invested in the children.",
    watchOut:
      "You stop speaking up for yourself until you are completely depleted. By then it feels too late to raise anything.",
    challenge:
      "Your real challenge this year is learning that saying no to a request is not the same as rejecting a person.",
    tryThis:
      "Before you say yes to anything extra, pause for just two seconds. That pause is the start of a boundary.",
    traits: ["empathetic", "devoted", "over-extends", "people-first"],
  },
  av: {
    code: "av",
    shortLabel: "The Quiet Keeper",
    headline: "You keep the peace. Until you cannot.",
    color: "#C77562",
    deep: "#A85A47",
    wash: "#F1D9D0",
    soft: "#E3BAAE",
    description:
      "You are patient, calm, and easy to live with. You choose your battles and do not make a fuss. But when avoiding discomfort becomes your default, the things you never address become the reasons you are miserable by month four.",
    strength:
      "You are rarely reactive and genuinely easy to share a home with. You bring a calm presence.",
    watchOut: "Silence is not safety. The things you bottle up do not disappear. They compound.",
    challenge:
      "Your real challenge this year is learning to say a small thing before it becomes a big thing.",
    tryThis: "Identify one thing that has been quietly bothering you. Just name it to yourself.",
    traits: ["calm", "patient", "conflict-averse", "easy-going"],
  },
  gr: {
    code: "gr",
    shortLabel: "The Fairness Seeker",
    headline: "You notice everything. Now what?",
    color: "#C9889A",
    deep: "#A56A7C",
    wash: "#F2DAE0",
    soft: "#E3BCC6",
    description:
      "You have a sharp eye for when things are out of balance, and you are often right. Your sense of fairness is a real strength. But when every experience becomes evidence of how you have been wronged, the list gets heavy.",
    strength:
      "You notice imbalance early. That instinct is valuable if it leads to action rather than resentment.",
    watchOut:
      "Collecting grievances quietly feels like protecting yourself. It actually keeps you stuck.",
    challenge:
      "Your real challenge this year is channelling your sense of fairness into one clear conversation, not a mental case file.",
    tryThis:
      "Pick one thing on your list and ask: have I actually said this out loud to the right person?",
    traits: ["perceptive", "principled", "observant", "justice-minded"],
  },
  es: {
    code: "es",
    shortLabel: "The Bold Explorer",
    headline: "You took a leap. Now dig in.",
    color: "#C9A961",
    deep: "#9A7B30",
    wash: "#F4ECD8",
    soft: "#E5D49F",
    description:
      "You were brave enough to leave when others were still thinking about it. That counts for something. But if the main driver was getting out rather than going somewhere, the novelty fades faster than you expect.",
    strength:
      "You are bold, adaptable, and not afraid of discomfort. You move quickly and figure things out.",
    watchOut:
      "When the honeymoon phase ends around month three, you may feel there is no reason to push through.",
    challenge:
      "Your real challenge this year is building something that feels like yours, not just escaping somewhere new.",
    tryThis:
      "Write down one thing you actually want to build or learn this year. Not just experience. Something specific.",
    traits: ["adventurous", "bold", "restless", "spontaneous"],
  },
  wf: {
    code: "wf",
    shortLabel: "The Deep Connector",
    headline: "You want real connection. Go get it.",
    color: "#7A8B9F",
    deep: "#5C6E82",
    wash: "#DCE3EB",
    soft: "#BFCBD8",
    description:
      "You are not interested in surface-level small talk. When you connect, it is meaningful. But you tend to wait for others to come to you, and waiting is a strategy that rarely pays off.",
    strength: "Your friendships run deep. The people in your life feel genuinely seen by you.",
    watchOut: "Waiting is comfortable but lonely. The longer you wait, the harder it becomes to start.",
    challenge:
      "Your real challenge this year is taking one small social risk per week, even when it feels unnecessary.",
    tryThis:
      "Send one message to someone you would like to get to know better. That is it. Just one.",
    traits: ["thoughtful", "loyal", "introspective", "meaningful"],
  },
  hs: {
    code: "hs",
    shortLabel: "Finding Her Feet",
    headline: "You are in transition. That is okay.",
    color: "#9A8E7E",
    deep: "#776B5B",
    wash: "#E8E1D3",
    soft: "#CFC4B0",
    description:
      "You left a lot behind and you are still figuring out who you are outside of home and everything familiar. The au pair year can be one of the most identity-forming experiences of your life.",
    strength:
      "You are emotionally honest and you feel things deeply. That self-awareness is the foundation of real growth.",
    watchOut:
      "Waiting for the homesickness to pass on its own is not a strategy. It needs active, small steps toward belonging.",
    challenge:
      "Your real challenge this year is building one anchor: one person, place, or routine that makes this feel like your life.",
    tryThis:
      "Create one small ritual that is just for you. Anything that says: I live here now.",
    traits: ["honest", "in-transition", "sensitive", "becoming"],
  },
};

export const QUESTIONS: Question[] = [
  {
    q: "Your host family asks you to babysit on your day off with less than an hour’s notice. You had plans. What do you do?",
    answers: [
      { text: "Say yes straight away. You do not want to let them down.", type: "pp" },
      { text: "Say no, and suggest they give you more notice next time.", type: "rr" },
      { text: "Say yes but feel annoyed about it for the rest of the week.", type: "av" },
      { text: "Say yes, then add it to your mental list of things that are not fair.", type: "gr" },
    ],
  },
  {
    q: "Your host family gives you feedback about how you handled bedtime. It stings a little. What happens next?",
    answers: [
      { text: "You apologise more than necessary and feel embarrassed for days.", type: "pp" },
      { text: "You ask a follow-up question and try something different tomorrow.", type: "rr" },
      { text: "You feel defensive. It did not feel like a fair thing to say.", type: "gr" },
      { text: "You say nothing but privately decide to be more careful around them.", type: "av" },
    ],
  },
  {
    q: "Three weeks in, you are feeling lonely. What do you actually do?",
    answers: [
      { text: "Wait for the family or other au pairs to reach out to you.", type: "wf" },
      { text: "Message the local au pair group and suggest meeting up.", type: "rr" },
      { text: "Call home more and spend more time on your phone.", type: "es" },
      { text: "Keep it to yourself. You do not want to seem like you cannot handle it.", type: "av" },
    ],
  },
  {
    q: "The host parents keep adding small tasks that were not in your original agreement. What happens?",
    answers: [
      { text: "You just do them. You do not want to make things awkward.", type: "pp" },
      { text: "You do them but slowly build a quiet case for how unfair this is.", type: "gr" },
      { text: "You bring it up calmly and ask to review the agreement together.", type: "rr" },
      { text: "You say nothing for weeks, then one day it all comes out at once.", type: "av" },
    ],
  },
  {
    q: "Be honest. What was the main reason you became an au pair?",
    answers: [
      { text: "I needed a fresh start and wanted to get away from home.", type: "es" },
      { text: "I genuinely love being around kids and wanted this experience.", type: "rr" },
      { text: "I wanted to meet people and find my confidence somewhere new.", type: "wf" },
      { text: "It felt like what I was supposed to do. I did not want to disappoint anyone.", type: "pp" },
    ],
  },
  {
    q: "The kids ignore your rules and the parents do not seem to back you up. What do you do?",
    answers: [
      { text: "Ask the parents for specific strategies you can use together.", type: "rr" },
      { text: "Note it as another sign that you are not being supported properly.", type: "gr" },
      { text: "Let it go rather than risk an uncomfortable conversation.", type: "av" },
      { text: "Try being extra warm and patient hoping things improve on their own.", type: "pp" },
    ],
  },
  {
    q: "It is your free Saturday. What actually happens?",
    answers: [
      { text: "You explore somewhere new, just like you planned.", type: "rr" },
      { text: "You spend most of it scrolling, feeling a bit flat.", type: "es" },
      { text: "You stay home hoping the family might include you in their plans.", type: "wf" },
      { text: "You feel guilty resting and end up helping around the house anyway.", type: "pp" },
    ],
  },
  {
    q: "A host parent spoke to you in a way that did not sit right. What do you do?",
    answers: [
      { text: "Bring it up calmly once things have settled.", type: "rr" },
      { text: "Say nothing. Maybe you are overreacting.", type: "av" },
      { text: "Say nothing but feel hurt and file it away mentally.", type: "gr" },
      { text: "Message a friend back home about it but do not say anything to the family.", type: "es" },
    ],
  },
  {
    q: "How do you feel about asking for help when you are struggling?",
    answers: [
      { text: "Fine. You know you cannot do everything alone.", type: "rr" },
      { text: "Uncomfortable. It feels like admitting you are not coping.", type: "hs" },
      { text: "You avoid it. You do not want to be a burden.", type: "pp" },
      { text: "You wait for someone to notice and offer. Asking feels too vulnerable.", type: "wf" },
    ],
  },
  {
    q: "Think of a time things got hard. What did you actually do?",
    answers: [
      { text: "I pushed through quietly and figured it out on my own.", type: "av" },
      { text: "I spoke to someone about it and tried to find a solution together.", type: "rr" },
      { text: "I started thinking about whether it was even worth continuing.", type: "es" },
      { text: "I kept a mental note of everything that felt unfair.", type: "gr" },
    ],
  },
  {
    q: "What does a really good week as an au pair look like for you?",
    answers: [
      { text: "The family is happy with me and things run smoothly.", type: "pp" },
      { text: "I connected with the kids, had time to myself, and did something new.", type: "rr" },
      { text: "I had adventures and the week did not feel too heavy.", type: "es" },
      { text: "I had real conversations and did not spend much time alone.", type: "wf" },
    ],
  },
  {
    q: "Another au pair vents to you about a situation that sounds a lot like yours. What happens?",
    answers: [
      { text: "You feel relieved. You open up and talk it through together.", type: "rr" },
      { text: "You listen but do not share much. No need to add to the drama.", type: "av" },
      { text: "You finally feel seen. You add your stories and feel validated.", type: "gr" },
      { text: "You realise you have been putting up with things you should not have been.", type: "pp" },
    ],
  },
  {
    q: "What are you most scared of about this experience?",
    answers: [
      { text: "That I will be lonely and struggle to make real friends.", type: "wf" },
      { text: "That I will say the wrong thing and damage the relationship with the family.", type: "pp" },
      { text: "That the family will treat me unfairly and I will not know what to do.", type: "gr" },
      { text: "That once the novelty wears off, I will not know why I am there.", type: "es" },
    ],
  },
  {
    q: "The host family is going through something stressful. The mood in the house shifts. What do you do?",
    answers: [
      { text: "Give them space, keep doing your job well, and check in gently.", type: "rr" },
      { text: "Try extra hard to be helpful. You want them to feel supported.", type: "pp" },
      { text: "Keep your head down and hope it passes quickly.", type: "av" },
      { text: "Feel unsettled. You are not sure where you stand.", type: "hs" },
    ],
  },
  {
    q: "You have three completely unstructured days. No plans, no obligations. How do you feel?",
    answers: [
      { text: "Excited. I already have a list of things I want to do.", type: "rr" },
      { text: "Anxious. I feel better when I know what is expected of me.", type: "hs" },
      { text: "Relieved but also a bit flat. I need external things to feel motivated.", type: "es" },
      { text: "I would probably end up helping someone else just to feel useful.", type: "pp" },
    ],
  },
];

export function calcResult(answers: (Answer | null)[]): TypeCode {
  const tally: Partial<Record<TypeCode, number>> = {};
  answers.forEach((a) => {
    if (a) tally[a.type] = (tally[a.type] ?? 0) + 1;
  });
  let top: TypeCode = "pp";
  let topCount = 0;
  (Object.entries(tally) as [TypeCode, number][]).forEach(([type, count]) => {
    if (count > topCount) {
      top = type;
      topCount = count;
    }
  });
  return top;
}
