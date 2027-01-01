import type { ChatSource, RankedChunk } from "./types";

// Results scoring well below the best match are usually noise, so the backup reply leaves them out.
const MIN_RELATIVE_SCORE = 0.6;
const MAX_FALLBACK_SOURCES = 3;
const MAX_SUMMARY_CHARS = 280;

const PERSON = "(?:him|them|you|dinupa(?: devinda)?)";
const OWNER = "(?:his|their|your|dinupa(?: devinda)?['’]?s)";
const DETAILS = "(?:contact(?: details?| info(?:rmation)?)?|e-?mail(?: address)?)";
const CONTACT_QUESTIONS = [
  `(?:how|where) (?:can|do|could|should|would|may) (?:i|we|someone|people) (?:best )?(?:contact|reach|e-?mail|message|hire|get in touch with|talk to|connect with) ${PERSON}`,
  `(?:how|where) (?:can|do|could|should|would|may) (?:i|we|someone|people) get in touch`,
  `how to (?:contact|reach|e-?mail|message|hire|get in touch with) ${PERSON}`,
  `(?:what(?:['’]?s| is| are)|give me|show me|share) ${OWNER} ${DETAILS}`,
  `(?:contact|e-?mail|reach|message) ${PERSON}`,
  DETAILS
];
const CONTACT_PATTERN = new RegExp(`^(?:${CONTACT_QUESTIONS.join("|")})[\\s?.!]*$`, "i");

export function isContactQuestion(question: string): boolean {
  return CONTACT_PATTERN.test(question.trim().replace(/\s+/g, " "));
}

/** Contact details come straight from the notes, so they are exact and need no model call. */
export function buildContactAnswer(
  context: string
): { answer: string; sources: ChatSource[] } | null {
  const contact = readContact(context);
  const lines = [
    contact.email ? `- Email: ${contact.email}` : "",
    contact.linkedin ? `- LinkedIn: ${contact.linkedin}` : "",
    contact.github ? `- GitHub: ${contact.github}` : ""
  ].filter(Boolean);

  if (lines.length === 0) {
    return null;
  }

  return {
    answer: [
      contact.email ? "Email is the best way to reach Dinupa:" : "You can reach Dinupa here:",
      ...lines
    ].join("\n"),
    sources: [
      {
        id: "profile",
        title: "Contact page",
        category: "Profile",
        url: "/contact/",
        preview: "Email, LinkedIn, GitHub and other contact links."
      }
    ]
  };
}

export function selectFallbackChunks(chunks: RankedChunk[]): RankedChunk[] {
  return chunks
    .filter((chunk, index) => index === 0 || chunk.score >= MIN_RELATIVE_SCORE)
    .slice(0, MAX_FALLBACK_SOURCES);
}

/** Used only when every model call fails: says so, and points to the closest pages. */
export function buildFallbackAnswer(chunks: RankedChunk[]): string {
  if (chunks.length === 0) {
    return "I can't write an answer right now. Please try again in a minute.";
  }

  return [
    `I can't write a full answer right now, but ${chunks.length === 1 ? "this part" : "these parts"} of the portfolio should help:`,
    ...chunks.map((chunk) => {
      const summary = summarize(chunk);
      return summary ? `- ${chunk.title}: ${summary}` : `- ${chunk.title}`;
    }),
    "Please try again in a minute for a proper answer."
  ].join("\n");
}

function summarize(chunk: RankedChunk): string {
  const lines = chunk.text.split("\n").map((line) => line.trim());
  const labelled = lines.find((line) => /^(?:Summary|Short Answer): /.test(line));
  const text = labelled
    ? labelled.replace(/^[^:]+: /, "")
    : chunk.id === "profile"
      ? lines.find((line) => line && !/^[A-Z][A-Za-z ]{0,30}: /.test(line)) || ""
      : "";
  const sentence = text.split(/(?<=[.!?])\s+/)[0] || "";

  if (sentence.length <= MAX_SUMMARY_CHARS) {
    return sentence;
  }

  return `${sentence.slice(0, MAX_SUMMARY_CHARS).replace(/\s+\S*$/, "")}…`;
}

function readContact(context: string): { email?: string; linkedin?: string; github?: string } {
  try {
    const parsed = JSON.parse(context) as {
      profile?: { contact?: Record<string, unknown> };
    } | null;
    const contact = parsed?.profile?.contact ?? {};
    const read = (key: string) => {
      const value = contact[key];
      return typeof value === "string" && value.trim() ? value.trim() : undefined;
    };
    return { email: read("email"), linkedin: read("linkedin"), github: read("github") };
  } catch {
    return {};
  }
}
