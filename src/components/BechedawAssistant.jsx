"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const BechedawAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I am Bechedaw Assistant. Tell me what you need (e.g., \"I need a used iPhone under 30,000 BDT in Dhaka\") or ask how buying and selling works.",
      suggestions: [],
    },
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await apiFetch("/api/ai/chat", { method: "POST", body: { message: text } });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: res.reply, suggestions: res.suggestions || [] },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: err.message || "Unable to reach Bechedaw Assistant right now.", suggestions: [] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-brand-hover"
        aria-label="Open Bechedaw Assistant"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
        <span className="hidden sm:inline">Bechedaw Assistant</span>
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 z-50 flex h-[28rem] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl">
          <div className="flex items-center justify-between bg-sidebar px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-bold">Bechedaw Assistant</span>
            </div>
            <button type="button" onClick={() => setOpen(false)}>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((m, idx) => (
              <div key={idx} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={`inline-block max-w-[90%] whitespace-pre-wrap rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    m.role === "user" ? "bg-brand text-white" : "bg-neutral-bg text-text-primary"
                  }`}
                >
                  {m.text}
                </div>
                {m.suggestions?.length > 0 && (
                  <div className="mt-1.5 space-y-1">
                    {m.suggestions.map((s) => (
                      <Link
                        key={s.id}
                        href={`/listings/${s.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-left text-xs hover:border-brand"
                      >
                        <p className="font-semibold text-text-primary">{s.title}</p>
                        <p className="text-text-muted">{formatBDT(s.priceBDT)} • {s.condition} • {s.location}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <p className="text-xs italic text-text-muted">Searching real listings...</p>}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2 border-t border-border-subtle p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about listings or pricing..."
              className="flex-1 rounded-lg border border-border-subtle px-3 py-2 text-xs outline-none focus:border-brand"
            />
            <button type="submit" disabled={loading} className="rounded-lg bg-brand p-2 text-white hover:bg-brand-hover disabled:opacity-50">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default BechedawAssistant;