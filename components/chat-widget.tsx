"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { MessageCircle, X } from "lucide-react";
import { useReadingScroll } from "./chat-visibility";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type ChatSource = {
  id: string;
  title: string;
  category: string;
  url?: string;
  preview?: string;
};

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
  sources?: ChatSource[];
};

type ChatResponse = {
  answer?: string;
  sources?: Array<ChatSource | string>;
  grounded?: boolean;
  retrievalMode?: "hybrid" | "lexical" | "blocked" | "direct";
  error?: string;
};

const chatApiUrl = process.env.NEXT_PUBLIC_CHAT_API_URL ?? "";
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const verificationTimeoutMs = 15_000;
/** Once Cloudflare shows a checkbox, a person needs time to notice and tick it. */
const interactiveTimeoutMs = 120_000;
const chatTimeoutMs = 45_000;
const preparedTokenLifetimeMs = 240_000;

type TurnstileWidgetId = string;

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          appearance?: "interaction-only";
          execution?: "render" | "execute";
          retry?: "auto" | "never";
          action?: string;
          callback?: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          "before-interactive-callback"?: () => void;
          "after-interactive-callback"?: () => void;
        }
      ) => TurnstileWidgetId;
      execute: (widgetId: TurnstileWidgetId) => void;
      reset: (widgetId: TurnstileWidgetId) => void;
      remove: (widgetId: TurnstileWidgetId) => void;
    };
  }
}

let turnstileScriptPromise: Promise<void> | null = null;

const samplePrompts = [
  "What ML projects has Dinupa done?",
  "Does he have computer vision experience?",
  "What is his education background?",
  "How can I contact him?"
];

const initialMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  text: "Ask me about Dinupa's projects, skills, education or experience. I answer from his portfolio notes and link the sources."
};

function FormattedMessage({ text }: { text: string }) {
  const lines = text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    if (isBulletLine(lines[index])) {
      const items: string[] = [];

      while (index < lines.length && isBulletLine(lines[index])) {
        items.push(stripBulletMarker(lines[index]));
        index += 1;
      }

      blocks.push(
        <ul key={`list-${index}`} className="ml-4 list-disc space-y-1">
          {items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{renderInlineText(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (isNumberedLine(lines[index])) {
      const items: string[] = [];

      while (index < lines.length && isNumberedLine(lines[index])) {
        items.push(stripNumberMarker(lines[index]));
        index += 1;
      }

      blocks.push(
        <ol key={`numbered-${index}`} className="ml-4 list-decimal space-y-1">
          {items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{renderInlineText(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    blocks.push(<p key={`line-${index}`}>{renderInlineText(lines[index])}</p>);
    index += 1;
  }

  return <div className="space-y-2">{blocks}</div>;
}

function isBulletLine(line: string) {
  return /^[-*\u2022]\s+/.test(line);
}

function stripBulletMarker(line: string) {
  return line.replace(/^[-*\u2022]\s+/, "");
}

function isNumberedLine(line: string) {
  return /^\d+[.)]\s+/.test(line);
}

function stripNumberMarker(line: string) {
  return line.replace(/^\d+[.)]\s+/, "");
}

function renderInlineText(text: string): ReactNode[] {
  const pattern =
    /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|(https?:\/\/[^\s<]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}))/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2]) {
      nodes.push(
        <strong key={`strong-${match.index}`}>
          {match[2]}
        </strong>
      );
    } else if (match[3] && match[4]) {
      if (!isTrustedChatHref(match[4])) {
        nodes.push(`${match[3]} (${match[4]})`);
        lastIndex = pattern.lastIndex;
        continue;
      }

      nodes.push(
        <a
          key={`link-${match.index}`}
          href={match[4]}
          target={match[4].startsWith("http") ? "_blank" : undefined}
          rel={match[4].startsWith("http") ? "noopener noreferrer" : undefined}
         
        >
          {match[3]}
        </a>
      );
    } else if (match[5]) {
      const { value, suffix } = trimTrailingPunctuation(match[5]);

      if (isTrustedChatHref(value)) {
        nodes.push(
          <a
            key={`url-${match.index}`}
            href={value}
            target="_blank"
            rel="noopener noreferrer"
           
          >
            {value}
          </a>
        );
      } else {
        nodes.push(value);
      }

      if (suffix) {
        nodes.push(suffix);
      }
    } else if (match[6]) {
      nodes.push(
        <a
          key={`email-${match.index}`}
          href={`mailto:${match[6]}`}
         
        >
          {match[6]}
        </a>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function trimTrailingPunctuation(value: string) {
  const match = value.match(/^(.+?)([),.]+)?$/);

  return {
    value: match?.[1] || value,
    suffix: match?.[2] || ""
  };
}

function isTrustedChatHref(href: string) {
  if (href.startsWith("/")) {
    return true;
  }

  if (href.startsWith("mailto:")) {
    return true;
  }

  try {
    const url = new URL(href);
    return [
      "www.dinupadevinda.com",
      "dinupadevinda.com",
      "github.com",
      "www.linkedin.com",
      "linkedin.com",
      "www.kaggle.com",
      "kaggle.com",
      "courses.opencv.org",
      "www.credly.com",
      "credly.com",
      "code.sliit.org",
      "drive.google.com",
      "ratings.fide.com"
    ].includes(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function loadTurnstileScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile is only available in the browser."));
  }

  if (window.turnstile) {
    return Promise.resolve();
  }

  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.id = "cloudflare-turnstile-script";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      function fail() {
        window.clearTimeout(timeout);
        script.remove();
        reject(new Error("Turnstile failed to load."));
      }

      const timeout = window.setTimeout(fail, verificationTimeoutMs);
      script.onload = () => {
        window.clearTimeout(timeout);
        if (window.turnstile) resolve();
        else fail();
      };
      script.onerror = fail;
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      turnstileScriptPromise = null;
      throw error;
    });
  }

  return turnstileScriptPromise;
}

export function ChatWidget() {
  const reducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [requestStage, setRequestStage] = useState<"verifying" | "answering" | null>(null);
  const [needsCheck, setNeedsCheck] = useState(false);
  const reading = useReadingScroll();
  const isLoading = requestStage !== null;
  const nextId = useRef(2);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const preparedToken = useRef<{ startedAt: number; promise: Promise<string | undefined> } | null>(null);
  const turnstileWidgetId = useRef<TurnstileWidgetId | null>(null);
  const turnstileTokenResolver = useRef<{
    resolve: (token: string) => void;
    reject: (error: Error) => void;
  } | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener("portfolio-chat:open", open);
    return () => window.removeEventListener("portfolio-chat:open", open);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  async function ask(question: string) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) {
      return;
    }

    setInput("");
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", text: trimmedQuestion }
    ]);

    if (!chatApiUrl) {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          text: "The chat backend is not connected yet. You can still review the Projects page, GitHub, LinkedIn, or email Dinupa directly from the Contact page."
        }
      ]);
      return;
    }

    setRequestStage(turnstileSiteKey ? "verifying" : "answering");

    let verifying = Boolean(turnstileSiteKey);
    try {
      const prepared = preparedToken.current;
      preparedToken.current = null;
      const token = prepared && window.performance.now() - prepared.startedAt < preparedTokenLifetimeMs
        ? await prepared.promise
        : undefined;
      const turnstileToken = token || await getTurnstileToken();
      verifying = false;
      setRequestStage("answering");
      const response = await fetch(chatApiUrl, {
        method: "POST",
        signal: AbortSignal.timeout(chatTimeoutMs),
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: trimmedQuestion,
          ...(turnstileToken ? { turnstileToken } : {})
        })
      });

      const data = (await response.json().catch(() => ({}))) as ChatResponse;

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error("RATE_LIMITED");
        }
        throw new Error(data.error || "Chat request failed.");
      }

      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          text:
            data.answer ||
            "I could not find enough portfolio context to answer that clearly.",
          sources: normalizeSources(data.sources)
        }
      ]);
    } catch (error) {
      const rateLimited = error instanceof Error && error.message === "RATE_LIMITED";
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          text: verifying
            ? "The security check didn't finish, so your question wasn't sent. Please try again, or email dwmddevinda@gmail.com."
            : rateLimited
            ? "The chat has received several questions in a short time. Please wait a minute and try again."
            : "I could not reach the chat backend right now. Please try again later, or use the contact links on the site."
        }
      ]);
    } finally {
      setRequestStage(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void ask(input);
    }
  }

  const getTurnstileToken = useCallback(async () => {
    if (!turnstileSiteKey) {
      return undefined;
    }

    await loadTurnstileScript();

    const turnstile = window.turnstile;
    const container = turnstileContainerRef.current;
    if (!turnstile || !container) {
      throw new Error("Turnstile is not ready.");
    }

    let extendTimeout = () => {};
    if (!turnstileWidgetId.current) {
      turnstileWidgetId.current = turnstile.render(container, {
        sitekey: turnstileSiteKey,
        appearance: "interaction-only",
        execution: "execute",
        retry: "never",
        action: "portfolio-chat",
        callback: (token) => {
          turnstileTokenResolver.current?.resolve(token);
          turnstileTokenResolver.current = null;
        },
        "error-callback": () => {
          turnstileTokenResolver.current?.reject(new Error("Turnstile verification failed."));
          turnstileTokenResolver.current = null;
        },
        "expired-callback": () => turnstileTokenResolver.current?.reject(new Error("Turnstile token expired.")),
        "before-interactive-callback": () => {
          setNeedsCheck(true);
          extendTimeout();
        },
        "after-interactive-callback": () => setNeedsCheck(false)
      });
    }

    const widgetId = turnstileWidgetId.current;
    let timeout: number | undefined;
    try {
      return await new Promise<string>((resolve, reject) => {
        turnstileTokenResolver.current = { resolve, reject };
        const startTimeout = (duration: number) => {
          window.clearTimeout(timeout);
          timeout = window.setTimeout(() => reject(new Error("Verification timed out.")), duration);
        };
        extendTimeout = () => startTimeout(interactiveTimeoutMs);
        startTimeout(verificationTimeoutMs);
        turnstile.reset(widgetId);
        turnstile.execute(widgetId);
      });
    } finally {
      window.clearTimeout(timeout);
      turnstileTokenResolver.current = null;
      turnstileWidgetId.current = null;
      setNeedsCheck(false);
      turnstile.remove(widgetId);
    }
  }, []);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (isOpen) {
      // On touch screens this would pop the keyboard over the conversation.
      if (window.matchMedia("(pointer: fine)").matches) document.getElementById("portfolio-chat-question")?.focus();
    } else if (wasOpen.current) {
      document.querySelector<HTMLButtonElement>(".chat-toggle")?.focus({ preventScroll: true });
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;
    turnstileTokenResolver.current?.reject(new Error("Chat closed."));
    preparedToken.current = null;
  }, [isOpen]);

  useEffect(() => {
    if (!turnstileSiteKey || !isOpen || preparedToken.current || requestStage !== null) return;

    preparedToken.current = {
      startedAt: window.performance.now(),
      promise: getTurnstileToken().catch(() => undefined)
    };
  }, [getTurnstileToken, isOpen, requestStage]);

  return (
    <div className="chat-root">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            id="portfolio-chat-panel"
            aria-label="Portfolio assistant"
            className="chat-panel"
          >
            <header className="chat-head">
              <div>
                <h2>Ask about my work</h2>
                <p>AI answers, with sources</p>
              </div>
              <button type="button" aria-label="Close chat" onClick={() => setIsOpen(false)}>
                <X aria-hidden="true" size={20} />
              </button>
            </header>

            <div className="chat-log" aria-live="polite">
              {messages.map((message) => (
                <article key={message.id} className="chat-message" data-role={message.role}>
                  <FormattedMessage text={message.text} />
                  {message.sources && message.sources.length > 0 ? (
                    <div className="chat-sources">
                      <p>Sources</p>
                      <ul>
                        {message.sources.map((source) => (
                          <li key={source.id} title={source.preview}>
                            {source.url && isTrustedChatHref(source.url) ? (
                              <a
                                href={source.url}
                                target={source.url.startsWith("http") ? "_blank" : undefined}
                                rel={source.url.startsWith("http") ? "noopener noreferrer" : undefined}
                              >
                                {source.title}
                              </a>
                            ) : (
                              source.title
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </article>
              ))}
              {messages.length === 1 ? (
                <div className="chat-prompts">
                  {samplePrompts.map((prompt) => (
                    <button key={prompt} type="button" onClick={() => void ask(prompt)} disabled={isLoading}>
                      {prompt}
                    </button>
                  ))}
                </div>
              ) : null}
              {isLoading ? (
                <p role="status">
                  {needsCheck ? "Waiting for the check below." : requestStage === "verifying" ? "Checking the connection…" : "Looking through the notes…"}
                </p>
              ) : null}
              <div ref={messagesEndRef} />
            </div>

            {/* The security box has to live inside the panel. Above it, the box ends up off screen. */}
            <div className="chat-check" hidden={!needsCheck}>
              <p>Please tick the box to show you’re a person, then I can answer.</p>
              <div ref={turnstileContainerRef} />
            </div>

            <form onSubmit={handleSubmit} className="chat-form">
              <label htmlFor="portfolio-chat-question" className="sr-only">Your question</label>
              <textarea
                id="portfolio-chat-question"
                value={input}
                maxLength={500}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a question"
                rows={2}
                disabled={isLoading}
              />
              <button type="submit" className="button" disabled={isLoading || !input.trim()}>Send</button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        className="chat-toggle"
        data-aside={(reading && !isOpen) || undefined}
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-panel"
      >
        {isOpen ? <X aria-hidden="true" size={20} /> : <MessageCircle aria-hidden="true" size={20} />}
        <span>{isOpen ? "Close" : "Ask about my work"}</span>
      </button>
    </div>
  );
}

function normalizeSources(sources: ChatResponse["sources"]): ChatSource[] | undefined {
  if (!sources?.length) {
    return undefined;
  }

  return sources.map((source, index) =>
    typeof source === "string"
      ? {
          id: `legacy-source-${index}`,
          title: source,
          category: "Portfolio"
        }
      : source
  );
}
