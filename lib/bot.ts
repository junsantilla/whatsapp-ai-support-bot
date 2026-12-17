import {
  FALLBACK_CHIPS,
  KNOWLEDGE_BASE,
  PRIMARY_CHIPS,
  type FaqId,
  type KnowledgeEntry,
} from "./knowledge";

export type ReplyKind =
  | "faq"
  | "greeting"
  | "thanks"
  | "fallback"
  | "handoff";

export interface BotReply {
  kind: ReplyKind;
  text: string;
  quickReplies: string[];
  intent?: FaqId;
}

const HUMAN_PHRASES = [
  "human",
  "real person",
  "live agent",
  "live person",
  "representative",
  "agent",
  "speak to someone",
  "talk to someone",
  "talk to a person",
  "speak to a person",
  "connect me",
  "transfer me",
  "put me through",
  "support team",
  "customer service",
  "contact your team",
];

const GREETING_WORDS = new Set([
  "hi",
  "hello",
  "hey",
  "hiya",
  "howdy",
  "yo",
  "greetings",
  "morning",
  "afternoon",
  "evening",
]);

const THANKS_WORDS = new Set([
  "thanks",
  "thank",
  "thankyou",
  "cheers",
  "appreciate",
  "appreciated",
  "great",
  "awesome",
  "perfect",
  "cool",
  "ok",
  "okay",
  "got",
]);

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9$'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(normalized: string): string[] {
  return normalized ? normalized.split(" ") : [];
}

function matchesKeyword(token: string, keyword: string): boolean {
  if (keyword.includes(" ")) return false;
  if (keyword.length >= 4) {
    return token === keyword || token.startsWith(keyword);
  }
  return token === keyword;
}

function scoreEntry(entry: KnowledgeEntry, normalized: string, tokens: string[]): number {
  let score = 0;
  const padded = ` ${normalized} `;

  for (const phrase of entry.phrases) {
    if (padded.includes(` ${phrase} `)) {
      score += 3;
    }
  }

  for (const keyword of entry.keywords) {
    if (keyword.includes(" ")) continue;
    if (tokens.some((token) => matchesKeyword(token, keyword))) {
      score += 1.2;
    }
  }

  return score;
}

export function detectHumanRequest(text: string): boolean {
  const normalized = normalize(text);
  return HUMAN_PHRASES.some((phrase) => normalized.includes(phrase));
}

function matchKnowledge(text: string): KnowledgeEntry | null {
  const normalized = normalize(text);
  const tokens = tokenize(normalized);
  if (!normalized) return null;

  let best: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    const score = scoreEntry(entry, normalized, tokens);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 1.2 ? best : null;
}

function isGreeting(normalized: string): boolean {
  const tokens = tokenize(normalized);
  if (tokens.length === 0 || tokens.length > 4) return false;
  return tokens.some((token) => GREETING_WORDS.has(token));
}

function isThanks(normalized: string): boolean {
  const tokens = tokenize(normalized);
  if (tokens.length === 0 || tokens.length > 5) return false;
  const meaningful = tokens.filter((token) => token.length > 1);
  return meaningful.length > 0 && meaningful.every((token) => THANKS_WORDS.has(token) || token === "a" || token === "lot" || token === "so" || token === "much" || token === "you");
}

/**
 * Deterministic "AI" reply generator.
 * `fallbackCount` is the number of consecutive fallbacks before this message.
 */
export function getBotReply(text: string, fallbackCount: number): BotReply {
  const normalized = normalize(text);

  if (detectHumanRequest(text)) {
    return {
      kind: "handoff",
      text: "Of course — let's get you to a real person. Share a few details and a Talent Bridging specialist will follow up with you shortly.",
      quickReplies: [],
    };
  }

  const entry = matchKnowledge(text);
  if (entry) {
    return {
      kind: "faq",
      text: entry.answer,
      quickReplies: entry.followUps,
      intent: entry.id,
    };
  }

  if (isGreeting(normalized)) {
    return {
      kind: "greeting",
      text: "Hello! 👋 How can I help you today? You can ask about our services, pricing, or getting started.",
      quickReplies: PRIMARY_CHIPS,
    };
  }

  if (isThanks(normalized)) {
    return {
      kind: "thanks",
      text: "You're welcome! Is there anything else I can help you with?",
      quickReplies: PRIMARY_CHIPS,
    };
  }

  // Second consecutive miss: stop guessing and offer a warm handoff.
  if (fallbackCount >= 1) {
    return {
      kind: "handoff",
      text: "I'd rather not guess on something this important. Let me connect you with a Talent Bridging specialist who can give you a proper answer.",
      quickReplies: [],
    };
  }

  return {
    kind: "fallback",
    text: "I'm not confident I have the right answer for that one, and I don't want to guess. Try one of these topics, or ask to speak with a human.",
    quickReplies: FALLBACK_CHIPS,
  };
}

export function generateTicketId(): string {
  const number = Math.floor(1000 + Math.random() * 9000);
  return `TB-${number}`;
}

export function formatTime(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function firstNameOf(fullName: string): string {
  const trimmed = fullName.trim();
  if (!trimmed) return "there";
  return trimmed.split(/\s+/)[0];
}
