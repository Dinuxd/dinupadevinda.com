import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  buildContactAnswer,
  buildFallbackAnswer,
  isContactQuestion,
  selectFallbackChunks
} from "../src/fallback.ts";
import { generateGroundedAnswer } from "../src/gemini.ts";
import { buildRagChunks } from "../src/knowledge.ts";

const context = readFileSync(new URL("../../public/portfolio-chat.json", import.meta.url), "utf8");
const env = { GEMINI_API_KEY: "test-only", GEMINI_MODEL: "gemini-3.6-flash" };
const evidence = [{ id: "a", title: "A", category: "Projects", text: "Summary: A thing.", score: 1 }];
const reply = (answer) =>
  Response.json({
    steps: [
      { content: [{ text: JSON.stringify({ answer, grounded: true, cited_source_ids: ["a"] }) }] }
    ]
  });

test("recognises plain contact questions only", () => {
  for (const question of [
    "How can I contact him?",
    "how do i  reach Dinupa",
    "How can I get in touch?",
    "What is his email?",
    "What's Dinupa's email address?",
    "What are his contact details?",
    "contact",
    "Email Dinupa"
  ]) {
    assert.equal(isContactQuestion(question), true, question);
  }

  for (const question of [
    "Which project uses email alerts?",
    "How can I contact him and what are his projects?",
    "Does the firmware send email?",
    "What is his degree?",
    "How does the contact form work?"
  ]) {
    assert.equal(isContactQuestion(question), false, question);
  }
});

test("contact answer uses the published details", () => {
  const { email, linkedin } = JSON.parse(context).profile.contact;
  const result = buildContactAnswer(context);
  assert.ok(result.answer.includes(email));
  assert.ok(result.answer.includes(linkedin));
  assert.equal(result.sources[0].url, "/contact/");
  assert.equal(buildContactAnswer("{}"), null);
  assert.equal(buildContactAnswer("not json"), null);
  assert.equal(buildContactAnswer("null"), null);
});

test("backup reply is readable and drops weak matches", () => {
  const ranked = buildRagChunks(context).map((chunk, index) => ({
    ...chunk,
    score: index === 0 ? 1 : 0.4
  }));
  assert.deepEqual(selectFallbackChunks(ranked).map((chunk) => chunk.id), ["profile"]);

  for (const chunk of ranked) {
    const answer = buildFallbackAnswer([chunk]);
    assert.doesNotMatch(answer, /\n(?:Title|Role|Type|Headline|Location|Organization): |: (?:Title|Role|Type): /);
    assert.equal(answer.split("\n").length, 3, chunk.title);
  }
});

test("a failed main model falls back to the backup model", async (t) => {
  const models = [];
  t.mock.method(console, "warn", () => {});
  t.mock.method(globalThis, "fetch", async (_url, init) => {
    models.push(JSON.parse(init.body).model);
    return models.length === 1
      ? Response.json({ error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "Quota" } }, { status: 429 })
      : reply("Works.");
  });

  const result = await generateGroundedAnswer("What is A?", evidence, env);
  assert.equal(result.answer, "Works.");
  assert.deepEqual(models, ["gemini-3.6-flash", "gemini-3.5-flash-lite"]);
  assert.match(console.warn.mock.calls[0].arguments[0], /429 \(RESOURCE_EXHAUSTED: Quota\)/);
});

test("a working main model is called once, and a double failure is reported", async (t) => {
  t.mock.method(console, "warn", () => {});
  const mock = t.mock.method(globalThis, "fetch", async () => reply("Fine."));
  await generateGroundedAnswer("What is A?", evidence, env);
  assert.equal(mock.mock.callCount(), 1);

  mock.mock.mockImplementation(async () => new Response("busy", { status: 503 }));
  await assert.rejects(generateGroundedAnswer("What is A?", evidence, env), /503/);
  assert.equal(mock.mock.callCount(), 3);
});
