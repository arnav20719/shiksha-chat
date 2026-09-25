"use client";

import { useState, useRef, useEffect } from "react";
import { askQuestion, type Source } from "@/lib/api";

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
}

const EXAMPLE_QUESTIONS = [
  "Tell me about IIT Bombay",
  "Which IIT has the highest placement salary?",
  "What is the fee for MIT Muzaffarpur?",
  "What is the NAAC grade of Patna University?",
  "Compare IIT Delhi and IIT Madras",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleAsk(question: string) {
    if (!question.trim() || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setLoading(true);

    try {
      const response = await askQuestion(question);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.answer,
          sources: response.sources,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleAsk(input.trim());
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
            S
          </div>
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">
              Students College Assistant
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              Ask about IIT colleges and Bihar institutions
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Online
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Empty state / Hero */}
          {messages.length === 0 && (
            <div className="space-y-8 mt-4 sm:mt-12">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100">
                  <span>✨</span>
                  <span>Powered by RAG + LangChain</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 px-4">
                  Your college questions,{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    answered instantly
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                  Ask about fees, rankings, placements, and courses across IITs and Bihar institutions.
                  Every answer includes verified source links.
                </p>
              </div>

              {/* Example Questions */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center">
                  Try asking
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {EXAMPLE_QUESTIONS.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleAsk(q)}
                      className="text-left p-3 sm:p-4 bg-white border border-gray-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all duration-200 group"
                    >
                      <p className="text-sm text-gray-700 group-hover:text-indigo-700">
                        {q}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* How to use */}
              <div className="bg-white/60 backdrop-blur border border-gray-200 rounded-2xl p-5 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">
                  How it works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Ask any question</p>
                      <p className="text-gray-500 mt-0.5">
                        About fees, rankings, or placements
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">We search real data</p>
                      <p className="text-gray-500 mt-0.5">
                        From Shiksha and NIRF sources
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Get cited answers</p>
                      <p className="text-gray-500 mt-0.5">
                        Click sources to verify
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chat messages */}
          {messages.length > 0 && (
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 sm:px-5 py-3 sm:py-4 shadow-sm ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white"
                        : "bg-white border border-gray-200 text-gray-900"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
                      {msg.content}
                    </p>

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 sm:mt-4 pt-3 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                          Sources
                        </p>
                        <ul className="space-y-1.5">
                          {msg.sources.map((source, j) => (
                            <li key={j} className="text-xs sm:text-sm">
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-1"
                              >
                                <span>🔗</span>
                                <span>{source.college}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl px-4 sm:px-5 py-3 sm:py-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                      </div>
                      <span className="text-sm text-gray-500">Searching sources...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* Input footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200 sticky bottom-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a college, fee, ranking..."
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm sm:text-base text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white px-5 sm:px-6 py-3 rounded-xl font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shrink-0"
            >
              <span className="hidden sm:inline">Send</span>
              <span className="sm:hidden">→</span>
            </button>
          </form>
          <p className="text-xs text-gray-400 text-center mt-2">
            Answers are generated from verified sources. Always check the source links.
          </p>
        </div>
      </footer>
    </div>
  );
}