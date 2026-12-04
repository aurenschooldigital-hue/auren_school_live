"use client";

import React, { useState } from "react";
import { Bot, Loader2, Send, Sparkles, User, X } from "lucide-react";
import { knowledgeService } from "@/services/knowledgeService";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  links?: Array<string | { title?: string; label?: string; url?: string }>;
}

export default function ChatbotPlaygroundModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hello! Ask a question to test the Auren RAG Knowledge Base embeddings and verify AI responses.",
    },
  ]);

  if (!open) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await knowledgeService.askChatbot(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: res.data?.answer || "No answer returned.",
          links: res.data?.links || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text:
            err instanceof Error
              ? `Error: ${err.message}`
              : "Failed to query chatbot service.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[560px] w-full max-w-lg flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-[#EFEAE0] bg-[#0F1D36] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C4A04B]/20 text-[#E0BE6B]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-playfair text-base font-bold">
                AI Chatbot RAG Simulator
              </h3>
              <p className="text-[10.5px] text-slate-300">
                Test live answers from indexed KnowledgeChunks
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F3]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-[#E0BE6B]">
                  <Bot className="h-3.5 w-3.5" />
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                  msg.role === "user"
                    ? "bg-[#0F1D36] text-white"
                    : "border border-[#E5DEC9] bg-white text-[#0F1D36]"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[#EFEAE0] space-y-1">
                    {msg.links.map((lnk, idx) => {
                      const href = typeof lnk === "string" ? lnk : lnk.url || "#";
                      const label =
                        typeof lnk === "string"
                          ? lnk
                          : lnk.title || lnk.label || lnk.url;
                      return (
                        <a
                          key={idx}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-[11px] font-bold text-[#855E14] hover:underline truncate"
                        >
                          ↗ {label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
              {msg.role === "user" && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C4A04B] text-[#0F1D36]">
                  <User className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#855E14]" />
              <span>Searching vector embeddings...</span>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 border-t border-[#EFEAE0] bg-white p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a test question (e.g. What grades are offered?)..."
            className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2 text-xs text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center rounded-lg bg-[#0F1D36] p-2.5 text-white hover:bg-[#192C4F] disabled:opacity-50"
          >
            <Send className="h-4 w-4 text-[#E0BE6B]" />
          </button>
        </form>
      </div>
    </div>
  );
}