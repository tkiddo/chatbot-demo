
import React, { useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

export function ChatHistory({ messages }: { messages: { role: string; content: string }[] }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 rounded">
      {messages.map((msg, idx) => (
        <div key={idx} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
          <div className={`inline-block px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'}`}
            style={{ maxWidth: '100%', wordBreak: 'break-word', textAlign: 'left' }}
          >
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
