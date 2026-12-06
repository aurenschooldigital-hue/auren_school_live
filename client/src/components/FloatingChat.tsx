"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BotMessageSquare, ExternalLink, Send, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SummaryApi from "@/common/SummaryApi";

/* TODO: confirm the real admissions number (digits only for WhatsApp) */
const WHATSAPP_NUMBER = "919876543210";

const WHATSAPP_MESSAGE = [
  "Hello Auren International School Admissions Team,",
  "",
  "I found your school through the website and would like to know more about admissions for 2027–28 and arranging a campus visit.",
  "",
  "Please share the details. Thank you.",
].join("\n");

const BASE_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
)
  .replace(/\/api\/auren\/?$/, "")
  .replace(/\/$/, "");

const BASE =
  "group relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_18px_36px_-16px_rgba(10,33,72,0.6)] transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100";

type ChatLink =
  | string
  | {
      title?: string;
      label?: string;
      name?: string;
      url?: string;
      href?: string;
      path?: string;
    };

type Msg = {
  from: "bot" | "user";
  text: string;
  links?: ChatLink[];
  isError?: boolean;
};

const QUICK_PROMPTS = [
  "Admissions 2027–28",
  "Fee Structure",
  "School Timings",
];

const Tip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-heading-dark px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
  >
    {children}
  </span>
);

const FloatingChat: React.FC = () => {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [reminderDismissed, setReminderDismissed] = useState(false);

  /* bubble loops via CSS until the user opens the chat once */
  const showReminder = !reminderDismissed && !open && !hidden;
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "Hi! 👋 I'm Auren Assist. How can I help you today?",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  /* slide away while the footer is on screen.
     Re-attaches on every route change, so it always watches the CURRENT footer
     and never leaves a stale hidden/visible state after navigation. */
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let raf = 0;

    const attach = () => {
      const footer = document.querySelector("footer");
      if (!footer) return;

      observer = new IntersectionObserver(
        ([entry]) => {
          setHidden(entry.isIntersecting);
          if (entry.isIntersecting) setOpen(false);
        },
        { threshold: 0.05 },
      );
      observer.observe(footer);
    };

    /* wait one frame so the new page has rendered its footer */
    raf = requestAnimationFrame(attach);

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || loading) return;

    setMessages((m) => [...m, { from: "user", text: value }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_ORIGIN}${SummaryApi.askChatbot.url}`, {
        method: SummaryApi.askChatbot.method.toUpperCase(),
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: value }),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.success) {
        throw new Error(
          json?.message || "Unable to reach Auren Assist right now.",
        );
      }

      const answer =
        json?.data?.answer ||
        "Thank you for your question. Please contact our admissions office for further assistance.";
      const links: ChatLink[] = Array.isArray(json?.data?.links)
        ? json.data.links
        : [];

      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text: answer,
          links,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text: "I'm having trouble connecting at the moment. Please try again or reach our admissions team directly via Campus Visit or WhatsApp.",
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;

    const previousBodyStyle = body.getAttribute("style");
    const previousHtmlOverflow = html.style.overflow;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    html.style.overflow = "hidden";

    return () => {
      if (previousBodyStyle === null) {
        body.removeAttribute("style");
      } else {
        body.setAttribute("style", previousBodyStyle);
      }

      html.style.overflow = previousHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  const renderLink = (lnk: ChatLink, idx: number) => {
    const href =
      typeof lnk === "string"
        ? lnk
        : lnk.url || lnk.href || lnk.path || "/contact-us";
    const label =
      typeof lnk === "string"
        ? lnk
        : lnk.title || lnk.label || lnk.name || href;

    const isInternal = href.startsWith("/");

    if (isInternal) {
      return (
        <Link
          key={idx}
          href={href}
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-heading-dark underline decoration-secondary underline-offset-2 hover:text-secondary"
        >
          <span>{label}</span>
        </Link>
      );
    }

    return (
      <a
        key={idx}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-heading-dark underline decoration-secondary underline-offset-2 hover:text-secondary"
      >
        <span>{label}</span>
        <ExternalLink size={10} />
      </a>
    );
  };

  return (
    <div
      className={`fixed bottom-8 right-4 z-50 flex flex-col items-end gap-2.5 transition-all duration-500 ease-out lg:right-6 ${
        hidden
          ? "pointer-events-none translate-y-10 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Chat panel */}
      <div
        role="dialog"
        aria-label="Admissions chatbot"
        aria-hidden={!open}
        className={`absolute bottom-[8rem] right-0 flex h-[420px] w-[320px] min-h-0 max-w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden border border-secondary/40 bg-white shadow-[0_24px_48px_-16px_rgba(10,33,72,0.6)] transition-all duration-300 motion-reduce:transition-none overscroll-contain ${
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-heading-dark px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center bg-secondary text-heading-dark">
              <BotMessageSquare size={18} strokeWidth={1.8} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">Auren Assist</p>
              <p className="flex items-center gap-1.5 text-[11px] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                {loading ? "Typing…" : "Online"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="text-white/70 transition-colors hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-neutral-50 px-4 py-4 touch-pan-y"
          style={{
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-y",
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-3 py-2 text-[13px] leading-relaxed ${
                  m.from === "user"
                    ? "bg-heading-dark text-white"
                    : m.isError
                      ? "border border-amber-200 bg-amber-50 text-neutral-800"
                      : "border border-neutral-200 bg-white text-neutral-800"
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>

                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-t border-neutral-200 pt-1.5">
                    {m.links.map((lnk, idx) => renderLink(lnk, idx))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 border border-neutral-200 bg-white px-3.5 py-2.5 text-neutral-500">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-secondary [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-secondary [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-secondary" />
              </div>
            </div>
          )}

          {/* Quick replies */}
          {messages.length === 1 && !loading && (
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void send(q)}
                  className="border border-secondary/60 bg-white px-3 py-1.5 text-[11px] font-semibold text-heading-dark transition-colors hover:bg-secondary"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 border-t border-neutral-200 bg-white p-2.5">
          <input
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                void send(input);
              }
            }}
            placeholder={loading ? "Auren Assist is typing…" : "Type your message…"}
            aria-label="Type your message"
            className="h-10 flex-1 border border-neutral-200 px-3 text-[13px] outline-none focus:border-secondary disabled:bg-neutral-50"
          />
          <button
            type="button"
            disabled={loading || !input.trim()}
            onClick={() => void send(input)}
            aria-label="Send message"
            className="flex h-10 w-10 items-center justify-center bg-secondary text-heading-dark transition-colors hover:bg-heading-dark hover:text-secondary disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* WhatsApp (Pure Round, No White Border) */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with admissions on WhatsApp"
        className={BASE}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full bg-[#25D366] text-white transition-colors duration-300 hover:bg-[#1ebe5b]">
          <FaWhatsapp size={26} />
        </span>
        <Tip>WhatsApp Us</Tip>
      </a>

      {/* Chatbot Row: animated bot avatar + "Ask Auren" speech bubble */}
      <div className="relative flex items-center">
        <style>{`
          @keyframes auren-avatar-in {
            0% { transform: scale(0); opacity: 0; }
            70% { transform: scale(1.12); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes auren-bubble {
            0%   { transform: scale(0); opacity: 0; }
            8%   { transform: scale(1.08); opacity: 1; }
            12%  { transform: scale(1); opacity: 1; }
            72%  { transform: scale(1); opacity: 1; }
            80%  { transform: scale(0.6); opacity: 0; }
            100% { transform: scale(0); opacity: 0; }
          }
          @keyframes auren-blink {
            0%, 90%, 100% { transform: scaleY(1); }
            94% { transform: scaleY(0.1); }
          }
          @keyframes auren-antenna {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(10deg); }
          }
          .auren-avatar { animation: auren-avatar-in 0.6s ease-out both; }
          .auren-bubble {
            transform-origin: right center;
            animation: auren-bubble 7s ease-in-out 1.2s infinite both;
          }
          .auren-eye {
            transform-box: fill-box;
            transform-origin: center;
            animation: auren-blink 4s ease-in-out infinite;
          }
          .auren-antenna {
            transform-box: fill-box;
            transform-origin: bottom center;
            animation: auren-antenna 2.4s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .auren-avatar, .auren-eye, .auren-antenna { animation: none; }
            .auren-bubble { animation: none; transform: scale(1); opacity: 1; }
          }
        `}</style>

        {/* Speech bubble (loops: pop in, hold, collapse). Click opens chat */}
        {showReminder && (
          <button
            type="button"
            onClick={() => {
              setReminderDismissed(true);
              setOpen(true);
            }}
            aria-label="Open chat with Auren Assist"
            className="auren-bubble absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-heading-dark px-4 py-2 text-[12.5px] font-semibold tracking-wide text-white shadow-[0_14px_28px_-12px_rgba(10,33,72,0.6)]"
          >
            Ask Auren
            {/* tail pointing at the avatar */}
            <span
              aria-hidden="true"
              className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-heading-dark"
            />
          </button>
        )}

        {/* Bot avatar button */}
        <button
          type="button"
          onClick={() => {
            setReminderDismissed(true);
            setOpen((o) => !o);
          }}
          aria-label={open ? "Close chatbot" : "Open chatbot"}
          aria-expanded={open}
          className="auren-avatar group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-secondary bg-heading-dark shadow-[0_18px_36px_-14px_rgba(10,33,72,0.75)] transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
        >
          {open ? (
            <X size={22} strokeWidth={1.8} className="text-secondary" />
          ) : (
            <span className="flex h-full w-full items-end justify-center overflow-hidden rounded-full">
              <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                {/* antennas */}
                <g stroke="#e5e7eb" strokeWidth="1.5" strokeLinecap="round">
                  <g className="auren-antenna">
                    <line x1="21" y1="17" x2="21" y2="8" />
                    <circle cx="21" cy="7" r="2" fill="#e5e7eb" stroke="none" />
                  </g>
                  <line x1="43" y1="17" x2="43" y2="8" />
                  <circle cx="43" cy="7" r="2" fill="#e5e7eb" stroke="none" />
                </g>
                {/* shoulders */}
                <path d="M14 66c0-10 8-16 18-16s18 6 18 16z" fill="#f3f4f6" />
                {/* ears */}
                <circle cx="13" cy="32" r="4" fill="#d1d5db" />
                <circle cx="51" cy="32" r="4" fill="#d1d5db" />
                {/* helmet + screen */}
                <rect x="14" y="17" width="36" height="31" rx="11" fill="#f9fafb" />
                <rect x="18" y="21" width="28" height="23" rx="9" className="fill-heading-dark" />
                {/* eyes */}
                <ellipse className="auren-eye fill-secondary" cx="26" cy="31" rx="2.4" ry="2.8" />
                <ellipse className="auren-eye fill-secondary" cx="38" cy="31" rx="2.4" ry="2.8" />
                {/* smile */}
                <path d="M27 37q5 4.5 10 0" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-secondary" />
              </svg>
            </span>
          )}

          {/* notification dot */}
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-heading-dark bg-secondary" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default FloatingChat;