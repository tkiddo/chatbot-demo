"use client";
import { useRef } from "react";
import { useConversationStore } from "../store/useConversationStore";
import { useChatStore } from "../store/useChatStore";
import { ChatHistory } from "../components/ChatHistory";
import { ChatInput } from "../components/ChatInput";
import { ApiKeyInput } from "../components/ApiKeyInput";
import { ConversationList } from "../components/ConversationList";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const currentId = useConversationStore((s) => s.currentId);
  const conversations = useConversationStore((s) => s.conversations);
  const setConvMessages = useConversationStore((s) => s.setMessages);
  const currentConv = conversations.find((c) => c.id === currentId);
  const messages = currentConv?.messages || [];
  const apiKey = useChatStore((s) => s.apiKey);
  const setApiKey = useChatStore((s) => s.setApiKey);
  const loading = currentConv?.loading || false;
  const error = currentConv?.error || null;
  const setLoading = useConversationStore((s) => s.setLoading);
  const setError = useConversationStore((s) => s.setError);
  const abortRef = useRef<AbortController | null>(null);

  const handleSend = async (content: string) => {
    const convId = useConversationStore.getState().currentId!;
    setError(convId, null);
    const prevMessages = useConversationStore.getState().conversations.find(c => c.id === convId)?.messages || [];
    const newMessages: Message[] = [...prevMessages, { role: "user", content }];
    setConvMessages(convId, newMessages);
    setLoading(convId, true);
    let assistantMsg = "";
    try {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, apiKey }),
        signal: controller.signal,
      });
      if (!res.body) throw new Error("No response body");
      const reader = res.body.getReader();
      let done = false;
      let buffer = "";
      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = new TextDecoder().decode(value);
          buffer += chunk;
          // DeepSeek streams as text/event-stream, parse lines
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.replace("data: ", "");
              if (data === "[DONE]") continue;
              try {
                const json = JSON.parse(data);
                const delta = json.choices?.[0]?.delta?.content || "";
                if (delta) {
                  assistantMsg += delta;
                  setConvMessages(convId, (msgs => {
                    const last = msgs[msgs.length - 1];
                    if (last?.role === "assistant") {
                      return [...msgs.slice(0, -1), { ...last, content: last.content + delta }];
                    } else {
                      return [...msgs, { role: "assistant", content: delta }];
                    }
                  })(useConversationStore.getState().conversations.find(c => c.id === convId)?.messages || []));
                }
              } catch {}
            }
          }
        }
      }
    } catch (err: any) {
      setError(convId, err.message || "Unknown error");
    } finally {
      setLoading(convId, false);
    }
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <ConversationList />
      <div className="flex-1 flex flex-col">
        <header className="p-4 bg-white shadow flex items-center justify-between">
          <h1 className="text-xl font-bold">DeepSeek Chatbot</h1>
          <a href="https://github.com/vercel/ai-chatbot" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-sm">Inspired by vercel/ai-chatbot</a>
        </header>
        <ApiKeyInput apiKey={apiKey} setApiKey={setApiKey} />
        <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
          <ChatHistory messages={messages} />
          {error && <div className="text-red-600 p-2 text-sm">{error}</div>}
          <div className="flex gap-2 items-center">
            <ChatInput onSend={handleSend} disabled={loading || !apiKey} loading={loading} onStop={handleStop} />
            {loading && (
              <button
                onClick={handleStop}
                className="px-3 py-2 bg-red-500 text-white rounded disabled:opacity-50"
                disabled={!loading}
              >
                Stop
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
