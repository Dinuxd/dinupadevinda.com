import assert from "node:assert/strict";
import test from "node:test";
import worker from "../src/index.ts";

const site = "https://www.dinupadevinda.com";

function setup({ allowed = true } = {}) {
	const keys = [];
	const env = {
		STORY_API_URL: "https://stories.test/generate",
		STORY_API_KEY: "test-only",
		STORY_RATE_LIMITER: { limit: async ({ key }) => (keys.push(key), { success: allowed }) },
	};
	const ask = (body, { origin = site, method = "POST", path = "/generate", headers = {} } = {}) =>
		worker.fetch(
			new Request("https://proxy.test" + path, {
				method,
				headers: { "Content-Type": "application/json", ...(origin ? { Origin: origin } : {}), ...headers },
				body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
			}),
			env,
		);
	return { ask, keys };
}

async function expectError(response, status, error) {
	assert.equal(response.status, status);
	assert.deepEqual(await response.json(), { error });
}

test("rejects unknown routes and methods", async () => {
	const { ask } = setup();
	await expectError(await ask({}, { path: "/" }), 404, "Not found");
	await expectError(await ask(undefined, { method: "GET" }), 405, "Method not allowed");
});

test("only accepts requests from the portfolio", async (t) => {
	const upstream = t.mock.method(globalThis, "fetch", async () => Response.json({}));
	const { ask } = setup();
	for (const origin of ["https://unknown.example", null]) {
		await expectError(await ask({ prompt: "Once upon a time" }, { origin }), 403, "Origin is not allowed");
	}
	assert.equal((await ask(undefined, { method: "OPTIONS", origin: "https://unknown.example" })).status, 403);
	assert.equal((await ask(undefined, { method: "OPTIONS" })).status, 204);
	assert.equal(upstream.mock.callCount(), 0);
});

test("limits how many stories one visitor can request", async (t) => {
	const upstream = t.mock.method(globalThis, "fetch", async () => Response.json({}));
	const { ask, keys } = setup({ allowed: false });
	const response = await ask({ prompt: "Once upon a time" }, { headers: { "CF-Connecting-IP": "203.0.113.7" } });
	await expectError(response, 429, "Too many stories. Please wait a minute and try again.");
	assert.deepEqual(keys, ["203.0.113.7"]);
	assert.equal(upstream.mock.callCount(), 0);
});

test("checks the request before it reaches the model", async (t) => {
	const upstream = t.mock.method(globalThis, "fetch", async () => Response.json({}));
	const { ask } = setup();
	await expectError(await ask("{"), 400, "Invalid JSON body");
	await expectError(await ask("null"), 400, "prompt is required");
	await expectError(await ask({ prompt: "x".repeat(513) }), 400, "prompt must be 512 characters or less");
	await expectError(await ask({ prompt: "x".repeat(5000) }), 413, "Request body is too large");
	await expectError(
		await ask({ prompt: "Once upon a time", max_new_tokens: 170 }),
		400,
		"max_new_tokens must be between 20 and 160",
	);
	assert.equal(upstream.mock.callCount(), 0);
});

test("returns the story and sends the key only to the model server", async (t) => {
	const upstream = t.mock.method(globalThis, "fetch", async () => Response.json({ story: "The end.", latency_ms: 5 }));
	const response = await setup().ask({ prompt: " Once upon a time " });
	assert.equal(response.status, 200);
	assert.equal(response.headers.get("Access-Control-Allow-Origin"), site);
	assert.deepEqual(await response.json(), { story: "The end.", latency_ms: 5 });
	const [url, init] = upstream.mock.calls[0].arguments;
	assert.equal(url, "https://stories.test/generate");
	assert.equal(init.headers["X-Demo-Api-Key"], "test-only");
	assert.deepEqual(JSON.parse(init.body), { prompt: "Once upon a time", temperature: 0.8, top_k: 40, max_new_tokens: 80, seed: 42 });
});

test("hides the model server's own errors", async (t) => {
	t.mock.method(console, "error", () => {});
	const upstream = t.mock.method(globalThis, "fetch", async () => new Response("traceback: /srv/app.py", { status: 500 }));
	const { ask } = setup();
	const unavailable = "Story generator is temporarily unavailable";
	await expectError(await ask({ prompt: "Once" }), 502, unavailable);
	upstream.mock.mockImplementation(async () => { throw new Error("connection refused"); });
	await expectError(await ask({ prompt: "Once" }), 502, unavailable);
});
