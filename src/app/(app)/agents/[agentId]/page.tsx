"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import {
  Send,
  RotateCcw,
  Sparkles,
  Loader2,
  FileText,
  Film,
  Palette,
  Users,
  BookOpen,
  MessageSquare,
  Lightbulb,
  ChevronDown,
} from "lucide-react";
import { agents } from "@/lib/agents";
import {
  LicenseKeyBar,
  OutOfCreditsBanner,
  licenseKeyHeaders,
  isCreditsRequired,
  notifyBalanceChanged,
} from "@/components/LicenseKeyBar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  Film,
  Palette,
  Users,
  BookOpen,
};

const suggestionMap: Record<string, string[]> = {
  "script-coverage": [
    "Generate coverage for a 120-page thriller script",
    "Analyze the character arcs in my screenplay",
    "What should a professional coverage report include?",
    "Help me write a logline for my short film",
  ],
  "premiere-pro": [
    "How do I create a proxy workflow for 4K footage?",
    "Explain the Lumetri Color grading workflow",
    "What are the most essential Premiere Pro shortcuts?",
    "How to fix playback lag with large projects?",
  ],
  "davinci-resolve": [
    "Explain the node-based color grading workflow",
    "How do I use the Fairlight audio page?",
    "Walk me through the Fusion VFX basics",
    "What are the 7 pages of DaVinci Resolve?",
  ],
  "filmmaker-meetup": [
    "Find filmmaker meetups in Los Angeles",
    "What film festivals are coming up this year?",
    "How can I find collaborators for my indie film?",
    "Best online communities for video creators?",
  ],
  "pdf-buddy": [
    "Summarize the Premiere Pro color grading workflow",
    "What does the DaVinci Resolve beginner guide cover?",
    "Find information about audio mixing in Premiere",
    "Compare Premiere Pro vs DaVinci Resolve color tools",
  ],
};

export default function AgentPage() {
  const params = useParams();
  const agentId = params.agentId as string;
  const agent = agents.find((a) => a.id === agentId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [outOfCredits, setOutOfCredits] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setMessages([]);
    setShowSuggestions(true);
  }, [agentId]);

  if (!agent) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">Agent not found</h2>
          <Link href="/dashboard" className="text-violet-400 hover:text-violet-300 text-sm">
            ← Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[agent.icon] || MessageSquare;
  const suggestions = suggestionMap[agentId] || [];

  async function sendMessage(content: string) {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setShowSuggestions(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...licenseKeyHeaders() },
        body: JSON.stringify({
          agentId,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.status === 402 || isCreditsRequired(data)) {
        setOutOfCredits(true);
        notifyBalanceChanged();
        return;
      }
      if (!res.ok || !data) throw new Error("Failed to get response");
      setOutOfCredits(false);
      notifyBalanceChanged();

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message.content,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!input.trim() || loading) return;
    await sendMessage(input.trim());
  }

  function handleSuggestionClick(suggestion: string) {
    setMessages([]);
    sendMessage(suggestion);
  }

  function resetChat() {
    setMessages([]);
    setShowSuggestions(true);
    setInput("");
  }

  return (
    <div className="flex flex-col h-full">
      {/* Agent Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-dark-600/30 bg-dark-800/50">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center`}
          >
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">{agent.name}</h2>
            <p className="text-[11px] text-dark-300">{agent.shortDescription}</p>
          </div>
        </div>
        <button
          onClick={resetChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-dark-300 hover:text-white hover:bg-dark-600/50 transition-colors"
          title="Reset chat"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="px-4 sm:px-6 pt-3 space-y-3">
        <LicenseKeyBar />
        {outOfCredits && <OutOfCreditsBanner />}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        {messages.length === 0 && showSuggestions ? (
          /* Welcome & Suggestions */
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center mx-auto mb-4`}
              >
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{agent.name}</h3>
              <p className="text-dark-200 text-sm leading-relaxed max-w-lg mx-auto">
                {agent.description}
              </p>
            </div>

            {/* Capabilities */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {agent.capabilities.map((cap) => (
                <div key={cap} className="glass-light rounded-lg px-3 py-2 text-xs text-dark-200 flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-violet-400 flex-shrink-0" />
                  {cap}
                </div>
              ))}
            </div>

            {/* Suggested prompts */}
            <div>
              <h4 className="text-xs font-medium text-dark-300 mb-3 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                Try asking...
              </h4>
              <div className="space-y-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left glass-light rounded-lg px-4 py-3 text-sm text-dark-100 hover:text-white hover:border-violet-500/20 transition-all group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span>{suggestion}</span>
                      <ChevronDown className="w-4 h-4 text-dark-400 group-hover:text-violet-400 rotate-[-90deg] transition-colors flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`animate-slide-up ${
                  message.role === "user" ? "flex justify-end" : "flex justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-start gap-3 max-w-[85%]">
                    <div
                      className={`w-8 h-8 rounded-lg bg-gradient-to-br ${agent.gradient} flex items-center justify-center flex-shrink-0 mt-1`}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="glass rounded-xl rounded-tl-sm px-4 py-3">
                      <div className="markdown-content text-sm text-dark-100">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                )}
                {message.role === "user" && (
                  <div className="max-w-[75%]">
                    <div className="bg-gradient-to-br from-violet-600/30 to-blue-600/20 border border-violet-500/20 rounded-xl rounded-tr-sm px-4 py-3">
                      <p className="text-sm text-white">{message.content}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-start gap-3 animate-slide-up">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${agent.gradient} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="glass rounded-xl px-4 py-3">
                  <div className="flex items-center gap-2 text-sm text-dark-300">
                    <Loader2 className="w-4 h-4 animate-spin text-violet-400" />
                    Thinking...
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-dark-600/30 bg-dark-800/50 px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder={`Ask ${agent.name} anything...`}
                rows={1}
                className="w-full bg-dark-700/50 border border-dark-500/30 rounded-xl px-4 py-3 text-sm text-white placeholder:text-dark-400 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 resize-none transition-colors"
                style={{ minHeight: "44px", maxHeight: "120px" }}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                input.trim() && !loading
                  ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white glow-violet"
                  : "bg-dark-600/50 text-dark-400 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </form>
          <div className="flex items-center justify-between mt-2 text-[10px] text-dark-400">
            <span>Press Enter to send, Shift+Enter for new line</span>
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Powered by VideoSuite AI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
