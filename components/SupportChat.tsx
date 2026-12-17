"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  firstNameOf,
  formatTime,
  generateTicketId,
  getBotReply,
} from "@/lib/bot";
import { HUMAN_CHIP, PRIMARY_CHIPS } from "@/lib/knowledge";

type ChatMode = "bot" | "awaiting-details" | "connecting" | "human";

interface Ticket {
  id: string;
  name: string;
  email: string;
  summary: string;
}

interface HandoffData {
  name: string;
  email: string;
  summary: string;
}

interface ChatMessage {
  id: string;
  role: "bot" | "user" | "agent" | "system";
  text: string;
  time: string;
  kind?: "text" | "handoff-form" | "ticket";
  quickReplies?: string[];
  ticket?: Ticket;
}

const GREETING_MESSAGE =
  "Hi there! 👋 I'm the Talent Bridging assistant. Ask me about our services, pricing, or getting started — or ask for a human anytime.";

function createInitialMessages(): ChatMessage[] {
  return [
    { id: "init-day", role: "system", text: "Today", time: "" },
    {
      id: "init-greeting",
      role: "bot",
      text: GREETING_MESSAGE,
      time: "Just now",
      quickReplies: PRIMARY_CHIPS,
    },
  ];
}

export default function SupportChat() {
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState<ChatMode>("bot");
  const [fallbackCount, setFallbackCount] = useState(0);
  const [ticket, setTicket] = useState<Ticket | null>(null);

  const makeId = useCallback(() => `msg-${++idRef.current}`, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const timerId = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((id) => id !== timerId);
      fn();
    }, ms);
    timersRef.current.push(timerId);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (isTyping) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      return;
    }

    // If the newest message is taller than the chat window, show its top so
    // the reader starts at the beginning of a long answer.
    const last = el.lastElementChild as HTMLElement | null;
    if (last && last.offsetHeight > el.clientHeight * 0.7) {
      el.scrollTo({
        top: Math.max(last.offsetTop - 12, 0),
        behavior: "smooth",
      });
    } else {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const appendMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const sendMessage = (raw: string) => {
    const text = raw.trim();
    if (!text || isTyping || mode === "awaiting-details" || mode === "connecting") {
      return;
    }

    appendMessage({
      id: makeId(),
      role: "user",
      text,
      time: formatTime(),
    });
    setDraft("");

    if (mode === "human") {
      const activeTicket = ticket;
      setIsTyping(true);
      schedule(() => {
        setIsTyping(false);
        appendMessage({
          id: makeId(),
          role: "agent",
          time: formatTime(),
          text: activeTicket
            ? `Noted — I've added that to ticket ${activeTicket.id}. Maya will include it in her follow-up to ${activeTicket.email}.`
            : "Noted — I've passed that to the team.",
        });
      }, 900);
      return;
    }

    const reply = getBotReply(text, fallbackCount);
    setFallbackCount(reply.kind === "fallback" ? fallbackCount + 1 : 0);
    setIsTyping(true);

    const typingMs = 750 + Math.min(reply.text.length * 4, 550);

    schedule(() => {
      setIsTyping(false);

      const botMessage: ChatMessage = {
        id: makeId(),
        role: "bot",
        text: reply.text,
        time: formatTime(),
        quickReplies: reply.quickReplies,
      };

      if (reply.kind === "handoff") {
        setMode("awaiting-details");
        appendMessage(botMessage);
        appendMessage({
          id: makeId(),
          role: "bot",
          kind: "handoff-form",
          text: "Share your details and we'll connect you with a specialist.",
          time: formatTime(),
        });
      } else {
        appendMessage(botMessage);
      }
    }, typingMs);
  };

  const handleHandoffSubmit = (data: HandoffData) => {
    if (mode !== "awaiting-details") return;

    const newTicket: Ticket = {
      id: generateTicketId(),
      name: data.name,
      email: data.email,
      summary: data.summary,
    };

    setTicket(newTicket);
    setMode("connecting");
    setMessages((prev) =>
      prev.map((message) =>
        message.kind === "handoff-form"
          ? {
              ...message,
              kind: "ticket" as const,
              ticket: newTicket,
              text: "Request received",
              time: formatTime(),
            }
          : message,
      ),
    );
    appendMessage({
      id: makeId(),
      role: "system",
      text: "Connecting you with a specialist…",
      time: "",
    });
    setIsTyping(true);

    schedule(() => {
      setIsTyping(false);
      setMode("human");
      appendMessage({
        id: makeId(),
        role: "system",
        text: "Maya joined the chat",
        time: "",
      });
      appendMessage({
        id: makeId(),
        role: "agent",
        time: formatTime(),
        text: `Hi ${firstNameOf(newTicket.name)} — I'm Maya from Talent Bridging. I've reviewed your conversation and your ticket (${newTicket.id}). I'll follow up with you at ${newTicket.email} within one business day. Feel free to add anything else here in the meantime.`,
      });
    }, 1400);
  };

  const resetChat = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsTyping(false);
    setMode("bot");
    setFallbackCount(0);
    setTicket(null);
    setDraft("");
    setMessages(createInitialMessages());
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(draft);
  };

  const composerLocked = mode === "awaiting-details" || mode === "connecting";

  const placeholder = composerLocked
    ? mode === "connecting"
      ? "Connecting you with a specialist…"
      : "Fill in the form above to continue…"
    : mode === "human"
      ? "Message Maya…"
      : "Type a message…";

  const lastMessageId = messages[messages.length - 1]?.id;

  const lastUserQuestion = [...messages]
    .reverse()
    .find(
      (message) =>
        message.role === "user" &&
        message.text.trim().toLowerCase() !== HUMAN_CHIP.toLowerCase(),
    )?.text;

  const header =
    mode === "human"
      ? {
          title: "Maya · Talent Bridging",
          subtitle: "Support Specialist · Online",
          badge: "Human",
        }
      : mode === "connecting"
        ? {
            title: "Talent Bridging Support",
            subtitle: "Connecting you to a specialist…",
            badge: "AI",
          }
        : {
            title: "Talent Bridging Support",
            subtitle: "AI Assistant · Online",
            badge: "AI",
          };

  return (
    <div className="relative">
      <div className="flex h-[min(670px,calc(100dvh-112px))] min-h-[560px] flex-col overflow-hidden rounded-[20px] border border-line/80 bg-white shadow-float lg:h-[676px] lg:min-h-0">
        {/* Chat header */}
        <header className="flex items-center gap-3 bg-navy px-4 py-3.5 text-white sm:px-5">
          {mode === "human" ? (
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white font-display text-[15px] font-bold text-navy"
            >
              M
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-white shadow-[0_2px_8px_rgba(0,0,0,0.18)]"
            >
              <SparkleIcon className="h-5 w-5" />
            </span>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate font-display text-[14px] font-semibold leading-tight sm:text-[15px]">
                {header.title}
              </p>
              <span
                aria-label="Verified"
                title="Verified"
                className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent text-white"
              >
                <CheckIcon className="h-2.5 w-2.5" />
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11.5px] text-white/70">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full bg-accent ${
                  mode === "connecting" ? "animate-soft-pulse" : ""
                }`}
              />
              {header.subtitle}
            </p>
          </div>

          <span className="hidden rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:inline-block">
            {header.badge}
          </span>

          <button
            type="button"
            onClick={resetChat}
            aria-label="Restart conversation"
            title="Restart conversation"
            className="focus-ring-light grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RefreshIcon className="h-[18px] w-[18px]" />
          </button>
        </header>

        {/* Messages */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Support conversation"
          className="chat-surface chat-scroll relative flex-1 space-y-3 overflow-y-auto px-3.5 py-4 sm:px-5"
        >
          {messages.map((message) => {
            if (message.role === "system") {
              if (message.text === "Today") {
                return (
                  <div key={message.id} className="flex justify-center py-1">
                    <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate">
                      Today
                    </span>
                  </div>
                );
              }
              return (
                <div key={message.id} className="flex justify-center py-1">
                  <span className="animate-msg-in rounded-full bg-white/85 px-3 py-1.5 text-center text-[11.5px] font-medium text-slate shadow-[0_1px_2px_rgba(28,35,75,0.05)]">
                    {message.text}
                  </span>
                </div>
              );
            }

            if (message.kind === "handoff-form") {
              return (
                <HandoffForm
                  key={message.id}
                  defaultSummary={
                    lastUserQuestion &&
                    lastUserQuestion.trim().toLowerCase() !== HUMAN_CHIP.toLowerCase()
                      ? lastUserQuestion
                      : ""
                  }
                  onSubmit={handleHandoffSubmit}
                />
              );
            }

            if (message.kind === "ticket" && message.ticket) {
              return <TicketCard key={message.id} ticket={message.ticket} />;
            }

            const isUser = message.role === "user";
            const showChips =
              !isUser &&
              message.id === lastMessageId &&
              !isTyping &&
              mode === "bot" &&
              (message.quickReplies?.length ?? 0) > 0;

            return (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser &&
                  (message.role === "agent" ? (
                    <AgentAvatar />
                  ) : (
                    <BotBubbleAvatar />
                  ))}

                <div
                  className={`animate-msg-in max-w-[84%] sm:max-w-[78%] ${
                    isUser ? "" : ""
                  }`}
                >
                  <div
                    className={
                      isUser
                        ? "rounded-[18px] rounded-br-[4px] bg-navy px-4 py-2.5 text-[14px] leading-[1.65] text-white shadow-[0_2px_6px_rgba(28,35,75,0.14)]"
                        : "rounded-[18px] rounded-bl-[4px] border border-[#e4e8f3] bg-white px-4 py-3 text-[14px] leading-[1.65] text-ink shadow-[0_1px_2px_rgba(28,35,75,0.05)]"
                    }
                  >
                    <p className="whitespace-pre-line break-words">{message.text}</p>
                    <p
                      className={`mt-1 text-right text-[10px] ${
                        isUser ? "text-white/60" : "text-slate/70"
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>

                  {showChips && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.quickReplies!.map((quickReply) => (
                        <button
                          key={quickReply}
                          type="button"
                          onClick={() => sendMessage(quickReply)}
                          className="focus-ring inline-flex min-h-[38px] items-center rounded-full border border-navy/15 bg-white px-3.5 py-2 text-left text-[12.5px] font-medium leading-tight text-navy shadow-[0_1px_2px_rgba(28,35,75,0.05)] transition-colors hover:border-navy hover:bg-navy hover:text-white"
                        >
                          {quickReply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-end gap-2">
              {mode === "connecting" ? <AgentAvatar /> : <BotBubbleAvatar />}
              <div
                aria-label="Typing…"
                className="animate-msg-in flex items-center gap-1.5 rounded-[18px] rounded-bl-[4px] border border-[#e4e8f3] bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(28,35,75,0.05)]"
              >
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className="typing-dot h-1.5 w-1.5 rounded-full bg-slate"
                    style={{ animationDelay: `${index * 0.16}s` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Composer */}
        <footer className="border-t border-line/80 bg-white px-3 pb-2.5 pt-3 sm:px-4">
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <label htmlFor="chat-input" className="sr-only">
              Type your message
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={placeholder}
              disabled={composerLocked}
              autoComplete="off"
              className="min-h-[44px] flex-1 rounded-full border border-line bg-mist px-4 text-[14px] text-ink outline-none transition placeholder:text-slate/60 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={composerLocked || !draft.trim() || isTyping}
              aria-label="Send message"
              className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-navy-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SendIcon className="h-[18px] w-[18px]" />
            </button>
          </form>
          <p className="mt-2 text-center text-[10px] leading-tight text-slate/75">
            Simulated AI · Demo prototype · Answers come from a small
            Talent Bridging knowledge base
          </p>
        </footer>
      </div>
    </div>
  );
}

function HandoffForm({
  onSubmit,
  defaultSummary,
}: {
  onSubmit: (data: HandoffData) => void;
  defaultSummary: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState(defaultSummary);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const cleanEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: name.trim(),
      email: cleanEmail,
      summary: summary.trim(),
    });
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13.5px] text-ink outline-none transition placeholder:text-slate/55 focus:ring-2 ${
      hasError
        ? "border-[#b42318] focus:border-[#b42318] focus:ring-[#b42318]/10"
        : "border-line focus:border-navy focus:ring-navy/10"
    }`;

  return (
    <div className="animate-msg-in max-w-[94%] sm:max-w-[90%]">
      <div className="rounded-[18px] rounded-bl-[4px] border border-[#e4e8f3] bg-white p-4 shadow-[0_2px_8px_rgba(28,35,75,0.07)]">
        <div className="mb-3 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
          >
            <HeadsetIcon className="h-[18px] w-[18px]" />
          </span>
          <div>
            <p className="font-display text-[14px] font-semibold text-navy">
              Talk to a specialist
            </p>
            <p className="text-[11.5px] text-slate">
              Usually replies within 1 business day
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div>
            <label
              htmlFor="handoff-name"
              className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.09em] text-ink"
            >
              Your name
            </label>
            <input
              id="handoff-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Jun Santos"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "handoff-name-error" : undefined}
              className={inputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p id="handoff-name-error" className="mt-1 text-[11.5px] text-[#b42318]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="handoff-email"
              className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.09em] text-ink"
            >
              Work email
            </label>
            <input
              id="handoff-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "handoff-email-error" : undefined}
              className={inputClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p id="handoff-email-error" className="mt-1 text-[11.5px] text-[#b42318]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="handoff-summary"
              className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.09em] text-ink"
            >
              What can we help with?{" "}
              <span className="font-sans font-normal normal-case tracking-normal text-slate">
                (optional)
              </span>
            </label>
            <textarea
              id="handoff-summary"
              rows={2}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="e.g. I need a bookkeeper for 20 hrs/week"
              className={`${inputClass(false)} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="focus-ring inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-[14px] font-medium text-white shadow-[0_2px_6px_rgba(231,107,50,0.28)] transition-colors hover:bg-[#d55f2a]"
          >
            Connect me to a specialist
            <ArrowRightIcon className="h-4 w-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-[10.5px] text-slate">
            <LockIcon className="h-3 w-3" />
            Demo only — details stay in this browser tab.
          </p>
        </form>
      </div>
    </div>
  );
}

function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <div className="animate-msg-in max-w-[94%] sm:max-w-[90%]">
      <div className="rounded-[18px] rounded-bl-[4px] border border-[#e4e8f3] bg-white p-4 shadow-[0_2px_8px_rgba(28,35,75,0.07)]">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
          >
            <CheckIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-[14px] font-semibold text-navy">
                Request received
              </p>
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] text-navy">
                {ticket.id}
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-[1.6] text-ink">
              Thanks, {firstNameOf(ticket.name)}! Your details are with our
              client team. A specialist will reply to{" "}
              <span className="font-medium text-navy">{ticket.email}</span>{" "}
              within 1 business day.
            </p>
            {ticket.summary && (
              <p className="mt-2 rounded-[10px] bg-mist px-3 py-2 text-[12px] leading-[1.55] text-slate">
                <span className="font-semibold text-ink">About: </span>
                {ticket.summary}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BotBubbleAvatar() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-white"
    >
      <SparkleIcon className="h-3.5 w-3.5" />
    </span>
  );
}

function AgentAvatar() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy font-display text-[11px] font-bold text-white"
    >
      M
    </span>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5c.3 2.7 1.9 4.7 4.6 5.4 1.1.3 2 .4 2.9.5v.2c-2.8.4-4.8 1.4-5.9 3.2-.5.9-.8 1.9-1 3.2h-.2c-.3-2.7-1.9-4.7-4.6-5.4-1.1-.3-2-.4-2.9-.5v-.2c2.8-.4 4.8-1.4 5.9-3.2.5-.9.8-1.9 1-3.2h.2Z" />
      <path d="M18.6 15.2c.2 1.4.9 2.4 2.3 2.8.4.1.8.2 1.1.2v.2c-1.5.2-2.6.8-3.2 1.8-.2.4-.3.9-.4 1.5h-.2c-.2-1.4-.9-2.4-2.3-2.8-.4-.1-.8-.2-1.1-.2v-.2c1.5-.2 2.6-.8 3.2-1.8.2-.4.3-.9.4-1.5h.2Z" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21.5 2.5 10.8 13.2" />
      <path d="M21.5 2.5 14.7 21.5l-3.9-8.3-8.3-3.9 19-6.8Z" />
    </svg>
  );
}

function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12.5 10 17l9-10" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13" width="4.5" height="6" rx="2" />
      <rect x="17" y="13" width="4.5" height="6" rx="2" />
      <path d="M19.25 19a4 4 0 0 1-4 3H13" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
